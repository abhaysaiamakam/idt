from datetime import datetime, timedelta, timezone
import hashlib
import hmac
from html import escape
import json
import secrets
from typing import List, Optional, Tuple
import uuid

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.logging import logger
from app.models.patient import Patient
from app.models.report import ScreeningReport
from app.models.symptom import SymptomAssessment
from app.models.vital import VitalReading
from app.schemas.auth import StaffProfileOut
from app.schemas.report import (
    HealthRecordPatientSummary,
    HealthRecordSymptomItem,
    HealthRecordVitalItem,
    MeasurementClassification,
    PatientHealthRecordOut,
    REPORT_MEDICAL_DISCLAIMER,
    ReportBloodPressureMetric,
    ReportClassificationSection,
    ReportGenerateRequest,
    ReportPatientInfo,
    ReportReviewRequest,
    ReportReviewSection,
    ReportSymptomSection,
    ReportVitalMetric,
    ReportVitalSection,
    ScreeningReportOut,
    UNREVIEWED_STAFF_NOTICE,
)
from app.schemas.symptom import (
    CareGuidancePlan,
    ClinicalRuleGovernance,
    RiskCategory,
)
from app.schemas.vital import ensure_utc_datetime
from app.services.patient_service import PatientNotFoundError
from app.services.public_health_service import auto_schedule_asha_task_for_report
from app.services.symptom_rules_service import (
    IMPORTANT_LIMITATIONS,
    RULE_SOURCE_REFERENCE,
)
from app.services.sync_service import enqueue_report_outbox, record_local_audit_log

_PROCESS_FALLBACK_KEY = secrets.token_hex(32)


class IncompleteScreeningError(Exception):
    """Raised when report generation is requested before completing symptom screening."""


class ReportNotFoundError(Exception):
    """Raised when a screening report does not exist."""


class DuplicateReportSubmissionError(Exception):
    """Raised when an idempotency or session key collides across patients."""


def _session_hmac_secret() -> bytes:
    configured = (
        settings.kiosk_device_key
        or settings.supabase_jwt_secret
        or _PROCESS_FALLBACK_KEY
    )
    return hashlib.sha256(f"aarogyapod-report-session:{configured}".encode("utf-8")).digest()


def issue_report_session_token(
    report_id: str,
    patient_id: str,
    *,
    ttl_seconds: Optional[int] = None,
    now_ts: Optional[int] = None,
) -> str:
    current = int(datetime.now(timezone.utc).timestamp()) if now_ts is None else int(now_ts)
    ttl = settings.report_session_token_ttl_seconds if ttl_seconds is None else int(ttl_seconds)
    exp_ts = current + max(1, ttl)
    msg = f"{report_id}:{patient_id}:{exp_ts}".encode("utf-8")
    sig = hmac.new(_session_hmac_secret(), msg, hashlib.sha256).hexdigest()
    return f"{exp_ts}.{sig}"


def verify_report_session_token(
    report_id: str,
    patient_id: str,
    presented_token: Optional[str],
    *,
    now_ts: Optional[int] = None,
) -> bool:
    if not presented_token:
        return False
    cleaned = presented_token.strip()
    if "." not in cleaned:
        return False
    exp_str, presented_sig = cleaned.split(".", 1)
    if not exp_str.isdigit() or not presented_sig:
        return False

    msg = f"{report_id}:{patient_id}:{exp_str}".encode("utf-8")
    expected_sig = hmac.new(_session_hmac_secret(), msg, hashlib.sha256).hexdigest()
    if not hmac.compare_digest(expected_sig, presented_sig):
        return False

    current = int(datetime.now(timezone.utc).timestamp()) if now_ts is None else int(now_ts)
    return int(exp_str) >= current


def _risk_explanation(risk: RiskCategory) -> str:
    if risk == "emergency_attention":
        return (
            "Preliminary safety rules detected high-priority warning signs. "
            "Seek immediate in-person evaluation from a qualified clinician or local emergency service."
        )
    if risk == "urgent_medical_review":
        return (
            "Preliminary screening indicates symptoms that merit timely same-day evaluation "
            "by a healthcare worker or doctor."
        )
    if risk == "insufficient_information":
        return (
            "Too few specific screening details were recorded to categorize preliminary urgency. "
            "In-person healthcare worker evaluation is recommended."
        )
    return (
        "No urgent warning rules triggered during this demonstration check. "
        "Routine review by a qualified healthcare professional is still recommended."
    )


