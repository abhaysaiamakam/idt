from datetime import datetime, timezone
import json
from typing import List, Optional
import uuid

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.core.logging import logger
from app.models.patient import Patient
from app.models.symptom import SymptomAssessment
from app.models.vital import VitalReading
from app.schemas.auth import StaffProfileOut
from app.schemas.symptom import (
    CareGuidancePlan,
    ClinicalRuleGovernance,
    GeminiExtractionOutput,
    GeminiProcessingResult,
    SymptomAssessRequest,
    SymptomAssessmentOut,
    SymptomReviewRequest,
    VitalContextSnapshot,
)
from app.schemas.vital import ensure_utc_datetime
from app.services.clinical_guidance_engine import build_care_guidance_plan
from app.services.gemini_symptom_service import GeminiSymptomGateway
from app.services.patient_service import PatientNotFoundError
from app.services.symptom_rules_service import (
    IMPORTANT_LIMITATIONS,
    PRELIMINARY_DISCLAIMER,
    RULE_SOURCE_REFERENCE,
    evaluate_deterministic_rules,
)
from app.services.sync_service import record_local_audit_log


class DuplicateSymptomSubmissionError(Exception):
    """Raised when a duplicate idempotency key collides across different patients."""


class SymptomAssessmentNotFoundError(Exception):
    """Raised when a requested symptom assessment does not exist."""


def _build_vital_context(latest_vital: Optional[VitalReading]) -> VitalContextSnapshot:
    if latest_vital is None:
        return VitalContextSnapshot(
            has_measurements=False,
            is_simulated=False,
            used_for_clinical_risk=False,
            notice="Vital measurements are not available.",
        )

    notice = (
        "Demonstration data — not real patient measurements."
        if latest_vital.is_simulated
        else "Station measurement displayed for context; unvalidated numeric vital cutoffs are not applied."
    )
    return VitalContextSnapshot(
        has_measurements=True,
        measured_at=ensure_utc_datetime(latest_vital.measured_at),
        source=latest_vital.source,
        is_simulated=latest_vital.is_simulated,
        used_for_clinical_risk=False,
        heart_rate_bpm=float(latest_vital.heart_rate)
        if latest_vital.heart_rate is not None
        else None,
        spo2_percent=float(latest_vital.spo2) if latest_vital.spo2 is not None else None,
        temperature_celsius=latest_vital.temperature_celsius,
        blood_pressure_status=latest_vital.bp_status,
        notice=notice,
    )


def _to_assessment_out(row: SymptomAssessment) -> SymptomAssessmentOut:
    symptoms_blob = json.loads(row.symptoms_json)
    additional_answers = json.loads(row.additional_answers_json or "{}")
    rule_ids = json.loads(row.risk_rule_ids_json)

    triggered_rules = [
        ClinicalRuleGovernance(
            rule_id=rid,
            source_reference=RULE_SOURCE_REFERENCE,
            version=row.rule_set_version,
            review_status="pending_clinician_review"
            if row.rule_validation_status == "NOT_CLINICALLY_VALIDATED"
            else "clinician_approved",
            review_date=None,
            clinician_approved=row.rule_validation_status != "NOT_CLINICALLY_VALIDATED",
            validation_status=row.rule_validation_status,  # type: ignore[arg-type]
            rationale=f"Deterministic rule {rid} recorded during preliminary screening.",
        )
        for rid in rule_ids
    ]

    vital_context = (
        VitalContextSnapshot.model_validate_json(row.vital_snapshot_json)
        if row.vital_snapshot_json
        else VitalContextSnapshot(
            has_measurements=False,
            is_simulated=False,
            used_for_clinical_risk=False,
            notice="Vital measurements are not available.",
        )
    )

    ai_extracted = (
        GeminiExtractionOutput.model_validate_json(row.ai_extracted_json)
        if row.ai_extracted_json
        else None
    )

    free_text = symptoms_blob.get("free_text_description")
    raw_guidance = symptoms_blob.get("care_guidance_plan")
    care_guidance_plan = (
        CareGuidancePlan.model_validate(raw_guidance)
        if isinstance(raw_guidance, dict)
        else None
    )

    return SymptomAssessmentOut(
        assessment_id=row.assessment_id,
        patient_id=row.patient_id,
        facility_id=row.facility_id,
        preferred_language=row.preferred_language,  # type: ignore[arg-type]
        selected_categories=symptoms_blob.get("selected_categories", []),
        free_text_provided=bool(free_text),
        free_text_description=free_text,
        duration_code=row.duration_code,  # type: ignore[arg-type]
        severity=row.severity,  # type: ignore[arg-type]
        progression=row.progression,  # type: ignore[arg-type]
        additional_answers=additional_answers,
        risk_category=row.risk_category,  # type: ignore[arg-type]
        risk_rule_ids=rule_ids,
        triggered_rules=triggered_rules,
        rule_set_version=row.rule_set_version,
        rule_validation_status=row.rule_validation_status,  # type: ignore[arg-type]
        is_demonstration_only=row.rule_validation_status == "NOT_CLINICALLY_VALIDATED",
        recommended_next_step=row.recommended_next_step,
        assessment_summary=row.assessment_summary,
        disclaimer=PRELIMINARY_DISCLAIMER,
        important_limitations=list(IMPORTANT_LIMITATIONS),
        ai_assisted=row.ai_assisted,
        ai_status=row.ai_status,  # type: ignore[arg-type]
        ai_extracted=ai_extracted,
        care_guidance_plan=care_guidance_plan,
        offline_completed=row.offline_completed,
        is_simulated_context=row.is_simulated_context,
        vital_context=vital_context,
        review_status=row.review_status,  # type: ignore[arg-type]
        reviewed_by_staff_id=row.reviewed_by_staff_id,
        reviewed_at=ensure_utc_datetime(row.reviewed_at) if row.reviewed_at else None,
        review_note=row.review_note,
        created_at=ensure_utc_datetime(row.created_at),
        updated_at=ensure_utc_datetime(row.updated_at),
    )


