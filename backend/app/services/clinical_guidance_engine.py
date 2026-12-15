import json
from pathlib import Path
import re
from typing import Any, Dict, List, Literal, Optional
from urllib.parse import urlparse

import httpx
from pydantic import BaseModel, Field, field_validator

from app.core.config import settings
from app.core.logging import logger
from app.schemas.symptom import (
    CareGuidancePlan,
    DurationCode,
    DynamicFollowUpQuestion,
    HealthIndicatorItem,
    ProgressionCode,
    RiskCategory,
    SeverityCode,
    SymptomCategoryCode,
    SymptomInterpretOut,
    SymptomInterpretRequest,
    VitalContextSnapshot,
)

KB_PATH = Path(__file__).resolve().parents[1] / "data" / "clinical_guidance_kb.json"
QUESTION_BANK_PATH = Path(__file__).resolve().parents[1] / "data" / "clinical_question_bank.json"

_BANNED_PHRASES = (
    "diagnosed with",
    "confirmed diagnosis",
    "disease detected",
    "prescribe",
    "dosage",
    "mg ",
    "tablet",
    "capsule",
    "antibiotic",
    "amoxicillin",
    "azithromycin",
    "paracetamol",
    "ibuprofen",
    "syrup",
    "guaranteed healthy",
)

_SYMPTOM_KEYWORDS: Dict[SymptomCategoryCode, tuple[str, ...]] = {
    "fever": ("fever", "temperature", "hot", "chills", "ಜ್ವರ", "ಚಳಿ", "बुखार", "ताप", "ठंड"),
    "cough": ("cough", "phlegm", "throat", "ಕೆಮ್ಮು", "ಕಫ", "ಗಂಟಲು", "खांसी", "बलगम", "गला"),
    "difficulty_breathing": (
        "breath",
        "breathing",
        "asthma",
        "suffocat",
        "ಉಸಿರಾಟ",
        "ಉಸಿರು",
        "सांस",
        "दम",
    ),
    "headache": ("headache", "head pain", "migraine", "ತಲೆನೋವು", "ತಲೆ ನೋವು", "सिरदर्द", "सिर दर्द"),
    "chest_discomfort": ("chest", "heart pain", "ಎದೆ", "ಎದೆ ನೋವು", "सीने", "छाती"),
    "stomach_pain": (
        "stomach",
        "belly",
        "abdomen",
        "gastric",
        "acidity",
        "diarrhea",
        "loose motion",
        "ಹೊಟ್ಟೆ",
        "ಭೇದಿ",
        "पेट",
        "दस्त",
        "गैस",
    ),
    "vomiting": ("vomit", "nausea", "throw up", "ವಾಂತಿ", "ಒಕರಿಕೆ", "उल्टी", "मितली"),
    "dizziness": ("dizzy", "dizziness", "spinning", "faint", "ತಲೆ ಸುತ್ತು", "ಮೂರ್ಛೆ", "चक्कर", "बेहोशी"),
    "weakness": ("weak", "weakness", "tired", "fatigue", "ನಿಶ್ಯಕ್ತಿ", "ಆಯಾಸ", "कमजोरी", "थकान"),
    "body_pain": ("body pain", "ache", "joint", "back pain", "ಮೈ ಕೈ ನೋವು", "ಕೀಲು", "बदन दर्द", "जोड़ों"),
    "other": (),
}

_DURATION_KEYWORDS: Dict[DurationCode, tuple[str, ...]] = {
    "today": ("today", "this morning", "just started", "few hours", "ಇಂದು", "आज", "अभी"),
    "1_2_days": ("yesterday", "1 day", "2 days", "two days", "one day", "ನಿನ್ನೆ", "2 ದಿನ", "कल", "2 दिन"),
    "3_7_days": ("3 days", "4 days", "5 days", "6 days", "few days", "week", "ವಾರ", "सप्ताह", "दिनों"),
    "more_than_week": ("more than a week", "2 weeks", "two weeks", "10 days", "15 days", "2 ವಾರ", "दो सप्ताह"),
    "more_than_month": ("month", "months", "ತಿಂಗಳು", "महीने", "महीना"),
}

_SEVERITY_KEYWORDS: Dict[SeverityCode, tuple[str, ...]] = {
    "very_severe": ("very severe", "unbearable", "extreme", "worst", "ಅಸಹನೀಯ", "बहुत तेज", "असहनीय"),
    "severe": ("severe", "bad", "heavy", "high", "intense", "ತೀವ್ರ", "ಹೆಚ್ಚು", "तेज", "गंभीर"),
    "moderate": ("moderate", "medium", "ಮಧ್ಯಮ", "मध्यम", "ठीक-ठाक"),
    "mild": ("mild", "slight", "little", "light", "ಸ್ವಲ್ಪ", "ಲಘು", "हल्का", "थोड़ा"),
}

