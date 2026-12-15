export type MetricStatus = 'valid' | 'unavailable' | 'poor_signal' | 'error';
export type BloodPressureStatus = 'not_available' | 'valid' | 'unavailable';
export type SignalQuality = 'good' | 'fair' | 'poor' | 'unavailable';
export type SensorSource = 'simulated' | 'esp32' | 'manual';
export type ConnectionStatus = 'connected' | 'disconnected' | 'paused';
export type SensorAvailabilityState = 'available' | 'unavailable' | 'poor_signal' | 'not_integrated';
export type SimulationScenario = 'normal' | 'poor_signal' | 'sensor_unavailable' | 'disconnected';

export interface MetricReading {
  value: number | null;
  unit: string;
  status: MetricStatus;
}

export interface BloodPressureReading {
  systolic: number | null;
  diastolic: number | null;
  unit: string;
  status: BloodPressureStatus;
}

export interface VitalReadingPacket {
  measurement_id: string;
  patient_id: string;
  device_id: string;
  source: SensorSource;
  measured_at: string;
  heart_rate: MetricReading;
  spo2: MetricReading;
  temperature: MetricReading;
  blood_pressure: BloodPressureReading;
  signal_quality: SignalQuality;
  is_simulated: boolean;
}

export interface SensorAvailability {
  max30102: SensorAvailabilityState;
  ds18b20: SensorAvailabilityState;
  blood_pressure: SensorAvailabilityState;
  emergency_button: SensorAvailabilityState;
}

export interface DeviceStatusInfo {
  provider_type: SensorSource;
  connection_status: ConnectionStatus;
  device_id: string;
  sensors: SensorAvailability;
  simulation_running: boolean;
  is_simulated: boolean;
  reading_interval_seconds: number;
  last_reading_at: string | null;
  scenario_mode: SimulationScenario;
  active_patient_id: string | null;
}

export interface EmergencyEventOut {
  event_id: string;
  patient_id: string | null;
  facility_id: string | null;
  device_id: string;
  trigger_source: string;
  is_simulated: boolean;
  notes: string | null;
  acknowledged: boolean;
  acknowledged_by_staff_id: string | null;
  acknowledged_at: string | null;
  triggered_at: string;
  notice: string;
}
