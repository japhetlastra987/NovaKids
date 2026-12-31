let ctx: AudioContext | null = null;
let sfxEnabled = true;
let unlockBound = false;

export function setSfxEnabled(val: boolean) {
  sfxEnabled = val;
}

function getACConstructor(): (typeof AudioContext) | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    AudioContext?: typeof AudioContext;
    webkitAudioContext?: typeof AudioContext;
  };
  return w.AudioContext || w.webkitAudioContext || null;
}

export function getAudioCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    if (!ctx) {
      const AC = getACConstructor();
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  } catch {
    return null;
  }
}

/**
 * Unlocks Web Audio on iOS Safari (iPad/iPhone) and Android Chrome by resuming
 * the singleton AudioContext and playing a silent 1-frame buffer inside a gesture.
 */
export function unlockAudioContext(): AudioContext | null {
  const ac = getAudioCtx();
  if (!ac) return null;
  try {
    if (ac.state === 'suspended') {
      ac.resume().catch(() => {});
    }
    const buffer = ac.createBuffer(1, 1, 22050);
    const src = ac.createBufferSource();
    src.buffer = buffer;
    src.connect(ac.destination);
    src.start(0);
  } catch {
    // Ignore restricted device errors
  }
  return ac;
}

function bindGlobalAudioUnlock() {
  if (typeof window === 'undefined' || unlockBound) return;
  unlockBound = true;
  const handler = () => {
    const ac = unlockAudioContext();
    if (ac && ac.state === 'running') {
      window.removeEventListener('pointerdown', handler, true);
      window.removeEventListener('touchstart', handler, true);
    }
  };
  window.addEventListener('pointerdown', handler, { capture: true, passive: true });
  window.addEventListener('touchstart', handler, { capture: true, passive: true });
}

bindGlobalAudioUnlock();

function getCtx(): AudioContext | null {
  bindGlobalAudioUnlock();
  return getAudioCtx();
}

export function testBellSound() {
  unlockAudioContext();
  const prev = sfxEnabled;
  sfxEnabled = true;
  playBellNote('DO', 0.45, 0);
  playBellNote('MI', 0.45, 0.14);
  playBellNote('SOL', 0.7, 0.28);
  sfxEnabled = prev;
}

export function playTone(
  freq: number,
  type: OscillatorType = 'sine',
  duration = 0.12,
  volume = 0.08,
  delay = 0
) {
  if (!sfxEnabled) return;
  const ac = getCtx();
  if (!ac) return;
  try {
    const start = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0008, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0008, start + duration);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  } catch {
    // Ignore audio errors on restricted devices
  }
}

export const sfxOk = () => {
  playTone(523.25, 'triangle', 0.11, 0.08, 0);
  playTone(659.25, 'triangle', 0.11, 0.08, 0.08);
  playTone(783.99, 'triangle', 0.2, 0.09, 0.16);
};

export const sfxGold = () => {
  playTone(587.33, 'triangle', 0.1, 0.08, 0);
  playTone(739.99, 'triangle', 0.1, 0.08, 0.07);
  playTone(880, 'triangle', 0.12, 0.09, 0.14);
  playTone(1174.66, 'sine', 0.28, 0.09, 0.22);
};

export const sfxBad = () => {
  playTone(230, 'sawtooth', 0.15, 0.055, 0);
  playTone(175, 'sawtooth', 0.22, 0.055, 0.12);
};

export const sfxJump = () => {
  playTone(360, 'triangle', 0.07, 0.06, 0);
  playTone(560, 'sine', 0.09, 0.055, 0.045);
};

export const sfxTap = () => {
  playTone(640, 'sine', 0.045, 0.035, 0);
};

export const sfxTick = (step = 0) => {
  playTone(320 + (step % 8) * 32, 'sine', 0.035, 0.03, 0);
};

export const sfxRescue = () => {
  playTone(440, 'square', 0.12, 0.035, 0);
  playTone(330, 'square', 0.12, 0.035, 0.14);
  playTone(440, 'square', 0.18, 0.035, 0.28);
};

export const sfxLineClear = () => {
  playTone(523, 'triangle', 0.09, 0.07, 0);
  playTone(784, 'triangle', 0.09, 0.07, 0.06);
  playTone(1046, 'sine', 0.22, 0.08, 0.12);
};

export const sfxSoftHint = () => {
  playTone(392, 'sine', 0.14, 0.045, 0);
  playTone(440, 'sine', 0.18, 0.04, 0.1);
};

export const sfxCalmBreath = (inhale: boolean) => {
  if (inhale) {
    playTone(261.63, 'sine', 0.9, 0.035, 0);
    playTone(329.63, 'sine', 0.85, 0.025, 0.15);
  } else {
    playTone(329.63, 'sine', 0.85, 0.025, 0);
    playTone(261.63, 'sine', 1.0, 0.03, 0.2);
  }
};

export const sfxSynergy = () => {
  playTone(493.88, 'sine', 0.12, 0.06, 0);
  playTone(659.25, 'triangle', 0.14, 0.065, 0.08);
  playTone(783.99, 'sine', 0.24, 0.07, 0.16);
};

