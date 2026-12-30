import React from 'react';
import { VISUAL_ASSETS } from '../lib/visualAssets';

export type CompanionMood = 'welcome' | 'celebrate' | 'encourage' | 'empathy';

interface CompanionGuideProps {
  mood: CompanionMood;
  message?: string;
  size?: number;
  compact?: boolean;
  onTap?: () => void;
  className?: string;
  burstKey?: number;
}

const MOOD_ACCENT: Record<CompanionMood, { primary: string; secondary: string; glow: string; badge: string }> = {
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
};

const BURST_PARTICLES = [
  { tx: '-38px', ty: '-36px', color: '#facc15', size: 10 },
  { tx: '36px', ty: '-34px', color: '#34d399', size: 9 },
  { tx: '-46px', ty: '-4px', color: '#22d3ee', size: 8 },
  { tx: '46px', ty: '-6px', color: '#f472b6', size: 9 },
  { tx: '-20px', ty: '-48px', color: '#fde047', size: 7 },
  { tx: '20px', ty: '-46px', color: '#38bdf8', size: 8 },
];

export const CompanionGuide: React.FC<CompanionGuideProps> = ({
  mood,
  message,
  size = 76,
  compact = false,
  onTap,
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
          : mood === 'encourage'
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
        <div
          className="text-[11px] font-semibold uppercase tracking-wider mb-0.5"
          style={{ color: palette.primary }}
        >
          {palette.badge}
        </div>
        <p className={`${compact ? 'text-xs sm:text-sm' : 'text-sm sm:text-[15px]'} text-slate-100 leading-snug`}>
          {message}
        </p>
      </div>
    </div>
  );
};
