import { ParentSettings } from '../types';

let cachedVoices: SpeechSynthesisVoice[] = [];
let queueTimer: number | null = null;
let speakGeneration = 0;
let activeAudioEl: HTMLAudioElement | null = null;

// In-memory cache of Neural TTS audio Blob URLs so repeated phrases play instantly
const neuralAudioCache = new Map<string, string>();

let currentSettings: Pick<ParentSettings, 'voiceEnabled' | 'voiceName' | 'voiceRate'> = {
  voiceEnabled: true,
  voiceName: '',
  voiceRate: 0.94,
};

/**
 * Prioritizes warm, neural Latin American Spanish voices.
 * Order: Natural -> Online -> Google -> Dalia -> Paulina -> Sabina,
 * with preference for es-MX and es-US locales.
 */
function rankVoice(v: SpeechSynthesisVoice): number {
  const name = v.name.toLowerCase();
  const lang = v.lang.toLowerCase().replace('_', '-');
  let score = 0;

  if (lang === 'es-mx') score += 120;
  else if (lang === 'es-us') score += 110;
  else if (/^es-(419|co|ar|cl|pe|ve|ec|gt|cr|pa|uy|bo|do|pr)/.test(lang)) score += 90;
  else if (lang === 'es-es') score += 40;
  else if (lang.startsWith('es')) score += 60;

  if (/\bnatural\b/.test(name)) score += 400;
  if (/\bonline\b/.test(name)) score += 320;
  if (/\bgoogle\b/.test(name)) score += 260;
  if (/\bdalia\b/.test(name)) score += 220;
  if (/\bpaulina\b/.test(name)) score += 200;
  if (/\bsabina\b/.test(name)) score += 180;
  if (/neural|wavenet|studio/.test(name)) score += 150;
  if (/sofia|camila|elena|lucia|paloma|renata|isabela|monica|angelica/.test(name)) score += 80;

  if (/espeak|festival|compact|david|jorge|pablo|helena desktop/.test(name)) score -= 90;

  return score;
}

export function formatVoiceLabel(v: SpeechSynthesisVoice): string {
  const cleanName = v.name
    .replace(/^Microsoft\s+/i, '')
    .replace(/^Google\s+/i, 'Google · ')
    .replace(/\s*Online\s*\(Natural\)\s*/i, ' (Natural) ')
    .replace(/\s*-\s*Spanish.*$/i, '')
    .trim();
  const region = v.lang.replace('_', '-');
  return `${cleanName} · ${region}`;
}

export function getSpanishVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const all = window.speechSynthesis.getVoices();
  const es = all.filter((v) => /^es([-_]|$)/i.test(v.lang));
  cachedVoices = [...es].sort((a, b) => rankVoice(b) - rankVoice(a));
  return cachedVoices;
}

export function getPreferredVoice(): SpeechSynthesisVoice | undefined {
  const voices = cachedVoices.length ? cachedVoices : getSpanishVoices();
  if (currentSettings.voiceName) {
    const exact = voices.find((v) => v.name === currentSettings.voiceName);
    if (exact) return exact;
  }
  return voices[0];
}

export function syncSpeechSettings(
  settings: Pick<ParentSettings, 'voiceEnabled' | 'voiceName' | 'voiceRate'>
) {
  currentSettings = { ...settings };
  if (!settings.voiceEnabled) {
    cancelSpeech();
  }
}

export function cancelSpeech() {
  speakGeneration++;
  if (queueTimer !== null) {
    window.clearTimeout(queueTimer);
    queueTimer = null;
  }
  if (activeAudioEl) {
    try {
      activeAudioEl.pause();
      activeAudioEl.currentTime = 0;
    } catch {
      // ignore
    }
    activeAudioEl = null;
  }
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // ignore
  }
}

