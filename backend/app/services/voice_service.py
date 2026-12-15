import asyncio
import base64
from concurrent.futures import ThreadPoolExecutor
from dataclasses import dataclass
from html import escape
import json
from typing import Optional, Protocol

import httpx

from app.core.config import settings
from app.core.logging import logger
from app.schemas.voice import VoiceLocale, VoiceTranscribeOut
from app.services.gemini_symptom_service import (
    GEMINI_INTERACTIONS_ENDPOINT,
    _extract_output_text_from_interaction,
)

_LOCALE_NAMES: dict[VoiceLocale, str] = {
    "kn-IN": "Kannada (India)",
    "hi-IN": "Hindi (India)",
    "en-IN": "Indian English",
}

_AZURE_NEURAL_VOICES: dict[VoiceLocale, str] = {
    "kn-IN": "kn-IN-SapnaNeural",
    "hi-IN": "hi-IN-SwaraNeural",
    "en-IN": "en-IN-NeerjaNeural",
}

_GOOGLE_TTS_VOICES: dict[VoiceLocale, str] = {
    "kn-IN": "kn-IN-Wavenet-A",
    "hi-IN": "hi-IN-Neural2-A",
    "en-IN": "en-IN-Neural2-A",
}

_TRANSCRIBE_INSTRUCTION = (
    "You are a verbatim speech-to-text transcriber. "
    "Transcribe ONLY what the speaker actually said in the target language script "
    "(Kannada script for kn-IN, Devanagari script for hi-IN, English for en-IN). "
    "Return JSON: {\"transcript\": \"...\"}. "
    "Do NOT translate, summarize, answer questions, diagnose, or invent words. "
    "If no intelligible speech is present, return {\"transcript\": \"\"}."
)


class VoiceSynthesisUnavailableError(Exception):
    """Raised cleanly when no online or local TTS backend can synthesize the requested locale."""


@dataclass(frozen=True)
class SynthesizedAudioResult:
    audio_bytes: bytes
    content_type: str
    provider: str
    voice_name: str


class VoiceTranscriptionGateway(Protocol):
    """Protocol supporting optional cloud STT providers cleanly without exposing secrets."""

    def is_configured(self) -> bool: ...

    def active_provider_name(self) -> str: ...

    def transcribe_audio(
        self, *, audio_base64: str, mime_type: str, locale: VoiceLocale
    ) -> VoiceTranscribeOut: ...


class VoiceSynthesisGateway(Protocol):
    """Protocol supporting optional cloud neural TTS synthesis for browsers missing local voices."""

    def is_configured(self) -> bool: ...

    def active_provider_name(self) -> str: ...

    def synthesize_speech(
        self, *, text: str, locale: VoiceLocale
    ) -> SynthesizedAudioResult: ...


def _azure_configured() -> bool:
    return bool(
        (settings.azure_speech_key or "").strip()
        and (settings.azure_speech_region or "").strip()
    )


def _google_cloud_configured() -> bool:
    return bool((settings.google_cloud_speech_api_key or "").strip())


def _gemini_configured() -> bool:
    return bool((settings.gemini_api_key or "").strip())


