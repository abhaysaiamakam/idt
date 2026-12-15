from collections.abc import Generator
from datetime import datetime, timezone
import json
from pathlib import Path
import uuid

from sqlalchemy import Engine, create_engine, event, select, text
from sqlalchemy.orm import Session, sessionmaker

from app.core.config import settings
from app.core.logging import logger
from app.database.base import Base


def build_sqlite_engine(database_url: str, is_file_backed: bool = True) -> Engine:
    """Create a SQLAlchemy SQLite engine with safe pragmas."""
    engine = create_engine(
        database_url,
        connect_args={"check_same_thread": False},
        future=True,
    )

    @event.listens_for(engine, "connect")
    def _set_sqlite_pragmas(dbapi_connection, _connection_record) -> None:
        cursor = dbapi_connection.cursor()
        cursor.execute("PRAGMA foreign_keys=ON;")
        if is_file_backed:
            cursor.execute("PRAGMA journal_mode=WAL;")
        cursor.close()

    return engine


def _ensure_parent_dir(db_path: Path) -> None:
    db_path.parent.mkdir(parents=True, exist_ok=True)


_ensure_parent_dir(settings.resolved_sqlite_path)
engine = build_sqlite_engine(settings.sqlalchemy_database_url, is_file_backed=True)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine, class_=Session)


def _upgrade_existing_schemas(active_engine: Engine) -> None:
    """Safely add non-breaking Milestone 4 columns to existing SQLite tables."""
    with active_engine.begin() as conn:
        patient_cols = {
            row[1]
            for row in conn.execute(text("PRAGMA table_info(patients)")).fetchall()
        }
        if "facility_id" not in patient_cols:
            conn.execute(text("ALTER TABLE patients ADD COLUMN facility_id VARCHAR(36)"))
            conn.execute(
                text("CREATE INDEX IF NOT EXISTS ix_patients_facility_id ON patients (facility_id)")
            )
        conn.execute(
            text("UPDATE patients SET sync_status = 'pending' WHERE sync_status = 'pending_backend'")
        )

        audit_cols = {
            row[1]
            for row in conn.execute(text("PRAGMA table_info(local_audit_logs)")).fetchall()
        }
        if "facility_id" not in audit_cols:
            conn.execute(text("ALTER TABLE local_audit_logs ADD COLUMN facility_id VARCHAR(36)"))
            conn.execute(
                text(
                    "CREATE INDEX IF NOT EXISTS ix_local_audit_logs_facility_id ON local_audit_logs (facility_id)"
                )
            )


def _recover_and_backfill_outbox(active_engine: Engine) -> None:
    """Recover stale syncing rows, scrub legacy PII in outbox payload_json, and backfill patients."""
    from app.models.patient import Patient
    from app.models.sync import SyncOutbox

    with Session(active_engine) as session:
        now_utc = datetime.now(timezone.utc)

        # Recover any row left in 'syncing' if a previous process crashed mid-upload
        stale_rows = list(
            session.scalars(select(SyncOutbox).where(SyncOutbox.status == "syncing")).all()
        )
        for row in stale_rows:
            row.status = "pending"
            row.last_sync_error_code = "RECOVERED_FROM_STALE_SYNC"
            row.updated_at = now_utc

        # Scrub any legacy duplicated patient PII from existing sync_outbox rows
        all_outbox = list(session.scalars(select(SyncOutbox)).all())
        for row in all_outbox:
            if row.payload_json and "full_name" in row.payload_json:
                row.payload_json = json.dumps(
                    {"entity_type": row.entity_type, "record_uuid": row.record_uuid}
                )

        existing_ids = {row.record_uuid for row in all_outbox}
        patients = list(session.scalars(select(Patient)).all())
        added = 0
        for patient in patients:
            if patient.id in existing_ids:
                continue
            outbox_status = "synced" if patient.sync_status == "synced" else "pending"
            session.add(
                SyncOutbox(
                    id=str(uuid.uuid4()),
                    record_uuid=patient.id,
                    entity_type="patient",
                    operation="upsert",
                    facility_id=patient.facility_id,
                    payload_json=json.dumps(
                        {"entity_type": "patient", "record_uuid": patient.id}
                    ),
                    status=outbox_status,
                    retry_count=0,
                    created_at=now_utc,
                    updated_at=now_utc,
                )
            )
            added += 1

        if stale_rows or all_outbox or added > 0:
            session.commit()
        if stale_rows:
            logger.info("Recovered %d stale syncing outbox row(s) on startup.", len(stale_rows))
        if added > 0:
            logger.info("Backfilled %d existing patient record(s) into sync_outbox.", added)


def init_db(target_engine: Engine | None = None) -> None:
    """Safely initialize SQLite tables and non-destructive schema upgrades."""
    active_engine = target_engine or engine
    import app.models.care_guidance  # noqa: F401
    import app.models.patient  # noqa: F401
    import app.models.public_health  # noqa: F401
    import app.models.report  # noqa: F401
    import app.models.symptom  # noqa: F401
    import app.models.sync  # noqa: F401
    import app.models.vital  # noqa: F401

    Base.metadata.create_all(bind=active_engine)
    _upgrade_existing_schemas(active_engine)
    _recover_and_backfill_outbox(active_engine)
    logger.info("SQLite database schema initialized safely.")


def check_db_connection(db: Session) -> bool:
    """Verify database connectivity using a lightweight read query."""
    db.execute(text("SELECT 1"))
    return True


def get_db() -> Generator[Session, None, None]:
    """FastAPI dependency yielding a database session."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
