from datetime import datetime
from typing import Dict, List, Literal, Optional
import uuid

from pydantic import BaseModel, ConfigDict, Field, field_validator

SymptomCategoryCode = Literal[
    "fever",
    "cough",
    "difficulty_breathing",
    "headache",
    "chest_discomfort",
    "stomach_pain",
    "vomiting",
    "dizziness",
    "weakness",
    "body_pain",
    "other",
]

DurationCode = Literal[
    "today",
    "1_2_days",
    "3_7_days",
    "more_than_week",
    "more_than_month",
    "not_sure",
]

SeverityCode = Literal[
    "mild",
    "moderate",
    "severe",
    "very_severe",
    "not_sure",
]

ProgressionCode = Literal[
    "getting_better",
    "staying_same",
    "getting_worse",
    "comes_and_goes",
    "not_sure",
]

FollowUpQuestionKey = Literal[
    "has_difficulty_breathing",
    "has_chest_discomfort",
    "lost_consciousness",
    "repeated_vomiting",
    "severe_weakness",
]

FollowUpAnswer = Literal["yes", "no", "not_sure"]

RiskCategory = Literal[
    "emergency_attention",
    "urgent_medical_review",
    "routine_medical_review",
    "insufficient_information",
]

AIProcessingStatus = Literal[
    "not_requested",
    "offline_skipped",
    "api_key_missing",
    "completed",
    "timeout",
    "unavailable",
    "rate_limited",
    "auth_failed",
    "invalid_output",
]

ReviewStatus = Literal[
    "pending_review",
    "reviewed",
    "referred",
    "follow_up_required",
]


class SymptomAssessRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    patient_id: str
    preferred_language: Literal["en", "kn", "hi"] = "en"
    selected_categories: List[SymptomCategoryCode] = Field(min_length=1, max_length=11)
    free_text_description: Optional[str] = Field(default=None, max_length=1000)
    duration_code: DurationCode
    severity: SeverityCode
    progression: ProgressionCode
    additional_answers: Dict[FollowUpQuestionKey, FollowUpAnswer] = Field(default_factory=dict)
    offline_mode: bool = False
    request_ai_extraction: bool = True
    submission_key: Optional[str] = Field(default=None, max_length=64)

    @field_validator("patient_id")
    @classmethod
    def validate_patient_uuid(cls, value: str) -> str:
        return str(uuid.UUID(value.strip()))

    @field_validator("selected_categories")
    @classmethod
    def deduplicate_categories(
        cls, value: List[SymptomCategoryCode]
    ) -> List[SymptomCategoryCode]:
        seen = set()
        deduped: List[SymptomCategoryCode] = []
        for item in value:
            if item not in seen:
                seen.add(item)
                deduped.append(item)
        return deduped

    @field_validator("free_text_description")
    @classmethod
    def clean_description(cls, value: Optional[str]) -> Optional[str]:
        if value is None:
            return None
        stripped = " ".join(value.strip().split())
        return stripped or None

    @field_validator("submission_key")
    @classmethod
    def clean_submission_key(cls, value: Optional[str]) -> Optional[str]:
        if value is None:
            return None
        stripped = value.strip()
        return stripped or None


class GeminiExtractionOutput(BaseModel):
    """Strict structured JSON schema enforced for optional Gemini symptom extraction."""

    model_config = ConfigDict(extra="forbid")

    mapped_categories: List[SymptomCategoryCode] = Field(default_factory=list, max_length=11)
    missing_information: List[str] = Field(default_factory=list, max_length=6)
    plain_language_summary: str = Field(min_length=1, max_length=500)


class GeminiProcessingResult(BaseModel):
    ai_assisted: bool
    ai_status: AIProcessingStatus
    model_used: Optional[str] = None
    extracted: Optional[GeminiExtractionOutput] = None
    status_detail: str


class ClinicalRuleGovernance(BaseModel):
    rule_id: str
    source_reference: str
    version: str
    review_status: Literal["pending_clinician_review", "clinician_approved"]
    review_date: Optional[str] = None
    clinician_approved: bool
    validation_status: Literal["NOT_CLINICALLY_VALIDATED", "CLINICALLY_VALIDATED"]
    rationale: str


class VitalContextSnapshot(BaseModel):
    has_measurements: bool
    measured_at: Optional[datetime] = None
    source: Optional[str] = None
    is_simulated: bool = False
    used_for_clinical_risk: bool = False
    heart_rate_bpm: Optional[float] = None
    spo2_percent: Optional[float] = None
    temperature_celsius: Optional[float] = None
    blood_pressure_status: str = "not_available"
    notice: str


class HealthIndicatorItem(BaseModel):
    metric: Literal["heart_rate", "spo2", "temperature", "blood_pressure"]
    label: str
    value_display: str
    status: Literal["normal", "elevated", "low", "critical", "unavailable"]
    threshold_note: str
    is_simulated: bool = False