class HttpAzureSpeechGateway:
    """Backend-only Microsoft Azure AI Speech REST client supporting kn-IN, hi-IN, en-IN."""

    def is_configured(self) -> bool:
        return _azure_configured()

    def transcribe_audio(
        self, *, audio_base64: str, mime_type: str, locale: VoiceLocale
    ) -> VoiceTranscribeOut:
        key = (settings.azure_speech_key or "").strip()
        region = (settings.azure_speech_region or "").strip()
        if not key or not region:
            return VoiceTranscribeOut(
                transcript="",
                locale=locale,
                provider="azure_ai_speech",
                status="api_key_missing",
                message="Azure Speech key/region is not configured.",
            )

        try:
            audio_raw = base64.b64decode(audio_base64, validate=True)
        except Exception:
            return VoiceTranscribeOut(
                transcript="",
                locale=locale,
                provider="azure_ai_speech",
                status="unavailable",
                message="Invalid base64 audio payload.",
            )

        if mime_type == "audio/wav":
            content_type = "audio/wav; codecs=audio/pcm; samplerate=16000"
        elif mime_type == "audio/ogg":
            content_type = "audio/ogg; codecs=opus"
        else:
            return VoiceTranscribeOut(
                transcript="",
                locale=locale,
                provider="azure_ai_speech",
                status="unavailable",
                message="Azure Short Audio REST STT requires audio/wav (PCM 16kHz) or audio/ogg (opus).",
            )

        url = (
            f"https://{region}.stt.speech.microsoft.com/speech/recognition/"
            f"conversation/cognitiveservices/v1?language={locale}&format=detailed"
        )
        try:
            with httpx.Client(timeout=settings.speech_timeout_seconds) as client:
                resp = client.post(
                    url,
                    headers={
                        "Ocp-Apim-Subscription-Key": key,
                        "Content-Type": content_type,
                        "Accept": "application/json",
                    },
                    content=audio_raw,
                )
        except (httpx.TimeoutException, httpx.RequestError) as exc:
            logger.warning("Azure STT unreachable (%s).", type(exc).__name__)
            return VoiceTranscribeOut(
                transcript="",
                locale=locale,
                provider="azure_ai_speech",
                status="unavailable",
                message="Azure STT service unreachable.",
            )

        if resp.status_code >= 400:
            logger.warning("Azure STT returned HTTP %s.", resp.status_code)
            return VoiceTranscribeOut(
                transcript="",
                locale=locale,
                provider="azure_ai_speech",
                status="unavailable",
                message="Azure STT rejected audio payload.",
            )

        payload = resp.json()
        text = str(payload.get("DisplayText") or "").strip()
        if not text:
            return VoiceTranscribeOut(
                transcript="",
                locale=locale,
                provider="azure_ai_speech",
                status="empty",
                message="No intelligible speech recognized.",
            )

        logger.info("Completed stateless Azure STT for locale=%s.", locale)
        return VoiceTranscribeOut(
            transcript=text,
            locale=locale,
            provider="azure_ai_speech",
            status="completed",
            message=None,
        )

    def synthesize_speech(self, *, text: str, locale: VoiceLocale) -> SynthesizedAudioResult:
        key = (settings.azure_speech_key or "").strip()
        region = (settings.azure_speech_region or "").strip()
        if not key or not region:
            raise VoiceSynthesisUnavailableError("Azure Speech credentials are not configured.")

        voice_name = _AZURE_NEURAL_VOICES[locale]
        ssml = (
            f"<speak version='1.0' xml:lang='{escape(locale)}'>"
            f"<voice xml:lang='{escape(locale)}' name='{escape(voice_name)}'>"
            f"{escape(text)}"
            f"</voice></speak>"
        )
        url = f"https://{region}.tts.speech.microsoft.com/cognitiveservices/v1"
        try:
            with httpx.Client(timeout=settings.speech_timeout_seconds) as client:
                resp = client.post(
                    url,
                    headers={
                        "Ocp-Apim-Subscription-Key": key,
                        "Content-Type": "application/ssml+xml",
                        "X-Microsoft-OutputFormat": "audio-24khz-48kbitrate-mono-mp3",
                        "User-Agent": "AarogyaPod-Kiosk",
                    },
                    content=ssml.encode("utf-8"),
                )
        except (httpx.TimeoutException, httpx.RequestError) as exc:
            logger.warning("Azure TTS unreachable (%s).", type(exc).__name__)
            raise VoiceSynthesisUnavailableError("Azure TTS unreachable.") from exc

        if resp.status_code >= 400 or not resp.content:
            logger.warning("Azure TTS failed HTTP %s.", resp.status_code)
            raise VoiceSynthesisUnavailableError("Azure TTS request failed.")

        logger.info("Completed stateless Azure TTS synthesis for locale=%s.", locale)
        return SynthesizedAudioResult(
            audio_bytes=resp.content,
            content_type="audio/mpeg",
            provider="azure_ai_speech",
            voice_name=voice_name,
        )


