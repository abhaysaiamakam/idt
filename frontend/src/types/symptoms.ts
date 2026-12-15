import { LanguageCode } from './kiosk';

export type SymptomCategoryCode =
  | 'fever'
  | 'cough'
  | 'difficulty_breathing'
  | 'headache'
  | 'chest_discomfort'
  | 'stomach_pain'
  | 'vomiting'
  | 'dizziness'
  | 'weakness'
  | 'body_pain'
  | 'other';

export type DurationCode =
  | 'today'
  | '1_2_days'
  | '3_7_days'
  | 'more_than_week'
  | 'more_than_month'
  | 'not_sure';

export type SeverityCode =
  | 'mild'
  | 'moderate'
  | 'severe'
  | 'very_severe'
  | 'not_sure';

export type ProgressionCode =
  | 'getting_better'
  | 'staying_same'
  | 'getting_worse'
  | 'comes_and_goes'
  | 'not_sure';

export type FollowUpQuestionKey =
  | 'has_difficulty_breathing'
  | 'has_chest_discomfort'
  | 'lost_consciousness'
  | 'repeated_vomiting'
  | 'severe_weakness';

export type FollowUpAnswer = 'yes' | 'no' | 'not_sure';

export type RiskCategory =
  | 'emergency_attention'
  | 'urgent_medical_review'
  | 'routine_medical_review'
  | 'insufficient_information';

export type AIProcessingStatusCode =
  | 'not_requested'
  | 'offline_skipped'
  | 'api_key_missing'
  | 'completed'
  | 'timeout'
  | 'unavailable'
  | 'rate_limited'
  | 'auth_failed'
  | 'invalid_output';

export type ReviewStatus =
  | 'pending_review'
  | 'reviewed'
  | 'referred'
  | 'follow_up_required';

export interface SymptomAssessInput {
  patient_id: string;
  preferred_language: LanguageCode;
  selected_categories: SymptomCategoryCode[];
  free_text_description: string | null;
  duration_code: DurationCode;
  severity: SeverityCode;
  progression: ProgressionCode;
  additional_answers: Partial<Record<FollowUpQuestionKey, FollowUpAnswer>>;
  offline_mode: boolean;
  request_ai_extraction: boolean;
  submission_key: string;
}

export interface GeminiExtractionOutput {
  mapped_categories: SymptomCategoryCode[];
  missing_information: string[];
  plain_language_summary: string;
}

export interface ClinicalRuleGovernance {
  rule_id: string;
  source_reference: string;
  version: string;
  review_status: 'pending_clinician_review' | 'clinician_approved';
  review_date: string | null;
  clinician_approved: boolean;
  validation_status: 'NOT_CLINICALLY_VALIDATED' | 'CLINICALLY_VALIDATED';
  rationale: string;
}

export interface HealthIndicatorItem {
  metric: 'heart_rate' | 'spo2' | 'temperature' | 'blood_pressure';
  label: string;
  value_display: string;
  status: 'normal' | 'elevated' | 'low' | 'critical' | 'unavailable';
  threshold_note: string;
  is_simulated: boolean;
}

export interface CareGuidancePlan {
  patient_health_summary: string;
  health_indicators: HealthIndicatorItem[];
  risk_and_urgency_label: string;
  immediate_recommendations: string[];
  nutrition_and_hydration: string[];
  wellness_and_precautions: string[];
  warning_signs: string[];
  referral_guidance: string;
  follow_up_plan: string;
  questions_for_doctor: string[];
  spoken_summary: string;
  guidance_source: 'ollama_rag' | 'clinical_kb_fallback';
  model_used: string | null;
}

export interface DynamicFollowUpQuestion {
  question_id: string;
  question_text: string;
  target_slot: string;
  answer_type: 'options' | 'number' | 'text';
  quick_options: string[];
  option_keys?: string[];
  unit?: string | null;
  depends_on?: Record<string, string> | null;
}

export interface SymptomInterpretInput {
  text: string;
  preferred_language: LanguageCode;
  already_collected_categories?: SymptomCategoryCode[];
  already_collected_duration?: DurationCode | null;
  already_collected_severity?: SeverityCode | null;
  already_collected_progression?: ProgressionCode | null;
  asked_question_ids?: string[];
  offline_mode?: boolean;
}

export interface SymptomInterpretResult {
  detected_categories: SymptomCategoryCode[];
  detected_duration: DurationCode | null;
  detected_severity: SeverityCode | null;
  detected_progression: ProgressionCode | null;
  follow_up_questions: DynamicFollowUpQuestion[];
  empathetic_ack: string;
  source: 'ollama_nlu' | 'local_nlu_fallback';
}

export interface VitalContextSnapshot {
  has_measurements: boolean;
  measured_at: string | null;
  source: string | null;
  is_simulated: boolean;
  used_for_clinical_risk: boolean;
  heart_rate_bpm: number | null;
  spo2_percent: number | null;
  temperature_celsius: number | null;
  blood_pressure_status: string;
  notice: string;
}

export interface SymptomAssessmentOut {
  assessment_id: string;
  patient_id: string;
  facility_id: string | null;
  preferred_language: LanguageCode;
  selected_categories: SymptomCategoryCode[];
  free_text_provided: boolean;
  free_text_description: string | null;
  duration_code: DurationCode;
  severity: SeverityCode;
  progression: ProgressionCode;
  additional_answers: Partial<Record<FollowUpQuestionKey, FollowUpAnswer>>;
  risk_category: RiskCategory;
  risk_rule_ids: string[];
  triggered_rules: ClinicalRuleGovernance[];
  rule_set_version: string;
  rule_validation_status: 'NOT_CLINICALLY_VALIDATED' | 'CLINICALLY_VALIDATED';
  is_demonstration_only: boolean;
  recommended_next_step: string;
  assessment_summary: string;
  disclaimer: string;
  important_limitations: string[];
  ai_assisted: boolean;
  ai_status: AIProcessingStatusCode;
  ai_extracted: GeminiExtractionOutput | null;
  care_guidance_plan?: CareGuidancePlan | null;
  offline_completed: boolean;
  is_simulated_context: boolean;
  vital_context: VitalContextSnapshot;
  review_status: ReviewStatus;
  reviewed_by_staff_id: string | null;
  reviewed_at: string | null;
  review_note: string | null;
  created_at: string;
  updated_at: string;
}

export interface SymptomStatusOut {
  local_engine_available: boolean;
  gemini_configured: boolean;
  gemini_model: string;
  ollama_available?: boolean;
  ollama_model?: string;
  rule_set_version: string;
  rule_validation_status: 'NOT_CLINICALLY_VALIDATED' | 'CLINICALLY_VALIDATED';
  clinician_approved: boolean;
}