_PROGRESSION_KEYWORDS: Dict[ProgressionCode, tuple[str, ...]] = {
    "getting_worse": ("worse", "worsening", "increasing", "ಹೆಚ್ಚಾಗುತ್ತಿದೆ", "ಬಿಗಡಾಯಿಸುತ್ತಿದೆ", "बढ़ रहा"),
    "getting_better": ("better", "improving", "reducing", "ಕಡಿಮೆಯಾಗುತ್ತಿದೆ", "सुधार", "कम हो रहा"),
    "comes_and_goes": ("comes and goes", "on and off", "intermittent", "ಬಂದು ಹೋಗುತ್ತದೆ", "आता जाता"),
    "staying_same": ("same", "unchanged", "steady", "ಹಾಗೇ ಇದೆ", "वैसा ही"),
}


class _OllamaGuidanceOutput(BaseModel):
    immediate_recommendations: List[str] = Field(default_factory=list)
    nutrition_and_hydration: List[str] = Field(default_factory=list)
    wellness_and_precautions: List[str] = Field(default_factory=list)
    warning_signs: List[str] = Field(default_factory=list)
    referral_guidance: str = Field(min_length=2, max_length=600)
    follow_up_plan: str = Field(min_length=2, max_length=500)
    questions_for_doctor: List[str] = Field(default_factory=list)
    spoken_summary: str = Field(min_length=2, max_length=800)

    @field_validator(
        "immediate_recommendations",
        "nutrition_and_hydration",
        "wellness_and_precautions",
        "warning_signs",
        "questions_for_doctor",
        mode="before",
    )
    @classmethod
    def coerce_str_to_list(cls, value: Any) -> List[str]:
        if isinstance(value, str):
            return [value.strip()] if value.strip() else []
        if isinstance(value, list):
            return [str(v).strip() for v in value if str(v).strip()][:5]
        return []


class _OllamaInterpretOutput(BaseModel):
    detected_categories: List[str] = Field(default_factory=list)
    detected_duration: Optional[str] = None
    detected_severity: Optional[str] = None
    detected_progression: Optional[str] = None
    follow_up_questions: List[DynamicFollowUpQuestion] = Field(default_factory=list)
    empathetic_ack: str = Field(min_length=2, max_length=300)


def _load_kb() -> Dict[str, Any]:
    try:
        with KB_PATH.open("r", encoding="utf-8") as fh:
            return json.load(fh)
    except Exception as exc:  # pragma: no cover
        logger.warning("Failed to load clinical_guidance_kb.json: %s", exc)
        return {"follow_up_questions": {}, "symptom_guidance": {}}


_KB_CACHE: Dict[str, Any] = _load_kb()


def _load_question_bank() -> Dict[str, Any]:
    try:
        with QUESTION_BANK_PATH.open("r", encoding="utf-8") as fh:
            return json.load(fh)
    except Exception as exc:  # pragma: no cover
        logger.warning("Failed to load clinical_question_bank.json: %s", exc)
        return {"diseases": {}, "common_history": []}


_QUESTION_BANK_CACHE: Dict[str, Any] = _load_question_bank()


def _contains_banned_claim(text: str) -> bool:
    lowered = text.lower()
    return any(phrase in lowered for phrase in _BANNED_PHRASES)


def _filter_safe_lines(lines: List[str], fallback: List[str]) -> List[str]:
    safe = [line.strip() for line in lines if line and line.strip() and not _contains_banned_claim(line)]
    return safe if safe else fallback


def _is_ollama_local_url(url: str) -> bool:
    parsed = urlparse(url)
    return parsed.hostname in ("127.0.0.1", "localhost", "::1")


def check_ollama_available() -> bool:
    """Quick non-blocking check to see if local Ollama daemon is reachable."""
    if not settings.ollama_enabled or not settings.ollama_base_url:
        return False
    try:
        with httpx.Client(timeout=1.0) as client:
            resp = client.get(f"{settings.ollama_base_url.rstrip('/')}/api/tags")
            return resp.status_code == 200
    except Exception:
        return False


def _call_ollama_json(system_prompt: str, user_prompt: str) -> Optional[str]:
    if not settings.ollama_enabled or not settings.ollama_base_url:
        return None
    if not _is_ollama_local_url(settings.ollama_base_url):
        logger.warning("Refusing non-local Ollama URL to protect patient privacy.")
        return None

    endpoint = f"{settings.ollama_base_url.rstrip('/')}/api/chat"
    payload = {
        "model": settings.ollama_model,
        "stream": False,
        "think": False,
        "format": "json",
        "options": {"temperature": 0.2},
        "messages": [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_prompt},
        ],
    }
    try:
        with httpx.Client(timeout=settings.ollama_timeout_seconds) as client:
            resp = client.post(endpoint, json=payload)
            if resp.status_code != 200:
                return None
            data = resp.json()
            content = data.get("message", {}).get("content")
            return content if isinstance(content, str) and content.strip() else None
    except Exception as exc:
        logger.info("Ollama call unavailable, using KB fallback: %s", exc)
        return None


