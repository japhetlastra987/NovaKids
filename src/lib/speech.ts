import { ParentSettings } from '../types';

let cachedVoices: SpeechSynthesisVoice[] = [];
let queueTimer: number | null = null;
let speakGeneration = 0;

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

  // Regional priority: Mexican / US Latin Spanish first
  if (lang === 'es-mx') score += 120;
  else if (lang === 'es-us') score += 110;
  else if (/^es-(419|co|ar|cl|pe|ve|ec|gt|cr|pa|uy|bo|do|pr)/.test(lang)) score += 90;
  else if (lang === 'es-es') score += 40;
  else if (lang.startsWith('es')) score += 60;

  // Quality & warmth priority requested order
  if (/\bnatural\b/.test(name)) score += 400;
  if (/\bonline\b/.test(name)) score += 320;
  if (/\bgoogle\b/.test(name)) score += 260;
  if (/\bdalia\b/.test(name)) score += 220;
  if (/\bpaulina\b/.test(name)) score += 200;
  if (/\bsabina\b/.test(name)) score += 180;
  if (/neural|wavenet|studio/.test(name)) score += 150;
  if (/sofia|camila|elena|lucia|paloma|renata|isabela|monica|angelica/.test(name)) score += 80;

  // Penalize overly robotic legacy voices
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
 * Splits text into natural phrases keeping punctuation for expressive intonation,
 * pausing 220ms between clauses so speech sounds calm and human.
 */
function splitIntoPhrases(text: string): string[] {
  const parts = text
    .split(/(?<=[.,;:!?¿¡—])\s+/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0 && !/^[¿¡]+$/.test(p));
  if (parts.length === 0) return [text];
  // Further split very long phrases on commas if not already split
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

export function speakText(raw: string, overrideRate?: number) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  if (!currentSettings.voiceEnabled) return;

  const clean = cleanSpeechText(raw);
  if (!clean) return;

  cancelSpeech();
  const gen = speakGeneration;
  const phrases = splitIntoPhrases(clean);
  const chosen = getPreferredVoice();
  const rate = overrideRate ?? currentSettings.voiceRate ?? 0.94;
  const pitch = 1.06;

  let index = 0;

  const speakNext = () => {
    if (gen !== speakGeneration) return;
    if (index >= phrases.length) return;
    const chunk = phrases[index++];
    try {
      const u = new SpeechSynthesisUtterance(chunk);
      u.lang = chosen?.lang || 'es-MX';
      u.rate = rate;
      u.pitch = pitch;
      if (chosen) u.voice = chosen;

      const finish = () => {
        if (gen !== speakGeneration) return;
        if (index < phrases.length) {
          queueTimer = window.setTimeout(speakNext, 220);
        }
      };

      u.onend = finish;
      u.onerror = finish;
      window.speechSynthesis.speak(u);
    } catch {
      // Ignore speech synthesis errors on restricted devices
    }
  };

  speakNext();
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
