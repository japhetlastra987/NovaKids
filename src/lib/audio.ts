let ctx: AudioContext | null = null;
let sfxEnabled = true;

export function setSfxEnabled(val: boolean) {
  sfxEnabled = val;
}

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    if (!ctx) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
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
    gain.gain.setValueAtTime(volume, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(start);
    osc.stop(start + duration);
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

