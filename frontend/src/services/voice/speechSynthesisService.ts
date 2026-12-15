import { getApiBaseUrl } from '../apiClient';
import { kioskAudioActivation } from './audioActivationService';
import { findMatchingSpeechVoice, isSpeechSynthesisSupported } from './voiceCapabilityService';
import {
  SpeechSynthesisCallbacks,
  SpeechSynthesisProvider,
  VoiceLocale,
} from './voiceTypes';

function chunkSpeechText(raw: string, maxLen = 175): string[] {
  const clean = raw.replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  if (clean.length <= maxLen) return [clean];

  const sentences = clean.split(/(?<=[.!?।])\s+/);
  const chunks: string[] = [];
  let current = '';

  for (const sentence of sentences) {
    if (!current) {
      current = sentence;
    } else if (current.length + 1 + sentence.length <= maxLen) {
      current = `${current} ${sentence}`;
    } else {
      chunks.push(current);
      current = sentence;
    }
  }
  if (current) {
    chunks.push(current);
  }
  return chunks;
}

export class BrowserSpeechSynthesisProvider implements SpeechSynthesisProvider {
  private cancelDelayTimer: number | null = null;
  private startWatchdogTimer: number | null = null;
  private activeSessionToken = 0;

  isSupported(): boolean {
    return isSpeechSynthesisSupported();
  }

  hasVoiceForLocale(locale: VoiceLocale): { available: boolean; voiceName: string | null } {
    if (!this.isSupported()) {
      return { available: false, voiceName: null };
    }
    const matched = findMatchingSpeechVoice(locale);
    return {
      available: Boolean(matched),
      voiceName: matched?.name ?? null,
    };
  }

  private clearTimers(): void {
    if (typeof window === 'undefined') return;
    if (this.cancelDelayTimer !== null) {
      window.clearTimeout(this.cancelDelayTimer);
      this.cancelDelayTimer = null;
    }
    if (this.startWatchdogTimer !== null) {
      window.clearTimeout(this.startWatchdogTimer);
      this.startWatchdogTimer = null;
    }
  }

