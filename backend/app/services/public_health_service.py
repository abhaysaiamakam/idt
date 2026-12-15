from collections import Counter, defaultdict
from datetime import datetime, timedelta, timezone
import json
from typing import Any, Dict, List, Optional
import uuid

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.patient import Patient
from app.models.public_health import AshaFollowUpTask, TeleconsultQueueItem
from app.models.report import ScreeningReport
from app.models.symptom import SymptomAssessment
from app.models.vital import VitalReading
from app.schemas.public_health import (
    AshaTaskOut,
    BaselineDeltaItem,
    DoctorSoapNoteOut,
    OutbreakDashboardOut,
    TeleconsultQueueOut,
    TrafficLightTier,
    VillageClusterAlert,
    VillageSummaryRow,
)
from app.schemas.vital import ensure_utc_datetime


def risk_to_traffic_light(risk_category: str) -> tuple[TrafficLightTier, str]:
    if risk_category == "emergency_attention":
        return "RED", "Urgent Referral"
    if risk_category in ("urgent_medical_review", "insufficient_information"):
        return "YELLOW", "Visit PHC within 48 hrs"
    return "GREEN", "Normal / Routine Care"


def compute_phc_supply_readiness(categories: List[str]) -> List[str]:
    supplies: List[str] = []
    cats = set(categories)
    if "fever" in cats:
        supplies.extend(["Malaria RDT / Dengue NS1", "ORS Packets", "Paracetamol (PHC Stock)"])
    if "cough" in cats or "difficulty_breathing" in cats:
        supplies.extend(["Pulse Oximeter", "Sputum AFB / TB RDT", "Nebulizer Readiness"])
    if "vomiting" in cats or "stomach_pain" in cats:
        supplies.extend(["ORS Packets", "Zinc Tablets (PHC Stock)", "IV Fluid Readiness"])
    if "weakness" in cats or "dizziness" in cats:
        supplies.extend(["Hemoglobinometer", "Glucometer Strip", "BP Cuff"])
    if "chest_discomfort" in cats:
        supplies.extend(["ECG Machine", "Oxygen Cylinder Check", "108 Referral Readiness"])
    if not supplies:
        supplies.append("Standard PHC Vital & Screening Kit")
    # Deduplicate preserving order
    seen = set()
    return [s for s in supplies if not (s in seen or seen.add(s))]


def _compute_baseline_comparisons(
    db: Session,
    patient_id: str,
    current_vital: Optional[VitalReading],
) -> List[BaselineDeltaItem]:
    if current_vital is None:
        return []

    prev_vital = db.scalar(
        select(VitalReading)
        .where(
            VitalReading.patient_id == patient_id,
            VitalReading.id != current_vital.id,
            VitalReading.measured_at < current_vital.measured_at,
        )
        .order_by(VitalReading.measured_at.desc())
        .limit(1)
    )

    deltas: List[BaselineDeltaItem] = []
    if current_vital.temperature_celsius is not None:
        curr_t = current_vital.temperature_celsius
        if prev_vital and prev_vital.temperature_celsius is not None:
            diff = curr_t - prev_vital.temperature_celsius
            sign = "+" if diff >= 0 else ""
            deltas.append(
                BaselineDeltaItem(
                    metric="Temperature",
                    current_value=f"{curr_t:.1f}°C",
                    previous_value=f"{prev_vital.temperature_celsius:.1f}°C",
                    delta_note=f"{sign}{diff:.1f}°C vs previous visit",
                )
            )
        else:
            deltas.append(
                BaselineDeltaItem(
                    metric="Temperature",
                    current_value=f"{curr_t:.1f}°C",
                    previous_value=None,
                    delta_note="First recorded temperature",
                )
            )

    if current_vital.spo2 is not None:
        curr_s = float(current_vital.spo2)
        if prev_vital and prev_vital.spo2 is not None:
            diff_s = curr_s - float(prev_vital.spo2)
            sign = "+" if diff_s >= 0 else ""
            deltas.append(
                BaselineDeltaItem(
                    metric="SpO₂",
                    current_value=f"{curr_s:.0f}%",
                    previous_value=f"{float(prev_vital.spo2):.0f}%",
                    delta_note=f"{sign}{diff_s:.0f}% vs previous visit",
                )
            )
        else:
            deltas.append(
                BaselineDeltaItem(
                    metric="SpO₂",
                    current_value=f"{curr_s:.0f}%",
                    previous_value=None,
                    delta_note="First recorded SpO₂",
                )
            )

    if current_vital.heart_rate is not None:
        curr_h = float(current_vital.heart_rate)
        if prev_vital and prev_vital.heart_rate is not None:
            diff_h = curr_h - float(prev_vital.heart_rate)
            sign = "+" if diff_h >= 0 else ""
            deltas.append(
                BaselineDeltaItem(
                    metric="Heart Rate",
                    current_value=f"{curr_h:.0f} bpm",
                    previous_value=f"{float(prev_vital.heart_rate):.0f} bpm",
                    delta_note=f"{sign}{diff_h:.0f} bpm vs previous visit",
                )
            )
        else:
            deltas.append(
                BaselineDeltaItem(
                    metric="Heart Rate",
                    current_value=f"{curr_h:.0f} bpm",
                    previous_value=None,
                    delta_note="First recorded heart rate",
                )
            )
    return deltas


