from datetime import datetime, timezone
from typing import Optional

from fastapi import APIRouter, Depends, Header, HTTPException, Query, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.api.routes.reports import (
    _authorize_report_access_before_or_with_row,
    _lookup_report_by_id,
)
from app.core.security import require_staff_roles
from app.database.connection import get_db
from app.models.public_health import AshaFollowUpTask, TeleconsultQueueItem
from app.models.report import ScreeningReport
from app.schemas.auth import StaffProfileOut
from app.schemas.public_health import (
    AshaTaskEnvelope,
    AshaTaskListEnvelope,
    DoctorSoapEnvelope,
    DoctorSoapNoteOut,
    OutbreakDashboardEnvelope,
    TeleconsultEnvelope,
    TeleconsultListEnvelope,
    TeleconsultQueueOut,
)
from app.schemas.vital import ensure_utc_datetime
from app.services.public_health_service import (
    build_doctor_soap_note,
    detect_village_outbreak_clusters,
    queue_teleconsult,
    to_asha_task_out,
)
from app.services.report_service import ReportService
from app.services.supabase_service import CloudGateway, get_cloud_gateway

router = APIRouter(tags=["Public Health & Clinical Outputs"])


@router.get("/api/reports/{report_id}/soap", response_model=DoctorSoapEnvelope)
def get_report_soap_note(
    report_id: str,
    authorization: Optional[str] = Header(default=None),
    x_kiosk_session_token: Optional[str] = Header(default=None),
    db: Session = Depends(get_db),
    cloud: CloudGateway = Depends(get_cloud_gateway),
) -> DoctorSoapEnvelope:
    """Return 1-page PHC Doctor SOAP brief + baseline vital comparison + offline QR payload."""
    service = ReportService(db)
    row, _include_tok = _authorize_report_access_before_or_with_row(
        authorization=authorization,
        x_kiosk_session_token=x_kiosk_session_token,
        lookup_fn=lambda: _lookup_report_by_id(service, report_id, is_staff=bool(authorization)),
        db=db,
        cloud=cloud,
        audit_action="DOCTOR_SOAP_VIEWED",
    )
    return DoctorSoapEnvelope(data=build_doctor_soap_note(db, row))


@router.post(
    "/api/reports/{report_id}/teleconsult",
    response_model=TeleconsultEnvelope,
    status_code=status.HTTP_201_CREATED,
)
def push_report_to_teleconsult_queue(
    report_id: str,
    authorization: Optional[str] = Header(default=None),
    x_kiosk_session_token: Optional[str] = Header(default=None),
    db: Session = Depends(get_db),
    cloud: CloudGateway = Depends(get_cloud_gateway),
) -> TeleconsultEnvelope:
    """One-click push of Yellow/Red screening + SOAP brief into the PHC teleconsultation queue."""
    service = ReportService(db)
    row, _include_tok = _authorize_report_access_before_or_with_row(
        authorization=authorization,
        x_kiosk_session_token=x_kiosk_session_token,
        lookup_fn=lambda: _lookup_report_by_id(service, report_id, is_staff=bool(authorization)),
        db=db,
        cloud=cloud,
        audit_action="TELECONSULT_QUEUED",
    )
    return TeleconsultEnvelope(data=queue_teleconsult(db, row))


@router.get("/api/admin/asha-tasks", response_model=AshaTaskListEnvelope)
def list_asha_follow_up_tasks(
    _staff: StaffProfileOut = Depends(require_staff_roles("admin", "healthcare_worker", "doctor")),
    db: Session = Depends(get_db),
) -> AshaTaskListEnvelope:
    rows = list(
        db.scalars(
            select(AshaFollowUpTask).order_by(
                AshaFollowUpTask.status.asc(), AshaFollowUpTask.due_at.asc()
            )
        ).all()
    )
    return AshaTaskListEnvelope(data=[to_asha_task_out(r) for r in rows])


@router.post("/api/admin/asha-tasks/{task_id}/complete", response_model=AshaTaskEnvelope)
def complete_asha_follow_up_task(
    task_id: str,
    _staff: StaffProfileOut = Depends(require_staff_roles("admin", "healthcare_worker", "doctor")),
    db: Session = Depends(get_db),
) -> AshaTaskEnvelope:
    row = db.get(AshaFollowUpTask, task_id)
    if row is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="ASHA task not found.")
    row.status = "completed"
    row.completed_at = datetime.now(timezone.utc)
    db.commit()
    db.refresh(row)
    return AshaTaskEnvelope(data=to_asha_task_out(row))


@router.get("/api/admin/teleconsult-queue", response_model=TeleconsultListEnvelope)
def list_teleconsult_queue(
    _staff: StaffProfileOut = Depends(require_staff_roles("admin", "healthcare_worker", "doctor")),
    db: Session = Depends(get_db),
) -> TeleconsultListEnvelope:
    rows = list(
        db.scalars(select(TeleconsultQueueItem).order_by(TeleconsultQueueItem.created_at.desc())).all()
    )
    items: list[TeleconsultQueueOut] = []
    for r in rows:
        soap = DoctorSoapNoteOut.model_validate_json(r.soap_summary_json)
        items.append(
            TeleconsultQueueOut(
                queue_id=r.id,
                patient_id=r.patient_id,
                patient_code=r.patient_code,
                patient_name=r.patient_name,
                village_location=r.village_location,
                report_id=r.report_id,
                risk_tier=r.risk_tier,  # type: ignore[arg-type]
                status=r.status,  # type: ignore[arg-type]
                soap_note=soap,
                created_at=ensure_utc_datetime(r.created_at),
            )
        )
    return TeleconsultListEnvelope(data=items)


@router.get("/api/admin/outbreak-alerts", response_model=OutbreakDashboardEnvelope)
def get_village_outbreak_alerts(
    window_hours: int = Query(default=48, ge=1, le=720),
    min_cluster_count: int = Query(default=3, ge=2, le=50),
    _staff: StaffProfileOut = Depends(require_staff_roles("admin", "healthcare_worker", "doctor")),
    db: Session = Depends(get_db),
) -> OutbreakDashboardEnvelope:
    return OutbreakDashboardEnvelope(
        data=detect_village_outbreak_clusters(
            db, window_hours=window_hours, min_cluster_count=min_cluster_count
        )
    )