class HttpGoogleCloudSpeechGateway:
    """Backend-only Google Cloud STT & TTS REST v1 client supporting kn-IN, hi-IN, en-IN."""

    def is_configured(self) -> bool:
        return _google_cloud_configured()

    def transcribe_audio(
        self, *, audio_base64: str, mime_type: str, locale: VoiceLocale
    ) -> VoiceTranscribeOut:
        api_key = (settings.google_cloud_speech_api_key or "").strip()
        if not api_key:
            return VoiceTranscribeOut(
                transcript="",
                locale=locale,
                provider="google_cloud_speech",
                status="api_key_missing",
                message="Google Cloud Speech API key is not configured.",
            )

        stt_config: dict[str, object] = {
            "languageCode": locale,
            "enableAutomaticPunctuation": True,
        }
        if mime_type == "audio/webm":
            stt_config["encoding"] = "WEBM_OPUS"
            stt_config["sampleRateHertz"] = 48000
        elif mime_type == "audio/ogg":
            stt_config["encoding"] = "OGG_OPUS"
            stt_config["sampleRateHertz"] = 48000
        elif mime_type == "audio/wav":
            # WAV RIFF headers carry sample rate; LINEAR16 at 16kHz matches our 16k PCM encoder cleanly.
            stt_config["encoding"] = "LINEAR16"
            stt_config["sampleRateHertz"] = 16000
        else:
            stt_config["encoding"] = "LINEAR16"
            stt_config["sampleRateHertz"] = 16000

        body = {
            "config": stt_config,
            "audio": {"content": audio_base64},
        }
        try:
            with httpx.Client(timeout=settings.speech_timeout_seconds) as client:
                resp = client.post(
                    f"https://speech.googleapis.com/v1/speech:recognize?key={api_key}",
                    json=body,
                )
        except (httpx.TimeoutException, httpx.RequestError) as exc:
            logger.warning("Google Cloud STT unreachable (%s).", type(exc).__name__)
            return VoiceTranscribeOut(
                transcript="",
                locale=locale,
                provider="google_cloud_speech",
                status="unavailable",
                message="Google Cloud STT unreachable.",
            )

        if resp.status_code >= 400:
            logger.warning("Google Cloud STT HTTP %s.", resp.status_code)
            return VoiceTranscribeOut(
                transcript="",
                locale=locale,
                provider="google_cloud_speech",
                status="unavailable",
                message="Google Cloud STT returned an error.",
            )

        results = resp.json().get("results") or []
        parts = [
            str(r.get("alternatives", [{}])[0].get("transcript", "")).strip()
            for r in results
            if isinstance(r, dict)
        ]
        transcript = " ".join(p for p in parts if p).strip()
        if not transcript:
            return VoiceTranscribeOut(
                transcript="",
                locale=locale,
                provider="google_cloud_speech",
                status="empty",
                message="No intelligible speech recognized.",
            )

        logger.info("Completed stateless Google Cloud STT for locale=%s.", locale)
        return VoiceTranscribeOut(
            transcript=transcript,
            locale=locale,
            provider="google_cloud_speech",
            status="completed",
            message=None,
        )

    def synthesize_speech(self, *, text: str, locale: VoiceLocale) -> SynthesizedAudioResult:
        api_key = (settings.google_cloud_speech_api_key or "").strip()
        if not api_key:
            raise VoiceSynthesisUnavailableError("Google Cloud TTS credentials are not configured.")

        voice_name = _GOOGLE_TTS_VOICES[locale]
        body = {
            "input": {"text": text},
            "voice": {"languageCode": locale, "name": voice_name},
            "audioConfig": {"audioEncoding": "MP3"},
        }
        try:
            with httpx.Client(timeout=settings.speech_timeout_seconds) as client:
                resp = client.post(
                    f"https://texttospeech.googleapis.com/v1/text:synthesize?key={api_key}",
                    json=body,
                )
        except (httpx.TimeoutException, httpx.RequestError) as exc:
            logger.warning("Google Cloud TTS unreachable (%s).", type(exc).__name__)
            raise VoiceSynthesisUnavailableError("Google Cloud TTS unreachable.") from exc

        if resp.status_code >= 400:
            logger.warning("Google Cloud TTS failed HTTP %s.", resp.status_code)
            raise VoiceSynthesisUnavailableError("Google Cloud TTS request failed.")

        raw_audio = resp.json().get("audioContent")
        if not isinstance(raw_audio, str) or not raw_audio.strip():
            raise VoiceSynthesisUnavailableError("Empty Google Cloud TTS audio payload.")

        audio_bytes = base64.b64decode(raw_audio)
        logger.info("Completed stateless Google Cloud TTS synthesis for locale=%s.", locale)
        return SynthesizedAudioResult(
            audio_bytes=audio_bytes,
            content_type="audio/mpeg",
            provider="google_cloud_speech",
            voice_name=voice_name,
        )


