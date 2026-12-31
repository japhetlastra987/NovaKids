import React from 'react';
import { CreationAnimalKey, MixedAnimalKey } from '../lib/creationLessonsData';

interface AnimalSvgProps {
  animal: CreationAnimalKey;
  silhouette?: boolean;
  /** Optional 3-piece horizontal slice: 0=cabeza, 1=cuerpo, 2=cola */
  slice?: 0 | 1 | 2;
  size?: number;
  className?: string;
}

/**
 * Crisp inline SVG illustrations for the 5 Genesis Day 5/6 animals.
 * Uses a 180x100 horizontal frame so slicing into 3x60px pieces aligns seamlessly.
 */
export const CreationAnimalSVG: React.FC<AnimalSvgProps> = ({
  animal,
  silhouette = false,
  slice,
  size = 120,
  className = '',
}) => {
  const vb =
    slice === 0 ? '0 0 60 100' : slice === 1 ? '60 0 60 100' : slice === 2 ? '120 0 60 100' : '0 0 180 100';
  const w = slice !== undefined ? Math.round(size * 0.42) : size;
  const h = slice !== undefined ? Math.round(size * 0.7) : Math.round((size * 100) / 180);

  const sil = '#0b1224';
  const silStroke = '#334155';

  const fill = (normal: string) => (silhouette ? sil : normal);
  const stroke = (normal: string) => (silhouette ? silStroke : normal);

  return (
    <svg
      viewBox={vb}
      width={w}
      height={h}
      className={className}
      aria-label={animal}
      role="img"
    >
      {animal === 'leon' && (
        <g>
          {/* Tail */}
          <path d="M136 56 Q156 46 160 66" fill="none" stroke={fill('#d97706')} strokeWidth="6" strokeLinecap="round" />
          <circle cx="162" cy="68" r="8" fill={fill('#92400e')} stroke={stroke('none')} strokeWidth="1" />
          {/* Legs */}
          <rect x="66" y="66" width="14" height="24" rx="6" fill={fill('#f59e0b')} />
          <rect x="114" y="66" width="14" height="24" rx="6" fill={fill('#f59e0b')} />
          {/* Body */}
          <ellipse cx="100" cy="58" rx="40" ry="22" fill={fill('#fbbf24')} stroke={stroke('#b45309')} strokeWidth="2" />
          {/* Mane */}
          <circle cx="44" cy="48" r="28" fill={fill('#b45309')} stroke={stroke('#78350f')} strokeWidth="2" />
          {/* Ears */}
          <circle cx="28" cy="28" r="8" fill={fill('#fbbf24')} />
          <circle cx="58" cy="28" r="8" fill={fill('#fbbf24')} />
          {/* Face */}
          <circle cx="44" cy="49" r="19" fill={fill('#fcd34d')} />
          {!silhouette && (
            <>
              <circle cx="37" cy="45" r="2.8" fill="#1e293b" />
              <circle cx="51" cy="45" r="2.8" fill="#1e293b" />
              <path d="M40 53 L48 53 L44 58 Z" fill="#78350f" />
              <path d="M38 60 Q44 64 50 60" fill="none" stroke="#78350f" strokeWidth="2" strokeLinecap="round" />
            </>
          )}
        </g>
      )}

      {animal === 'elefante' && (
        <g>
          {/* Tail */}
          <path d="M142 54 Q158 58 158 72" fill="none" stroke={fill('#64748b')} strokeWidth="5" strokeLinecap="round" />
          {/* Legs */}
          <rect x="68" y="66" width="16" height="25" rx="5" fill={fill('#64748b')} />
          <rect x="114" y="66" width="16" height="25" rx="5" fill={fill('#64748b')} />
          {/* Body */}
          <ellipse cx="102" cy="54" rx="44" ry="26" fill={fill('#94a3b8')} stroke={stroke('#475569')} strokeWidth="2" />
          {/* Big Ear */}
          <ellipse cx="56" cy="46" rx="18" ry="22" fill={fill('#64748b')} stroke={stroke('#475569')} strokeWidth="1.5" />
          {/* Head */}
          <circle cx="42" cy="44" r="20" fill={fill('#94a3b8')} stroke={stroke('#475569')} strokeWidth="2" />
          {/* Trunk */}
          <path d="M26 48 Q12 62 20 82 Q24 86 28 80 Q24 66 34 54 Z" fill={fill('#94a3b8')} stroke={stroke('#475569')} strokeWidth="1.5" />
          {!silhouette && (
            <>
              <ellipse cx="55" cy="46" rx="10" ry="13" fill="#cbd5e1" opacity="0.45" />
              <circle cx="36" cy="40" r="3" fill="#0f172a" />
              <path d="M30 56 L18 62" stroke="#f8fafc" strokeWidth="4" strokeLinecap="round" />
            </>
          )}
        </g>
      )}

      {animal === 'cocodrilo' && (
        <g>
          {/* Tail */}
          <path d="M126 56 L172 62 L126 70 Z" fill={fill('#15803d')} stroke={stroke('#14532d')} strokeWidth="2" />
          {/* Back ridges */}
          <path d="M72 44 L80 34 L88 44 L96 34 L104 44 L112 34 L120 44 L132 50 L142 56" fill={fill('#166534')} />
          {/* Legs */}
          <rect x="64" y="68" width="16" height="16" rx="5" fill={fill('#15803d')} />
          <rect x="108" y="68" width="16" height="16" rx="5" fill={fill('#15803d')} />
          {/* Body */}
          <ellipse cx="96" cy="60" rx="38" ry="16" fill={fill('#22c55e')} stroke={stroke('#15803d')} strokeWidth="2" />
          {/* Snout & Head */}
          <rect x="10" y="50" width="56" height="18" rx="9" fill={fill('#22c55e')} stroke={stroke('#15803d')} strokeWidth="2" />
          <circle cx="52" cy="46" r="8" fill={fill('#22c55e')} stroke={stroke('#15803d')} strokeWidth="1.5" />
          {!silhouette && (
            <>
              <circle cx="52" cy="45" r="3" fill="#0f172a" />
              <path d="M18 62 L24 66 L30 62 L36 66 L42 62" fill="none" stroke="#f8fafc" strokeWidth="2.5" strokeLinejoin="round" />
              <circle cx="18" cy="55" r="1.8" fill="#14532d" />
            </>
          )}
        </g>
      )}

      {animal === 'erizo' && (
        <g>
          {/* Spiky back */}
          <path
            d="M52 62 L58 34 L72 44 L82 22 L94 40 L108 20 L118 40 L132 28 L138 48 L152 46 L146 66 L154 74 L52 74 Z"
            fill={fill('#78350f')}
            stroke={stroke('#451a03')}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Soft belly */}
          <ellipse cx="94" cy="66" rx="44" ry="18" fill={fill('#d6b48c')} stroke={stroke('#92400e')} strokeWidth="1.5" />
          {/* Snout */}
          <path d="M56 54 L26 66 L56 76 Z" fill={fill('#e6c9a5')} stroke={stroke('#92400e')} strokeWidth="1.5" strokeLinejoin="round" />
          {/* Feet */}
          <ellipse cx="72" cy="83" rx="10" ry="5" fill={fill('#92400e')} />
          <ellipse cx="122" cy="83" rx="10" ry="5" fill={fill('#92400e')} />
          {!silhouette && (
            <>
              <circle cx="48" cy="62" r="3" fill="#0f172a" />
              <circle cx="26" cy="66" r="4" fill="#1e293b" />
            </>
          )}
        </g>
      )}

      {animal === 'cangrejo' && (
        <g>
          {/* Claws */}
          <path d="M48 48 Q24 38 22 24 Q34 16 42 28 Q34 28 32 34 Q42 36 54 44 Z" fill={fill('#ef4444')} stroke={stroke('#991b1b')} strokeWidth="2" />
          <path d="M132 48 Q156 38 158 24 Q146 16 138 28 Q146 28 148 34 Q138 36 126 44 Z" fill={fill('#ef4444')} stroke={stroke('#991b1b')} strokeWidth="2" />
          {/* Legs */}
          <path d="M58 64 L32 82 M64 70 L46 88 M122 64 L148 82 M116 70 L134 88" stroke={fill('#dc2626')} strokeWidth="6" strokeLinecap="round" />
          {/* Eye stalks */}
          <path d="M74 40 L70 24 M106 40 L110 24" stroke={fill('#dc2626')} strokeWidth="5" strokeLinecap="round" />
          <circle cx="70" cy="22" r="6" fill={fill('#f87171')} />
          <circle cx="110" cy="22" r="6" fill={fill('#f87171')} />
          {/* Shell */}
          <ellipse cx="90" cy="58" rx="44" ry="24" fill={fill('#ef4444')} stroke={stroke('#991b1b')} strokeWidth="2" />
          {!silhouette && (
            <>
              <circle cx="70" cy="22" r="2.8" fill="#0f172a" />
              <circle cx="110" cy="22" r="2.8" fill="#0f172a" />
              <path d="M76 62 Q90 72 104 62" fill="none" stroke="#7f1d1d" strokeWidth="3" strokeLinecap="round" />
            </>
          )}
        </g>
      )}
    </svg>
  );
};

