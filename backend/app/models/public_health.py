from datetime import datetime, timezone

from sqlalchemy import DateTime, ForeignKey, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.database.base import Base


def utc_now() -> datetime:
    return datetime.now(timezone.utc)


class AshaFollowUpTask(Base):
    """Auto-scheduled ASHA worker follow-up checklist task for Yellow/Red screenings."""

    __tablename__ = "asha_follow_up_tasks"

    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    patient_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("patients.id", ondelete="CASCADE"), nullable=False, index=True
    )
    patient_code: Mapped[str] = mapped_column(String(32), nullable=False)
    patient_name: Mapped[str] = mapped_column(String(120), nullable=False)
    village_location: Mapped[str] = mapped_column(String(120), nullable=False, index=True)
    report_id: Mapped[str] = mapped_column(
        String(36), unique=True, nullable=False, index=True
    )
    risk_tier: Mapped[str] = mapped_column(String(16), nullable=False, index=True)
    due_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False, index=True)
    status: Mapped[str] = mapped_column(String(24), nullable=False, default="pending", index=True)
    supply_checklist_json: Mapped[str] = mapped_column(Text, nullable=False, default="[]")
    notes: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False, default=utc_now)
    completed_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)


class TeleconsultQueueItem(Base):
    """One-click PHC / remote doctor teleconsultation queue entry for Yellow/Red screenings."""

    __tablename__ = "teleconsult_queue"

    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    patient_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("patients.id", ondelete="CASCADE"), nullable=False, index=True
    )
    patient_code: Mapped[str] = mapped_column(String(32), nullable=False)
    patient_name: Mapped[str] = mapped_column(String(120), nullable=False)
    village_location: Mapped[str] = mapped_column(String(120), nullable=False)
    report_id: Mapped[str] = mapped_column(
        String(36), unique=True, nullable=False, index=True
    )
    risk_tier: Mapped[str] = mapped_column(String(16), nullable=False)
    soap_summary_json: Mapped[str] = mapped_column(Text, nullable=False)
    status: Mapped[str] = mapped_column(String(24), nullable=False, default="queued", index=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False, default=utc_now)
