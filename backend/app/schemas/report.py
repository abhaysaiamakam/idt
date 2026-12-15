from datetime import datetime
from typing import Dict, List, Literal, Optional
import uuid

from pydantic import BaseModel, ConfigDict, Field, field_validator

from app.schemas.symptom import (
    AIProcessingStatus,
    CareGuidancePlan,
    ClinicalRuleGovernance,
    DurationCode,
    FollowUpAnswer,
    FollowUpQuestionKey,
    ProgressionCode,
    ReviewStatus,
    RiskCategory,
    SeverityCode,
    SymptomCategoryCode,
)

MeasurementClassification = Literal["REAL", "SIMULATED", "UNAVAILABLE", "INVALID"]
ReportStatus = Literal["completed", "completed_partial_vitals"]

REPORT_MEDICAL_DISCLAIMER = (
    "This report provides preliminary screening information only. "
    "It is not a medical diagnosis or a substitute for consultation with a qualified healthcare professional."
)

UNREVIEWED_STAFF_NOTICE = "Not yet reviewed by a healthcare professional."


class ReportGenerateRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    patient_id: str
    symptom_assessment_id: Optional[str] = None
    vital_reading_id: Optional[str] = None
    screening_session_id: Optional[str] = None
    submission_key: Optional[str] = Field(default=None, max_length=64)
    voice_confirmed_used: bool = False

    @field_validator("patient_id")
    @classmethod
    def validate_patient_uuid(cls, value: str) -> str:
        return str(uuid.UUID(value.strip()))

    @field_validator("symptom_assessment_id", "vital_reading_id", "screening_session_id")
    @classmethod
    def validate_optional_uuid(cls, value: Optional[str]) -> Optional[str]:
        if value is None or not value.strip():
            return None
        return str(uuid.UUID(value.strip()))

    @field_validator("submission_key")
    @classmethod
    def clean_submission_key(cls, value: Optional[str]) -> Optional[str]:
        if value is None:
            return None
        stripped = value.strip()
        return stripped or None


class ReportPatientInfo(BaseModel):
    patient_id: str
    patient_code: str
    full_name: str
    age_years: Optional[int] = None
    date_of_birth: Optional[str] = None
    gender: str
    village_location: str
    preferred_language: Literal["en", "kn", "hi"]
    screening_date: str
    screening_time: str


class ReportVitalMetric(BaseModel):
    metric_name: Literal["heart_rate", "spo2", "temperature"]
    value: Optional[float] = None
    unit: str
    measured_at: Optional[datetime] = None
    source: Optional[str] = None
    device_id: Optional[str] = None
    raw_status: str
    classification: MeasurementClassification
    classification_note: str


class ReportBloodPressureMetric(BaseModel):
    systolic: Optional[int] = None
    diastolic: Optional[int] = None
    unit: str = "mmHg"
    measured_at: Optional[datetime] = None
    source: Optional[str] = None
    device_id: Optional[str] = None
    raw_status: str
    classification: MeasurementClassification
    classification_note: str


class ReportVitalSection(BaseModel):
    has_any_measurements: bool
    vital_reading_id: Optional[str] = None
    measured_at: Optional[datetime] = None
    source: Optional[str] = None
    device_id: Optional[str] = None
    overall_classification: MeasurementClassification
    heart_rate: ReportVitalMetric
    spo2: ReportVitalMetric
    temperature: ReportVitalMetric
    blood_pressure: ReportBloodPressureMetric
    incomplete_notice: Optional[str] = None


class ReportSymptomSection(BaseModel):
    symptom_assessment_id: str
    assessed_at: datetime
    selected_categories: List[SymptomCategoryCode]
    free_text_description: Optional[str] = None
    duration_code: DurationCode
    severity: SeverityCode
    progression: ProgressionCode
    additional_answers: Dict[FollowUpQuestionKey, FollowUpAnswer]
    voice_confirmed_used: bool
    ai_assisted: bool
    ai_status: AIProcessingStatus


class ReportClassificationSection(BaseModel):
    preliminary_classification: RiskCategory
    explanation: str
    triggered_rules: List[ClinicalRuleGovernance]
    recommended_next_step: str
    important_limitations: List[str]
    rule_set_version: str
    rule_validation_status: Literal["NOT_CLINICALLY_VALIDATED", "CLINICALLY_VALIDATED"]
    disclaimer: str = REPORT_MEDICAL_DISCLAIMER
    care_guidance_plan: Optional[CareGuidancePlan] = None


class ReportReviewSection(BaseModel):
    review_status: ReviewStatus
    reviewed_by_staff_id: Optional[str] = None
    reviewed_by_name: Optional[str] = None
    reviewed_at: Optional[datetime] = None
    review_note: Optional[str] = None
    follow_up_recommendation: Optional[str] = None
    unreviewed_notice: Optional[str] = None


class ScreeningReportOut(BaseModel):
    report_id: str
    report_code: str
    patient_id: str
    screening_session_id: str
    facility_id: Optional[str] = None
    report_status: ReportStatus
    snapshot_version: str
    generated_at: datetime
    sync_status: str

    patient_info: ReportPatientInfo
    vital_measurements: ReportVitalSection
    symptom_summary: ReportSymptomSection
    preliminary_result: ReportClassificationSection
    healthcare_review: ReportReviewSection
    incomplete_sections: List[str]

    session_access_token: Optional[str] = None
    created_at: datetime
    updated_at: datetime


class ScreeningReportEnvelope(BaseModel):
    status: Literal["success"] = "success"
    data: ScreeningReportOut


class ScreeningReportListEnvelope(BaseModel):
    status: Literal["success"] = "success"
    data: List[ScreeningReportOut]


class ReportReviewRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    review_status: ReviewStatus
    review_note: Optional[str] = Field(default=None, max_length=1000)
    follow_up_recommendation: Optional[str] = Field(default=None, max_length=1000)

    @field_validator("review_note", "follow_up_recommendation")
    @classmethod
    def clean_optional_text(cls, value: Optional[str]) -> Optional[str]:
        if value is None:
            return None
        stripped = value.strip()
        return stripped or None


class HealthRecordPatientSummary(BaseModel):
    patient_id: str
    patient_code: str
    full_name: str
    age_years: Optional[int] = None
    date_of_birth: Optional[str] = None
    gender: str
    village_location: str
    preferred_language: Literal["en", "kn", "hi"]
    facility_id: Optional[str] = None
    created_at: datetime


class HealthRecordVitalItem(BaseModel):
    vital_reading_id: str
    measured_at: datetime
    source: str
    device_id: str
    overall_classification: MeasurementClassification
    heart_rate: ReportVitalMetric
    spo2: ReportVitalMetric
    temperature: ReportVitalMetric
    blood_pressure: ReportBloodPressureMetric


class HealthRecordSymptomItem(BaseModel):
    symptom_assessment_id: str
    assessed_at: datetime
    selected_categories: List[SymptomCategoryCode]
    duration_code: DurationCode
    severity: SeverityCode
    progression: ProgressionCode
    risk_category: RiskCategory
    review_status: ReviewStatus
    review_note: Optional[str] = None


class PatientHealthRecordOut(BaseModel):
    patient: HealthRecordPatientSummary
    reports: List[ScreeningReportOut]
    vitals_history: List[HealthRecordVitalItem]
    symptom_assessments: List[HealthRecordSymptomItem]
    retrieved_at: datetime


class PatientHealthRecordEnvelope(BaseModel):
    status: Literal["success"] = "success"
    data: PatientHealthRecordOut
