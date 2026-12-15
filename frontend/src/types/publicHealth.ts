export type TrafficLightTier = 'GREEN' | 'YELLOW' | 'RED';

export interface BaselineDeltaItem {
  metric: string;
  current_value: string;
  previous_value: string | null;
  delta_note: string;
}

export interface DoctorSoapNoteOut {
  report_id: string;
  report_code: string;
  patient_code: string;
  patient_name: string;
  age_years: number | null;
  gender: string;
  village_location: string;
  traffic_light: TrafficLightTier;
  traffic_light_label: string;
  subjective: string;
  objective_vitals: string;
  baseline_comparisons: BaselineDeltaItem[];
  preliminary_clinical_highlights: string[];
  plan_and_referral: string;
  phc_supply_readiness: string[];
  offline_qr_payload: string;
  teleconsult_queued: boolean;
  generated_at: string;
}

export interface AshaTaskOut {
  task_id: string;
  patient_id: string;
  patient_code: string;
  patient_name: string;
  village_location: string;
  report_id: string;
  risk_tier: TrafficLightTier;
  due_at: string;
  is_overdue: boolean;
  status: 'pending' | 'completed';
  supply_checklist: string[];
  notes: string | null;
  created_at: string;
  completed_at: string | null;
}

export interface TeleconsultQueueOut {
  queue_id: string;
  patient_id: string;
  patient_code: string;
  patient_name: string;
  village_location: string;
  report_id: string;
  risk_tier: TrafficLightTier;
  status: 'queued' | 'in_progress' | 'completed';
  soap_note: DoctorSoapNoteOut;
  created_at: string;
}

export interface VillageClusterAlert {
  village_location: string;
  cluster_name: string;
  case_count: number;
  window_hours: number;
  severity: 'WATCH' | 'ALERT' | 'CRITICAL';
  matching_symptoms: string[];
  summary: string;
}

export interface VillageSummaryRow {
  village_location: string;
  total_screenings: number;
  red_count: number;
  yellow_count: number;
  green_count: number;
  top_symptoms: string[];
}

export interface OutbreakDashboardOut {
  window_hours: number;
  cluster_alerts: VillageClusterAlert[];
  village_breakdown: VillageSummaryRow[];
}