class CareGuidancePlan(BaseModel):
    patient_health_summary: str
    health_indicators: List[HealthIndicatorItem] = Field(default_factory=list)
    risk_and_urgency_label: str
    immediate_recommendations: List[str] = Field(default_factory=list)
    nutrition_and_hydration: List[str] = Field(default_factory=list)
    wellness_and_precautions: List[str] = Field(default_factory=list)
    warning_signs: List[str] = Field(default_factory=list)
    referral_guidance: str
    follow_up_plan: str
    questions_for_doctor: List[str] = Field(default_factory=list)
    spoken_summary: str
    guidance_source: Literal["ollama_rag", "clinical_kb_fallback"]
    model_used: Optional[str] = None


class DynamicFollowUpQuestion(BaseModel):
    question_id: str
    question_text: str
    target_slot: str
    answer_type: Literal["options", "number", "text"] = "options"
    quick_options: List[str] = Field(default_factory=list)
    option_keys: List[str] = Field(default_factory=list)
    unit: Optional[str] = None
    depends_on: Optional[Dict[str, str]] = None


class SymptomInterpretRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    text: str = Field(min_length=1, max_length=1000)
    preferred_language: Literal["en", "kn", "hi"] = "en"
    already_collected_categories: List[SymptomCategoryCode] = Field(default_factory=list)
    already_collected_duration: Optional[DurationCode] = None
    already_collected_severity: Optional[SeverityCode] = None
    already_collected_progression: Optional[ProgressionCode] = None
    asked_question_ids: List[str] = Field(default_factory=list)
    offline_mode: bool = False


class SymptomInterpretOut(BaseModel):
    detected_categories: List[SymptomCategoryCode] = Field(default_factory=list)
    detected_duration: Optional[DurationCode] = None
    detected_severity: Optional[SeverityCode] = None
    detected_progression: Optional[ProgressionCode] = None
    follow_up_questions: List[DynamicFollowUpQuestion] = Field(default_factory=list)
    empathetic_ack: str
    source: Literal["ollama_nlu", "local_nlu_fallback"]


class SymptomInterpretEnvelope(BaseModel):
    status: Literal["success"] = "success"
    data: SymptomInterpretOut


class SymptomAssessmentOut(BaseModel):
    assessment_id: str
    patient_id: str
    facility_id: Optional[str] = None
    preferred_language: Literal["en", "kn", "hi"]
    selected_categories: List[SymptomCategoryCode]
    free_text_provided: bool
    free_text_description: Optional[str] = None
    duration_code: DurationCode
    severity: SeverityCode
    progression: ProgressionCode
    additional_answers: Dict[FollowUpQuestionKey, FollowUpAnswer]

    risk_category: RiskCategory
    risk_rule_ids: List[str]
    triggered_rules: List[ClinicalRuleGovernance]
    rule_set_version: str
    rule_validation_status: Literal["NOT_CLINICALLY_VALIDATED", "CLINICALLY_VALIDATED"]
    is_demonstration_only: bool
    recommended_next_step: str
    assessment_summary: str
    disclaimer: str
    important_limitations: List[str]

    ai_assisted: bool
    ai_status: AIProcessingStatus
    ai_extracted: Optional[GeminiExtractionOutput] = None
    care_guidance_plan: Optional[CareGuidancePlan] = None

    offline_completed: bool
    is_simulated_context: bool
    vital_context: VitalContextSnapshot

    review_status: ReviewStatus
    reviewed_by_staff_id: Optional[str] = None
    reviewed_at: Optional[datetime] = None
    review_note: Optional[str] = None

    created_at: datetime
    updated_at: datetime


class SymptomAssessmentEnvelope(BaseModel):
    status: Literal["success"] = "success"
    data: SymptomAssessmentOut


class SymptomAssessmentListEnvelope(BaseModel):
    status: Literal["success"] = "success"
    data: List[SymptomAssessmentOut]


class SymptomReviewRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")

    review_status: ReviewStatus
    review_note: Optional[str] = Field(default=None, max_length=1000)

    @field_validator("review_note")
    @classmethod
    def clean_note(cls, value: Optional[str]) -> Optional[str]:
        if value is None:
            return None
        stripped = value.strip()
        return stripped or None


class SymptomStatusOut(BaseModel):
    local_engine_available: bool = True
    gemini_configured: bool
    gemini_model: str
    ollama_available: bool = False
    ollama_model: str = ""
    rule_set_version: str
    rule_validation_status: Literal["NOT_CLINICALLY_VALIDATED", "CLINICALLY_VALIDATED"]
    clinician_approved: bool


class SymptomStatusEnvelope(BaseModel):
    status: Literal["success"] = "success"
    data: SymptomStatusOut
