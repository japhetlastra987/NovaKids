import React from 'react';
import { Volume2 } from 'lucide-react';
import { VISUAL_ASSETS } from '../lib/visualAssets';
import { GuideAccId } from '../lib/worldMapCatalog';

export type CompanionMood = 'welcome' | 'celebrate' | 'encourage' | 'empathy' | 'thinking';

interface CompanionGuideProps {
  mood: CompanionMood;
  message?: string;
  size?: number;
  compact?: boolean;
  onTap?: () => void;
  onSpeak?: () => void;
  equippedAcc?: GuideAccId | string;
  className?: string;
  burstKey?: number;
}

const MOOD_ACCENT: Record<
  CompanionMood,
  { primary: string; secondary: string; glow: string; badge: string }
> = {
  welcome: {
    primary: '#fde047',
    secondary: '#38bdf8',
    glow: 'rgba(253, 224, 71, 0.36)',
    badge: 'Estrellita',
  },
  celebrate: {
    primary: '#facc15',
    secondary: '#34d399',
    glow: 'rgba(52, 211, 153, 0.48)',
    badge: '¡Genial!',
  },
  encourage: {
    primary: '#38bdf8',
    secondary: '#a78bfa',
    glow: 'rgba(56, 189, 248, 0.36)',
    badge: 'Tú puedes',
  },
  empathy: {
    primary: '#fb7185',
    secondary: '#fde047',
    glow: 'rgba(251, 113, 133, 0.34)',
    badge: 'Paso a paso',
  },
  thinking: {
    primary: '#67e8f9',
    secondary: '#fde047',
    glow: 'rgba(103, 232, 249, 0.38)',
    badge: '¿Una pista?',
  },
};

const BURST_PARTICLES = [
  { tx: '-38px', ty: '-36px', color: '#facc15', size: 10 },
  { tx: '36px', ty: '-34px', color: '#34d399', size: 9 },
  { tx: '-46px', ty: '-4px', color: '#22d3ee', size: 8 },
  { tx: '46px', ty: '-6px', color: '#f472b6', size: 9 },
  { tx: '-20px', ty: '-48px', color: '#fde047', size: 7 },
  { tx: '20px', ty: '-46px', color: '#38bdf8', size: 8 },
];

export const EstrellitaAccessoryOverlay: React.FC<{ acc?: string; size: number }> = ({
  acc,
  size,
}) => {
  if (!acc || acc === 'none') return null;

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className="pointer-events-none absolute inset-0 overflow-visible z-10"
      aria-hidden="true"
    >
      {acc === 'acc_wings' && (
        <g opacity="0.95">
          <path
            d="M12 48 C -6 36, -12 58, 8 66 C 2 58, 6 52, 16 54 Z"
            fill="#6ee7b7"
            stroke="#d1fae5"
            strokeWidth="2"
          />
          <path
            d="M88 48 C 106 36, 112 58, 92 66 C 98 58, 94 52, 84 54 Z"
            fill="#6ee7b7"
            stroke="#d1fae5"
            strokeWidth="2"
          />
        </g>
      )}
      {acc === 'acc_helmet' && (
        <g>
          <circle
            cx="50"
            cy="50"
            r="49"
            fill="rgba(125, 211, 252, 0.14)"
            stroke="#7dd3fc"
            strokeWidth="3.5"
          />
          <path
            d="M22 30 Q 46 12 74 26"
            fill="none"
            stroke="#e0f2fe"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.8"
          />
        </g>
      )}
      {acc === 'acc_crown' && (
        <g transform="translate(0, -14)">
          <path
            d="M28 24 L34 6 L50 18 L66 6 L72 24 Z"
            fill="#facc15"
            stroke="#fef9c3"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="34" cy="6" r="2.8" fill="#fef08a" />
          <circle cx="50" cy="14" r="3" fill="#38bdf8" />
          <circle cx="66" cy="6" r="2.8" fill="#fef08a" />
        </g>
      )}
      {acc === 'acc_halo' && (
        <ellipse
          cx="50"
          cy="-2"
          rx="28"
          ry="7"
          fill="none"
          stroke="#e879f9"
          strokeWidth="3.5"
        />
      )}
      {acc === 'acc_badge' && (
        <g transform="translate(68, 68)">
          <circle cx="12" cy="12" r="11" fill="#f59e0b" stroke="#fef3c7" strokeWidth="2" />
          <path
            d="M12 5 L14.1 9.4 L19 10.1 L15.5 13.5 L16.3 18.4 L12 16 L7.7 18.4 L8.5 13.5 L5 10.1 L9.9 9.4 Z"
            fill="#fffbeb"
          />
        </g>
      )}
    </svg>
  );
};