def classify_vital_metric(
    *,
    metric_name: str,
    raw_value: Optional[float],
    unit: str,
    raw_status: str,
    vital_row: Optional[VitalReading],
    min_bound: float,
    max_bound: float,
) -> ReportVitalMetric:
    if vital_row is not None and (
        raw_status in ("error", "poor_signal", "sensor_disconnected", "invalid_reading", "invalid")
        or (raw_value is not None and (float(raw_value) < min_bound or float(raw_value) > max_bound))
    ):
        return ReportVitalMetric(
            metric_name=metric_name,  # type: ignore[arg-type]
            value=None,
            unit=unit,
            measured_at=ensure_utc_datetime(vital_row.measured_at),
            source=vital_row.source,
            device_id=vital_row.device_id,
            raw_status=raw_status,
            classification="INVALID",
            classification_note="Measurement failed signal quality or validation checks.",
        )

    if vital_row is None or raw_value is None or raw_status in ("unavailable", "not_available"):
        return ReportVitalMetric(
            metric_name=metric_name,  # type: ignore[arg-type]
            value=None,
            unit=unit,
            measured_at=ensure_utc_datetime(vital_row.measured_at) if vital_row else None,
            source=vital_row.source if vital_row else None,
            device_id=vital_row.device_id if vital_row else None,
            raw_status=raw_status if vital_row else "unavailable",
            classification="UNAVAILABLE",
            classification_note="Measurement was not obtained in this screening session.",
        )

    if vital_row.is_simulated or vital_row.source == "simulated":
        return ReportVitalMetric(
            metric_name=metric_name,  # type: ignore[arg-type]
            value=float(raw_value),
            unit=unit,
            measured_at=ensure_utc_datetime(vital_row.measured_at),
            source=vital_row.source,
            device_id=vital_row.device_id,
            raw_status=raw_status,
            classification="SIMULATED",
            classification_note="Software simulator output — NOT a real patient measurement.",
        )

    return ReportVitalMetric(
        metric_name=metric_name,  # type: ignore[arg-type]
        value=float(raw_value),
        unit=unit,
        measured_at=ensure_utc_datetime(vital_row.measured_at),
        source=vital_row.source,
        device_id=vital_row.device_id,
        raw_status=raw_status,
        classification="REAL",
        classification_note="Measured by connected station sensor hardware.",
    )


def classify_blood_pressure(vital_row: Optional[VitalReading]) -> ReportBloodPressureMetric:
    if (
        vital_row is None
        or vital_row.systolic_bp is None
        or vital_row.diastolic_bp is None
        or vital_row.bp_status in ("not_available", "unavailable")
    ):
        return ReportBloodPressureMetric(
            systolic=None,
            diastolic=None,
            unit="mmHg",
            measured_at=ensure_utc_datetime(vital_row.measured_at) if vital_row else None,
            source=vital_row.source if vital_row else None,
            device_id=vital_row.device_id if vital_row else None,
            raw_status=vital_row.bp_status if vital_row else "not_available",
            classification="UNAVAILABLE",
            classification_note="Blood pressure measurement is not available.",
        )

    sys_v = vital_row.systolic_bp
    dia_v = vital_row.diastolic_bp
    if not (50 <= sys_v <= 260) or not (30 <= dia_v <= 160) or sys_v <= dia_v:
        return ReportBloodPressureMetric(
            systolic=None,
            diastolic=None,
            unit="mmHg",
            measured_at=ensure_utc_datetime(vital_row.measured_at),
            source=vital_row.source,
            device_id=vital_row.device_id,
            raw_status="error",
            classification="INVALID",
            classification_note="Blood pressure values failed physiological validation bounds.",
        )

    if vital_row.is_simulated or vital_row.source == "simulated":
        return ReportBloodPressureMetric(
            systolic=None,
            diastolic=None,
            unit="mmHg",
            measured_at=ensure_utc_datetime(vital_row.measured_at),
            source=vital_row.source,
            device_id=vital_row.device_id,
            raw_status="not_available",
            classification="UNAVAILABLE",
            classification_note="Simulated blood pressure is never fabricated.",
        )

    return ReportBloodPressureMetric(
        systolic=sys_v,
        diastolic=dia_v,
        unit="mmHg",
        measured_at=ensure_utc_datetime(vital_row.measured_at),
        source=vital_row.source,
        device_id=vital_row.device_id,
        raw_status=vital_row.bp_status,
        classification="REAL",
        classification_note="Measured by connected station BP monitor.",
    )