class HttpGeminiVoiceGateway:
    """Backend-only stateless Gemini audio transcription fallback (STT only)."""

    def is_configured(self) -> bool:
        return _gemini_configured()

    def transcribe_audio(
        self, *, audio_base64: str, mime_type: str, locale: VoiceLocale
    ) -> VoiceTranscribeOut:
        api_key = (settings.gemini_api_key or "").strip()
        if not api_key:
            return VoiceTranscribeOut(
                transcript="",
                locale=locale,
                provider="backend_gemini_stt",
                status="api_key_missing",
                message="Online Gemini transcription is not configured.",
            )

        try:
            base64.b64decode(audio_base64, validate=True)
        except Exception:
            return VoiceTranscribeOut(
                transcript="",
                locale=locale,
                provider="backend_gemini_stt",
                status="unavailable",
                message="Invalid base64 audio payload.",
            )

        request_body = {
            "model": settings.gemini_model,
            "system_instruction": _TRANSCRIBE_INSTRUCTION,
            "store": False,
            "input": [
                {
                    "type": "text",
                    "text": f"Target language: {_LOCALE_NAMES[locale]} ({locale}). Transcribe verbatim.",
                },
                {
                    "type": "audio",
                    "data": audio_base64,
                    "mime_type": mime_type,
                },
            ],
        }

        try:
            with httpx.Client(timeout=settings.gemini_timeout_seconds) as client:
                response = client.post(
                    GEMINI_INTERACTIONS_ENDPOINT,
                    headers={
                        "x-goog-api-key": api_key,
                        "Content-Type": "application/json",
                    },
                    json=request_body,
                )
        except (httpx.TimeoutException, httpx.RequestError) as exc:
            logger.warning("Online voice transcription unreachable (%s).", type(exc).__name__)
            return VoiceTranscribeOut(
                transcript="",
                locale=locale,
                provider="backend_gemini_stt",
                status="unavailable",
                message="Online speech transcription service is unreachable.",
            )

        if response.status_code >= 400:
            logger.warning("Online voice transcription returned HTTP %s.", response.status_code)
            return VoiceTranscribeOut(
                transcript="",
                locale=locale,
                provider="backend_gemini_stt",
                status="unavailable",
                message="Online speech transcription failed cleanly.",
            )

        try:
            raw_text = _extract_output_text_from_interaction(response.json()).strip()
            if raw_text.startswith("{"):
                parsed = json.loads(raw_text)
                transcript = str(parsed.get("transcript", "")).strip()
            else:
                transcript = raw_text
        except Exception:
            transcript = ""

        if not transcript:
            return VoiceTranscribeOut(
                transcript="",
                locale=locale,
                provider="backend_gemini_stt",
                status="empty",
                message="No intelligible speech recognized.",
            )

        logger.info("Completed stateless Gemini voice transcription for locale=%s.", locale)
        return VoiceTranscribeOut(
            transcript=transcript,
            locale=locale,
            provider="backend_gemini_stt",
            status="completed",
            message=None,
        )


class EdgeNeuralTTSGateway:
    """Soft-speaking Microsoft Neural TTS via edge-tts (no API key required)."""

    def is_configured(self) -> bool:
        try:
            import edge_tts  # noqa: F401
            return True
        except ImportError:
            return False

    def synthesize_speech(self, *, text: str, locale: VoiceLocale) -> SynthesizedAudioResult:
        try:
            import edge_tts
        except ImportError as exc:
            raise VoiceSynthesisUnavailableError("edge-tts is not installed.") from exc

        voice = _AZURE_NEURAL_VOICES.get(locale, "en-IN-NeerjaNeural")

        async def _collect_mp3() -> bytes:
            communicate = edge_tts.Communicate(
                text=text,
                voice=voice,
                rate="-8%",
                pitch="-2Hz",
            )
            chunks: list[bytes] = []
            async for chunk in communicate.stream():
                if chunk.get("type") == "audio" and chunk.get("data"):
                    chunks.append(chunk["data"])
            return b"".join(chunks)

        try:
            with ThreadPoolExecutor(max_workers=1) as pool:
                audio_bytes = pool.submit(asyncio.run, _collect_mp3()).result(
                    timeout=settings.speech_timeout_seconds
                )
        except Exception as exc:
            logger.warning("EdgeNeuralTTS failed: %s", exc)
            raise VoiceSynthesisUnavailableError("Edge neural TTS unavailable.") from exc

        if not audio_bytes:
            raise VoiceSynthesisUnavailableError("Edge neural TTS returned empty audio.")

        return SynthesizedAudioResult(
            audio_bytes=audio_bytes,
            content_type="audio/mpeg",
            provider="edge_neural_tts",
            voice_name=voice,
        )


