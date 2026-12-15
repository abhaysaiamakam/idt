from datetime import datetime
from typing import Literal, Optional

from pydantic import BaseModel, Field

MetricStatus = Literal["valid", "unavailable", "poor_signal", "error"]
BloodPressureStatus = Literal["not_available", "valid", "unavailable"]
SignalQuality = Literal["good", "fair", "poor", "unavailable"]
SensorSource = Literal["simulated", "esp32", "manual"]
ConnectionStatus = Literal["connected", "disconnected", "paused"]
SensorAvailabilityState = Literal["available", "unavailable", "poor_signal", "not_integrated"]
SimulationScenario = Literal["normal", "poor_signal", "sensor_unavailable", "disconnected"]


class MetricReading(BaseModel):
    value: Optional[float] = None
    unit: str
    status: MetricStatus


class BloodPressureReading(BaseModel):
    systolic: Optional[int] = None
    diastolic: Optional[int] = None
    unit: str = "mmHg"
    status: BloodPressureStatus = "not_available"


class VitalReadingPacket(BaseModel):
    """Standardized vital measurement contract shared across REST, WebSocket, and providers."""

    measurement_id: str
    patient_id: str
    device_id: str
    source: SensorSource
    measured_at: datetime
    heart_rate: MetricReading
    spo2: MetricReading
    temperature: MetricReading
    blood_pressure: BloodPressureReading = Field(default_factory=BloodPressureReading)
    signal_quality: SignalQuality
    is_simulated: bool


class SensorAvailability(BaseModel):
    max30102: SensorAvailabilityState
    ds18b20: SensorAvailabilityState
    blood_pressure: SensorAvailabilityState = "not_integrated"
    emergency_button: SensorAvailabilityState = "available"


class DeviceStatusInfo(BaseModel):
    provider_type: SensorSource
    connection_status: ConnectionStatus
    device_id: str
    sensors: SensorAvailability
    simulation_running: bool
    is_simulated: bool
    reading_interval_seconds: float
    last_reading_at: Optional[datetime] = None
    scenario_mode: SimulationScenario = "normal"
    active_patient_id: Optional[str] = None