def analyze_health_indicators(
    vital_context: VitalContextSnapshot,
    language: Literal["en", "kn", "hi"] = "en",
) -> List[HealthIndicatorItem]:
    """Feature 2: Evaluate vital measurements against clinical thresholds."""
    if not vital_context.has_measurements:
        return [
            HealthIndicatorItem(
                metric="heart_rate",
                label="Vitals" if language == "en" else ("ಜೀವಸೂಚಕಗಳು" if language == "kn" else "महत्वपूर्ण संकेत"),
                value_display="Not recorded",
                status="unavailable",
                threshold_note="No vital sensor readings recorded in this session.",
                is_simulated=False,
            )
        ]

    sim_tag = " (Simulation preview)" if vital_context.is_simulated else ""
    items: List[HealthIndicatorItem] = []

    if vital_context.spo2_percent is not None:
        spo2 = vital_context.spo2_percent
        if spo2 < 90:
            st, note = "critical", f"Critically low SpO2 (< 90%){sim_tag}"
        elif spo2 < 94:
            st, note = "low", f"Below normal oxygen (< 94%){sim_tag}"
        else:
            st, note = "normal", f"Normal range (94–100%){sim_tag}"
        items.append(
            HealthIndicatorItem(
                metric="spo2",
                label="SpO₂ (Oxygen)",
                value_display=f"{spo2:.0f}%",
                status=st,  # type: ignore[arg-type]
                threshold_note=note,
                is_simulated=vital_context.is_simulated,
            )
        )

    if vital_context.temperature_celsius is not None:
        temp = vital_context.temperature_celsius
        if temp >= 39.5:
            st, note = "critical", f"High fever (≥ 39.5°C){sim_tag}"
        elif temp >= 38.0:
            st, note = "elevated", f"Fever detected (≥ 38.0°C){sim_tag}"
        elif temp < 35.5:
            st, note = "low", f"Low body temperature (< 35.5°C){sim_tag}"
        else:
            st, note = "normal", f"Normal range (35.5–37.9°C){sim_tag}"
        items.append(
            HealthIndicatorItem(
                metric="temperature",
                label="Body Temperature",
                value_display=f"{temp:.1f}°C",
                status=st,  # type: ignore[arg-type]
                threshold_note=note,
                is_simulated=vital_context.is_simulated,
            )
        )

    if vital_context.heart_rate_bpm is not None:
        hr = vital_context.heart_rate_bpm
        if hr > 130 or hr < 45:
            st, note = "critical", f"Markedly abnormal heart rate{sim_tag}"
        elif hr > 110:
            st, note = "elevated", f"Elevated heart rate (> 110 bpm){sim_tag}"
        elif hr < 50:
            st, note = "low", f"Low heart rate (< 50 bpm){sim_tag}"
        else:
            st, note = "normal", f"Normal adult range (50–110 bpm){sim_tag}"
        items.append(
            HealthIndicatorItem(
                metric="heart_rate",
                label="Heart Rate",
                value_display=f"{hr:.0f} bpm",
                status=st,  # type: ignore[arg-type]
                threshold_note=note,
                is_simulated=vital_context.is_simulated,
            )
        )

    items.append(
        HealthIndicatorItem(
            metric="blood_pressure",
            label="Blood Pressure",
            value_display="Not available",
            status="unavailable",
            threshold_note="BP cuff module not yet connected on this kiosk.",
            is_simulated=False,
        )
    )
    return items


def _local_extract_slots(text: str) -> Dict[str, Any]:
    lowered = text.lower()
    cats: List[SymptomCategoryCode] = []
    for cat, kws in _SYMPTOM_KEYWORDS.items():
        if cat == "other":
            continue
        if any(kw in lowered for kw in kws):
            cats.append(cat)

    dur: Optional[DurationCode] = None
    for code, kws in _DURATION_KEYWORDS.items():
        if any(kw in lowered for kw in kws):
            dur = code
            break

    sev: Optional[SeverityCode] = None
    for code, kws in _SEVERITY_KEYWORDS.items():
        if any(kw in lowered for kw in kws):
            sev = code
            break

    prog: Optional[ProgressionCode] = None
    for code, kws in _PROGRESSION_KEYWORDS.items():
        if any(kw in lowered for kw in kws):
            prog = code
            break

    return {
        "categories": cats,
        "duration": dur,
        "severity": sev,
        "progression": prog,
    }


def _build_question_item(
    item: Dict[str, Any],
    *,
    target_slot: str,
    language: Literal["en", "kn", "hi"],
) -> Optional[DynamicFollowUpQuestion]:
    qid = item.get("question_id")
    if not qid:
        return None
    raw_q = item.get("question_text", "")
    q_text = raw_q.get(language) or raw_q.get("en", "") if isinstance(raw_q, dict) else str(raw_q)
    if not q_text:
        return None

    raw_opts = item.get("quick_options", ["Yes", "No"])
    if isinstance(raw_opts, dict):
        opts = list(raw_opts.get(language) or raw_opts.get("en", ["Yes", "No"]))
        opt_keys = list(raw_opts.get("en", opts))
    else:
        opts = list(raw_opts)
        opt_keys = list(raw_opts)

    raw_unit = item.get("unit")
    unit = (
        raw_unit.get(language) or raw_unit.get("en")
        if isinstance(raw_unit, dict)
        else raw_unit
    )

    return DynamicFollowUpQuestion(
        question_id=qid,
        question_text=q_text,
        target_slot=target_slot,
        answer_type=item.get("answer_type", "options"),
        quick_options=opts,
        option_keys=opt_keys,
        unit=unit,
        depends_on=item.get("depends_on"),
    )