def build_doctor_soap_note(db: Session, report: ScreeningReport) -> DoctorSoapNoteOut:
    patient = db.get(Patient, report.patient_id)
    assessment = db.get(SymptomAssessment, report.symptom_assessment_id)
    vital = db.get(VitalReading, report.vital_reading_id) if report.vital_reading_id else None

    if patient is None or assessment is None:
        raise ValueError("Report references missing patient or assessment.")

    symptoms_blob: Dict[str, Any] = json.loads(assessment.symptoms_json or "{}")
    categories: List[str] = symptoms_blob.get("selected_categories", [])
    free_text: Optional[str] = symptoms_blob.get("free_text_description")
    tier, tier_label = risk_to_traffic_light(assessment.risk_category)

    cat_display = ", ".join(c.replace("_", " ").title() for c in categories)
    subjective = (
        f"{cat_display} ({assessment.duration_code.replace('_', ' ')}, "
        f"{assessment.severity.replace('_', ' ')}, {assessment.progression.replace('_', ' ')})."
    )
    if free_text:
        subjective += f" Details: {free_text[:280]}"

    if vital is not None:
        sim_flag = " [SIMULATED]" if vital.is_simulated else ""
        objective = (
            f"HR: {vital.heart_rate if vital.heart_rate is not None else 'N/A'} bpm | "
            f"SpO₂: {vital.spo2 if vital.spo2 is not None else 'N/A'}% | "
            f"Temp: {vital.temperature_celsius if vital.temperature_celsius is not None else 'N/A'}°C | "
            f"BP: Not integrated{sim_flag}"
        )
    else:
        objective = "Vital measurements not recorded in this session."

    baseline = _compute_baseline_comparisons(db, patient.id, vital)

    highlights: List[str] = []
    if vital and not vital.is_simulated:
        if vital.spo2 is not None and vital.spo2 < 94:
            highlights.append(f"Low SpO₂ ({vital.spo2}%) — screen for acute respiratory involvement.")
        if vital.temperature_celsius is not None and vital.temperature_celsius >= 38.0:
            highlights.append(f"Fever ({vital.temperature_celsius:.1f}°C) — evaluate for febrile illness.")
        if vital.heart_rate is not None and vital.heart_rate > 110:
            highlights.append(f"Tachycardia ({vital.heart_rate} bpm) — assess hydration/cardiac status.")
    elif vital and vital.is_simulated:
        highlights.append("Vitals marked SIMULATED — verify with physical PHC instruments before clinical decisions.")

    if "difficulty_breathing" in categories or "chest_discomfort" in categories:
        highlights.append("Cardiorespiratory red-flag symptom reported — prioritize immediate in-person triage.")
    if "fever" in categories and ("body_pain" in categories or "headache" in categories):
        highlights.append("Fever + body ache/headache — consider Malaria/Dengue/viral screening per PHC protocol.")
    if "cough" in categories and assessment.duration_code in ("more_than_week", "more_than_month"):
        highlights.append("Persistent cough (>1–2 weeks) — screen for TB / chronic respiratory illness per NHM.")
    if not highlights:
        highlights.append(f"Preliminary triage tier: {tier} ({tier_label}). Non-diagnostic screening brief.")

    supplies = compute_phc_supply_readiness(categories)
    queued = (
        db.scalar(select(TeleconsultQueueItem).where(TeleconsultQueueItem.report_id == report.id))
        is not None
    )

    # Compact offline QR payload (strictly omits mobile number)
    qr_dict = {
        "v": 1,
        "code": patient.patient_code,
        "rpt": report.report_code,
        "age": patient.age_years,
        "sex": patient.gender,
        "vlg": patient.village_location,
        "tier": tier,
        "sx": categories[:4],
        "dur": assessment.duration_code,
        "hr": vital.heart_rate if vital else None,
        "spo2": vital.spo2 if vital else None,
        "temp": vital.temperature_celsius if vital else None,
        "sim": bool(vital.is_simulated) if vital else False,
    }

    return DoctorSoapNoteOut(
        report_id=report.id,
        report_code=report.report_code,
        patient_code=patient.patient_code,
        patient_name=patient.full_name,
        age_years=patient.age_years,
        gender=patient.gender,
        village_location=patient.village_location,
        traffic_light=tier,
        traffic_light_label=tier_label,
        subjective=subjective,
        objective_vitals=objective,
        baseline_comparisons=baseline,
        preliminary_clinical_highlights=highlights,
        plan_and_referral=assessment.recommended_next_step,
        phc_supply_readiness=supplies,
        offline_qr_payload=json.dumps(qr_dict, ensure_ascii=False, separators=(",", ":")),
        teleconsult_queued=queued,
        generated_at=ensure_utc_datetime(report.created_at),
    )