  speak(text: string, locale: VoiceLocale, callbacks?: SpeechSynthesisCallbacks): void {
    const cleanText = text.trim();
    if (!cleanText || !this.isSupported()) {
      callbacks?.onError?.('TTS_UNAVAILABLE');
      return;
    }

    const matchedVoice = findMatchingSpeechVoice(locale);
    if (!matchedVoice) {
      callbacks?.onError?.('TTS_VOICE_UNAVAILABLE');
      return;
    }

    const sessionToken = ++this.activeSessionToken;
    const chunks = chunkSpeechText(cleanText);
    const wasSpeaking = Boolean(
      window.speechSynthesis.speaking || window.speechSynthesis.pending
    );

    this.clearTimers();
    if (wasSpeaking) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore cancel cleanup error
      }
    }

    const dispatchQueue = () => {
      if (sessionToken !== this.activeSessionToken) return;
      let chunkIdx = 0;
      let startedNotified = false;

      const speakNextChunk = () => {
        if (sessionToken !== this.activeSessionToken) return;
        const piece = chunks[chunkIdx];
        if (!piece) {
          this.clearTimers();
          callbacks?.onEnd?.();
          return;
        }

        try {
          if (typeof window.speechSynthesis.resume === 'function') {
            window.speechSynthesis.resume();
          }

          const utterance = new window.SpeechSynthesisUtterance(piece);
          utterance.lang = locale;
          utterance.voice = matchedVoice;
          utterance.rate = 0.94;

          // Detect silent Chromium autoplay blocks where neither onstart nor onerror fires
          if (!startedNotified && typeof window !== 'undefined') {
            this.clearTimers();
            const watchdogMs = matchedVoice.localService ? 1400 : 4500;
            this.startWatchdogTimer = window.setTimeout(() => {
              if (sessionToken === this.activeSessionToken && !startedNotified) {
                if (!window.speechSynthesis.speaking) {
                  kioskAudioActivation.markAutoplayBlocked();
                  callbacks?.onError?.('AUTOPLAY_BLOCKED');
                }
              }
            }, watchdogMs);
          }

          utterance.onstart = () => {
            if (sessionToken !== this.activeSessionToken) return;
            this.clearTimers();
            kioskAudioActivation.markPlaybackSucceeded();
            if (!startedNotified) {
              startedNotified = true;
              callbacks?.onStart?.();
            }
          };

          utterance.onend = () => {
            if (sessionToken !== this.activeSessionToken) return;
            chunkIdx += 1;
            if (chunkIdx < chunks.length) {
              speakNextChunk();
            } else {
              this.clearTimers();
              callbacks?.onEnd?.();
            }
          };

          utterance.onerror = (ev) => {
            if (sessionToken !== this.activeSessionToken) return;
            this.clearTimers();
            const rawErr = (ev as { error?: string })?.error ?? '';
            if (rawErr === 'not-allowed') {
              kioskAudioActivation.markAutoplayBlocked();
              callbacks?.onError?.('AUTOPLAY_BLOCKED');
              return;
            }
            if (rawErr === 'interrupted' || rawErr === 'canceled') {
              return;
            }
            callbacks?.onError?.('TTS_UNAVAILABLE');
          };

          window.speechSynthesis.speak(utterance);
        } catch {
          this.clearTimers();
          callbacks?.onError?.('TTS_UNAVAILABLE');
        }
      };

      speakNextChunk();
    };

    // Yield briefly after cancel() so Chromium does not silently drop the next utterance
    if (wasSpeaking && typeof window !== 'undefined') {
      this.cancelDelayTimer = window.setTimeout(dispatchQueue, 60);
    } else {
      dispatchQueue();
    }
  }

  stop(): void {
    this.activeSessionToken += 1;
    this.clearTimers();
    if (!this.isSupported()) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore synthesis cancel cleanup error
    }
  }
}

export class BackendNeuralSynthesisProvider implements SpeechSynthesisProvider {
  private backendAvailable = false;
  private activeAudio: HTMLAudioElement | null = null;
  private activeObjectUrl: string | null = null;
  private abortController: AbortController | null = null;
  private activeToken = 0;

  setBackendAvailable(available: boolean): void {
    this.backendAvailable = available;
  }

  isSupported(): boolean {
    return (
      this.backendAvailable &&
      typeof fetch === 'function' &&
      typeof Audio !== 'undefined' &&
      typeof URL !== 'undefined' &&
      typeof URL.createObjectURL === 'function'
    );
  }

  hasVoiceForLocale(locale: VoiceLocale): { available: boolean; voiceName: string | null } {
    if (!this.backendAvailable) {
      return { available: false, voiceName: null };
    }
    return { available: true, voiceName: `Cloud Neural (${locale})` };
  }

  private cleanupAudio(): void {
    if (this.abortController) {
      this.abortController.abort();
      this.abortController = null;
    }
    if (this.activeAudio) {
      try {
        this.activeAudio.pause();
        this.activeAudio.src = '';
      } catch {
        // Ignore HTMLAudioElement cleanup error
      }
      this.activeAudio = null;
    }
    if (this.activeObjectUrl && typeof URL.revokeObjectURL === 'function') {
      try {
        URL.revokeObjectURL(this.activeObjectUrl);
      } catch {
        // Ignore URL revoke error
      }
      this.activeObjectUrl = null;
    }
  }

