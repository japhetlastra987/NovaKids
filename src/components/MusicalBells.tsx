import React, { useId, useState } from 'react';
import { Volume2 } from 'lucide-react';
import {
  BELL_NOTES,
  BellNoteId,
  playBellNote,
  testBellSound,
  unlockAudioContext,
} from '../lib/audio';

export const BellCharacterSVG: React.FC<{
  note: BellNoteId;
  size?: number;
  active?: boolean;
  singing?: boolean;
  className?: string;
}> = ({ note, size = 76, active = false, singing = false, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const def = BELL_NOTES.find((b) => b.id === note) || BELL_NOTES[0];
  const lit = active || singing;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      className={`select-none transition-transform duration-150 ${
        lit ? 'scale-110 -translate-y-1' : ''
      } ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`bell-grad-${uid}`} cx="38%" cy="30%" r="72%">
          <stop offset="0%" stopColor={def.lightColor} />
          <stop offset="55%" stopColor={def.color} />
          <stop offset="100%" stopColor={def.darkColor} />
        </radialGradient>
        <filter id={`bell-glow-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Halo glow when playing */}
      {lit && <circle cx="48" cy="48" r="40" fill={def.color} opacity="0.28" />}

      {/* Musical sparkles when ringing */}
      {lit && (
        <g fill={def.lightColor}>
          <path d="M12,26 L14.5,19 L17,26 L24,28.5 L17,31 L14.5,38 L12,31 L5,28.5 Z" />
          <circle cx="82" cy="22" r="3.5" />
          <circle cx="84" cy="36" r="2.2" />
        </g>
      )}

      {/* Top handle knob */}
      <circle cx="48" cy="14" r="7" fill={def.lightColor} stroke="#ffffff" strokeWidth="2" />
      <rect x="44" y="18" width="8" height="8" rx="3" fill={def.darkColor} />

      {/* Bell body */}
      <path
        d="M25,64 C25,40 31,24 48,24 C65,24 71,40 71,64 L78,74 C79,76 77,78 75,78 L21,78 C19,78 17,76 18,74 Z"
        fill={`url(#bell-grad-${uid})`}
        stroke={lit ? '#ffffff' : def.lightColor}
        strokeWidth={lit ? 3 : 2}
        filter={lit ? `url(#bell-glow-${uid})` : undefined}
      />

      {/* Clapper */}
      <circle cx="48" cy="83" r="6.5" fill="#fef08a" stroke="#a16207" strokeWidth="1.8" />

      {/* Glass shine */}
      <path d="M35,34 Q31,45 31,58" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.45" />

      {/* Cute expressive face */}
      {singing || active ? (
        <>
          <path d="M35,51 Q40,45 45,51" fill="none" stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M51,51 Q56,45 61,51" fill="none" stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="48" cy="63" rx="6.5" ry="7.5" fill="#450a0a" />
          <ellipse cx="48" cy="66" rx="4" ry="2.8" fill="#fb7185" />
        </>
      ) : (
        <>
          <circle cx="39" cy="52" r="4.5" fill="#0f172a" />
          <circle cx="37.5" cy="50.5" r="1.7" fill="#ffffff" />
          <circle cx="57" cy="52" r="4.5" fill="#0f172a" />
          <circle cx="55.5" cy="50.5" r="1.7" fill="#ffffff" />
          <path d="M41,62 Q48,68 55,62" fill="none" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
        </>
      )}

      {/* Rosy cheeks */}
      <ellipse cx="31" cy="60" rx="4.5" ry="2.6" fill="#fda4af" opacity="0.7" />
      <ellipse cx="65" cy="60" rx="4.5" ry="2.6" fill="#fda4af" opacity="0.7" />
    </svg>
  );
};

/**
 * Interactive "Piano de Campanitas Libre" staircase so children can explore
 * all 7 Spanish color bells freely before starting any music mission.
 */
export const FreeBellPiano: React.FC<{
  compact?: boolean;
  onPlayNote?: (note: BellNoteId) => void;
}> = ({ compact = false, onPlayNote }) => {
  const [ringing, setRinging] = useState<BellNoteId | null>(null);
  const [tested, setTested] = useState(false);

  const ring = (note: BellNoteId) => {
    unlockAudioContext();
    playBellNote(note, 0.85);
    setRinging(note);
    onPlayNote?.(note);
    window.setTimeout(() => {
      setRinging((prev) => (prev === note ? null : prev));
    }, 360);
  };

  const handleTest = () => {
    testBellSound();
    setTested(true);
    setRinging('DO');
    window.setTimeout(() => setRinging('MI'), 140);
    window.setTimeout(() => setRinging('SOL'), 280);
    window.setTimeout(() => setRinging(null), 680);
  };

  return (
    <div className="rounded-3xl holo-panel-music holo-brackets p-3.5 sm:p-5 space-y-3">
      {!compact && (
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs px-1">
          <span className="font-bold text-cyan-200 inline-flex items-center gap-1.5">
            <Volume2 className="w-4 h-4 text-amber-300" /> Piano de Campanitas Libre
          </span>
          <button
            type="button"
            onPointerDown={handleTest}
            className="min-h-[34px] px-3 rounded-xl border border-amber-300/45 bg-amber-400/15 hover:bg-amber-400/25 text-amber-100 font-bold text-[11px] inline-flex items-center gap-1.5 touch-manipulation"
          >
            <Volume2 className="w-3.5 h-3.5" />
            {tested ? 'Sonido probado' : 'Probar sonido'}
          </button>
        </div>
      )}

      <div className="grid grid-cols-7 gap-1 sm:gap-2 items-end pt-2 select-none">
        {BELL_NOTES.map((b, idx) => {
          const isLit = ringing === b.id;
          // Staircase elevation: DO low -> SI high
          const padBottom = compact ? idx * 2 : idx * 5;
          return (
            <button
              key={b.id}
              type="button"
              onPointerDown={(e) => {
                e.preventDefault();
                ring(b.id);
              }}
              style={{ paddingBottom: `${padBottom}px` }}
              className="flex flex-col items-center gap-1 focus:outline-none active:scale-90 transition-transform touch-manipulation select-none"
              aria-label={`Tocar campanita ${b.id}`}
            >
              <BellCharacterSVG note={b.id} size={compact ? 42 : 62} singing={isLit} />
              <span
                className="w-full py-1 rounded-lg text-center font-display text-[10px] sm:text-xs font-extrabold text-slate-950 shadow"
                style={{ backgroundColor: isLit ? '#fef08a' : b.color }}
              >
                {b.id}
              </span>
            </button>
          );
        })}
      </div>

      {!compact && (
        <div className="rounded-xl border border-cyan-300/25 bg-[#07112a]/75 px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-300">
          <span>
            Si no escuchas las campanitas en iPad/iPhone, verifica que el interruptor lateral de silencio esté desactivado y toca aquí para probar sonido.
          </span>
          <button
            type="button"
            onPointerDown={handleTest}
            className="text-amber-300 font-bold underline underline-offset-2 touch-manipulation shrink-0"
          >
            Probar ahora
          </button>
        </div>
      )}
    </div>
  );
};
