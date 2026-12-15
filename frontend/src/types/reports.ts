import { LanguageCode } from './kiosk';
import {
  AIProcessingStatusCode,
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
} from './symptoms';

export type MeasurementClassification = 'REAL' | 'SIMULATED' | 'UNAVAILABLE' | 'INVALID';
export type ReportStatus = 'completed' | 'completed_partial_vitals';

export interface ReportGenerateInput {
  patient_id: string;
  symptom_assessment_id?: string | null;
  vital_reading_id?: string | null;
  screening_session_id?: string | null;
  submission_key?: string | null;
  voice_confirmed_used?: boolean;
}

export interface ReportPatientInfo {
  patient_id: string;
  patient_code: string;
  full_name: string;
  age_years: number | null;
  date_of_birth: string | null;
  gender: string;
  village_location: string;
  preferred_language: LanguageCode;
  screening_date: string;
  screening_time: string;
}

export interface ReportVitalMetric {
  metric_name: 'heart_rate' | 'spo2' | 'temperature';
  value: number | null;
  unit: string;
  measured_at: string | null;
  source: string | null;
  device_id: string | null;
  raw_status: string;
  classification: MeasurementClassification;
  classification_note: string;
}

export interface ReportBloodPressureMetric {
  systolic: number | null;
  diastolic: number | null;
  unit: string;
  measured_at: string | null;
  source: string | null;
  device_id: string | null;
  raw_status: string;
  classification: MeasurementClassification;
  classification_note: string;
}

export interface ReportVitalSection {
  has_any_measurements: boolean;
  vital_reading_id: string | null;
  measured_at: string | null;
  source: string | null;
  device_id: string | null;
  overall_classification: MeasurementClassification;
  heart_rate: ReportVitalMetric;
  spo2: ReportVitalMetric;
  temperature: ReportVitalMetric;
  blood_pressure: ReportBloodPressureMetric;
  incomplete_notice: string | null;
}

export interface ReportSymptomSection {
  symptom_assessment_id: string;
  assessed_at: string;
  selected_categories: SymptomCategoryCode[];
  free_text_description: string | null;
  duration_code: DurationCode;
  severity: SeverityCode;
  progression: ProgressionCode;
  additional_answers: Partial<Record<FollowUpQuestionKey, FollowUpAnswer>>;
  voice_confirmed_used: boolean;
  ai_assisted: boolean;
  ai_status: AIProcessingStatusCode;
}

export interface ReportClassificationSection {
  preliminary_classification: RiskCategory;
  explanation: string;
  triggered_rules: ClinicalRuleGovernance[];
  recommended_next_step: string;
  important_limitations: string[];
  rule_set_version: string;
  rule_validation_status: 'NOT_CLINICALLY_VALIDATED' | 'CLINICALLY_VALIDATED';
  disclaimer: string;
  care_guidance_plan?: CareGuidancePlan | null;
}

export interface ReportReviewSection {
  review_status: ReviewStatus;
  reviewed_by_staff_id: string | null;
  reviewed_by_name: string | null;
  reviewed_at: string | null;
  review_note: string | null;
  follow_up_recommendation: string | null;
  unreviewed_notice: string | null;
}

export interface ScreeningReportOut {
  report_id: string;
  report_code: string;
  patient_id: string;
  screening_session_id: string;
  facility_id: string | null;
  report_status: ReportStatus;
  snapshot_version: string;
  generated_at: string;
  sync_status: string;
  patient_info: ReportPatientInfo;
  vital_measurements: ReportVitalSection;
  symptom_summary: ReportSymptomSection;
  preliminary_result: ReportClassificationSection;
  healthcare_review: ReportReviewSection;
  incomplete_sections: string[];
  session_access_token: string | null;
  created_at: string;
  updated_at: string;
}

export interface PatientHealthRecordOut {
  patient: {
    patient_id: string;
    patient_code: string;
    full_name: string;
    age_years: number | null;
    date_of_birth: string | null;
    gender: string;
    village_location: string;
    preferred_language: LanguageCode;
    facility_id: string | null;
    created_at: string;
  };
  reports: ScreeningReportOut[];
  vitals_history: Array<{
    vital_reading_id: string;
    measured_at: string;
    source: string;
    device_id: string;
    overall_classification: MeasurementClassification;
    heart_rate: ReportVitalMetric;
    spo2: ReportVitalMetric;
    temperature: ReportVitalMetric;
    blood_pressure: ReportBloodPressureMetric;
  }>;
  symptom_assessments: Array<{
    symptom_assessment_id: string;
    assessed_at: string;
    selected_categories: SymptomCategoryCode[];
    duration_code: DurationCode;
    severity: SeverityCode;
    progression: ProgressionCode;
    risk_category: RiskCategory;
    review_status: ReviewStatus;
    review_note: string | null;
  }>;
  retrieved_at: string;
}