class CoordinatedVoiceGateway:
    """
    Coordinates online backend speech providers in strict priority order:
    Azure AI Speech -> Google Cloud Speech -> Gemini Multimodal (STT only).
    Never logs patient PII or raw audio, never fakes offline voice capability.
    """

    def __init__(self) -> None:
        self.azure = HttpAzureSpeechGateway()
        self.google = HttpGoogleCloudSpeechGateway()
        self.gemini = HttpGeminiVoiceGateway()
        self.edge_tts = EdgeNeuralTTSGateway()

    def is_configured(self) -> bool:
        return (
            self.azure.is_configured()
            or self.google.is_configured()
            or self.gemini.is_configured()
        )

    def is_tts_configured(self) -> bool:
        return (
            self.azure.is_configured()
            or self.google.is_configured()
            or self.edge_tts.is_configured()
        )

    def active_provider_name(self) -> str:
        pref = settings.preferred_speech_provider.strip().lower()
        if pref == "azure" and self.azure.is_configured():
            return "azure_ai_speech"
        if pref == "google" and self.google.is_configured():
            return "google_cloud_speech"
        if self.azure.is_configured():
            return "azure_ai_speech"
        if self.google.is_configured():
            return "google_cloud_speech"
        if self.gemini.is_configured():
            return "backend_gemini_stt"
        return "browser_web_speech_only"

    def active_tts_provider_name(self) -> str:
        if self.azure.is_configured():
            return "azure_ai_speech"
        if self.google.is_configured():
            return "google_cloud_speech"
        if self.edge_tts.is_configured():
            return "edge_neural_tts"
        return "browser_speech_synthesis_only"

    def _ordered_stt_gateways(self) -> list[tuple[str, object]]:
        pref = settings.preferred_speech_provider.strip().lower()
        candidates: list[tuple[str, object]] = []
        if pref == "google":
            order = [("google_cloud_speech", self.google), ("azure_ai_speech", self.azure), ("backend_gemini_stt", self.gemini)]
        elif pref == "gemini":
            order = [("backend_gemini_stt", self.gemini), ("azure_ai_speech", self.azure), ("google_cloud_speech", self.google)]
        else:
            order = [("azure_ai_speech", self.azure), ("google_cloud_speech", self.google), ("backend_gemini_stt", self.gemini)]
        for name, gw in order:
            if gw.is_configured():  # type: ignore[attr-defined]
                candidates.append((name, gw))
        return candidates

    def transcribe_audio(
        self, *, audio_base64: str, mime_type: str, locale: VoiceLocale
    ) -> VoiceTranscribeOut:
        ordered = self._ordered_stt_gateways()
        if not ordered:
            return self.gemini.transcribe_audio(
                audio_base64=audio_base64, mime_type=mime_type, locale=locale
            )
        last_result: Optional[VoiceTranscribeOut] = None
        for _, gw in ordered:
            result = gw.transcribe_audio(  # type: ignore[attr-defined]
                audio_base64=audio_base64, mime_type=mime_type, locale=locale
            )
            last_result = result
            if result.status != "unavailable":
                return result
        return last_result  # type: ignore[return-value]

    def synthesize_speech(self, *, text: str, locale: VoiceLocale) -> SynthesizedAudioResult:
        pref = settings.preferred_speech_provider.strip().lower()
        tts_order = (
            [self.google, self.azure, self.edge_tts]
            if pref == "google"
            else [self.azure, self.google, self.edge_tts]
        )
        last_exc: Optional[VoiceSynthesisUnavailableError] = None
        for gw in tts_order:
            if not gw.is_configured():
                continue
            try:
                return gw.synthesize_speech(text=text, locale=locale)
            except VoiceSynthesisUnavailableError as exc:
                last_exc = exc
        if last_exc is not None:
            raise last_exc
        raise VoiceSynthesisUnavailableError(
            "No backend cloud TTS provider (Azure Speech / Google Cloud TTS) is configured."
        )


_default_voice_gateway = CoordinatedVoiceGateway()


def get_voice_transcription_gateway() -> VoiceTranscriptionGateway:
    return _default_voice_gateway


def get_voice_synthesis_gateway() -> VoiceSynthesisGateway:
    return _default_voice_gateway