  speak(text: string, locale: VoiceLocale, callbacks?: SpeechSynthesisCallbacks): void {
    this.stop();
    const clean = text.replace(/\s+/g, ' ').trim();
    if (!clean) {
      callbacks?.onEnd?.();
      return;
    }
    if (!this.isSupported()) {
      callbacks?.onError?.('TTS_VOICE_UNAVAILABLE');
      return;
    }

    const token = ++this.activeToken;
    const controller = new AbortController();
    this.abortController = controller;

    void fetch(`${getApiBaseUrl()}/api/voice/synthesize`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: clean, locale, offline_mode: false }),
      signal: controller.signal,
    })
      .then(async (response) => {
        if (token !== this.activeToken) return;
        if (!response.ok) {
          callbacks?.onError?.(response.status === 503 ? 'TTS_VOICE_UNAVAILABLE' : 'TTS_UNAVAILABLE');
          return;
        }
        const blob = await response.blob();
        if (token !== this.activeToken) return;
        const url = URL.createObjectURL(blob);
        this.activeObjectUrl = url;
        const audio = new Audio(url);
        this.activeAudio = audio;

        let started = false;
        audio.onplay = () => {
          if (token !== this.activeToken) return;
          kioskAudioActivation.markPlaybackSucceeded();
          if (!started) {
            started = true;
            callbacks?.onStart?.();
          }
        };
        audio.onended = () => {
          if (token !== this.activeToken) return;
          this.cleanupAudio();
          callbacks?.onEnd?.();
        };
        audio.onerror = () => {
          if (token !== this.activeToken) return;
          this.cleanupAudio();
          callbacks?.onError?.('TTS_UNAVAILABLE');
        };

        try {
          await audio.play();
        } catch (err) {
          if (token !== this.activeToken) return;
          const name = (err as { name?: string })?.name ?? '';
          this.cleanupAudio();
          if (name === 'NotAllowedError') {
            kioskAudioActivation.markAutoplayBlocked();
            callbacks?.onError?.('AUTOPLAY_BLOCKED');
          } else {
            callbacks?.onError?.('TTS_UNAVAILABLE');
          }
        }
      })
      .catch((err) => {
        if (token !== this.activeToken) return;
        if ((err as { name?: string })?.name === 'AbortError') return;
        this.cleanupAudio();
        callbacks?.onError?.('TTS_UNAVAILABLE');
      });
  }

  stop(): void {
    this.activeToken += 1;
    this.cleanupAudio();
  }
}

export class CoordinatedSpeechSynthesisProvider implements SpeechSynthesisProvider {
  private browser = new BrowserSpeechSynthesisProvider();
  private backend = new BackendNeuralSynthesisProvider();
  private activeMode: 'browser' | 'backend' | null = null;

  setBackendTtsAvailable(available: boolean): void {
    this.backend.setBackendAvailable(available);
  }

  isSupported(): boolean {
    return this.browser.isSupported() || this.backend.isSupported();
  }

  hasVoiceForLocale(locale: VoiceLocale): { available: boolean; voiceName: string | null } {
    const localMatch = this.browser.hasVoiceForLocale(locale);
    if (localMatch.available) {
      return localMatch;
    }
    return this.backend.hasVoiceForLocale(locale);
  }

  speak(text: string, locale: VoiceLocale, callbacks?: SpeechSynthesisCallbacks): void {
    this.stop();
    if (this.backend.isSupported()) {
      this.activeMode = 'backend';
      this.backend.speak(text, locale, callbacks);
      return;
    }
    const localMatch = this.browser.hasVoiceForLocale(locale);
    if (localMatch.available && this.browser.isSupported()) {
      this.activeMode = 'browser';
      this.browser.speak(text, locale, callbacks);
      return;
    }
    this.activeMode = 'browser';
    this.browser.speak(text, locale, callbacks);
  }

  stop(): void {
    if (this.activeMode === 'backend') {
      this.backend.stop();
    } else if (this.activeMode === 'browser') {
      this.browser.stop();
    } else {
      this.browser.stop();
      this.backend.stop();
    }
    this.activeMode = null;
  }
}

export const defaultSpeechSynthesisProvider: SpeechSynthesisProvider =
  new BrowserSpeechSynthesisProvider();

export const coordinatedSpeechSynthesisProvider = new CoordinatedSpeechSynthesisProvider();
