from pathlib import Path
from typing import List, Optional

from pydantic_settings import BaseSettings, SettingsConfigDict

BACKEND_ROOT = Path(__file__).resolve().parents[2]


class Settings(BaseSettings):
    """Application settings loaded from environment variables and backend/.env."""

    model_config = SettingsConfigDict(
        env_file=str(BACKEND_ROOT / ".env"),
        env_file_encoding="utf-8",
        extra="ignore",
    )

    app_name: str = "AarogyaPod API"
    app_env: str = "development"
    log_level: str = "INFO"
    device_id: str = "AAROGYAPOD_001"

    backend_host: str = "127.0.0.1"
    backend_port: int = 8000
    cors_origins: str = "http://localhost:5173,http://127.0.0.1:5173"

    sqlite_db_path: str = "./data/aarogyapod_local.db"

    # Supabase Cloud & Staff Auth (strictly server-side)
    supabase_url: Optional[str] = None
    supabase_anon_key: Optional[str] = None
    supabase_service_role_key: Optional[str] = None
    supabase_jwt_secret: Optional[str] = None
    supabase_jwt_issuer: Optional[str] = None

    # Provisioned facility & kiosk identity settings (strictly server-side)
    facility_id: Optional[str] = None
    kiosk_device_key: Optional[str] = None
    kiosk_device_auth_required: bool = False
    sync_max_retries: int = 5
    sync_stale_lock_seconds: int = 300
    report_session_token_ttl_seconds: int = 1800

    # Hardware / Sensor Provider Configuration (Milestone 5)
    sensor_provider: str = "simulated"
    sensor_device_id: str = "AAROGYAPOD-SIM-001"
    simulation_interval_seconds: float = 2.0
    esp32_serial_port: Optional[str] = None
    esp32_baud_rate: int = 115200

    # Optional Gemini AI Symptom Extraction Configuration (Milestone 6 — Backend ONLY)
    gemini_api_key: Optional[str] = None
    gemini_model: str = "gemini-4-hydrogen"
    gemini_timeout_seconds: float = 8.0

    # Local Open-Source LLM (Ollama) for Dynamic Clinical Guidance & Follow-Ups
    ollama_enabled: bool = True
    ollama_base_url: str = "http://127.0.0.1:11434"
    ollama_model: str = "qwen2.5:7b"
    ollama_timeout_seconds: float = 12.0

    # Optional Cloud Speech Providers (Milestone 9.1 — Backend ONLY, strictly unexposed to frontend)
    azure_speech_key: Optional[str] = None
    azure_speech_region: Optional[str] = None
    google_cloud_speech_api_key: Optional[str] = None
    preferred_speech_provider: str = "auto"
    speech_timeout_seconds: float = 10.0

    @property
    def cors_origins_list(self) -> List[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]

    @property
    def resolved_sqlite_path(self) -> Path:
        raw = Path(self.sqlite_db_path)
        if raw.is_absolute():
            return raw
        return (BACKEND_ROOT / raw).resolve()

    @property
    def sqlalchemy_database_url(self) -> str:
        return f"sqlite:///{self.resolved_sqlite_path.as_posix()}"

    @property
    def supabase_configured(self) -> bool:
        return bool(
            self.supabase_url
            and self.supabase_url.strip()
            and self.supabase_service_role_key
            and self.supabase_service_role_key.strip()
        )

    @property
    def expected_jwt_issuer(self) -> Optional[str]:
        if self.supabase_jwt_issuer and self.supabase_jwt_issuer.strip():
            return self.supabase_jwt_issuer.strip().rstrip("/")
        if self.supabase_url and self.supabase_url.strip():
            return f"{self.supabase_url.strip().rstrip('/')}/auth/v1"
        return None


settings = Settings()
