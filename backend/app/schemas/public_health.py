from datetime import datetime
from typing import List, Literal, Optional

from pydantic import BaseModel, Field

TrafficLightTier = Literal["GREEN", "YELLOW", "RED"]


class BaselineDeltaItem(BaseModel):
    metric: str
    current_value: str
    previous_value: Optional[str] = None
    delta_note: str


class DoctorSoapNoteOut(BaseModel):
    report_id: str
    report_code: str
    patient_code: str
    patient_name: str
    age_years: Optional[int] = None
    gender: str
    village_location: str
    traffic_light: TrafficLightTier
    traffic_light_label: str
    subjective: str
    objective_vitals: str
    baseline_comparisons: List[BaselineDeltaItem] = Field(default_factory=list)
    preliminary_clinical_highlights: List[str] = Field(default_factory=list)
    plan_and_referral: str
    phc_supply_readiness: List[str] = Field(default_factory=list)
    offline_qr_payload: str
    teleconsult_queued: bool = False
    generated_at: datetime


class DoctorSoapEnvelope(BaseModel):
    status: Literal["success"] = "success"
    data: DoctorSoapNoteOut


class AshaTaskOut(BaseModel):
    task_id: str
    patient_id: str
    patient_code: str
    patient_name: str
    village_location: str
    report_id: str
    risk_tier: TrafficLightTier
    due_at: datetime
    is_overdue: bool
    status: Literal["pending", "completed"]
    supply_checklist: List[str] = Field(default_factory=list)
    notes: Optional[str] = None
    created_at: datetime
    completed_at: Optional[datetime] = None


class AshaTaskListEnvelope(BaseModel):
    status: Literal["success"] = "success"
    data: List[AshaTaskOut]


class AshaTaskEnvelope(BaseModel):
    status: Literal["success"] = "success"
    data: AshaTaskOut


class TeleconsultQueueOut(BaseModel):
    queue_id: str
    patient_id: str
    patient_code: str
    patient_name: str
    village_location: str
    report_id: str
    risk_tier: TrafficLightTier
    status: Literal["queued", "in_progress", "completed"]
    soap_note: DoctorSoapNoteOut
    created_at: datetime


class TeleconsultEnvelope(BaseModel):
    status: Literal["success"] = "success"
    data: TeleconsultQueueOut


class TeleconsultListEnvelope(BaseModel):
    status: Literal["success"] = "success"
    data: List[TeleconsultQueueOut]


class VillageClusterAlert(BaseModel):
    village_location: str
    cluster_name: str
    case_count: int
    window_hours: int
    severity: Literal["WATCH", "ALERT", "CRITICAL"]
    matching_symptoms: List[str] = Field(default_factory=list)
    summary: str


class VillageSummaryRow(BaseModel):
    village_location: str
    total_screenings: int
    red_count: int
    yellow_count: int
    green_count: int
    top_symptoms: List[str] = Field(default_factory=list)


class OutbreakDashboardOut(BaseModel):
    window_hours: int
    cluster_alerts: List[VillageClusterAlert] = Field(default_factory=list)
    village_breakdown: List[VillageSummaryRow] = Field(default_factory=list)


class OutbreakDashboardEnvelope(BaseModel):
    status: Literal["success"] = "success"
    data: OutbreakDashboardOut