def build_vital_section(vital_row: Optional[VitalReading]) -> ReportVitalSection:
    hr = classify_vital_metric(
        metric_name="heart_rate",
        raw_value=float(vital_row.heart_rate)
        if vital_row and vital_row.heart_rate is not None
        else None,
        unit="bpm",
        raw_status=vital_row.heart_rate_status if vital_row else "unavailable",
        vital_row=vital_row,
        min_bound=25,
        max_bound=250,
    )
    spo2 = classify_vital_metric(
        metric_name="spo2",
        raw_value=float(vital_row.spo2)
        if vital_row and vital_row.spo2 is not None
        else None,
        unit="%",
        raw_status=vital_row.spo2_status if vital_row else "unavailable",
        vital_row=vital_row,
        min_bound=40,
        max_bound=100,
    )
    temp = classify_vital_metric(
        metric_name="temperature",
        raw_value=vital_row.temperature_celsius if vital_row else None,
        unit="°C",
        raw_status=vital_row.temperature_status if vital_row else "unavailable",
        vital_row=vital_row,
        min_bound=30.0,
        max_bound=44.0,
    )
    bp = classify_blood_pressure(vital_row)

    metric_classes = [hr.classification, spo2.classification, temp.classification, bp.classification]
    if vital_row is None:
        overall: MeasurementClassification = "UNAVAILABLE"
        incomplete_notice: Optional[str] = (
            "No vital measurements were recorded during this screening session."
        )
    elif "SIMULATED" in metric_classes:
        overall = "SIMULATED"
        incomplete_notice = (
            "Includes software-simulated readings (SIMULATED) — not real patient measurements."
        )
    elif "REAL" in metric_classes:
        overall = "REAL"
        incomplete_notice = (
            "Some measurements (such as blood pressure) remain unavailable."
            if "UNAVAILABLE" in metric_classes or "INVALID" in metric_classes
            else None
        )
    elif "INVALID" in metric_classes:
        overall = "INVALID"
        incomplete_notice = "Recorded vital sensor measurements failed validation."
    else:
        overall = "UNAVAILABLE"
        incomplete_notice = "Vital measurements were unavailable during this session."

    return ReportVitalSection(
        has_any_measurements=vital_row is not None,
        vital_reading_id=vital_row.id if vital_row else None,
        measured_at=ensure_utc_datetime(vital_row.measured_at) if vital_row else None,
        source=vital_row.source if vital_row else None,
        device_id=vital_row.device_id if vital_row else None,
        overall_classification=overall,
        heart_rate=hr,
        spo2=spo2,
        temperature=temp,
        blood_pressure=bp,
        incomplete_notice=incomplete_notice,
    )


def _to_report_out(
    row: ScreeningReport, *, include_session_token: bool = False
) -> ScreeningReportOut:
    snapshot = json.loads(row.report_snapshot_json)
    patient_info = ReportPatientInfo(**snapshot["patient_info"])
    vital_measurements = ReportVitalSection(**snapshot["vital_measurements"])
    symptom_summary = ReportSymptomSection(**snapshot["symptom_summary"])
    preliminary_result = ReportClassificationSection(**snapshot["preliminary_result"])

    healthcare_review = ReportReviewSection(
        review_status=row.review_status,  # type: ignore[arg-type]
        reviewed_by_staff_id=row.reviewed_by_staff_id,
        reviewed_by_name=row.reviewed_by_name,
        reviewed_at=ensure_utc_datetime(row.reviewed_at) if row.reviewed_at else None,
        review_note=row.review_note,
        follow_up_recommendation=row.follow_up_recommendation,
        unreviewed_notice=UNREVIEWED_STAFF_NOTICE
        if row.review_status == "pending_review" and not row.reviewed_by_staff_id
        else None,
    )

    return ScreeningReportOut(
        report_id=row.id,
        report_code=row.report_code,
        patient_id=row.patient_id,
        screening_session_id=row.screening_session_id,
        facility_id=row.facility_id,
        report_status=row.report_status,  # type: ignore[arg-type]
        snapshot_version=row.snapshot_version,
        generated_at=ensure_utc_datetime(row.generated_at),
        sync_status=row.sync_status,
        patient_info=patient_info,
        vital_measurements=vital_measurements,
        symptom_summary=symptom_summary,
        preliminary_result=preliminary_result,
        healthcare_review=healthcare_review,
        incomplete_sections=list(snapshot.get("incomplete_sections", [])),
        session_access_token=issue_report_session_token(row.id, row.patient_id)
        if include_session_token
        else None,
        created_at=ensure_utc_datetime(row.created_at),
        updated_at=ensure_utc_datetime(row.updated_at),
    )