class SymptomService:
    """Service layer orchestrating offline-first deterministic symptom screening and staff review."""

    def __init__(self, db: Session, gemini_gateway: GeminiSymptomGateway) -> None:
        self.db = db
        self.gemini_gateway = gemini_gateway

    def verify_patient_exists(self, patient_id: str) -> Patient:
        patient = self.db.get(Patient, patient_id)
        if patient is None:
            raise PatientNotFoundError("Patient record not found.")
        return patient

    def assess_symptoms(self, payload: SymptomAssessRequest) -> SymptomAssessmentOut:
        patient = self.verify_patient_exists(payload.patient_id)

        if payload.submission_key:
            existing = self.db.scalar(
                select(SymptomAssessment).where(
                    SymptomAssessment.submission_key == payload.submission_key
                )
            )
            if existing is not None:
                if existing.patient_id != payload.patient_id:
                    raise DuplicateSymptomSubmissionError(
                        "Duplicate submission_key does not match patient."
                    )
                logger.info(
                    "Idempotent symptom assessment replay handled for assessment_id=%s",
                    existing.assessment_id,
                )
                return _to_assessment_out(existing)

        latest_vital = self.db.scalar(
            select(VitalReading)
            .where(VitalReading.patient_id == payload.patient_id)
            .order_by(VitalReading.measured_at.desc())
            .limit(1)
        )
        vital_context = _build_vital_context(latest_vital)

        # Optional Gemini structured extraction strictly for free-text assistance when online
        if payload.offline_mode:
            ai_result = GeminiProcessingResult(
                ai_assisted=False,
                ai_status="offline_skipped",
                model_used=None,
                extracted=None,
                status_detail="Station is in offline mode; Gemini extraction skipped.",
            )
        elif not payload.request_ai_extraction or not payload.free_text_description:
            ai_result = GeminiProcessingResult(
                ai_assisted=False,
                ai_status="not_requested",
                model_used=None,
                extracted=None,
                status_detail="No free-text AI extraction requested.",
            )
        else:
            ai_result = self.gemini_gateway.extract_symptom_info(
                selected_categories=payload.selected_categories,
                duration_code=payload.duration_code,
                severity=payload.severity,
                progression=payload.progression,
                free_text_description=payload.free_text_description,
                preferred_language=payload.preferred_language,
            )

        # Authoritative deterministic safety & risk rules engine (always independent of Gemini)
        rule_eval = evaluate_deterministic_rules(
            selected_categories=payload.selected_categories,
            free_text_description=payload.free_text_description,
            duration_code=payload.duration_code,
            severity=payload.severity,
            progression=payload.progression,
            additional_answers=payload.additional_answers,
            vital_context=vital_context,
        )

        # Combine deterministic summary with validated plain-language AI extraction if present
        summary_text = rule_eval.assessment_summary
        if ai_result.ai_assisted and ai_result.extracted is not None:
            summary_text = (
                f"{summary_text} Patient description summary (AI-extracted, non-diagnostic): "
                f"{ai_result.extracted.plain_language_summary}"
            )

        prior_visit_count = int(
            self.db.scalar(
                select(func.count(SymptomAssessment.id)).where(
                    SymptomAssessment.patient_id == payload.patient_id
                )
            )
            or 0
        )
        care_guidance_plan = build_care_guidance_plan(
            patient_age_years=patient.age_years,
            patient_gender=patient.gender,
            prior_visit_count=prior_visit_count,
            selected_categories=payload.selected_categories,
            free_text_description=payload.free_text_description,
            duration_code=payload.duration_code,
            severity=payload.severity,
            progression=payload.progression,
            risk_category=rule_eval.risk_category,
            vital_context=vital_context,
            language=payload.preferred_language,
            offline_mode=payload.offline_mode,
        )

        now_utc = datetime.now(timezone.utc)
        assessment_uuid = str(uuid.uuid4())
        row = SymptomAssessment(
            id=assessment_uuid,
            assessment_id=assessment_uuid,
            patient_id=patient.id,
            facility_id=patient.facility_id,
            submission_key=payload.submission_key,
            preferred_language=payload.preferred_language,
            symptoms_json=json.dumps(
                {
                    "selected_categories": payload.selected_categories,
                    "free_text_description": payload.free_text_description,
                    "care_guidance_plan": care_guidance_plan.model_dump(),
                },
                ensure_ascii=False,
            ),
            duration_code=payload.duration_code,
            severity=payload.severity,
            progression=payload.progression,
            additional_answers_json=json.dumps(payload.additional_answers, ensure_ascii=False),
            vital_snapshot_json=vital_context.model_dump_json(),
            ai_assisted=ai_result.ai_assisted,
            ai_status=ai_result.ai_status,
            ai_extracted_json=ai_result.extracted.model_dump_json()
            if ai_result.extracted
            else None,
            risk_category=rule_eval.risk_category,
            risk_rule_ids_json=json.dumps(rule_eval.risk_rule_ids),
            rule_set_version=rule_eval.rule_set_version,
            rule_validation_status=rule_eval.rule_validation_status,
            recommended_next_step=rule_eval.recommended_next_step,
            assessment_summary=summary_text,
            is_simulated_context=vital_context.is_simulated,
            offline_completed=payload.offline_mode,
            review_status="pending_review",
            created_at=now_utc,
            updated_at=now_utc,
        )
        self.db.add(row)
        self.db.commit()
        self.db.refresh(row)

        logger.info(
            "Recorded symptom assessment id=%s risk=%s ai_status=%s offline=%s",
            row.assessment_id,
            row.risk_category,
            row.ai_status,
            row.offline_completed,
        )
        result = _to_assessment_out(row)
        # Preserve exact triggered rules with full rationale from rule_eval
        result.triggered_rules = rule_eval.triggered_rules
        return result

    def get_assessment_row(self, assessment_id: str) -> SymptomAssessment:
        row = self.db.scalar(
            select(SymptomAssessment).where(
                SymptomAssessment.assessment_id == assessment_id
            )
        )
        if row is None:
            raise SymptomAssessmentNotFoundError("Symptom assessment record not found.")
        return row

    def list_patient_assessments(
        self, patient_id: str, limit: int = 25
    ) -> List[SymptomAssessmentOut]:
        self.verify_patient_exists(patient_id)
        stmt = (
            select(SymptomAssessment)
            .where(SymptomAssessment.patient_id == patient_id)
            .order_by(SymptomAssessment.created_at.desc())
            .limit(limit)
        )
        rows = list(self.db.scalars(stmt).all())
        return [_to_assessment_out(row) for row in rows]

    def list_facility_assessments(
        self, *, facility_id: Optional[str], unscoped_global: bool, limit: int = 30
    ) -> List[SymptomAssessmentOut]:
        stmt = select(SymptomAssessment).order_by(SymptomAssessment.created_at.desc()).limit(limit)
        if not unscoped_global:
            stmt = stmt.where(SymptomAssessment.facility_id == facility_id)
        rows = list(self.db.scalars(stmt).all())
        return [_to_assessment_out(row) for row in rows]

    def review_assessment(
        self,
        assessment_id: str,
        payload: SymptomReviewRequest,
        *,
        staff: StaffProfileOut,
    ) -> SymptomAssessmentOut:
        row = self.get_assessment_row(assessment_id)
        now_utc = datetime.now(timezone.utc)
        row.review_status = payload.review_status
        row.reviewed_by_staff_id = staff.profile_id
        row.reviewed_at = now_utc
        row.review_note = payload.review_note
        row.updated_at = now_utc

        record_local_audit_log(
            self.db,
            action=f"SYMPTOM_ASSESSMENT_{payload.review_status.upper()}",
            resource_type="symptom_assessment",
            resource_id=row.assessment_id,
            staff=staff,
        )
        self.db.commit()
        self.db.refresh(row)
        return _to_assessment_out(row)
