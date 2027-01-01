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

// Keep strong references to active utterances so Chromium/Safari GC never cuts speech silently
const activeUtteranceRefs = new Set<SpeechSynthesisUtterance>();

export function unlockSpeechEngine() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    getSpanishVoices();
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
  } catch {
    // ignore
  }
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

  // Group into larger natural chunks (~240 chars max) instead of tiny micro-utterances
  // so mobile browsers never drop subsequent chunks due to gesture expiry.
  const rawSentences = splitIntoPhrases(clean);
  const chunks: string[] = [];
  let buf = '';
  for (const s of rawSentences) {
    if (!buf) {
      buf = s;
    } else if (buf.length + 1 + s.length <= 240) {
      buf = `${buf} ${s}`;
    } else {
      chunks.push(buf);
      buf = s;
    }
  }
  if (buf) chunks.push(buf);

  const chosen = getPreferredVoice();
  let index = 0;

  const finishAll = () => {
    if (speechId !== activeSpeechId) return;
    onDone?.();
  };

  const speakChunk = () => {
    if (speechId !== activeSpeechId) return;
    if (index >= chunks.length) {
      finishAll();
      return;
    }
    const chunk = chunks[index];
    const pitch = getPhrasePitch(chunk, index);
    index++;

    try {
      // Unstick Chromium / Android / Safari paused speech queue before speaking
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }

      const u = new SpeechSynthesisUtterance(chunk);
      u.lang = chosen?.lang || 'es-MX';
      u.rate = rate;
      u.pitch = pitch;
      u.volume = 1;
      if (chosen) u.voice = chosen;

      let handled = false;
      const doneOne = () => {
        if (handled) return;
        handled = true;
        activeUtteranceRefs.delete(u);
        if (speechId !== activeSpeechId) return;
        if (index < chunks.length) {
          queueTimer = window.setTimeout(speakChunk, 120);
        } else {
          finishAll();
        }
      };

      u.onend = doneOne;
      u.onerror = () => {
        // One gentle retry if canceled/interrupted wasn't requested by us
        if (speechId === activeSpeechId && !handled) {
          activeUtteranceRefs.delete(u);
          handled = true;
          if (index < chunks.length) {
            queueTimer = window.setTimeout(speakChunk, 100);
          } else {
            finishAll();
          }
        }
      };

      activeUtteranceRefs.add(u);
      window.speechSynthesis.speak(u);

      // Extra Chromium kick in case the engine froze in paused state after speak()
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    } catch {
      finishAll();
    }
  };

  speakChunk();
}

export function speakText(raw: string, overrideRate?: number, onDone?: () => void) {
  const synth =
    typeof window !== 'undefined' && 'speechSynthesis' in window
      ? window.speechSynthesis
      : null;
  const wasBusy = Boolean(synth && (synth.speaking || synth.pending));
  const hasAudio = Boolean(activeAudioEl);

  // Stop previous playback cleanly; avoid calling synth.cancel() on an idle engine
  // so mobile/Chromium browsers never drop the new utterance silently.
  activeUtteranceRefs.clear();
  if (wasBusy || hasAudio || queueTimer !== null) {
    cancelSpeech();
  } else {
    speakGeneration++;
    activeSpeechId++;
  }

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

  // Avoid Chromium bug where cancel() + synchronous speak() drops the new utterance silently.
  // When idle, call synchronously to preserve direct user-gesture unlock on iOS/Android.
  if (wasBusy) {
    queueTimer = window.setTimeout(() => {
      if (mySpeechId !== activeSpeechId || myGen !== speakGeneration) return;
      speakLocalProsody(clean, rate, mySpeechId, onDone);
    }, 60);
  } else {
    speakLocalProsody(clean, rate, mySpeechId, onDone);
  }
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

/**
 * Narrative sequencer with expressive pauses between paragraphs and age-tuned pacing:
 * - 0–5 years (bebes/inicial): warmer and slower (0.80–0.84) with gentle pauses
 * - 6–12 years (primaria): deeper epic storytelling pacing (0.90–0.94)
 * - 13+ (adolescentes): measured reflective tone (0.96)
 * Returns a cancel function.
 */
export function speakNarrativeSequence(
  paragraphs: string[],
  stage: AgeStage,
  onParagraph: (idx: number) => void,
  onDone: () => void
): () => void {
  let cancelled = false;
  let timerId: number | null = null;

  const rate =
    stage === 'bebes'
      ? 0.79
      : stage === 'inicial'
        ? 0.84
        : stage === 'primaria_baja'
          ? 0.9
          : stage === 'primaria_alta'
            ? 0.93
            : 0.96;

  const pauseMs = stage === 'bebes' || stage === 'inicial' ? 1050 : 750;

  const playIdx = (idx: number) => {
    if (cancelled) return;
    if (idx >= paragraphs.length) {
      onDone();
      return;
    }
    onParagraph(idx);
    const text = paragraphs[idx];
    if (!currentSettings.voiceEnabled) {
      const silentReadMs = Math.max(2400, Math.min(6200, text.length * 48));
      timerId = window.setTimeout(() => playIdx(idx + 1), silentReadMs);
      return;
    }
    speakText(text, rate, () => {
      if (cancelled) return;
      timerId = window.setTimeout(() => playIdx(idx + 1), pauseMs);
    });
  };

  playIdx(0);

  return () => {
    cancelled = true;
    if (timerId !== null) window.clearTimeout(timerId);
    cancelSpeech();
  };
}

/* ==================== MOTOR DE VOZ DUAL (ESPAÑOL + INGLÉS en-US) ==================== */
function rankEnglishVoice(v: SpeechSynthesisVoice): number {
  const name = v.name.toLowerCase();
  const lang = v.lang.toLowerCase().replace('_', '-');
  let score = 0;

  if (lang === 'en-us') score += 140;
  else if (lang === 'en-gb') score += 80;
  else if (lang.startsWith('en')) score += 60;

  if (/\bnatural\b/.test(name)) score += 350;
  if (/\bonline\b/.test(name)) score += 260;
  if (/\bgoogle\b/.test(name)) score += 220;
  if (/aria|jenny|ava|samantha|emma|sonia|allison|karen/.test(name)) score += 150;
  if (/neural|wavenet|studio/.test(name)) score += 120;
  if (/espeak|festival|compact/.test(name)) score -= 80;

  return score;
}

export function getEnglishVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const all = window.speechSynthesis.getVoices();
  return all
    .filter((v) => /^en([-_]|$)/i.test(v.lang))
    .sort((a, b) => rankEnglishVoice(b) - rankEnglishVoice(a));
}