def _select_kb_followups(
    categories: List[SymptomCategoryCode],
    asked_ids: List[str],
    language: Literal["en", "kn", "hi"],
) -> List[DynamicFollowUpQuestion]:
    disease_bank = _QUESTION_BANK_CACHE.get("diseases", {})
    common_bank = _QUESTION_BANK_CACHE.get("common_history", [])
    selected: List[DynamicFollowUpQuestion] = []
    asked_set = set(asked_ids)

    # Include all disease-specific questions for each reported symptom + common history
    for cat in categories:
        for item in disease_bank.get(cat, []):
            qid = item.get("question_id")
            if not qid or qid in asked_set:
                continue
            built = _build_question_item(item, target_slot=f"{cat}_{qid}", language=language)
            if built:
                selected.append(built)
                asked_set.add(qid)

    # Add common medical history (conditions & regular meds/allergies) at the end
    for item in common_bank:
        qid = item.get("question_id")
        if not qid or qid in asked_set:
            continue
        built = _build_question_item(item, target_slot=f"history_{qid}", language=language)
        if built:
            selected.append(built)
            asked_set.add(qid)

    return selected


def interpret_patient_input(payload: SymptomInterpretRequest) -> SymptomInterpretOut:
    """
    Python First -> LLM Next -> Python Guardrail Last.
    Extracts multiple slots from natural speech and generates symptom-specific follow-ups.
    """
    lang = payload.preferred_language
    local_slots = _local_extract_slots(payload.text)
    merged_cats = list(dict.fromkeys([*payload.already_collected_categories, *local_slots["categories"]]))
    kb_followups = _select_kb_followups(merged_cats, payload.asked_question_ids, lang)

    ack_defaults = {
        "en": "Thank you for sharing that. Let me ask a quick follow-up to guide you better.",
        "kn": "ತಿಳಿಸಿದ್ದಕ್ಕೆ ಧನ್ಯವಾದಗಳು. ನಿಮಗೆ ಉತ್ತಮ ಸಲಹೆ ನೀಡಲು ಒಂದು ಸಣ್ಣ ಪ್ರಶ್ನೆ ಕೇಳುತ್ತೇನೆ.",
        "hi": "बताने के लिए धन्यवाद। आपको बेहतर सलाह देने के लिए मैं एक छोटा सा सवाल पूछता हूँ।",
    }

    if not payload.offline_mode:
        lang_label = {"en": "English", "kn": "Kannada", "hi": "Hindi"}[lang]
        sys_prompt = (
            "You are a rural healthcare triage assistant following WHO IMCI and India NHM Primary Health Care (PHC) guidelines. "
            "Extract structured symptom slots from the user's message and return ONLY JSON matching the schema. "
            f"Respond in {lang_label}. "
            "CRITICAL: Generate 2 symptom-specific YES/NO follow-up questions tailored ONLY to the patient's reported symptoms "
            "(for example: fever -> neck stiffness/rash/chills; cough -> >2 weeks/blood in phlegm/fast breathing; "
            "stomach_pain -> watery stools/blood in stool/burning urine; headache -> stiff neck/blurred vision). "
            "Every follow_up_questions item MUST be answerable with Yes, No, or Not Sure (never ask open-ended 'What is...' questions). "
            "Never diagnose or prescribe medication."
        )
        usr_prompt = json.dumps(
            {
                "patient_message": payload.text,
                "already_collected": {
                    "categories": payload.already_collected_categories,
                    "duration": payload.already_collected_duration,
                    "severity": payload.already_collected_severity,
                },
                "asked_question_ids": payload.asked_question_ids,
                "allowed_categories": list(_SYMPTOM_KEYWORDS.keys()),
                "allowed_durations": list(_DURATION_KEYWORDS.keys()),
                "allowed_severities": list(_SEVERITY_KEYWORDS.keys()),
                "allowed_progressions": list(_PROGRESSION_KEYWORDS.keys()),
                "required_json_keys": [
                    "detected_categories",
                    "detected_duration",
                    "detected_severity",
                    "detected_progression",
                    "follow_up_questions (array of {question_id, question_text, target_slot})",
                    "empathetic_ack",
                ],
            },
            ensure_ascii=False,
        )
        raw_llm = _call_ollama_json(sys_prompt, usr_prompt)
        if raw_llm:
            try:
                parsed = _OllamaInterpretOutput.model_validate_json(raw_llm)
                if not _contains_banned_claim(parsed.empathetic_ack):
                    valid_cats = [
                        c for c in parsed.detected_categories if c in _SYMPTOM_KEYWORDS
                    ]
                    final_cats: List[SymptomCategoryCode] = list(
                        dict.fromkeys([*local_slots["categories"], *valid_cats])  # type: ignore[list-item]
                    )
                    dur_val = (
                        parsed.detected_duration
                        if parsed.detected_duration in _DURATION_KEYWORDS
                        else local_slots["duration"]
                    )
                    sev_val = (
                        parsed.detected_severity
                        if parsed.detected_severity in _SEVERITY_KEYWORDS
                        else local_slots["severity"]
                    )
                    prog_val = (
                        parsed.detected_progression
                        if parsed.detected_progression in _PROGRESSION_KEYWORDS
                        else local_slots["progression"]
                    )
                    final_followups = _select_kb_followups(
                        list(dict.fromkeys([*payload.already_collected_categories, *final_cats])),
                        payload.asked_question_ids,
                        lang,
                    )
                    return SymptomInterpretOut(
                        detected_categories=final_cats,
                        detected_duration=dur_val,  # type: ignore[arg-type]
                        detected_severity=sev_val,  # type: ignore[arg-type]
                        detected_progression=prog_val,  # type: ignore[arg-type]
                        follow_up_questions=final_followups,
                        empathetic_ack=parsed.empathetic_ack,
                        source="ollama_nlu",
                    )
            except Exception as exc:
                logger.info("Ollama interpret parse fallback: %s", exc)

    return SymptomInterpretOut(
        detected_categories=local_slots["categories"],
        detected_duration=local_slots["duration"],
        detected_severity=local_slots["severity"],
        detected_progression=local_slots["progression"],
        follow_up_questions=kb_followups,
        empathetic_ack=ack_defaults[lang],
        source="local_nlu_fallback",
    )


