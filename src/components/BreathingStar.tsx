import React, { useEffect, useState } from 'react';
import { Pause, Play, Sparkles } from 'lucide-react';
import { sfxCalmBreath, sfxOk } from '../lib/audio';
import { speakText } from '../lib/speech';

interface BreathingStarProps {
  cycles?: number;
  childName: string;
  compact?: boolean;
  autoStart?: boolean;
  onComplete?: () => void;
}

export const BreathingStar: React.FC<BreathingStarProps> = ({
  cycles = 3,
  childName,
  compact = false,
  autoStart = false,
  onComplete,
}) => {
  const [running, setRunning] = useState(autoStart);
  const [phase, setPhase] = useState<'ready' | 'inhale' | 'hold' | 'exhale' | 'done'>(
    autoStart ? 'inhale' : 'ready'
  );
  const [cycle, setCycle] = useState(1);

  useEffect(() => {
    if (!running || phase === 'ready' || phase === 'done') return;

    let duration = 3400;
    if (phase === 'inhale') {
      duration = 3400;
      sfxCalmBreath(true);
      if (cycle === 1) {
        speakText(`Inhala despacio como una estrella que crece, ${childName}.`);
      } else {
        speakText('Inhala suave por la nariz.');
      }
    } else if (phase === 'hold') {
      duration = 1600;
      speakText('Sostén la luz un momento.');
    } else if (phase === 'exhale') {
      duration = 3600;
      sfxCalmBreath(false);
      speakText('Exhala despacito y suelta los hombros.');
    }

    const id = window.setTimeout(() => {
      if (phase === 'inhale') setPhase('hold');
      else if (phase === 'hold') setPhase('exhale');
      else if (phase === 'exhale') {
        if (cycle >= cycles) {
          setPhase('done');
          setRunning(false);
          sfxOk();
          speakText(`¡Qué paz tan bonita, ${childName}! Tu luz volvió a brillar tranquila.`);
          onComplete?.();
        } else {
          setCycle((c) => c + 1);
          setPhase('inhale');
        }
      }
    }, duration);

    return () => window.clearTimeout(id);
  }, [childName, cycle, cycles, onComplete, phase, running]);

  const scaleClass =
    phase === 'inhale'
      ? 'scale-125'
      : phase === 'hold'
      ? 'scale-[1.28]'
      : phase === 'exhale'
      ? 'scale-90'
      : 'scale-100';

  const label =
    phase === 'inhale'
      ? 'Inhala… infla la estrella'
      : phase === 'hold'
      ? 'Sostén la luz…'
      : phase === 'exhale'
      ? 'Exhala… desinfla despacio'
      : phase === 'done'
      ? '¡Tu mente está en calma!'
      : 'Toca empezar para respirar';

  const start = () => {
    setCycle(1);
    setPhase('inhale');
    setRunning(true);
  };

  return (
    <div className={`flex flex-col items-center text-center ${compact ? 'gap-3 py-2' : 'gap-5 py-4'}`}>
      <div
        className={`relative flex items-center justify-center ${
          compact ? 'w-36 h-36' : 'w-52 h-52'
        }`}
      >
        <div
          className={`rounded-full transition-transform duration-[3200ms] ease-in-out flex items-center justify-center ${scaleClass} ${
            compact ? 'w-24 h-24' : 'w-36 h-36'
          }`}
          style={{
            background:
              phase === 'done'
                ? 'radial-gradient(circle, #fef08a 0%, #34d399 60%, rgba(52,211,153,0) 100%)'
                : phase === 'exhale'
                ? 'radial-gradient(circle, #93c5fd 0%, #38bdf8 55%, rgba(56,189,248,0) 100%)'
                : 'radial-gradient(circle, #fef9c3 0%, #fde047 50%, rgba(34,211,238,0.08) 100%)',
          }}
        >
          <svg
            viewBox="0 0 100 100"
            className={compact ? 'w-16 h-16' : 'w-24 h-24'}
            aria-hidden="true"
          >
            <path
              d="M50 8 L61 36 L92 38 L68 57 L76 88 L50 71 L24 88 L32 57 L8 38 L39 36 Z"
              fill={phase === 'exhale' ? '#e0f2fe' : '#fef08a'}
              stroke="#ffffff"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <circle cx="42" cy="49" r="3" fill="#0f172a" />
            <circle cx="58" cy="49" r="3" fill="#0f172a" />
            <path
              d={phase === 'inhale' ? 'M43 59 Q50 66 57 59' : 'M44 59 Q50 63 56 59'}
              fill="none"
              stroke="#0f172a"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      <div className="space-y-1">
        <div className="font-display text-lg sm:text-xl font-bold text-white">{label}</div>
        <div className="text-xs text-slate-300 tabular-nums">
          {phase === 'done'
            ? `${cycles} respiraciones completadas`
            : `Ciclo ${Math.min(cycle, cycles)} de ${cycles}`}
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        {phase === 'ready' || phase === 'done' ? (
          <button
            type="button"
            onClick={start}
            className="min-h-[46px] px-5 rounded-2xl bg-emerald-400 text-slate-950 font-semibold text-sm inline-flex items-center gap-2 hover:bg-emerald-300 active:scale-95 transition"
          >
            {phase === 'done' ? <Sparkles className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
            {phase === 'done' ? 'Respirar otra vez' : 'Empezar respiración'}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              setRunning((r) => !r);
            }}
            className="min-h-[44px] px-4 rounded-2xl border border-slate-700 bg-slate-900/80 text-slate-200 font-medium text-sm inline-flex items-center gap-2"
          >
            {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {running ? 'Pausar' : 'Continuar'}
          </button>
        )}
      </div>
    </div>
  );
};
