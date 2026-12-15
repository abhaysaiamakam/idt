import uuid

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.security import (
    require_staff_roles,
    verify_facility_access,
    verify_kiosk_device_header,
)
from app.database.connection import get_db
from app.schemas.auth import StaffProfileOut
from app.schemas.symptom import (
    SymptomAssessRequest,
    SymptomAssessmentEnvelope,
    SymptomAssessmentListEnvelope,
    SymptomInterpretEnvelope,
    SymptomInterpretRequest,
    SymptomReviewRequest,
    SymptomStatusEnvelope,
    SymptomStatusOut,
)
from app.services.clinical_guidance_engine import (
    check_ollama_available,
    interpret_patient_input,
)
from app.services.gemini_symptom_service import (
    GeminiSymptomGateway,
    get_gemini_symptom_gateway,
)
from app.services.patient_service import PatientNotFoundError
from app.services.supabase_service import CloudGateway, get_cloud_gateway
from app.services.symptom_rules_service import RULE_SET_VERSION, RULE_VALIDATION_STATUS
from app.services.symptom_service import (
    DuplicateSymptomSubmissionError,
    SymptomAssessmentNotFoundError,
    SymptomService,
    _to_assessment_out,
)

router = APIRouter(prefix="/api/symptoms", tags=["Symptom Assessment"])


def _verify_doctor_patient_assignment(
    staff: StaffProfileOut,
    *,
    patient_id: str,
    cloud: CloudGateway,
) -> None:
    if staff.role != "doctor":
        return
    if not staff.facility_id or not cloud.doctor_has_assigned_consultation(
        doctor_profile_id=staff.profile_id,
        patient_id=patient_id,
        facility_id=staff.facility_id,
    ):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Doctors may only inspect or review assessments for assigned patients.",
        )


@router.get(
    "/status",
    response_model=SymptomStatusEnvelope,
    dependencies=[Depends(verify_kiosk_device_header)],
)
def get_symptom_engine_status(
    gemini: GeminiSymptomGateway = Depends(get_gemini_symptom_gateway),
) -> SymptomStatusEnvelope:
    """Return local deterministic engine availability and non-secret Gemini/Ollama configuration status."""
    return SymptomStatusEnvelope(
        data=SymptomStatusOut(
            local_engine_available=True,
            gemini_configured=gemini.is_configured(),
            gemini_model=settings.gemini_model,
            ollama_available=check_ollama_available(),
            ollama_model=settings.ollama_model,
            rule_set_version=RULE_SET_VERSION,
            rule_validation_status=RULE_VALIDATION_STATUS,  # type: ignore[arg-type]
            clinician_approved=False,
        )
    )


@router.post(
    "/interpret",
    response_model=SymptomInterpretEnvelope,
    dependencies=[Depends(verify_kiosk_device_header)],
)
def interpret_symptom_utterance(
    payload: SymptomInterpretRequest,
) -> SymptomInterpretEnvelope:
    """
    Python Safety Floor -> Local Ollama NLU -> Python Fallback.
    Extracts multi-slot symptom info and returns symptom-specific follow-up questions.
    """
    return SymptomInterpretEnvelope(data=interpret_patient_input(payload))


@router.post(
    "/assess",
    response_model=SymptomAssessmentEnvelope,
    status_code=status.HTTP_201_CREATED,
    dependencies=[Depends(verify_kiosk_device_header)],
)
def assess_patient_symptoms(
    payload: SymptomAssessRequest,
    db: Session = Depends(get_db),
    gemini: GeminiSymptomGateway = Depends(get_gemini_symptom_gateway),
) -> SymptomAssessmentEnvelope:
    """Walk-up patient symptom screening endpoint (no patient login required)."""
    service = SymptomService(db, gemini)
    try:
        result = service.assess_symptoms(payload)
        return SymptomAssessmentEnvelope(data=result)
    except PatientNotFoundError as exc:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=str(exc)) from exc
    except DuplicateSymptomSubmissionError as exc:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail=str(exc)) from exc