def render_report_printable_html(report: ScreeningReportOut) -> str:
    """Render an offline-safe, A4-formatted standalone HTML document without unnecessary PII."""
    p = report.patient_info
    v = report.vital_measurements
    s = report.symptom_summary
    c = report.preliminary_result
    r = report.healthcare_review

    bp_text = (
        f"{v.blood_pressure.systolic}/{v.blood_pressure.diastolic} mmHg"
        if v.blood_pressure.systolic is not None and v.blood_pressure.diastolic is not None
        else "Unavailable"
    )
    review_line = (
        f"{escape(r.review_status)} — Reviewed by {escape(r.reviewed_by_name or r.reviewed_by_staff_id or 'Staff')}"
        if r.reviewed_by_staff_id
        else escape(r.unreviewed_notice or UNREVIEWED_STAFF_NOTICE)
    )
    categories_str = ", ".join(cat.replace("_", " ") for cat in s.selected_categories)

    return f"""<!DOCTYPE html>
<html lang="{escape(p.preferred_language)}">
<head>
<meta charset="utf-8" />
<title>AarogyaPod Screening Report — {escape(report.report_code)}</title>
<style>
@page {{ size: A4; margin: 14mm; }}
body {{ font-family: system-ui, -apple-system, sans-serif; color: #0f172a; line-height: 1.45; margin: 0; padding: 16px; }}
h1, h2 {{ margin: 0 0 8px 0; }}
.box {{ border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px 14px; margin-bottom: 12px; page-break-inside: avoid; }}
.warn {{ border: 2px solid #d97706; background: #fffbeb; }}
table {{ width: 100%; border-collapse: collapse; margin-top: 6px; }}
th, td {{ border: 1px solid #cbd5e1; padding: 6px 8px; text-align: left; font-size: 13px; }}
th {{ background: #f1f5f9; }}
.meta {{ font-size: 12px; color: #475569; }}
</style>
</head>
<body>
  <h1>AarogyaPod — Preliminary Health Screening Report</h1>
  <p class="meta">Report Code: <strong>{escape(report.report_code)}</strong> | Generated: {escape(report.generated_at.isoformat())} | Validation: {escape(c.rule_validation_status)}</p>

  <div class="box warn">
    <strong>Preliminary Screening Notice:</strong> {escape(c.disclaimer)}
  </div>

  <div class="box">
    <h2>A. Patient Information</h2>
    <p><strong>Name:</strong> {escape(p.full_name)} | <strong>Patient Code:</strong> {escape(p.patient_code)}</p>
    <p><strong>Age:</strong> {escape(str(p.age_years) if p.age_years is not None else '—')} | <strong>Gender:</strong> {escape(p.gender)} | <strong>Village:</strong> {escape(p.village_location)} | <strong>Language:</strong> {escape(p.preferred_language)}</p>
    <p><strong>Screening Date/Time (UTC):</strong> {escape(p.screening_date)} {escape(p.screening_time)}</p>
  </div>

  <div class="box">
    <h2>B. Vital Measurements ({escape(v.overall_classification)})</h2>
    <table>
      <thead><tr><th>Metric</th><th>Value</th><th>Classification</th><th>Details</th></tr></thead>
      <tbody>
        <tr><td>Heart Rate</td><td>{escape(str(v.heart_rate.value) + ' ' + v.heart_rate.unit if v.heart_rate.value is not None else '—')}</td><td>{escape(v.heart_rate.classification)}</td><td>{escape(v.heart_rate.classification_note)}</td></tr>
        <tr><td>SpO2</td><td>{escape(str(v.spo2.value) + ' ' + v.spo2.unit if v.spo2.value is not None else '—')}</td><td>{escape(v.spo2.classification)}</td><td>{escape(v.spo2.classification_note)}</td></tr>
        <tr><td>Temperature</td><td>{escape(str(v.temperature.value) + ' ' + v.temperature.unit if v.temperature.value is not None else '—')}</td><td>{escape(v.temperature.classification)}</td><td>{escape(v.temperature.classification_note)}</td></tr>
        <tr><td>Blood Pressure</td><td>{escape(bp_text)}</td><td>{escape(v.blood_pressure.classification)}</td><td>{escape(v.blood_pressure.classification_note)}</td></tr>
      </tbody>
    </table>
  </div>

  <div class="box">
    <h2>C. Symptom Assessment Summary</h2>
    <p><strong>Symptoms:</strong> {escape(categories_str)}</p>
    <p><strong>Duration:</strong> {escape(s.duration_code)} | <strong>Severity:</strong> {escape(s.severity)} | <strong>Progression:</strong> {escape(s.progression)}</p>
    <p><strong>Confirmed Voice Input Used:</strong> {'Yes' if s.voice_confirmed_used else 'No'} | <strong>AI Status:</strong> {escape(s.ai_status)}</p>
  </div>

  <div class="box">
    <h2>D. Preliminary Screening Result</h2>
    <p><strong>Classification:</strong> {escape(c.preliminary_classification)}</p>
    <p>{escape(c.explanation)}</p>
    <p><strong>Recommended Next Step:</strong> {escape(c.recommended_next_step)}</p>
  </div>

  <div class="box">
    <h2>E. Healthcare Worker Review</h2>
    <p>{review_line}</p>
    {f'<p><strong>Staff Comments:</strong> {escape(r.review_note)}</p>' if r.review_note else ''}
    {f'<p><strong>Follow-Up:</strong> {escape(r.follow_up_recommendation)}</p>' if r.follow_up_recommendation else ''}
  </div>
</body>
</html>"""


