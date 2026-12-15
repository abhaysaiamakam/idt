from fastapi.testclient import TestClient

from app.main import app
from app.services.supabase_service import get_cloud_gateway
from tests.test_milestone4_cloud_sync_auth import FakeCloudGateway, TEST_KIOSK_KEY


def _register_patient(client: TestClient, name: str, village: str) -> str:
    resp = client.post(
        "/api/patients",
        json={
            "full_name": name,
            "age_years": 48,
            "gender": "female",
            "mobile_number": "9876543210",
            "village_location": village,
            "preferred_language": "kn",
            "consent": {
                "consent_given": True,
                "consent_language": "kn",
                "consent_version": "AAROGYAPOD-CONSENT-V1.0",
                "consent_timestamp": "2026-12-14T14:00:00Z",
                "consent_text_snapshot": "Consent given.",
            },
        },
        headers={"X-Kiosk-Device-Key": TEST_KIOSK_KEY},
    )
    assert resp.status_code == 201, resp.text
    return resp.json()["data"]["id"]


def _login_admin(client: TestClient) -> str:
    res = client.post(
        "/api/auth/login",
        json={"email": "admin@aarogyapod.test", "password": "AdminPass!2026"},
    )
    assert res.status_code == 200, res.text
    return res.json()["data"]["access_token"]


def test_soap_qr_teleconsult_asha_and_village_outbreak_clusters(
    client: TestClient,
) -> None:
    # Create 3 fever + body_pain patients from Mandya to trigger an outbreak cluster alert
    last_report_id = ""
    last_session_token = ""
    for idx in range(3):
        pid = _register_patient(client, f"Villager {idx}", "Mandya")
        assess = client.post(
            "/api/symptoms/assess",
            json={
                "patient_id": pid,
                "preferred_language": "kn",
                "selected_categories": ["fever", "body_pain"],
                "free_text_description": "High fever and body ache",
                "duration_code": "1_2_days",
                "severity": "severe",
                "progression": "getting_worse",
                "additional_answers": {},
                "offline_mode": True,
                "request_ai_extraction": False,
            },
        )
        assert assess.status_code == 201, assess.text
        aid = assess.json()["data"]["assessment_id"]
        rpt = client.post(
            "/api/reports/generate",
            json={"patient_id": pid, "symptom_assessment_id": aid, "voice_confirmed_used": True},
        )
        assert rpt.status_code == 201, rpt.text
        last_report_id = rpt.json()["data"]["report_id"]
        last_session_token = rpt.json()["data"]["session_access_token"]

    # 1. Doctor SOAP note + Offline QR payload (no mobile number leak)
    soap_res = client.get(
        f"/api/reports/{last_report_id}/soap",
        headers={"X-Kiosk-Session-Token": last_session_token},
    )
    assert soap_res.status_code == 200, soap_res.text
    soap = soap_res.json()["data"]
    assert soap["traffic_light"] == "YELLOW"
    assert "9876543210" not in soap["offline_qr_payload"]
    assert len(soap["phc_supply_readiness"]) >= 1

    # 2. One-click Teleconsult Handoff
    tc_res = client.post(
        f"/api/reports/{last_report_id}/teleconsult",
        headers={"X-Kiosk-Session-Token": last_session_token},
    )
    assert tc_res.status_code == 201, tc_res.text
    assert tc_res.json()["data"]["status"] == "queued"

    # 3. Admin / ASHA / Outbreak endpoints
    fake_cloud = FakeCloudGateway(reachable=True)
    app.dependency_overrides[get_cloud_gateway] = lambda: fake_cloud
    try:
        token = _login_admin(client)
        asha_res = client.get(
            "/api/admin/asha-tasks",
            headers={"Authorization": f"Bearer {token}"},
        )
        assert asha_res.status_code == 200, asha_res.text
        tasks = asha_res.json()["data"]
        assert len(tasks) >= 3

        complete_res = client.post(
            f"/api/admin/asha-tasks/{tasks[0]['task_id']}/complete",
            headers={"Authorization": f"Bearer {token}"},
        )
        assert complete_res.status_code == 200
        assert complete_res.json()["data"]["status"] == "completed"

        outbreak_res = client.get(
            "/api/admin/outbreak-alerts",
            headers={"Authorization": f"Bearer {token}"},
        )
        assert outbreak_res.status_code == 200, outbreak_res.text
        alerts = outbreak_res.json()["data"]["cluster_alerts"]
        assert any(a["village_location"] == "Mandya" and a["case_count"] >= 3 for a in alerts)
    finally:
        app.dependency_overrides.pop(get_cloud_gateway, None)