export function getPreferredEnglishVoice(): SpeechSynthesisVoice | undefined {
  return getEnglishVoices()[0];
}

export function speakEnglish(
  raw: string,
  englishRate = 0.9,
  onDone?: () => void
): () => void {
  let cancelled = false;
  let safetyTimer: number | null = null;
  let startTimer: number | null = null;

  const finish = () => {
    if (safetyTimer !== null) {
      window.clearTimeout(safetyTimer);
      safetyTimer = null;
    }
    if (!cancelled) onDone?.();
  };

  if (typeof window === 'undefined' || !('speechSynthesis' in window) || !currentSettings.voiceEnabled) {
    finish();
    return () => {
      cancelled = true;
    };
  }

  const synth = window.speechSynthesis;
  const clean = cleanSpeechText(raw);
  if (!clean) {
    finish();
    return () => {
      cancelled = true;
    };
  }

  const wasBusy = synth.speaking || synth.pending;
  activeUtteranceRefs.clear();
  if (wasBusy || activeAudioEl || queueTimer !== null) {
    cancelSpeech();
  } else {
    speakGeneration++;
    activeSpeechId++;
  }

  const mySpeechId = activeSpeechId;

  const runSpeak = () => {
    if (cancelled || mySpeechId !== activeSpeechId) return;
    try {
      if (synth.paused) synth.resume();
      const u = new SpeechSynthesisUtterance(clean);
      const enVoice = getPreferredEnglishVoice();
      u.lang = enVoice?.lang || 'en-US';
      if (enVoice) u.voice = enVoice;
      u.rate = Math.max(0.55, Math.min(1.15, englishRate));
      u.pitch = 1.03;
      u.volume = 1;

      let settled = false;
      const doneOne = () => {
        if (settled) return;
        settled = true;
        activeUtteranceRefs.delete(u);
        if (mySpeechId === activeSpeechId) finish();
      };

      u.onend = doneOne;
      u.onerror = doneOne;
      activeUtteranceRefs.add(u);

      const estMs = Math.max(1800, Math.min(7500, clean.length * (150 / Math.max(0.55, u.rate)) + 1200));
      safetyTimer = window.setTimeout(doneOne, estMs);

      synth.speak(u);
      if (synth.paused) synth.resume();
    } catch {
      finish();
    }
  };

  // Give Chromium/Android a clean tick when switching from Spanish to English
  if (wasBusy) {
    startTimer = window.setTimeout(runSpeak, 110);
  } else {
    runSpeak();
  }

  return () => {
    cancelled = true;
    if (startTimer !== null) window.clearTimeout(startTimer);
    if (safetyTimer !== null) window.clearTimeout(safetyTimer);
    cancelSpeech();
  };
}

/**
 * Dual-language teacher flow:
 * 1) Guides in warm Spanish ("Mamá en inglés se dice...")
 * 2) Cleanly pauses so browser TTS resets locale safely
 * 3) Pronounces the English word clearly in en-US at the chosen speed (0.65x or 0.9x)
 */
export function speakBilingualIntro(
  spanishLead: string,
  englishWord: string,
  englishRate = 0.9,
  onPhase?: (phase: 'es' | 'en' | 'done') => void
): () => void {
  let cancelled = false;
  let pauseTimer: number | null = null;
  let cancelEn: (() => void) | null = null;

  if (!currentSettings.voiceEnabled) {
    onPhase?.('en');
    pauseTimer = window.setTimeout(() => {
      if (!cancelled) onPhase?.('done');
    }, 900);
    return () => {
      cancelled = true;
      if (pauseTimer !== null) window.clearTimeout(pauseTimer);
    };
  }

  onPhase?.('es');
  speakText(spanishLead, Math.min(0.95, getEffectiveSpeechRate()), () => {
    if (cancelled) return;
    pauseTimer = window.setTimeout(() => {
      if (cancelled) return;
      onPhase?.('en');
      cancelEn = speakEnglish(englishWord, englishRate, () => {
        if (!cancelled) onPhase?.('done');
      });
    }, 320);
  });

  return () => {
    cancelled = true;
    if (pauseTimer !== null) window.clearTimeout(pauseTimer);
    cancelEn?.();
    cancelSpeech();
  };
}