class ReportService:
    """Service assembling offline-capable screening reports and staff health records."""

    def __init__(self, db: Session) -> None:
        self.db = db

    def verify_patient_exists(self, patient_id: str) -> Patient:
        patient = self.db.get(Patient, patient_id)
        if patient is None:
            raise PatientNotFoundError("Patient record not found.")
        return patient

    def _resolve_session_assessment(
        self, patient_id: str, assessment_id: Optional[str]
    ) -> SymptomAssessment:
        if assessment_id:
            row = self.db.scalar(
                select(SymptomAssessment).where(
                    SymptomAssessment.assessment_id == assessment_id
                )
            )
            if row is None or row.patient_id != patient_id:
                raise IncompleteScreeningError(
                    "Completed symptom assessment not found for this patient."
                )
            return row

        latest = self.db.scalar(
            select(SymptomAssessment)
            .where(SymptomAssessment.patient_id == patient_id)
            .order_by(SymptomAssessment.created_at.desc())
            .limit(1)
        )
        if latest is None:
            raise IncompleteScreeningError(
                "Incomplete screening session: complete the symptom assessment before generating a report."
            )
        return latest

    def _resolve_session_vital(
        self,
        patient_id: str,
        assessment: SymptomAssessment,
        explicit_vital_id: Optional[str],
    ) -> Optional[VitalReading]:
        if explicit_vital_id:
            vital = self.db.get(VitalReading, explicit_vital_id)
            if vital is None or vital.patient_id != patient_id:
                raise IncompleteScreeningError(
                    "Provided vital reading does not belong to this patient."
                )
            return vital

        # Session isolation: never pull vital readings from an earlier completed report's session
        prev_report = self.db.scalar(
            select(ScreeningReport)
            .where(
                ScreeningReport.patient_id == patient_id,
                ScreeningReport.generated_at <= assessment.created_at,
            )
            .order_by(ScreeningReport.generated_at.desc())
            .limit(1)
        )
        window_end = ensure_utc_datetime(assessment.created_at) + timedelta(minutes=30)
        stmt = (
            select(VitalReading)
            .where(
                VitalReading.patient_id == patient_id,
                VitalReading.measured_at <= window_end,
            )
            .order_by(VitalReading.measured_at.desc())
            .limit(1)
        )
        if prev_report is not None:
            stmt = stmt.where(
                VitalReading.measured_at > ensure_utc_datetime(prev_report.generated_at)
            )
        return self.db.scalar(stmt)

    def generate_report(self, payload: ReportGenerateRequest) -> Tuple[ScreeningReportOut, bool]:
        patient = self.verify_patient_exists(payload.patient_id)
        assessment = self._resolve_session_assessment(
            patient.id, payload.symptom_assessment_id
        )

        # Idempotent replay checks
        existing_by_assessment = self.db.scalar(
            select(ScreeningReport).where(
                ScreeningReport.symptom_assessment_id == assessment.id
            )
        )
        if existing_by_assessment is not None:
            logger.info(
                "Idempotent screening report returned for code=%s",
                existing_by_assessment.report_code,
            )
            return _to_report_out(existing_by_assessment, include_session_token=True), False

        if payload.submission_key:
            existing_sub = self.db.scalar(
                select(ScreeningReport).where(
                    ScreeningReport.submission_key == payload.submission_key
                )
            )
            if existing_sub is not None:
                if existing_sub.patient_id != patient.id:
                    raise DuplicateReportSubmissionError(
                        "Duplicate submission_key belongs to another patient."
                    )
                return _to_report_out(existing_sub, include_session_token=True), False

        if payload.screening_session_id:
            existing_session = self.db.scalar(
                select(ScreeningReport).where(
                    ScreeningReport.screening_session_id == payload.screening_session_id
                )
            )
            if existing_session is not None:
                if existing_session.patient_id != patient.id:
                    raise DuplicateReportSubmissionError(
                        "screening_session_id belongs to another patient."
                    )
                return _to_report_out(existing_session, include_session_token=True), False

        vital_row = self._resolve_session_vital(
            patient.id, assessment, payload.vital_reading_id
        )

        now_utc = datetime.now(timezone.utc)
        report_id = str(uuid.uuid4())
        session_id = payload.screening_session_id or assessment.assessment_id
        report_code = f"AP-RPT-{secrets.token_hex(4).upper()}"
        while (
            self.db.scalar(
                select(ScreeningReport).where(ScreeningReport.report_code == report_code)
            )
            is not None
        ):
            report_code = f"AP-RPT-{secrets.token_hex(4).upper()}"

        vital_section = build_vital_section(vital_row)
        incomplete_sections: List[str] = []
        has_core_incomplete = any(
            m.classification in ("INVALID", "UNAVAILABLE")
            for m in (vital_section.heart_rate, vital_section.spo2, vital_section.temperature)
        )
        if not vital_section.has_any_measurements:
            incomplete_sections.append("vital_measurements")
        else:
            if has_core_incomplete:
                incomplete_sections.append("partial_or_invalid_vitals")
            if vital_section.blood_pressure.classification == "UNAVAILABLE":
                incomplete_sections.append("blood_pressure")

        symptoms_blob = json.loads(assessment.symptoms_json)
        additional_answers = json.loads(assessment.additional_answers_json or "{}")
        rule_ids = json.loads(assessment.risk_rule_ids_json)
        triggered_rules = [
            ClinicalRuleGovernance(
                rule_id=rid,
                source_reference=RULE_SOURCE_REFERENCE,
                version=assessment.rule_set_version,
                review_status="pending_clinician_review"
                if assessment.rule_validation_status == "NOT_CLINICALLY_VALIDATED"
                else "clinician_approved",
                review_date=None,
                clinician_approved=assessment.rule_validation_status != "NOT_CLINICALLY_VALIDATED",
                validation_status=assessment.rule_validation_status,  # type: ignore[arg-type]
                rationale=f"Deterministic rule {rid} recorded during screening.",
            )
            for rid in rule_ids
        ]

        screen_ts = ensure_utc_datetime(assessment.created_at)
        # Strict privacy: omit mobile_number from screening report PII
        patient_info = ReportPatientInfo(
            patient_id=patient.id,
            patient_code=patient.patient_code,
            full_name=patient.full_name,
            age_years=patient.age_years,
            date_of_birth=patient.date_of_birth,
            gender=patient.gender,
            village_location=patient.village_location,
            preferred_language=patient.preferred_language,  # type: ignore[arg-type]
            screening_date=screen_ts.strftime("%Y-%m-%d"),
            screening_time=screen_ts.strftime("%H:%M:%S UTC"),
        )

        symptom_section = ReportSymptomSection(
            symptom_assessment_id=assessment.assessment_id,
            assessed_at=screen_ts,
            selected_categories=symptoms_blob.get("selected_categories", []),
            free_text_description=symptoms_blob.get("free_text_description"),
            duration_code=assessment.duration_code,  # type: ignore[arg-type]
            severity=assessment.severity,  # type: ignore[arg-type]
            progression=assessment.progression,  # type: ignore[arg-type]
            additional_answers=additional_answers,
            voice_confirmed_used=payload.voice_confirmed_used,
            ai_assisted=assessment.ai_assisted,
            ai_status=assessment.ai_status,  # type: ignore[arg-type]
        )

        raw_guidance = symptoms_blob.get("care_guidance_plan")
        care_guidance_plan = (
            CareGuidancePlan.model_validate(raw_guidance)
            if isinstance(raw_guidance, dict)
            else None
        )

        classification_section = ReportClassificationSection(
            preliminary_classification=assessment.risk_category,  # type: ignore[arg-type]
            explanation=_risk_explanation(assessment.risk_category),  # type: ignore[arg-type]
            triggered_rules=triggered_rules,
            recommended_next_step=assessment.recommended_next_step,
            important_limitations=list(IMPORTANT_LIMITATIONS),
            rule_set_version=assessment.rule_set_version,
            rule_validation_status=assessment.rule_validation_status,  # type: ignore[arg-type]
            disclaimer=REPORT_MEDICAL_DISCLAIMER,
            care_guidance_plan=care_guidance_plan,
        )

        snapshot_payload = {
            "patient_info": patient_info.model_dump(mode="json"),
            "vital_measurements": vital_section.model_dump(mode="json"),
            "symptom_summary": symptom_section.model_dump(mode="json"),
            "preliminary_result": classification_section.model_dump(mode="json"),
            "incomplete_sections": incomplete_sections,
        }

        report_status = (
            "completed"
            if vital_section.has_any_measurements and not has_core_incomplete
            else "completed_partial_vitals"
        )

        row = ScreeningReport(
            id=report_id,
            report_code=report_code,
            patient_id=patient.id,
            symptom_assessment_id=assessment.id,
            vital_reading_id=vital_row.id if vital_row else None,
            screening_session_id=session_id,
            facility_id=patient.facility_id,
            submission_key=payload.submission_key,
            report_status=report_status,
            snapshot_version="v1.0",
            report_snapshot_json=json.dumps(snapshot_payload, ensure_ascii=False),
            preliminary_classification=assessment.risk_category,
            rule_validation_status=assessment.rule_validation_status,
            review_status=assessment.review_status,
            reviewed_by_staff_id=assessment.reviewed_by_staff_id,
            reviewed_by_name=None,
            reviewed_at=ensure_utc_datetime(assessment.reviewed_at)
            if assessment.reviewed_at
            else None,
            review_note=assessment.review_note,
            follow_up_recommendation=None,
            sync_status="pending",
            generated_at=now_utc,
            created_at=now_utc,
            updated_at=now_utc,
        )
        self.db.add(row)
        enqueue_report_outbox(self.db, row)
        self.db.commit()
        self.db.refresh(row)

        try:
            auto_schedule_asha_task_for_report(self.db, row)
        except Exception as exc:  # pragma: no cover
            logger.warning("Failed to auto-schedule ASHA task for report=%s: %s", row.id, exc)

        logger.info(
            "Generated screening report code=%s status=%s classification=%s",
            row.report_code,
            row.report_status,
            row.preliminary_classification,
        )
        return _to_report_out(row, include_session_token=True), True

    def get_report_row(self, report_id: str) -> ScreeningReport:
        row = self.db.get(ScreeningReport, report_id)
        if row is None:
            raise ReportNotFoundError("Screening report not found.")
        return row

    def get_report_by_code(self, report_code: str) -> ScreeningReport:
        clean = report_code.strip().upper()
        row = self.db.scalar(
            select(ScreeningReport).where(ScreeningReport.report_code == clean)
        )
        if row is None:
            raise ReportNotFoundError("Screening report not found.")
        return row

    def list_facility_reports(
        self, *, facility_id: Optional[str], unscoped_global: bool, limit: int = 30
    ) -> List[ScreeningReportOut]:
        stmt = select(ScreeningReport).order_by(ScreeningReport.generated_at.desc()).limit(limit)
        if not unscoped_global:
            stmt = stmt.where(ScreeningReport.facility_id == facility_id)
        rows = list(self.db.scalars(stmt).all())
        return [_to_report_out(r) for r in rows]

    def list_patient_reports(
        self, patient_id: str, limit: int = 25
    ) -> List[ScreeningReportOut]:
        self.verify_patient_exists(patient_id)
        rows = list(
            self.db.scalars(
                select(ScreeningReport)
                .where(ScreeningReport.patient_id == patient_id)
                .order_by(ScreeningReport.generated_at.desc())
                .limit(limit)
            ).all()
        )
        return [_to_report_out(r) for r in rows]

    def review_report(
        self,
        report_id: str,
        payload: ReportReviewRequest,
        *,
        staff: StaffProfileOut,
    ) -> ScreeningReportOut:
        row = self.get_report_row(report_id)
        now_utc = datetime.now(timezone.utc)
        row.review_status = payload.review_status
        row.reviewed_by_staff_id = staff.profile_id
        row.reviewed_by_name = staff.full_name
        row.reviewed_at = now_utc
        row.review_note = payload.review_note
        row.follow_up_recommendation = payload.follow_up_recommendation
        row.sync_status = "pending"
        row.updated_at = now_utc

        # Keep linked symptom assessment review status synchronized cleanly
        assessment = self.db.get(SymptomAssessment, row.symptom_assessment_id)
        if assessment is not None:
            assessment.review_status = payload.review_status
            assessment.reviewed_by_staff_id = staff.profile_id
            assessment.reviewed_at = now_utc
            assessment.review_note = payload.review_note
            assessment.updated_at = now_utc

        enqueue_report_outbox(self.db, row)
        record_local_audit_log(
            self.db,
            action=f"SCREENING_REPORT_{payload.review_status.upper()}",
            resource_type="screening_report",
            resource_id=row.id,
            staff=staff,
        )
        self.db.commit()
        self.db.refresh(row)

        try:
            auto_schedule_asha_task_for_report(self.db, row)
        except Exception as exc:  # pragma: no cover
            logger.warning("Failed to auto-schedule ASHA task for report=%s: %s", row.id, exc)
        return _to_report_out(row)

    def build_patient_health_record(
        self, patient_id: str, *, staff: StaffProfileOut
    ) -> PatientHealthRecordOut:
        patient = self.verify_patient_exists(patient_id)
        reports = self.list_patient_reports(patient.id, limit=50)

        vital_rows = list(
            self.db.scalars(
                select(VitalReading)
                .where(VitalReading.patient_id == patient.id)
                .order_by(VitalReading.measured_at.desc())
                .limit(50)
            ).all()
        )
        vitals_history: List[HealthRecordVitalItem] = []
        for vr in vital_rows:
            sec = build_vital_section(vr)
            vitals_history.append(
                HealthRecordVitalItem(
                    vital_reading_id=vr.id,
                    measured_at=ensure_utc_datetime(vr.measured_at),
                    source=vr.source,
                    device_id=vr.device_id,
                    overall_classification=sec.overall_classification,
                    heart_rate=sec.heart_rate,
                    spo2=sec.spo2,
                    temperature=sec.temperature,
                    blood_pressure=sec.blood_pressure,
                )
            )

        assessment_rows = list(
            self.db.scalars(
                select(SymptomAssessment)
                .where(SymptomAssessment.patient_id == patient.id)
                .order_by(SymptomAssessment.created_at.desc())
                .limit(50)
            ).all()
        )
        assessments: List[HealthRecordSymptomItem] = []
        for ar in assessment_rows:
            blob = json.loads(ar.symptoms_json)
            assessments.append(
                HealthRecordSymptomItem(
                    symptom_assessment_id=ar.assessment_id,
                    assessed_at=ensure_utc_datetime(ar.created_at),
                    selected_categories=blob.get("selected_categories", []),
                    duration_code=ar.duration_code,  # type: ignore[arg-type]
                    severity=ar.severity,  # type: ignore[arg-type]
                    progression=ar.progression,  # type: ignore[arg-type]
                    risk_category=ar.risk_category,  # type: ignore[arg-type]
                    review_status=ar.review_status,  # type: ignore[arg-type]
                    review_note=ar.review_note,
                )
            )

        record_local_audit_log(
            self.db,
            action="PATIENT_HEALTH_RECORD_VIEWED",
            resource_type="patient_health_record",
            resource_id=patient.id,
            staff=staff,
        )

        return PatientHealthRecordOut(
            patient=HealthRecordPatientSummary(
                patient_id=patient.id,
                patient_code=patient.patient_code,
                full_name=patient.full_name,
                age_years=patient.age_years,
                date_of_birth=patient.date_of_birth,
                gender=patient.gender,
                village_location=patient.village_location,
                preferred_language=patient.preferred_language,  # type: ignore[arg-type]
                facility_id=patient.facility_id,
                created_at=ensure_utc_datetime(patient.created_at),
            ),
            reports=reports,
            vitals_history=vitals_history,
            symptom_assessments=assessments,
            retrieved_at=datetime.now(timezone.utc),
        )