def _dedupe_list(items: List[str], limit: int = 4) -> List[str]:
    seen = set()
    out: List[str] = []
    for item in items:
        clean = item.strip()
        if clean and clean not in seen:
            seen.add(clean)
            out.append(clean)
        if len(out) >= limit:
            break
    return out


def build_care_guidance_plan(
    *,
    patient_age_years: Optional[int],
    patient_gender: str,
    prior_visit_count: int,
    selected_categories: List[SymptomCategoryCode],
    free_text_description: Optional[str],
    duration_code: DurationCode,
    severity: SeverityCode,
    progression: ProgressionCode,
    risk_category: RiskCategory,
    vital_context: VitalContextSnapshot,
    language: Literal["en", "kn", "hi"] = "en",
    offline_mode: bool = False,
) -> CareGuidancePlan:
    """
    Python Safety Floor First -> Ollama Dynamic RAG Next -> Python Output Guardrail Last.
    Produces all 10 Clinical Guidance Engine features in en/kn/hi.
    """
    indicators = analyze_health_indicators(vital_context, language)

    # 1. Patient health summary
    age_txt = f"{patient_age_years} yrs" if patient_age_years is not None else "Age not specified"
    cat_txt = ", ".join(c.replace("_", " ") for c in selected_categories)
    history_txt = (
        f"{prior_visit_count} previous visit(s) on record"
        if prior_visit_count > 0
        else "First recorded screening"
    )
    vitals_txt = (
        f"HR {vital_context.heart_rate_bpm:.0f} bpm, SpO2 {vital_context.spo2_percent:.0f}%, Temp {vital_context.temperature_celsius:.1f}°C"
        if vital_context.has_measurements
        and vital_context.heart_rate_bpm is not None
        and vital_context.spo2_percent is not None
        and vital_context.temperature_celsius is not None
        else "Vitals not recorded"
    )
    patient_summary = (
        f"{age_txt}, {patient_gender} · {history_txt}. "
        f"Reported: {cat_txt} ({duration_code.replace('_', ' ')}, {severity.replace('_', ' ')}). "
        f"Vitals: {vitals_txt}."
    )

    risk_labels = {
        "emergency_attention": {
            "en": "Emergency Attention Needed",
            "kn": "ತುರ್ತು ವೈದ್ಯಕೀಯ ಗಮನ ಅಗತ್ಯ",
            "hi": "तत्काल आपातकालीन जांच आवश्यक",
        },
        "urgent_medical_review": {
            "en": "Urgent Medical Review Today",
            "kn": "ಇಂದೇ ತುರ್ತು ವೈದ್ಯಕೀಯ ತಪಾಸಣೆ ಅಗತ್ಯ",
            "hi": "आज ही चिकित्सक से जांच आवश्यक",
        },
        "routine_medical_review": {
            "en": "Home Care + Routine PHC Review",
            "kn": "ಮನೆ ಆರೈಕೆ + ಸಾಮಾನ್ಯ ಪಿಎಚ್‌ಸಿ ತಪಾಸಣೆ",
            "hi": "घरेलू देखभाल + सामान्य पीएचसी जांच",
        },
        "insufficient_information": {
            "en": "Health Worker Evaluation Needed",
            "kn": "ಆರೋಗ್ಯ ಕಾರ್ಯಕರ್ತರ ತಪಾಸಣೆ ಅಗತ್ಯ",
            "hi": "स्वास्थ्य कर्मी द्वारा जांच आवश्यक",
        },
    }
    risk_label = risk_labels[risk_category][language]

    # Retrieve RAG snippets from curated KB
    guidance_db = _KB_CACHE.get("symptom_guidance", {})
    dos: List[str] = []
    nutrition: List[str] = []
    wellness: List[str] = []
    warnings: List[str] = []

    for cat in selected_categories:
        entry = guidance_db.get(cat)
        if not entry:
            continue
        dos.extend(entry.get("dos", {}).get(language, []))
        nutrition.extend(entry.get("nutrition_hydration", {}).get(language, []))
        wellness.extend(entry.get("wellness_precautions", {}).get(language, []))
        warnings.extend(entry.get("warning_signs", {}).get(language, []))

    # Universal safe wellness fallback if category was 'other' or empty
    if not dos:
        dos = {
            "en": [
                "Rest in a comfortable, well-ventilated space and monitor how your symptoms change.",
                "Drink clean, boiled-and-cooled water regularly throughout the day.",
            ],
            "kn": [
                "ಆರಾಮದಾಯಕ, ಗಾಳಿಯಾಡುವ ಸ್ಥಳದಲ್ಲಿ ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ ಮತ್ತು ರೋಗಲಕ್ಷಣಗಳನ್ನು ಗಮನಿಸಿ.",
                "ದಿನವಿಡೀ ಕುದಿಸಿ ಆರಿಸಿದ ಶುದ್ಧ ನೀರನ್ನು ನಿಯಮಿತವಾಗಿ ಕುಡಿಯಿರಿ.",
            ],
            "hi": [
                "आरामदायक और हवादार जगह पर आराम करें तथा लक्षणों में बदलाव पर ध्यान दें।",
                "दिन भर उबालकर ठंडा किया साफ पानी नियमित रूप से पिएं।",
            ],
        }[language]
    if not nutrition:
        nutrition = {
            "en": [
                "Eat light, freshly cooked home meals (khichdi, dal, soft rice, seasonal fruits) and stay hydrated with water or ORS."
            ],
            "kn": [
                "ತಾಜಾ ಮತ್ತು ಲಘು ಮನೆ ಆಹಾರ (ಖಿಚಡಿ, ಬೇಳೆ, ಮೃದು ಅನ್ನ, ಹಣ್ಣುಗಳು) ಸೇವಿಸಿ ಮತ್ತು ನೀರು/ಓಆರ್‌ಎಸ್ ಕುಡಿಯಿರಿ."
            ],
            "hi": [
                "ताजा और हल्का घर का भोजन (खिचड़ी, दाल, नरम चावल, फल) लें और पानी या ओआरएस से शरीर में पानी की कमी न होने दें।"
            ],
        }[language]
    if not wellness:
        wellness = {
            "en": [
                "Get 7–8 hours of sleep, wash hands with soap before meals, and avoid heavy physical strain until recovery."
            ],
            "kn": [
                "7–8 ಗಂಟೆ ನಿದ್ರೆ ಮಾಡಿ, ಊಟಕ್ಕೆ ಮೊದಲು ಸಾಬೂನಿನಿಂದ ಕೈ ತೊಳೆಯಿರಿ ಮತ್ತು ಚೇತರಿಸಿಕೊಳ್ಳುವವರೆಗೆ ಭಾರೀ ಕೆಲಸ ತಪ್ಪಿಸಿ."
            ],
            "hi": [
                "7–8 घंटे की नींद लें, खाने से पहले साबुन से हाथ धोएं और ठीक होने तक भारी मेहनत से बचें।"
            ],
        }[language]
    if not warnings:
        warnings = {
            "en": [
                "Difficulty breathing, chest pain, fainting, high fever lasting >3 days, or inability to drink fluids."
            ],
            "kn": [
                "ಉಸಿರಾಟದ ತೊಂದರೆ, ಎದೆ ನೋವು, ಮೂರ್ಛೆ, 3 ದಿನಕ್ಕಿಂತ ಹೆಚ್ಚು ಜ್ವರ ಅಥವಾ ನೀರು ಕುಡಿಯಲು ಸಾಧ್ಯವಾಗದಿರುವುದು."
            ],
            "hi": [
                "सांस लेने में तकलीफ, सीने में दर्द, बेहोशी, 3 दिन से अधिक तेज बुखार या पानी न पी पाना।"
            ],
        }[language]

    referral_defaults = {
        "emergency_attention": {
            "en": "Go to the nearest Primary Health Centre (PHC), Community Health Centre (CHC), or Hospital emergency immediately, or call 108.",
            "kn": "ತಕ್ಷಣ ಹತ್ತಿರದ ಪ್ರಾಥಮಿಕ ಆರೋಗ್ಯ ಕೇಂದ್ರ (PHC), CHC ಅಥವಾ ಆಸ್ಪತ್ರೆ ತುರ್ತು ವಿಭಾಗಕ್ಕೆ ಭೇಟಿ ನೀಡಿ, ಅಥವಾ 108ಕ್ಕೆ ಕರೆ ಮಾಡಿ.",
            "hi": "तुरंत नजदीकी प्राथमिक स्वास्थ्य केंद्र (PHC), CHC या अस्पताल के आपातकालीन विभाग जाएं, या 108 पर कॉल करें।",
        },
        "urgent_medical_review": {
            "en": "Visit your nearest PHC, ASHA/ANM health worker, or doctor today for an in-person checkup.",
            "kn": "ಇಂದೇ ನಿಮ್ಮ ಹತ್ತಿರದ ಪಿಎಚ್‌ಸಿ, ಆಶಾ/ಎಎನ್‌ಎಂ ಆರೋಗ್ಯ ಕಾರ್ಯಕರ್ತರು ಅಥವಾ ವೈದ್ಯರನ್ನು ಭೇಟಿ ಮಾಡಿ.",
            "hi": "आज ही अपने नजदीकी पीएचसी, आशा/एएनएम स्वास्थ्य कर्मी या डॉक्टर से जांच कराएं।",
        },
        "routine_medical_review": {
            "en": "Follow the home-care steps below and consult your local health worker or PHC doctor if symptoms persist.",
            "kn": "ಕೆಳಗಿನ ಮನೆ ಆರೈಕೆ ಕ್ರಮಗಳನ್ನು ಅನುಸರಿಸಿ ಮತ್ತು ಲಕ್ಷಣಗಳು ಮುಂದುವರಿದರೆ ಸ್ಥಳೀಯ ಆರೋಗ್ಯ ಕಾರ್ಯಕರ್ತರು ಅಥವಾ ಪಿಎಚ್‌ಸಿ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
            "hi": "नीचे दिए गए घरेलू देखभाल के उपाय अपनाएं और लक्षण बने रहने पर नजदीकी स्वास्थ्य कर्मी या पीएचसी डॉक्टर से मिलें।",
        },
        "insufficient_information": {
            "en": "Please speak with the clinic health worker or doctor for a direct assessment.",
            "kn": "ನೇರ ತಪಾಸಣೆಗಾಗಿ ದಯವಿಟ್ಟು ಆರೋಗ್ಯ ಕಾರ್ಯಕರ್ತರು ಅಥವಾ ವೈದ್ಯರೊಂದಿಗೆ ಮಾತನಾಡಿ.",
            "hi": "सीधी जांच के लिए कृपया स्वास्थ्य कर्मी या डॉक्टर से बात करें।",
        },
    }

    followup_defaults = {
        "emergency_attention": {
            "en": "Immediate emergency evaluation now; do not wait for symptoms to settle.",
            "kn": "ಈಗಲೇ ತುರ್ತು ತಪಾಸಣೆ ಅಗತ್ಯ; ಲಕ್ಷಣಗಳು ಕಡಿಮೆಯಾಗುತ್ತವೆ ಎಂದು ಕಾಯಬೇಡಿ.",
            "hi": "अभी तुरंत आपातकालीन जांच कराएं; लक्षण कम होने का इंतजार न करें।",
        },
        "urgent_medical_review": {
            "en": "See a doctor today and re-check vitals within 12–24 hours.",
            "kn": "ಇಂದೇ ವೈದ್ಯರನ್ನು ಭೇಟಿ ಮಾಡಿ ಮತ್ತು 12–24 ಗಂಟೆಗಳಲ್ಲಿ ಜೀವಸೂಚಕಗಳನ್ನು ಮರುಪರೀಕ್ಷಿಸಿ.",
            "hi": "आज ही डॉक्टर को दिखाएं और 12–24 घंटे में दोबारा जांच कराएं।",
        },
        "routine_medical_review": {
            "en": "Re-screen at the kiosk or visit PHC within 24–48 hours if symptoms do not improve.",
            "kn": "24–48 ಗಂಟೆಗಳಲ್ಲಿ ಸುಧಾರಣೆ ಕಾಣದಿದ್ದರೆ ಕಿಯೋಸ್ಕ್‌ನಲ್ಲಿ ಮರುಪರೀಕ್ಷಿಸಿ ಅಥವಾ ಪಿಎಚ್‌ಸಿಗೆ ಭೇಟಿ ನೀಡಿ.",
            "hi": "24–48 घंटे में सुधार न हो तो कियोस्क पर दोबारा जांच कराएं या पीएचसी जाएं।",
        },
        "insufficient_information": {
            "en": "Complete an in-person check with a health worker today.",
            "kn": "ಇಂದು ಆರೋಗ್ಯ ಕಾರ್ಯಕರ್ತರೊಂದಿಗೆ ನೇರ ತಪಾಸಣೆ ಪೂರ್ಣಗೊಳಿಸಿ.",
            "hi": "आज स्वास्थ्य कर्मी से प्रत्यक्ष जांच पूरी कराएं।",
        },
    }

    doctor_questions = {
        "en": [
            f"I have had {cat_txt} for {duration_code.replace('_', ' ')} — what checkup or test do I need?",
            "Which warning signs mean I should return immediately?",
        ],
        "kn": [
            f"ನನಗೆ {duration_code.replace('_', ' ')} ಗಳಿಂದ {cat_txt} ಇದೆ — ಯಾವ ಪರೀಕ್ಷೆ ಅಗತ್ಯವಿದೆ?",
            "ಯಾವ ಲಕ್ಷಣಗಳು ಕಂಡರೆ ನಾನು ತಕ್ಷಣ ಮರಳಿ ಬರಬೇಕು?",
        ],
        "hi": [
            f"मुझे {duration_code.replace('_', ' ')} से यह समस्या है — मुझे कौन सी जांच करानी चाहिए?",
            "किन लक्षणों के दिखने पर मुझे तुरंत वापस आना चाहिए?",
        ],
    }[language]

    kb_dos = _dedupe_list(dos, 4)
    kb_nutrition = _dedupe_list(nutrition, 3)
    kb_wellness = _dedupe_list(wellness, 3)
    kb_warnings = _dedupe_list(warnings, 4)
    kb_referral = referral_defaults[risk_category][language]
    kb_followup = followup_defaults[risk_category][language]
    kb_spoken = f"{risk_label}. {kb_dos[0]} {kb_nutrition[0]} {kb_referral}"

    # 2. LLM Dynamic Brain Next (Ollama RAG) — when online/enabled
    if not offline_mode and settings.ollama_enabled:
        lang_label = {"en": "English", "kn": "Kannada", "hi": "Hindi"}[language]
        sys_prompt = (
            "You are Aarogya Mitra, a compassionate rural healthcare guidance assistant. "
            f"Respond ONLY in valid JSON in {lang_label}. "
            "Use the provided Indian PHC/WHO RAG snippets and patient summary to give practical, "
            "personalized hydration, nutrition, safe activity, hygiene, sleep, warning signs, and referral guidance. "
            "CRITICAL SAFETY RULES: NEVER diagnose a disease, NEVER prescribe medicines/tablets/antibiotics/dosages, "
            "and NEVER downgrade the assigned risk_category."
        )
        usr_prompt = json.dumps(
            {
                "patient_summary": patient_summary,
                "free_text_complaint": free_text_description or "",
                "risk_category": risk_category,
                "health_indicators": [i.model_dump() for i in indicators],
                "rag_grounding": {
                    "dos": kb_dos,
                    "nutrition_hydration": kb_nutrition,
                    "wellness_precautions": kb_wellness,
                    "warning_signs": kb_warnings,
                    "referral": kb_referral,
                },
                "required_json_keys": [
                    "immediate_recommendations",
                    "nutrition_and_hydration",
                    "wellness_and_precautions",
                    "warning_signs",
                    "referral_guidance",
                    "follow_up_plan",
                    "questions_for_doctor",
                    "spoken_summary",
                ],
            },
            ensure_ascii=False,
        )
        raw_llm = _call_ollama_json(sys_prompt, usr_prompt)
        if raw_llm:
            try:
                llm_out = _OllamaGuidanceOutput.model_validate_json(raw_llm)
                # 3. Python Output Guardrail Last
                safe_dos = _filter_safe_lines(llm_out.immediate_recommendations, kb_dos)
                safe_nut = _filter_safe_lines(llm_out.nutrition_and_hydration, kb_nutrition)
                safe_well = _filter_safe_lines(llm_out.wellness_and_precautions, kb_wellness)
                safe_warn = _filter_safe_lines(llm_out.warning_signs, kb_warnings)
                safe_ref = (
                    llm_out.referral_guidance
                    if not _contains_banned_claim(llm_out.referral_guidance)
                    else kb_referral
                )
                safe_fup = (
                    llm_out.follow_up_plan
                    if not _contains_banned_claim(llm_out.follow_up_plan)
                    else kb_followup
                )
                safe_q = _filter_safe_lines(llm_out.questions_for_doctor, doctor_questions)
                safe_spoken = (
                    llm_out.spoken_summary
                    if not _contains_banned_claim(llm_out.spoken_summary)
                    else kb_spoken
                )
                return CareGuidancePlan(
                    patient_health_summary=patient_summary,
                    health_indicators=indicators,
                    risk_and_urgency_label=risk_label,
                    immediate_recommendations=safe_dos,
                    nutrition_and_hydration=safe_nut,
                    wellness_and_precautions=safe_well,
                    warning_signs=safe_warn,
                    referral_guidance=safe_ref,
                    follow_up_plan=safe_fup,
                    questions_for_doctor=safe_q,
                    spoken_summary=safe_spoken,
                    guidance_source="ollama_rag",
                    model_used=settings.ollama_model,
                )
            except Exception as exc:
                logger.info("Ollama guidance parse/guardrail fallback: %s", exc)

    return CareGuidancePlan(
        patient_health_summary=patient_summary,
        health_indicators=indicators,
        risk_and_urgency_label=risk_label,
        immediate_recommendations=kb_dos,
        nutrition_and_hydration=kb_nutrition,
        wellness_and_precautions=kb_wellness,
        warning_signs=kb_warnings,
        referral_guidance=kb_referral,
        follow_up_plan=kb_followup,
        questions_for_doctor=doctor_questions,
        spoken_summary=kb_spoken,
        guidance_source="clinical_kb_fallback",
        model_used=None,
    )