@router.get("/facility/assessments", response_model=SymptomAssessmentListEnvelope)
def list_facility_assessments(
    limit: int = Query(default=25, ge=1, le=100),
    staff: StaffProfileOut = Depends(
        require_staff_roles("admin", "healthcare_worker", "doctor")
    ),
    db: Session = Depends(get_db),
    gemini: GeminiSymptomGateway = Depends(get_gemini_symptom_gateway),
    cloud: CloudGateway = Depends(get_cloud_gateway),
) -> SymptomAssessmentListEnvelope:
    """List symptom assessments scoped strictly to the signed-in staff member's facility."""
    is_global_admin = staff.role == "admin" and staff.facility_id is None
    if not is_global_admin and staff.facility_id is None:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Non-global staff account is missing an assigned facility.",
        )

    service = SymptomService(db, gemini)
    items = service.list_facility_assessments(
        facility_id=staff.facility_id,
        unscoped_global=is_global_admin,
        limit=limit,
    )
    if staff.role == "doctor":
        items = [
            item
            for item in items
            if staff.facility_id
            and cloud.doctor_has_assigned_consultation(
                doctor_profile_id=staff.profile_id,
                patient_id=item.patient_id,
                facility_id=staff.facility_id,
            )
        ]
    return SymptomAssessmentListEnvelope(data=items)


@router.get("/assessment/{assessment_id}", response_model=SymptomAssessmentEnvelope)
def get_single_assessment(
    assessment_id: str,
    staff: StaffProfileOut = Depends(
        require_staff_roles("admin", "healthcare_worker", "doctor")
    ),
    db: Session = Depends(get_db),
    gemini: GeminiSymptomGateway = Depends(get_gemini_symptom_gateway),
    cloud: CloudGateway = Depends(get_cloud_gateway),
) -> SymptomAssessmentEnvelope:
    """Retrieve one symptom assessment (authenticated staff & facility isolation enforced)."""
    try:
        parsed_uuid = str(uuid.UUID(assessment_id.strip()))
    except ValueError as exc:
        raise HTTPException(status_code=422, detail="Invalid assessment UUID format.") from exc

    service = SymptomService(db, gemini)
    try:
        row = service.get_assessment_row(parsed_uuid)
    except SymptomAssessmentNotFoundError as exc:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=str(exc)) from exc

    verify_facility_access(staff, row.facility_id)
    _verify_doctor_patient_assignment(staff, patient_id=row.patient_id, cloud=cloud)
    return SymptomAssessmentEnvelope(data=_to_assessment_out(row))


@router.post("/assessment/{assessment_id}/review", response_model=SymptomAssessmentEnvelope)
def review_symptom_assessment(
    assessment_id: str,
    payload: SymptomReviewRequest,
    staff: StaffProfileOut = Depends(
        require_staff_roles("admin", "healthcare_worker", "doctor")
    ),
    db: Session = Depends(get_db),
    gemini: GeminiSymptomGateway = Depends(get_gemini_symptom_gateway),
    cloud: CloudGateway = Depends(get_cloud_gateway),
) -> SymptomAssessmentEnvelope:
    """Record a qualified healthcare worker/doctor review status and note (staff-only)."""
    try:
        parsed_uuid = str(uuid.UUID(assessment_id.strip()))
    except ValueError as exc:
        raise HTTPException(status_code=422, detail="Invalid assessment UUID format.") from exc

    service = SymptomService(db, gemini)
    try:
        row = service.get_assessment_row(parsed_uuid)
    except SymptomAssessmentNotFoundError as exc:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=str(exc)) from exc

    verify_facility_access(staff, row.facility_id)
    _verify_doctor_patient_assignment(staff, patient_id=row.patient_id, cloud=cloud)

    updated = service.review_assessment(parsed_uuid, payload, staff=staff)
    return SymptomAssessmentEnvelope(data=updated)


@router.get("/{patient_id}", response_model=SymptomAssessmentListEnvelope)
def list_patient_symptom_assessments(
    patient_id: str,
    limit: int = Query(default=25, ge=1, le=100),
    staff: StaffProfileOut = Depends(
        require_staff_roles("admin", "healthcare_worker", "doctor")
    ),
    db: Session = Depends(get_db),
    gemini: GeminiSymptomGateway = Depends(get_gemini_symptom_gateway),
    cloud: CloudGateway = Depends(get_cloud_gateway),
) -> SymptomAssessmentListEnvelope:
    """Retrieve a patient's assessment history (authenticated staff & facility isolation enforced)."""
    try:
        parsed_uuid = str(uuid.UUID(patient_id.strip()))
    except ValueError as exc:
        raise HTTPException(status_code=422, detail="Invalid patient UUID format.") from exc

    service = SymptomService(db, gemini)
    try:
        patient = service.verify_patient_exists(parsed_uuid)
    except PatientNotFoundError as exc:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=str(exc)) from exc

    verify_facility_access(staff, patient.facility_id)
    _verify_doctor_patient_assignment(staff, patient_id=patient.id, cloud=cloud)

    items = service.list_patient_assessments(parsed_uuid, limit=limit)
    return SymptomAssessmentListEnvelope(data=items)
