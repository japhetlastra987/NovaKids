import { AGE_STAGE_META, AgeStage, ParentSettings } from '../types';

let cachedVoices: SpeechSynthesisVoice[] = [];
let queueTimer: number | null = null;
let speakGeneration = 0;
let activeSpeechId = 0;
let activeAgeStage: AgeStage = 'primaria_baja';
let activeAudioEl: HTMLAudioElement | null = null;

// In-memory cache of Neural TTS audio Blob URLs so repeated phrases play instantly
const neuralAudioCache = new Map<string, string>();

let currentSettings: Pick<ParentSettings, 'voiceEnabled' | 'voiceName' | 'voiceRate'> = {
  voiceEnabled: true,
  voiceName: '',
  voiceRate: 0.94,
};

export function syncAgeStageForSpeech(stage?: AgeStage) {
  activeAgeStage = stage || 'primaria_baja';
}

export function getEffectiveSpeechRate(overrideRate?: number): number {
  if (typeof overrideRate === 'number' && Number.isFinite(overrideRate)) {
    return overrideRate;
  }
  const ageRate = AGE_STAGE_META[activeAgeStage]?.speechRate ?? 0.94;
  // Blend gently with user-chosen voiceRate if adjusted away from default 0.94
  const userRate = currentSettings.voiceRate ?? 0.94;
  if (Math.abs(userRate - 0.94) < 0.01) return ageRate;
  return Math.max(0.75, Math.min(1.22, Number(((ageRate + userRate) / 2).toFixed(2))));
}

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
  activeSpeechId++;
  if (queueTimer !== null) {
    window.clearTimeout(queueTimer);
    queueTimer = null;
  }
  if (activeAudioEl) {
    try {
      activeAudioEl.onended = null;
      activeAudioEl.onerror = null;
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

const SIMPLE_FRACTIONS: Record<string, string> = {
  '1/2': 'un medio',
  '1/3': 'un tercio',
  '2/3': 'dos tercios',
  '1/4': 'un cuarto',
  '2/4': 'dos cuartos',
  '3/4': 'tres cuartos',
  '1/5': 'un quinto',
  '2/5': 'dos quintos',
  '3/5': 'tres quintos',
  '4/5': 'cuatro quintos',
  '1/6': 'un sexto',
  '2/6': 'dos sextos',
  '3/6': 'tres sextos',
  '4/6': 'cuatro sextos',
  '5/6': 'cinco sextos',
  '1/8': 'un octavo',
  '2/8': 'dos octavos',
  '3/8': 'tres octavos',
  '4/8': 'cuatro octavos',
  '5/8': 'cinco octavos',
  '6/8': 'seis octavos',
  '7/8': 'siete octavos',
};

function cleanSpeechText(raw: string): string {
  return raw
    .replace(/<[^>]*>/g, ' ')
    // Strip emojis, pictographs, dingbats, ZWJ, and variation selectors
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2300}-\u{23FF}\u{2B00}-\u{2BFF}\u{FE0E}\u{FE0F}\u{200D}]/gu, '')
    // Replace decorative symbols/bullets/arrows with natural spoken cues or spaces
    .replace(/[★☆✦✧♪♫🎵🎶✨💡🔒⭐🚀❤️🧡💛💚💙💜🤍🕊️]/gu, ' ')
    .replace(/\s*[→➜➔]\s*/g, ', luego ')
    .replace(/\s*[←]\s*/g, ' ')
    .replace(/[·•▪▫►▸]/g, ', ')
    // Normalize smart quotes and dashes for smooth breathing pauses
    .replace(/[“”«»]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/\s*[—–]\s*/g, ', ')
    // Pronounce simple fractions naturally in Spanish
    .replace(/\b(\d+)\s*\/\s*(\d+)\b/g, (match, n, d) => SIMPLE_FRACTIONS[`${n}/${d}`] ?? `${n} de ${d}`)
    // Pronounce math operators cleanly
    .replace(/\s*×\s*/g, ' por ')
    .replace(/\s*÷\s*/g, ' entre ')
    .replace(/\s*−\s*/g, ' menos ')
    .replace(/\s*\+\s*/g, ' más ')
    .replace(/\s*=\s*\?\s*/g, ' es igual a ')
    .replace(/\s*=\s*/g, ' igual a ')
    // Blank placeholders
    .replace(/_{2,}/g, ' espacio ')
    // Collapse stray spaces right after opening marks or before closing marks
    .replace(/¿\s+/g, '¿')
    .replace(/¡\s+/g, '¡')
    .replace(/\s+([.,;:!?])/g, '$1')
    .replace(/([!?])\1+/g, '$1')
    .replace(/\s*\.{3,}\s*/g, '... ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/**
 * Splits text into natural phrases preserving Spanish opening marks (¿ ¡)
 * attached to their clause so intonation matches questions & exclamations cleanly.
 */
function splitIntoPhrases(text: string): string[] {
  const parts = text
    .split(/(?<=[.!?…])\s+|(?<=[;:])\s+/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0 && !/^[¿¡.,;:]+$/.test(p));
  if (parts.length === 0) return [text];

  const result: string[] = [];
  for (const part of parts) {
    if (part.length > 68 && part.includes(',')) {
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
 * Dynamic human-like prosody pitch aligned to Spanish sentence melody.
 */
function getPhrasePitch(phrase: string, idx: number): number {
  if (phrase.includes('¿') || phrase.endsWith('?')) return 1.1;
  if (phrase.includes('¡') || phrase.endsWith('!')) return 1.07;
  if (phrase.endsWith(',')) return 1.04;
  if (phrase.endsWith('...')) return 1.01;
  return idx % 2 === 0 ? 1.03 : 1.0;
}

function getPauseMs(phrase: string): number {
  if (phrase.endsWith('?')) return 340;
  if (phrase.endsWith('!')) return 300;
  if (phrase.endsWith('...')) return 360;
  if (phrase.endsWith(',')) return 190;
  return 260;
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

function speakLocalProsody(
  clean: string,
  rate: number,
  speechId: number,
  onDone?: () => void
) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (speechId === activeSpeechId) onDone?.();
    return;
  }
  const phrases = splitIntoPhrases(clean);
  const chosen = getPreferredVoice();
  let index = 0;

  const finishAll = () => {
    if (speechId !== activeSpeechId) return;
    onDone?.();
  };

  const speakNext = () => {
    if (speechId !== activeSpeechId) return;
    if (index >= phrases.length) {
      finishAll();
      return;
    }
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
        if (speechId !== activeSpeechId) return;
        if (index < phrases.length) {
          queueTimer = window.setTimeout(speakNext, pauseMs);
        } else {
          finishAll();
        }
      };

      u.onend = finish;
      u.onerror = finish;
      window.speechSynthesis.speak(u);
    } catch {
      finishAll();
    }
  };

  speakNext();
}

export function speakText(raw: string, overrideRate?: number, onDone?: () => void) {
  // Always cancel any ongoing or queued utterance immediately before starting a new one
  cancelSpeech();

  if (typeof window === 'undefined') {
    onDone?.();
    return;
  }
  if (!currentSettings.voiceEnabled) {
    onDone?.();
    return;
  }

  const clean = cleanSpeechText(raw);
  if (!clean) {
    onDone?.();
    return;
  }

  const mySpeechId = activeSpeechId;
  const myGen = speakGeneration;
  const rate = getEffectiveSpeechRate(overrideRate);

  const hasNeuralConfig = Boolean(
    (import.meta.env.VITE_TTS_ENDPOINT as string | undefined)?.trim() ||
      (import.meta.env.VITE_ELEVENLABS_API_KEY as string | undefined)?.trim() ||
      (import.meta.env.VITE_TTS_API_KEY as string | undefined)?.trim()
  );

  if (hasNeuralConfig) {
    tryFetchNeuralAudio(clean, rate).then((url) => {
      if (mySpeechId !== activeSpeechId || myGen !== speakGeneration) return;
      if (url) {
        try {
          const audio = new Audio(url);
          activeAudioEl = audio;
          audio.onended = () => {
            if (activeAudioEl === audio) activeAudioEl = null;
            if (mySpeechId === activeSpeechId) onDone?.();
          };
          audio.onerror = () => {
            if (activeAudioEl === audio) activeAudioEl = null;
            if (mySpeechId === activeSpeechId) speakLocalProsody(clean, rate, mySpeechId, onDone);
          };
          audio.play().catch(() => {
            if (mySpeechId === activeSpeechId) speakLocalProsody(clean, rate, mySpeechId, onDone);
          });
          return;
        } catch {
          // Fall back silently
        }
      }
      speakLocalProsody(clean, rate, mySpeechId, onDone);
    });
    return;
  }

  speakLocalProsody(clean, rate, mySpeechId, onDone);
}

/**
 * Promise-based narration used by the strict 4-phase neuro-inclusive flow.
 * Always resolves even if voice is muted, unavailable, or stalls on Android WebView.
 */
export function speakTextAsync(raw: string, overrideRate?: number): Promise<void> {
  return new Promise((resolve) => {
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      resolve();
    };
    if (typeof window === 'undefined' || !currentSettings.voiceEnabled) {
      // Gentle silent reading delay when voice is muted so kids still see framing
      window.setTimeout(done, 1400);
      return;
    }
    const clean = cleanSpeechText(raw);
    const maxWaitMs = Math.max(2200, Math.min(12000, clean.length * 85 + 1600));
    const safetyTimer = window.setTimeout(done, maxWaitMs);
    speakText(raw, overrideRate, () => {
      window.clearTimeout(safetyTimer);
      done();
    });
  });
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