// Ascending pentatonic note for tactile asteroid/star magnet summing
const PENTATONIC = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
export const sfxNoteAsc = (count: number) => {
  const freq = PENTATONIC[Math.max(0, Math.min(PENTATONIC.length - 1, count - 1))];
  playTone(freq, 'triangle', 0.18, 0.09, 0);
  playTone(freq * 1.5, 'sine', 0.12, 0.035, 0.04);
};

// Playful laser zap for destroying meteorites in subtraction
export const sfxLaser = () => {
  if (!sfxEnabled) return;
  const ac = getCtx();
  if (!ac) return;
  try {
    const start = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(920, start);
    osc.frequency.exponentialRampToValueAtTime(160, start + 0.18);
    gain.gain.setValueAtTime(0.06, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.2);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(start);
    osc.stop(start + 0.21);
  } catch {
    // ignore
  }
};

export const sfxPop = () => {
  playTone(540, 'sine', 0.07, 0.06, 0);
  playTone(760, 'triangle', 0.09, 0.05, 0.04);
};

/* ==================== GALAXIA SONORA: 7 CAMPANITAS DE COLORES ==================== */
export type BellNoteId = 'DO' | 'RE' | 'MI' | 'FA' | 'SOL' | 'LA' | 'SI';

export interface BellNoteDef {
  id: BellNoteId;
  color: string;
  lightColor: string;
  darkColor: string;
  freq: number;
  order: number;
}

export const BELL_NOTES: BellNoteDef[] = [
  { id: 'DO', color: '#ef4444', lightColor: '#fca5a5', darkColor: '#991b1b', freq: 523.25, order: 0 },
  { id: 'RE', color: '#fb923c', lightColor: '#fed7aa', darkColor: '#9a3412', freq: 587.33, order: 1 },
  { id: 'MI', color: '#facc15', lightColor: '#fef08a', darkColor: '#a16207', freq: 659.25, order: 2 },
  { id: 'FA', color: '#22c55e', lightColor: '#86efac', darkColor: '#166534', freq: 698.46, order: 3 },
  { id: 'SOL', color: '#38bdf8', lightColor: '#bae6fd', darkColor: '#0369a1', freq: 783.99, order: 4 },
  { id: 'LA', color: '#3b82f6', lightColor: '#bfdbfe', darkColor: '#1e3a8a', freq: 880.0, order: 5 },
  { id: 'SI', color: '#a855f7', lightColor: '#e9d5ff', darkColor: '#6b21a8', freq: 987.77, order: 6 },
];

export function playBellFreq(freq: number, duration = 0.72, delay = 0, volume = 0.14) {
  if (!sfxEnabled) return;
  const ac = getCtx();
  if (!ac) return;
  try {
    const start = ac.currentTime + delay;

    // Crystalline bell fundamental (sine + soft triangle attack)
    const osc1 = ac.createOscillator();
    const g1 = ac.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, start);
    g1.gain.setValueAtTime(0.001, start);
    g1.gain.linearRampToValueAtTime(volume, start + 0.012);
    g1.gain.exponentialRampToValueAtTime(0.0008, start + duration);
    osc1.connect(g1);
    g1.connect(ac.destination);
    osc1.start(start);
    osc1.stop(start + duration + 0.02);

    // Metallic bell shimmer overtone (2x octave + subtle 3x chime)
    const osc2 = ac.createOscillator();
    const g2 = ac.createGain();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, start);
    g2.gain.setValueAtTime(0.001, start);
    g2.gain.linearRampToValueAtTime(volume * 0.32, start + 0.008);
    g2.gain.exponentialRampToValueAtTime(0.0008, start + duration * 0.48);
    osc2.connect(g2);
    g2.connect(ac.destination);
    osc2.start(start);
    osc2.stop(start + duration * 0.52);

    const osc3 = ac.createOscillator();
    const g3 = ac.createGain();
    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(freq * 3.01, start);
    g3.gain.setValueAtTime(volume * 0.14, start);
    g3.gain.exponentialRampToValueAtTime(0.0006, start + 0.18);
    osc3.connect(g3);
    g3.connect(ac.destination);
    osc3.start(start);
    osc3.stop(start + 0.2);
  } catch {
    // ignore restricted audio contexts
  }
}

export function playBellNote(note: BellNoteId, duration = 0.72, delay = 0) {
  const def = BELL_NOTES.find((b) => b.id === note);
  if (!def) return;
  playBellFreq(def.freq, duration, delay);
}

export function playBellChord(notes: BellNoteId[], staggerSec = 0.04) {
  notes.forEach((n, idx) => {
    playBellNote(n, 1.05, idx * staggerSec);
  });
}

export type MusicalModeKey = 'jonico' | 'lidio' | 'mixolidio' | 'eolico';

