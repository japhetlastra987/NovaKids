import React, { useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { sfxCalmBreath, sfxOk } from '../lib/audio';
import { speakText } from '../lib/speech';

interface NebulaBreathProps {
  childName: string;
  targetCycles?: number;
  onComplete: () => void;
}

/**
 * Tactile "Respiración de Nebulosa":
 * The child presses & holds anywhere on the glowing star orb to inhale (star expands),
 * and releases gently to exhale (star contracts softly), guided by warm voice.
 */
export const NebulaBreath: React.FC<NebulaBreathProps> = ({
  childName,
  targetCycles = 2,
  onComplete,
}) => {
  const [holding, setHolding] = useState(false);
  const [scale, setScale] = useState(0.85);
  const [progress, setProgress] = useState(0); // 0..100 for current breath cycle
  const [cyclesDone, setCyclesDone] = useState(0);
  const [finished, setFinished] = useState(false);
  const [prompt, setPrompt] = useState('Mantén tu dedo en la estrella para inhalar luz');

  const holdingRef = useRef(false);
  const peakReachedRef = useRef(false);
  const doneRef = useRef(false);

  holdingRef.current = holding;

  useEffect(() => {
    speakText(
      `Vamos a respirar como una nebulosa, ${childName}. Mantén tu dedo sobre la estrella mientras crece, y suéltalo despacio para exhalar.`
    );
  }, [childName]);

  useEffect(() => {
    if (finished) return;
    const id = window.setInterval(() => {
      if (holdingRef.current) {
        setProgress((prev) => {
          const next = Math.min(100, prev + 4.2);
          setScale(0.85 + (next / 100) * 0.55);
          if (next >= 92 && !peakReachedRef.current) {
            peakReachedRef.current = true;
            setPrompt('Ahora suelta tu dedo y exhala despacito…');
            sfxCalmBreath(false);
            speakText('Ahora suelta suave y exhala despacito.');
          }
          return next;
        });
      } else {
        setProgress((prev) => {
          const next = Math.max(0, prev - 4.0);
          setScale(0.85 + (next / 100) * 0.55);
          if (peakReachedRef.current && next <= 10) {
            peakReachedRef.current = false;
            setCyclesDone((c) => {
              const updated = c + 1;
              if (updated >= targetCycles && !doneRef.current) {
                doneRef.current = true;
                setFinished(true);
                setPrompt('¡Tu nebulosa volvió a brillar tranquila!');
                sfxOk();
                speakText(`¡Qué calma tan bonita, ${childName}! Ya estamos listos para explorar a tu ritmo.`);
                window.setTimeout(onComplete, 900);
              } else {
                setPrompt('¡Muy bien! Mantén otra vez para inhalar');
              }
              return updated;
            });
          }
          return next;
        });
      }
    }, 80);

    return () => window.clearInterval(id);
  }, [childName, finished, onComplete, targetCycles]);

  const handleDown = (e: React.PointerEvent) => {
    e.preventDefault();
    if (finished) return;
    setHolding(true);
    if (!peakReachedRef.current) {
      setPrompt('Inhala despacio… la estrella crece');
      sfxCalmBreath(true);
    }
  };

  const handleUp = () => {
    setHolding(false);
  };

  const r = 74;
  const circ = 2 * Math.PI * r;
  const offset = circ - (progress / 100) * circ;

  return (
    <div className="flex flex-col items-center text-center space-y-4 py-2 select-none">
      <div className="text-xs font-semibold text-cyan-300 tracking-wide">
        Respiración de Nebulosa · {Math.min(cyclesDone, targetCycles)}/{targetCycles}
      </div>

      <button
        type="button"
        onPointerDown={handleDown}
        onPointerUp={handleUp}
        onPointerLeave={handleUp}
        onPointerCancel={handleUp}
        aria-label="Mantén presionado para respirar"
        className="relative w-48 h-48 flex items-center justify-center rounded-full touch-none focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
      >
        <svg viewBox="0 0 180 180" className="w-48 h-48 absolute inset-0" aria-hidden="true">
          <circle cx="90" cy="90" r={r} fill="none" stroke="#1e293b" strokeWidth="7" />
          <circle
            cx="90"
            cy="90"
            r={r}
            fill="none"
            stroke={finished ? '#34d399' : holding ? '#fde047' : '#38bdf8'}
            strokeWidth="7"
            strokeDasharray={circ}
            strokeDashoffset={offset}
            strokeLinecap="round"
            transform="rotate(-90 90 90)"
          />
        </svg>

        <div
          className="rounded-full flex items-center justify-center transition-transform duration-150"
          style={{
            width: 112,
            height: 112,
            transform: `scale(${scale})`,
            background: finished
              ? 'radial-gradient(circle, #fef9c3 0%, #34d399 58%, rgba(52,211,153,0) 100%)'
              : holding
              ? 'radial-gradient(circle, #fef08a 0%, #a78bfa 52%, rgba(167,139,250,0) 100%)'
              : 'radial-gradient(circle, #bae6fd 0%, #38bdf8 52%, rgba(56,189,248,0) 100%)',
          }}
        >
          <svg viewBox="0 0 100 100" className="w-14 h-14" aria-hidden="true">
            <path
              d="M50 8 L61 36 L92 38 L68 57 L76 88 L50 71 L24 88 L32 57 L8 38 L39 36 Z"
              fill={finished ? '#fef9c3' : '#ffffff'}
              stroke="#fef08a"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <circle cx="42" cy="49" r="3" fill="#0f172a" />
            <circle cx="58" cy="49" r="3" fill="#0f172a" />
            <path
              d={holding ? 'M43 58 Q50 65 57 58' : 'M44 59 Q50 62 56 59'}
              fill="none"
              stroke="#0f172a"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </button>

      <div className="space-y-1 max-w-xs">
        <div className="font-display text-lg font-bold text-white flex items-center justify-center gap-1.5">
          {finished && <Sparkles className="w-4 h-4 text-emerald-300" />}
          {prompt}
        </div>
        {!finished && (
          <p className="text-xs text-slate-400">
            Presiona y mantén la estrella hasta llenar el aro; luego suéltala suave.
          </p>
        )}
      </div>
    </div>
  );
};