export const CompanionGuide: React.FC<CompanionGuideProps> = ({
  mood,
  message,
  size = 76,
  compact = false,
  onTap,
  onSpeak,
  equippedAcc,
  className = '',
  burstKey = 0,
}) => {
  const palette = MOOD_ACCENT[mood];
  const isInteractive = Boolean(onTap);

  const svgContent = (
    <div
      className={`relative shrink-0 select-none ${
        mood === 'celebrate' ? 'anim-jump' : 'anim-float'
      }`}
      style={{ width: size, height: size }}
    >
      {/* Celebrate star particles */}
      {mood === 'celebrate' && (
        <div
          key={`burst-${burstKey}`}
          className="pointer-events-none absolute inset-0 flex items-center justify-center z-20"
          aria-hidden="true"
        >
          {BURST_PARTICLES.map((p, idx) => (
            <span
              key={idx}
              className="anim-star-burst absolute"
              style={
                {
                  '--tx': p.tx,
                  '--ty': p.ty,
                  animationDelay: `${idx * 45}ms`,
                } as React.CSSProperties
              }
            >
              <svg width={p.size} height={p.size} viewBox="0 0 20 20">
                <path
                  d="M10 1l2.4 6.1L19 10l-6.6 2.9L10 19l-2.4-6.1L1 10l6.6-2.9z"
                  fill={p.color}
                />
              </svg>
            </span>
          ))}
        </div>
      )}

      <div
        className="w-full h-full rounded-full overflow-hidden border-2 bg-[#060d21] transition-all"
        style={{
          borderColor: palette.primary,
          boxShadow: `0 0 18px ${palette.glow}, inset 0 0 10px rgba(255,255,255,0.16)`,
        }}
      >
        <img
          src={VISUAL_ASSETS.estrellitaMascot}
          alt={`Estrellita ${mood}`}
          className="w-full h-full object-cover scale-[1.18]"
          draggable={false}
        />
      </div>

      <EstrellitaAccessoryOverlay acc={equippedAcc} size={size} />
    </div>
  );

  if (!message) {
    if (isInteractive) {
      return (
        <button
          type="button"
          onClick={onTap}
          className={`focus:outline-none active:scale-95 transition-transform ${className}`}
          aria-label="Tocar a Estrellita"
        >
          {svgContent}
        </button>
      );
    }
    return <div className={className}>{svgContent}</div>;
  }

  return (
    <div
      className={`flex items-center gap-3 ${compact ? 'p-2.5 sm:p-3' : 'p-3.5 sm:p-4'} rounded-2xl border ${
        mood === 'celebrate'
          ? 'holo-panel-gold'
          : mood === 'empathy'
          ? 'holo-panel-violet border-rose-300/40'
          : mood === 'encourage' || mood === 'thinking'
          ? 'holo-panel border-cyan-300/40'
          : 'holo-panel border-amber-300/35'
      } ${className}`}
    >
      {isInteractive ? (
        <button
          type="button"
          onClick={onTap}
          className="focus:outline-none active:scale-95 transition-transform shrink-0"
          aria-label="Escuchar a Estrellita"
        >
          {svgContent}
        </button>
      ) : (
        svgContent
      )}
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2 mb-0.5">
          <span
            className="text-[11px] font-semibold uppercase tracking-wider"
            style={{ color: palette.primary }}
          >
            {palette.badge}
          </span>
          {onSpeak && (
            <button
              type="button"
              onClick={onSpeak}
              aria-label="Escuchar mensaje de Estrellita"
              className="min-h-[30px] min-w-[30px] rounded-lg border border-sky-300/30 bg-[#0b1938]/80 text-cyan-200 hover:border-cyan-300 flex items-center justify-center transition"
            >
              <Volume2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
        <p className={`${compact ? 'text-xs sm:text-sm' : 'text-sm sm:text-[15px]'} text-slate-100 leading-snug`}>
          {message}
        </p>
      </div>
    </div>
  );
};