export const SmallCountIconSVG: React.FC<{ kind: MixedAnimalKey; size?: number }> = ({
  kind,
  size = 38,
}) => {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-label={kind} role="img">
      {kind === 'estrella' && (
        <path
          d="M24 4 L29.5 16.5 L43 18 L33 27 L35.8 40.5 L24 33.8 L12.2 40.5 L15 27 L5 18 L18.5 16.5 Z"
          fill="#facc15"
          stroke="#b45309"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      {kind === 'pez' && (
        <g>
          <path d="M32 24 L44 14 L44 34 Z" fill="#0284c7" />
          <ellipse cx="22" cy="24" rx="15" ry="10" fill="#38bdf8" stroke="#0369a1" strokeWidth="2" />
          <circle cx="15" cy="22" r="2.2" fill="#0f172a" />
        </g>
      )}
      {kind === 'pajaro' && (
        <g>
          <ellipse cx="24" cy="26" rx="13" ry="10" fill="#fb7185" stroke="#be123c" strokeWidth="1.8" />
          <circle cx="16" cy="18" r="8" fill="#fb7185" stroke="#be123c" strokeWidth="1.8" />
          <path d="M9 19 L3 21 L9 23 Z" fill="#facc15" />
          <path d="M22 25 Q34 18 39 24" fill="#fda4af" stroke="#be123c" strokeWidth="1.5" />
          <circle cx="14" cy="17" r="1.8" fill="#0f172a" />
        </g>
      )}
      {kind === 'gato' && (
        <g>
          <path d="M12 20 L14 8 L22 15 M36 20 L34 8 L26 15" fill="#fb923c" stroke="#c2410c" strokeWidth="1.6" />
          <circle cx="24" cy="26" r="13" fill="#fdba74" stroke="#c2410c" strokeWidth="2" />
          <circle cx="19" cy="24" r="2" fill="#0f172a" />
          <circle cx="29" cy="24" r="2" fill="#0f172a" />
          <path d="M21 29 L27 29 L24 32 Z" fill="#be123c" />
        </g>
      )}
      {kind === 'tiburon' && (
        <g>
          <path d="M22 18 L27 7 L31 18 Z" fill="#64748b" />
          <path d="M36 26 L45 18 L42 26 L45 34 Z" fill="#475569" />
          <ellipse cx="22" cy="26" rx="16" ry="9" fill="#94a3b8" stroke="#334155" strokeWidth="2" />
          <circle cx="14" cy="24" r="2" fill="#0f172a" />
        </g>
      )}
      {kind === 'perro' && (
        <g>
          <ellipse cx="11" cy="26" rx="5" ry="9" fill="#92400e" />
          <ellipse cx="37" cy="26" rx="5" ry="9" fill="#92400e" />
          <circle cx="24" cy="25" r="12" fill="#d97706" stroke="#78350f" strokeWidth="2" />
          <circle cx="20" cy="23" r="2" fill="#0f172a" />
          <circle cx="28" cy="23" r="2" fill="#0f172a" />
          <circle cx="24" cy="29" r="3" fill="#1e293b" />
        </g>
      )}
      {kind === 'elefante' && (
        <g>
          <circle cx="12" cy="24" r="8" fill="#64748b" />
          <circle cx="36" cy="24" r="8" fill="#64748b" />
          <circle cx="24" cy="23" r="11" fill="#94a3b8" stroke="#475569" strokeWidth="2" />
          <path d="M21 28 Q21 40 27 40" fill="none" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
          <circle cx="20" cy="21" r="1.8" fill="#0f172a" />
          <circle cx="28" cy="21" r="1.8" fill="#0f172a" />
        </g>
      )}
    </svg>
  );
};

export const DayIconBadge: React.FC<{
  kind: 'luz' | 'nubes' | 'arbol' | 'sol' | 'pez' | 'leon' | 'descanso';
  size?: number;
}> = ({ kind, size = 34 }) => {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true">
      {kind === 'luz' && (
        <g>
          <circle cx="20" cy="20" r="10" fill="#facc15" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <line
              key={a}
              x1="20"
              y1="4"
              x2="20"
              y2="8"
              stroke="#fde047"
              strokeWidth="2.5"
              strokeLinecap="round"
              transform={`rotate(${a} 20 20)`}
            />
          ))}
        </g>
      )}
      {kind === 'nubes' && (
        <g>
          <path d="M8 22 Q8 14 16 14 Q20 8 28 13 Q34 14 33 22 Z" fill="#e0f2fe" />
          <path d="M4 30 Q12 26 20 30 T36 30" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      )}
      {kind === 'arbol' && (
        <g>
          <rect x="17" y="24" width="6" height="12" rx="2" fill="#92400e" />
          <circle cx="20" cy="17" r="10" fill="#22c55e" />
          <circle cx="15" cy="15" r="2.2" fill="#f43f5e" />
          <circle cx="24" cy="19" r="2.2" fill="#facc15" />
        </g>
      )}
      {kind === 'sol' && (
        <g>
          <circle cx="14" cy="18" r="8" fill="#fb923c" />
          <path d="M29 14 A7 7 0 1 0 33 26 A5.5 5.5 0 1 1 29 14 Z" fill="#e2e8f0" />
          <circle cx="26" cy="9" r="1.8" fill="#fef08a" />
        </g>
      )}
      {kind === 'pez' && (
        <g>
          <path d="M28 22 L37 15 L37 29 Z" fill="#0284c7" />
          <ellipse cx="19" cy="22" rx="12" ry="8" fill="#38bdf8" />
          <circle cx="14" cy="20" r="1.8" fill="#0f172a" />
        </g>
      )}
      {kind === 'leon' && (
        <g>
          <circle cx="20" cy="21" r="13" fill="#b45309" />
          <circle cx="20" cy="22" r="9" fill="#fcd34d" />
          <circle cx="17" cy="20" r="1.6" fill="#0f172a" />
          <circle cx="23" cy="20" r="1.6" fill="#0f172a" />
        </g>
      )}
      {kind === 'descanso' && (
        <g>
          <path d="M20 8 A12 12 0 1 0 28 30 A9 9 0 1 1 20 8 Z" fill="#a78bfa" />
          <circle cx="29" cy="12" r="2.2" fill="#facc15" />
          <circle cx="33" cy="19" r="1.6" fill="#fde047" />
        </g>
      )}
    </svg>
  );
};