// Semitone offsets above C5 (523.25 Hz) so kids hear the exact same melody change emotional flavor
const MODE_SCALES: Record<MusicalModeKey, number[]> = {
  jonico: [0, 2, 4, 5, 7, 9, 11, 12],     // Alegre (Major)
  lidio: [0, 2, 4, 6, 7, 9, 11, 12],      // Celestial (#4 dreamy)
  mixolidio: [0, 2, 4, 5, 7, 9, 10, 12],  // Épico (b7 heroic)
  eolico: [0, 2, 3, 5, 7, 8, 10, 12],     // Misterioso (Minor)
};

export function playModeMelody(mode: MusicalModeKey, onStep?: (stepIdx: number) => void) {
  const scale = MODE_SCALES[mode];
  // Expressive contour showcasing 3rd, 4th, 6th and 7th degree flavor notes
  const pattern = [0, 2, 3, 4, 5, 6, 4, 7];
  const baseC = 523.25;
  pattern.forEach((deg, idx) => {
    const semi = scale[deg];
    const freq = baseC * Math.pow(2, semi / 12);
    playBellFreq(freq, 0.56, idx * 0.28, 0.12);
    if (onStep) {
      window.setTimeout(() => onStep(idx), idx * 280);
    }
  });
}

/* ==================== SONIDOS AMBIENTALES SUAVES (NARRACIÓN) ==================== */
export type AmbientTheme = 'cosmos' | 'light' | 'water' | 'garden' | 'wind';

let ambientNodes: {
  source?: AudioBufferSourceNode;
  osc?: OscillatorNode;
  gain?: GainNode;
  timer?: number;
} | null = null;

function isCalmSensoryActive(): boolean {
  if (typeof document === 'undefined') return false;
  return document.documentElement.classList.contains('calm-sensory');
}

export function stopAmbientSound() {
  if (!ambientNodes) return;
  try {
    if (ambientNodes.timer) window.clearInterval(ambientNodes.timer);
    if (ambientNodes.gain && ctx) {
      ambientNodes.gain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.12);
    }
    const src = ambientNodes.source;
    const osc = ambientNodes.osc;
    window.setTimeout(() => {
      try {
        src?.stop();
      } catch {
        // ignore
      }
      try {
        osc?.stop();
      } catch {
        // ignore
      }
    }, 280);
  } catch {
    // ignore cleanup errors
  }
  ambientNodes = null;
}

export function startAmbientSound(theme: AmbientTheme) {
  stopAmbientSound();
  if (!sfxEnabled || isCalmSensoryActive()) return;
  const ac = getCtx();
  if (!ac) return;

  try {
    const masterGain = ac.createGain();
    masterGain.gain.setValueAtTime(0.0001, ac.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.045, ac.currentTime + 0.9);
    masterGain.connect(ac.destination);

    // Filtered pink-ish noise buffer for breeze / water / cosmos
    const bufSize = ac.sampleRate * 2;
    const buffer = ac.createBuffer(1, bufSize, ac.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.03 * white) / 1.03;
      lastOut = data[i];
      data[i] *= 2.4;
    }

    const noise = ac.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = ac.createBiquadFilter();
    if (theme === 'water') {
      filter.type = 'bandpass';
      filter.frequency.value = 340;
      filter.Q.value = 0.8;
    } else if (theme === 'wind') {
      filter.type = 'lowpass';
      filter.frequency.value = 260;
    } else if (theme === 'garden') {
      filter.type = 'bandpass';
      filter.frequency.value = 520;
      filter.Q.value = 0.5;
    } else {
      filter.type = 'lowpass';
      filter.frequency.value = 190;
    }

    noise.connect(filter);
    filter.connect(masterGain);
    noise.start();

    // Gentle warm harmonic pad
    const osc = ac.createOscillator();
    const oscGain = ac.createGain();
    osc.type = 'sine';
    osc.frequency.value = theme === 'light' ? 261.63 : theme === 'garden' ? 220 : 130.81;
    oscGain.gain.value = 0.14;
    osc.connect(oscGain);
    oscGain.connect(masterGain);
    osc.start();

    // Subtle periodic shimmer sparkles for light / cosmos / garden
    const timer = window.setInterval(() => {
      if (!sfxEnabled || isCalmSensoryActive()) {
        stopAmbientSound();
        return;
      }
      if (theme === 'light' || theme === 'cosmos' || theme === 'garden') {
        const notes = theme === 'light' ? [523.25, 659.25, 783.99, 1046.5] : [392, 523.25, 659.25];
        const f = notes[Math.floor(Math.random() * notes.length)];
        playTone(f, 'sine', 1.2, 0.018, 0);
      }
    }, 3600);

    ambientNodes = { source: noise, osc, gain: masterGain, timer };
  } catch {
    // ignore restricted Web Audio devices
  }
}

export function playLightBurstChime() {
  if (!sfxEnabled || isCalmSensoryActive()) return;
  playTone(392, 'sine', 0.9, 0.05, 0);
  playTone(523.25, 'triangle', 1.1, 0.06, 0.12);
  playTone(659.25, 'sine', 1.3, 0.06, 0.24);
  playTone(1046.5, 'sine', 1.6, 0.055, 0.42);
}