def auto_schedule_asha_task_for_report(db: Session, report: ScreeningReport) -> Optional[AshaFollowUpTask]:
    """Automatically schedule a 24h (RED) or 3-day (YELLOW) follow-up reminder for ASHA workers."""
    tier, _ = risk_to_traffic_light(report.preliminary_classification)
    if tier == "GREEN":
        return None

    existing = db.scalar(select(AshaFollowUpTask).where(AshaFollowUpTask.report_id == report.id))
    if existing is not None:
        return existing

    patient = db.get(Patient, report.patient_id)
    assessment = db.get(SymptomAssessment, report.symptom_assessment_id)
    if patient is None or assessment is None:
        return None

    symptoms_blob: Dict[str, Any] = json.loads(assessment.symptoms_json or "{}")
    supplies = compute_phc_supply_readiness(symptoms_blob.get("selected_categories", []))
    now_utc = datetime.now(timezone.utc)
    due_at = now_utc + (timedelta(hours=24) if tier == "RED" else timedelta(days=3))

    task = AshaFollowUpTask(
        id=str(uuid.uuid4()),
        patient_id=patient.id,
        patient_code=patient.patient_code,
        patient_name=patient.full_name,
        village_location=patient.village_location,
        report_id=report.id,
        risk_tier=tier,
        due_at=due_at,
        status="pending",
        supply_checklist_json=json.dumps(supplies, ensure_ascii=False),
        notes=f"Auto-scheduled {tier} follow-up ({'24h urgent check' if tier == 'RED' else '3-day PHC visit check'}).",
        created_at=now_utc,
    )
    db.add(task)
    db.commit()
    db.refresh(task)
    return task


def to_asha_task_out(row: AshaFollowUpTask) -> AshaTaskOut:
    now_utc = datetime.now(timezone.utc)
    due = ensure_utc_datetime(row.due_at)
    return AshaTaskOut(
        task_id=row.id,
        patient_id=row.patient_id,
        patient_code=row.patient_code,
        patient_name=row.patient_name,
        village_location=row.village_location,
        report_id=row.report_id,
        risk_tier=row.risk_tier,  # type: ignore[arg-type]
        due_at=due,
        is_overdue=row.status == "pending" and due < now_utc,
        status=row.status,  # type: ignore[arg-type]
        supply_checklist=json.loads(row.supply_checklist_json or "[]"),
        notes=row.notes,
        created_at=ensure_utc_datetime(row.created_at),
        completed_at=ensure_utc_datetime(row.completed_at) if row.completed_at else None,
    )


