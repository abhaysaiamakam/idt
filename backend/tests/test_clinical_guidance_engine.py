from fastapi.testclient import TestClient


def _create_patient(client: TestClient) -> str:
    resp = client.post(
        "/api/patients",
        json={
            "full_name": "Ramesh Gowda",
            "age_years": 54,
            "gender": "male",
            "village_location": "Mandya",
            "preferred_language": "kn",
            "consent": {
                "consent_given": True,
                "consent_language": "kn",
                "consent_version": "AAROGYAPOD-CONSENT-V1.0",
                "consent_timestamp": "2026-12-14T14:00:00Z",
                "consent_text_snapshot": "I agree to screening.",
            },
        },
    )
    assert resp.status_code == 201, resp.text
    return resp.json()["data"]["id"]


def test_interpret_extracts_multiple_slots_and_returns_symptom_specific_followups(
    client: TestClient,
) -> None:
    resp = client.post(
        "/api/symptoms/interpret",
        json={
            "text": "I have had fever and cough since 2 days, moderate",
            "preferred_language": "en",
            "offline_mode": True,
        },
    )
    assert resp.status_code == 200, resp.text
    data = resp.json()["data"]
    assert "fever" in data["detected_categories"]
    assert "cough" in data["detected_categories"]
    assert data["detected_duration"] == "1_2_days"
    assert data["detected_severity"] == "moderate"
    assert len(data["follow_up_questions"]) >= 1
    assert data["source"] == "local_nlu_fallback"


def test_assess_returns_full_10_feature_care_guidance_plan_and_report_includes_it(
    client: TestClient,
) -> None:
    patient_id = _create_patient(client)

    assess_resp = client.post(
        "/api/symptoms/assess",
        json={
            "patient_id": patient_id,
            "preferred_language": "kn",
            "selected_categories": ["fever", "stomach_pain"],
            "free_text_description": "ಜ್ವರ ಮತ್ತು ಹೊಟ್ಟೆ ನೋವು ಇದೆ",
            "duration_code": "1_2_days",
            "severity": "moderate",
            "progression": "staying_same",
            "additional_answers": {
                "has_difficulty_breathing": "no",
                "has_chest_discomfort": "no",
                "lost_consciousness": "no",
            },
            "offline_mode": True,
            "request_ai_extraction": False,
        },
    )
    assert assess_resp.status_code == 201, assess_resp.text
    assessment = assess_resp.json()["data"]
    plan = assessment["care_guidance_plan"]
    assert plan is not None
    assert "54 yrs" in plan["patient_health_summary"]
    assert len(plan["health_indicators"]) >= 1
    assert plan["risk_and_urgency_label"]
    assert len(plan["immediate_recommendations"]) >= 1
    assert len(plan["nutrition_and_hydration"]) >= 1
    assert len(plan["wellness_and_precautions"]) >= 1
    assert len(plan["warning_signs"]) >= 1
    assert plan["referral_guidance"]
    assert plan["follow_up_plan"]
    assert len(plan["questions_for_doctor"]) >= 1
    assert plan["spoken_summary"]
    assert plan["guidance_source"] == "clinical_kb_fallback"

    # Verify report generation carries the care_guidance_plan
    rpt_resp = client.post(
        "/api/reports/generate",
        json={
            "patient_id": patient_id,
            "symptom_assessment_id": assessment["assessment_id"],
            "voice_confirmed_used": True,
        },
    )
    assert rpt_resp.status_code == 201, rpt_resp.text
    report = rpt_resp.json()["data"]
    assert report["preliminary_result"]["care_guidance_plan"] is not None
    assert (
        report["preliminary_result"]["care_guidance_plan"]["risk_and_urgency_label"]
        == plan["risk_and_urgency_label"]
    )
