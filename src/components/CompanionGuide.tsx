import React, { useId } from 'react';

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
    glow: 'rgba(253, 224, 71, 0.32)',
    badge: 'Estrellita',
  },
  celebrate: {
    primary: '#facc15',
    secondary: '#34d399',
    glow: 'rgba(52, 211, 153, 0.42)',
    badge: '¡Genial!',
  },
  encourage: {
    primary: '#38bdf8',
    secondary: '#a78bfa',
    glow: 'rgba(56, 189, 248, 0.32)',
    badge: 'Tú puedes',
  },
  empathy: {
    primary: '#fb7185',
    secondary: '#fde047',
    glow: 'rgba(251, 113, 133, 0.28)',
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
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');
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
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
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

      <svg
        width={size}
        height={size}
        viewBox="0 0 112 112"
        aria-label={`Estrellita ${mood}`}
        className="drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)]"
      >
        <defs>
          <radialGradient id={`cg-glow-${uid}`} cx="50%" cy="46%" r="50%">
            <stop offset="0%" stopColor={palette.primary} stopOpacity="0.45" />
            <stop offset="100%" stopColor={palette.primary} stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`cg-body-${uid}`} cx="38%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#fef9c3" />
            <stop offset="52%" stopColor={mood === 'empathy' ? '#fda4af' : '#fde047'} />
            <stop offset="100%" stopColor={mood === 'empathy' ? '#fb7185' : '#f59e0b'} />
          </radialGradient>
          <linearGradient id={`cg-ring-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={palette.secondary} />
            <stop offset="100%" stopColor={palette.primary} />
          </linearGradient>
        </defs>

        {/* Soft ambient halo */}
        <circle cx="56" cy="54" r="50" fill={`url(#cg-glow-${uid})`} />

        {/* Ground shadow */}
        <ellipse cx="56" cy="99" rx="22" ry="5" fill="#020617" opacity="0.48" />

        {/* Orbital halo ring */}
        <ellipse
          cx="56"
          cy="56"
          rx="42"
          ry="13"
          fill="none"
          stroke={`url(#cg-ring-${uid})`}
          strokeWidth="3"
          opacity="0.55"
          transform="rotate(-14 56 56)"
        />

        {/* Little left arm (waves during welcome & celebrate) */}
        <g className={mood === 'welcome' || mood === 'celebrate' ? 'anim-arm-wave' : ''}>
          <path
            d="M27,61 Q14,50 18,39 Q24,35 28,45 Q31,52 34,58 Z"
            fill={`url(#cg-body-${uid})`}
            stroke="#fff7ed"
            strokeWidth="1.6"
          />
          <circle cx="20" cy="40" r="3.6" fill="#fef08a" />
        </g>

        {/* Right arm */}
        <path
          d={
            mood === 'celebrate'
              ? 'M85,61 Q98,48 94,37 Q88,33 84,43 Q81,50 78,58 Z'
              : 'M84,60 Q95,64 93,74 Q89,78 83,72 Z'
          }
          fill={`url(#cg-body-${uid})`}
          stroke="#fff7ed"
          strokeWidth="1.6"
        />

        {/* Chibi rounded star body */}
        <path
          d="M56,14 C62,14 66,30 71,35 C76,40 94,41 96,47 C98,53 84,63 82,70 C80,77 86,93 80,97 C74,101 62,89 56,89 C50,89 38,101 32,97 C26,93 32,77 30,70 C28,63 14,53 16,47 C18,41 36,40 41,35 C46,30 50,14 56,14 Z"
          fill={`url(#cg-body-${uid})`}
          stroke="#fffbeb"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />

        {/* Glossy forehead highlight */}
        <path
          d="M42,39 Q50,28 62,31"
          fill="none"
          stroke="#ffffff"
          strokeWidth="3.8"
          strokeLinecap="round"
          opacity="0.6"
        />

        {/* Cozy visor headband */}
        <path
          d="M36,46 Q56,39 76,46"
          fill="none"
          stroke={palette.secondary}
          strokeWidth="3.2"
          strokeLinecap="round"
          opacity="0.9"
        />
        <circle cx="56" cy="42.5" r="3.4" fill="#ffffff" stroke={palette.secondary} strokeWidth="1.6" />

        {/* Rosy cheeks */}
        <ellipse cx="38" cy="63" rx="5.5" ry="3.2" fill="#fb7185" opacity="0.48" />
        <ellipse cx="74" cy="63" rx="5.5" ry="3.2" fill="#fb7185" opacity="0.48" />

        {/* Eyes by emotion */}
        {mood === 'celebrate' ? (
          <g>
            <path d="M40,56 Q46,48 52,56" fill="none" stroke="#1e293b" strokeWidth="3.6" strokeLinecap="round" />
            <path d="M60,56 Q66,48 72,56" fill="none" stroke="#1e293b" strokeWidth="3.6" strokeLinecap="round" />
          </g>
        ) : mood === 'empathy' ? (
          <g className="anim-blink">
            <ellipse cx="46" cy="56" rx="4.6" ry="5.2" fill="#1e293b" />
            <ellipse cx="66" cy="56" rx="4.6" ry="5.2" fill="#1e293b" />
            <circle cx="44.5" cy="54" r="1.9" fill="#ffffff" />
            <circle cx="64.5" cy="54" r="1.9" fill="#ffffff" />
            <path d="M40,49 L49,47" stroke="#9f1239" strokeWidth="2.1" strokeLinecap="round" />
            <path d="M72,49 L63,47" stroke="#9f1239" strokeWidth="2.1" strokeLinecap="round" />
          </g>
        ) : (
          <g className="anim-blink">
            <ellipse cx="46" cy="55" rx="4.8" ry="5.6" fill="#0f172a" />
            <ellipse cx="66" cy="55" rx="4.8" ry="5.6" fill="#0f172a" />
            <circle cx="44.2" cy="52.8" r="2" fill="#ffffff" />
            <circle cx="64.2" cy="52.8" r="2" fill="#ffffff" />
            <circle cx="47.4" cy="57.2" r="1" fill="#fde047" />
            <circle cx="67.4" cy="57.2" r="1" fill="#fde047" />
          </g>
        )}

        {/* Mouth by emotion */}
        {mood === 'celebrate' && (
          <path d="M46,66 Q56,81 66,66 Z" fill="#9f1239" stroke="#1e293b" strokeWidth="2.2" strokeLinejoin="round" />
        )}
        {mood === 'welcome' && (
          <path d="M47,66 Q56,77 65,66" fill="none" stroke="#1e293b" strokeWidth="3.2" strokeLinecap="round" />
        )}
        {mood === 'encourage' && (
          <path d="M49,68 Q56,74 63,67" fill="none" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
        )}
        {mood === 'empathy' && (
          <path d="M49,70 Q56,65 63,70" fill="none" stroke="#1e293b" strokeWidth="2.8" strokeLinecap="round" />
        )}
      </svg>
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
      className={`flex items-center gap-3 ${compact ? 'p-2.5' : 'p-3.5 sm:p-4'} rounded-2xl border ${
        mood === 'celebrate'
          ? 'bg-amber-400/10 border-amber-300/35'
          : mood === 'empathy'
          ? 'bg-rose-500/10 border-rose-300/30'
          : mood === 'encourage'
          ? 'bg-cyan-400/10 border-cyan-300/30'
          : 'bg-[#0d1735]/90 border-slate-700/75'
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