def queue_teleconsult(db: Session, report: ScreeningReport) -> TeleconsultQueueOut:
    existing = db.scalar(
        select(TeleconsultQueueItem).where(TeleconsultQueueItem.report_id == report.id)
    )
    soap = build_doctor_soap_note(db, report)
    if existing is not None:
        soap.teleconsult_queued = True
        return TeleconsultQueueOut(
            queue_id=existing.id,
            patient_id=existing.patient_id,
            patient_code=existing.patient_code,
            patient_name=existing.patient_name,
            village_location=existing.village_location,
            report_id=existing.report_id,
            risk_tier=existing.risk_tier,  # type: ignore[arg-type]
            status=existing.status,  # type: ignore[arg-type]
            soap_note=soap,
            created_at=ensure_utc_datetime(existing.created_at),
        )

    item = TeleconsultQueueItem(
        id=str(uuid.uuid4()),
        patient_id=report.patient_id,
        patient_code=soap.patient_code,
        patient_name=soap.patient_name,
        village_location=soap.village_location,
        report_id=report.id,
        risk_tier=soap.traffic_light,
        soap_summary_json=soap.model_dump_json(),
        status="queued",
        created_at=datetime.now(timezone.utc),
    )
    db.add(item)
    db.commit()
    db.refresh(item)
    soap.teleconsult_queued = True
    return TeleconsultQueueOut(
        queue_id=item.id,
        patient_id=item.patient_id,
        patient_code=item.patient_code,
        patient_name=item.patient_name,
        village_location=item.village_location,
        report_id=item.report_id,
        risk_tier=item.risk_tier,  # type: ignore[arg-type]
        status=item.status,  # type: ignore[arg-type]
        soap_note=soap,
        created_at=ensure_utc_datetime(item.created_at),
    )


def detect_village_outbreak_clusters(
    db: Session, *, window_hours: int = 48, min_cluster_count: int = 3
) -> OutbreakDashboardOut:
    cutoff = datetime.now(timezone.utc) - timedelta(hours=window_hours)
    rows = db.execute(
        select(SymptomAssessment, Patient)
        .join(Patient, SymptomAssessment.patient_id == Patient.id)
        .where(SymptomAssessment.created_at >= cutoff)
    ).all()

    village_stats: Dict[str, Dict[str, Any]] = defaultdict(
        lambda: {"total": 0, "red": 0, "yellow": 0, "green": 0, "symptoms": Counter()}
    )
    cluster_buckets: Dict[tuple[str, str], int] = defaultdict(int)

    for assessment, patient in rows:
        vlg = (patient.village_location or "Unknown").strip()
        blob = json.loads(assessment.symptoms_json or "{}")
        cats: List[str] = blob.get("selected_categories", [])
        cat_set = set(cats)

        st = village_stats[vlg]
        st["total"] += 1
        tier, _ = risk_to_traffic_light(assessment.risk_category)
        if tier == "RED":
            st["red"] += 1
        elif tier == "YELLOW":
            st["yellow"] += 1
        else:
            st["green"] += 1
        for c in cats:
            st["symptoms"][c] += 1

        if "fever" in cat_set and ("body_pain" in cat_set or "headache" in cat_set):
            cluster_buckets[(vlg, "Febrile / Possible Dengue-Viral Cluster")] += 1
        elif "vomiting" in cat_set or "stomach_pain" in cat_set:
            cluster_buckets[(vlg, "Acute Gastroenteritis / Waterborne Cluster")] += 1
        elif "cough" in cat_set and ("fever" in cat_set or "difficulty_breathing" in cat_set):
            cluster_buckets[(vlg, "Respiratory / ARI Cluster")] += 1

    alerts: List[VillageClusterAlert] = []
    for (vlg, cname), count in sorted(cluster_buckets.items(), key=lambda x: -x[1]):
        if count >= min_cluster_count:
            sev = "CRITICAL" if count >= 5 else ("ALERT" if count >= 4 else "WATCH")
            top_sx = [k for k, _ in village_stats[vlg]["symptoms"].most_common(3)]
            alerts.append(
                VillageClusterAlert(
                    village_location=vlg,
                    cluster_name=cname,
                    case_count=count,
                    window_hours=window_hours,
                    severity=sev,  # type: ignore[arg-type]
                    matching_symptoms=top_sx,
                    summary=f"{count} patients from {vlg} reported matching symptoms within {window_hours}h.",
                )
            )

    breakdown: List[VillageSummaryRow] = []
    for vlg, st in sorted(village_stats.items(), key=lambda x: -x[1]["total"]):
        breakdown.append(
            VillageSummaryRow(
                village_location=vlg,
                total_screenings=st["total"],
                red_count=st["red"],
                yellow_count=st["yellow"],
                green_count=st["green"],
                top_symptoms=[k for k, _ in st["symptoms"].most_common(3)],
            )
        )

    return OutbreakDashboardOut(
        window_hours=window_hours,
        cluster_alerts=alerts,
        village_breakdown=breakdown,
    )