function cleanSpeechText(raw: string): string {
  return raw
    .replace(/<[^>]*>/g, ' ')
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
    .replace(/\s*×\s*/g, ' por ')
    .replace(/\s*÷\s*/g, ' entre ')
    .replace(/\s*−\s*/g, ' menos ')
    .replace(/\s*\+\s*/g, ' más ')
    .replace(/\s*=\s*\?\s*/g, ' es igual a ')
    .replace(/___/g, 'espacio en blanco')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Splits text into natural phrases preserving punctuation so intonation
 * stays expressive, with real 250ms–300ms breathing pauses between clauses.
 */
function splitIntoPhrases(text: string): string[] {
  const parts = text
    .split(/(?<=[.,;:!?¿¡—])\s+/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0 && !/^[¿¡]+$/.test(p));
  if (parts.length === 0) return [text];

  const result: string[] = [];
  for (const part of parts) {
    if (part.length > 62 && part.includes(',')) {
      result.push(
        ...part
          .split(/(?<=,)\s+/)
          .map((x) => x.trim())
          .filter(Boolean)
      );
    } else {
      result.push(part);
    }
  }
  return result;
}

/**
 * Dynamic human-like prosody pitch between 1.02 and 1.12 depending on clause mood.
 */
function getPhrasePitch(phrase: string, idx: number): number {
  if (phrase.includes('¿') || phrase.endsWith('?')) return 1.11;
  if (phrase.includes('¡') || phrase.endsWith('!')) return 1.09;
  if (phrase.endsWith(',')) return 1.05;
  return idx % 2 === 0 ? 1.04 : 1.02;
}

function getPauseMs(phrase: string): number {
  if (phrase.endsWith('?') || phrase.endsWith('!')) return 290;
  return 250;
}

function base64ToBlobUrl(b64: string, mime = 'audio/mp3'): string {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return URL.createObjectURL(new Blob([bytes], { type: mime }));
}

/**
 * Optional Neural TTS fetcher supporting:
 * 1) Server-side proxy (VITE_TTS_ENDPOINT) — recommended for production
 * 2) ElevenLabs multilingual v2 (VITE_ELEVENLABS_API_KEY + optional VITE_ELEVENLABS_VOICE_ID)
 * 3) Google Cloud Neural2 es-MX (VITE_TTS_API_KEY)
 * Never stores or displays API keys in UI.
 */
async function tryFetchNeuralAudio(text: string, rate: number): Promise<string | null> {
  const cacheKey = `${rate.toFixed(2)}:${text}`;
  const cached = neuralAudioCache.get(cacheKey);
  if (cached) return cached;

  const endpoint = (import.meta.env.VITE_TTS_ENDPOINT as string | undefined)?.trim();
  const elevenKey = (import.meta.env.VITE_ELEVENLABS_API_KEY as string | undefined)?.trim();
  const elevenVoiceId =
    (import.meta.env.VITE_ELEVENLABS_VOICE_ID as string | undefined)?.trim() ||
    'XrExE9yKIg1WjnnlVkGX';
  const apiKey = (import.meta.env.VITE_TTS_API_KEY as string | undefined)?.trim();

  if (!endpoint && !elevenKey && !apiKey) return null;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return null;

  try {
    if (endpoint) {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, languageCode: 'es-MX', speakingRate: rate }),
      });
      if (!res.ok) return null;
      const blob = await res.blob();
      if (blob.size < 200) return null;
      const url = URL.createObjectURL(blob);
      neuralAudioCache.set(cacheKey, url);
      return url;
    }

    if (elevenKey) {
      const res = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(elevenVoiceId)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'xi-api-key': elevenKey,
            Accept: 'audio/mpeg',
          },
          body: JSON.stringify({
            text,
            model_id: 'eleven_multilingual_v2',
            voice_settings: {
              stability: 0.48,
              similarity_boost: 0.78,
              style: 0.35,
              use_speaker_boost: true,
              speed: Math.max(0.75, Math.min(1.15, rate)),
            },
          }),
        }
      );
      if (res.ok) {
        const blob = await res.blob();
        if (blob.size >= 200) {
          const url = URL.createObjectURL(blob);
          neuralAudioCache.set(cacheKey, url);
          return url;
        }
      }
    }

    if (apiKey) {
      const res = await fetch(
        `https://texttospeech.googleapis.com/v1/text:synthesize?key=${encodeURIComponent(apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            input: { text },
            voice: { languageCode: 'es-MX', name: 'es-MX-Neural2-A' },
            audioConfig: { audioEncoding: 'MP3', speakingRate: rate, pitch: 0.8 },
          }),
        }
      );
      if (!res.ok) return null;
      const json = (await res.json()) as { audioContent?: string };
      if (!json.audioContent) return null;
      const url = base64ToBlobUrl(json.audioContent, 'audio/mp3');
      neuralAudioCache.set(cacheKey, url);
      return url;
    }
  } catch {
    return null;
  }
  return null;
}

function speakLocalProsody(clean: string, rate: number, gen: number) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const phrases = splitIntoPhrases(clean);
  const chosen = getPreferredVoice();
  let index = 0;

  const speakNext = () => {
    if (gen !== speakGeneration) return;
    if (index >= phrases.length) return;
    const chunk = phrases[index];
    const pitch = getPhrasePitch(chunk, index);
    const pauseMs = getPauseMs(chunk);
    index++;

    try {
      const u = new SpeechSynthesisUtterance(chunk);
      u.lang = chosen?.lang || 'es-MX';
      u.rate = rate;
      u.pitch = pitch;
      if (chosen) u.voice = chosen;

      const finish = () => {
        if (gen !== speakGeneration) return;
        if (index < phrases.length) {
          queueTimer = window.setTimeout(speakNext, pauseMs);
        }
      };

      u.onend = finish;
      u.onerror = finish;
      window.speechSynthesis.speak(u);
    } catch {
      // Ignore synthesis errors on restricted devices
    }
  };

  speakNext();
}

export function speakText(raw: string, overrideRate?: number) {
  if (typeof window === 'undefined') return;
  if (!currentSettings.voiceEnabled) return;

  const clean = cleanSpeechText(raw);
  if (!clean) return;

  cancelSpeech();
  const gen = speakGeneration;
  const rate = overrideRate ?? currentSettings.voiceRate ?? 0.94;

  const hasNeuralConfig = Boolean(
    (import.meta.env.VITE_TTS_ENDPOINT as string | undefined)?.trim() ||
      (import.meta.env.VITE_ELEVENLABS_API_KEY as string | undefined)?.trim() ||
      (import.meta.env.VITE_TTS_API_KEY as string | undefined)?.trim()
  );

  if (hasNeuralConfig) {
    tryFetchNeuralAudio(clean, rate).then((url) => {
      if (gen !== speakGeneration) return;
      if (url) {
        try {
          const audio = new Audio(url);
          activeAudioEl = audio;
          audio.onended = () => {
            if (activeAudioEl === audio) activeAudioEl = null;
          };
          audio.play().catch(() => {
            speakLocalProsody(clean, rate, gen);
          });
          return;
        } catch {
          // Fall back silently
        }
      }
      speakLocalProsody(clean, rate, gen);
    });
    return;
  }

  speakLocalProsody(clean, rate, gen);
}

export function subscribeVoicesChanged(cb: (voices: SpeechSynthesisVoice[]) => void): () => void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return () => {};
  const handler = () => cb(getSpanishVoices());
  handler();
  window.speechSynthesis.addEventListener('voiceschanged', handler);
  return () => {
    window.speechSynthesis.removeEventListener('voiceschanged', handler);
  };
}
