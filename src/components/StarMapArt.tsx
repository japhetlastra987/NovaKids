import React, { useId } from 'react';
import { PlanetVisualTheme } from '../lib/starMapCatalog';

/* ==================== 1. GALAXIA ESPIRAL ILUSTRADA ==================== */
export const SpiralGalaxySVG: React.FC<{
  accent: string;
  secondary: string;
  size?: number;
  className?: string;
}> = ({ accent, secondary, size = 190, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 220 220"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`g-halo-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
          <stop offset="18%" stopColor={accent} stopOpacity="0.65" />
          <stop offset="48%" stopColor={secondary} stopOpacity="0.24" />
          <stop offset="100%" stopColor={secondary} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`g-core-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor={accent} />
          <stop offset="100%" stopColor={secondary} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Outer nebula aura */}
      <circle cx="110" cy="110" r="106" fill={`url(#g-halo-${uid})`} />

      {/* Rotating spiral arms */}
      <g className="starmap-galaxy-spin" style={{ transformOrigin: '110px 110px' }}>
        {[0, 90, 180, 270].map((rot, idx) => (
          <g key={rot} transform={`rotate(${rot} 110 110)`}>
            <path
              d="M110 110 C118 82, 146 68, 174 86 C192 98, 198 122, 182 142"
              fill="none"
              stroke={idx % 2 === 0 ? accent : secondary}
              strokeWidth={idx % 2 === 0 ? '13' : '9'}
              strokeLinecap="round"
              opacity={idx % 2 === 0 ? 0.45 : 0.34}
            />
            <path
              d="M110 110 C120 86, 148 74, 172 92 C185 102, 190 118, 182 134"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="6 10"
              opacity="0.7"
            />
            {/* Arm star specks */}
            <circle cx="152" cy="82" r="2.6" fill="#ffffff" opacity="0.92" />
            <circle cx="176" cy="108" r="2.1" fill={accent} opacity="0.95" />
            <circle cx="136" cy="96" r="1.8" fill="#ffffff" opacity="0.8" />
          </g>
        ))}

        {/* Orbit ring */}
        <ellipse
          cx="110"
          cy="110"
          rx="84"
          ry="44"
          fill="none"
          stroke={accent}
          strokeOpacity="0.28"
          strokeWidth="1.4"
          strokeDasharray="5 7"
          transform="rotate(-22 110 110)"
        />
      </g>

      {/* Radiant bright core */}
      <circle cx="110" cy="110" r="36" fill={`url(#g-core-${uid})`} />
      <circle cx="110" cy="110" r="14" fill="#ffffff" opacity="0.95" />
      {/* Tiny cross flare */}
      <path d="M110 82 L113 107 L138 110 L113 113 L110 138 L107 113 L82 110 L107 107 Z" fill="#ffffff" opacity="0.72" />
    </svg>
  );
};

/* ==================== 2. SOL CENTRAL RADIANTE ==================== */
export const RadiantSunSVG: React.FC<{
  label: string;
  accent: string;
  secondary: string;
  coreColor: string;
  size?: number;
  className?: string;
}> = ({ label, accent, secondary, coreColor, size = 166, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const lines = label.split(' ');
  const topLine = lines.slice(0, 2).join(' ');
  const bottomLine = lines.slice(2).join(' ');

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 220 220"
      className={className}
      role="img"
      aria-label={label}
    >
      <defs>
        <radialGradient id={`s-corona-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={coreColor} stopOpacity="0.9" />
          <stop offset="40%" stopColor={accent} stopOpacity="0.46" />
          <stop offset="72%" stopColor={secondary} stopOpacity="0.16" />
          <stop offset="100%" stopColor={secondary} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`s-body-${uid}`} cx="38%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="28%" stopColor={coreColor} />
          <stop offset="68%" stopColor={accent} />
          <stop offset="100%" stopColor={secondary} />
        </radialGradient>
      </defs>

      {/* Deep corona glow */}
      <circle cx="110" cy="110" r="106" fill={`url(#s-corona-${uid})`} />

      {/* Rotating flare rays */}
      <g className="starmap-galaxy-spin" style={{ transformOrigin: '110px 110px' }}>
        {Array.from({ length: 12 }).map((_, i) => {
          const deg = i * 30;
          const long = i % 2 === 0;
          return (
            <line
              key={deg}
              x1="110"
              y1={long ? 22 : 34}
              x2="110"
              y2={long ? 46 : 52}
              stroke={coreColor}
              strokeWidth={long ? '3.5' : '2.2'}
              strokeLinecap="round"
              opacity={long ? 0.78 : 0.45}
              transform={`rotate(${deg} 110 110)`}
            />
          );
        })}
      </g>

      {/* Solar sphere */}
      <circle
        cx="110"
        cy="110"
        r="58"
        fill={`url(#s-body-${uid})`}
        stroke="#ffffff"
        strokeOpacity="0.55"
        strokeWidth="2"
      />
      {/* Specular arc */}
      <path
        d="M72 86 A48 48 0 0 1 132 64"
        fill="none"
        stroke="#ffffff"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.48"
      />

      {/* Crisp label inside Sun */}
      {bottomLine ? (
        <>
          <text
            x="110"
            y="105"
            textAnchor="middle"
            fontSize="13.5"
            fontWeight="800"
            fill="#0f172a"
          >
            {topLine}
          </text>
          <text
            x="110"
            y="124"
            textAnchor="middle"
            fontSize="15.5"
            fontWeight="900"
            fill="#0f172a"
          >
            {bottomLine}
          </text>
        </>
      ) : (
        <text
          x="110"
          y="115"
          textAnchor="middle"
          fontSize="14.5"
          fontWeight="900"
          fill="#0f172a"
        >
          {label}
        </text>
      )}
    </svg>
  );
};

/* ==================== 3. PLANETA ILUSTRADO (SPRITE SHEET TRANSPARENTE) ==================== */
type PlanetSpriteKey = 'crystal' | 'amber' | 'earth' | 'nebula';

const PLANET_SPRITE_CROPS: Record<
  PlanetSpriteKey,
  { clipX: number; clipY: number; clipW: number; clipH: number; cx: number; cy: number; glow: string }
> = {
  // Top-left: cyan crystal planet with translucent glowing rings
  crystal: { clipX: 0, clipY: 0, clipW: 580, clipH: 432, cx: 313, cy: 234, glow: '#38bdf8' },
  // Top-right: golden amber cratered planet with ring & asteroids
  amber: { clipX: 572, clipY: 0, clipW: 580, clipH: 432, cx: 836, cy: 234, glow: '#fbbf24' },
  // Bottom-left: green earth-like planet with trees & swirling clouds
  earth: { clipX: 0, clipY: 432, clipW: 580, clipH: 432, cx: 311, cy: 637, glow: '#34d399' },
  // Bottom-right: violet nebula planet with pink holographic rings & moons
  nebula: { clipX: 572, clipY: 432, clipW: 580, clipH: 432, cx: 841, cy: 636, glow: '#c084fc' },
};

function getSpriteKeyForTheme(theme: PlanetVisualTheme): PlanetSpriteKey {
  switch (theme) {
    case 'genesis':
    case 'english':
    case 'numbers':
      return 'earth';
    case 'patriarchs':
    case 'wisdom':
    case 'values':
      return 'amber';
    case 'exodus':
    case 'reading':
    case 'bells':
    case 'team':
      return 'crystal';
    case 'rhythm':
    case 'cosmos':
    case 'emotions':
    default:
      return 'nebula';
  }
}

const CUSTOM_PLANET_PNG: Partial<Record<PlanetVisualTheme, string>> = {
  genesis: '/assets/planets/planet_creation.png',
  patriarchs: '/assets/planets/planet_patriarchs.png',
  exodus: '/assets/planets/planet_exodus.png',
  wisdom: '/assets/planets/planet_wisdom.png',
  math_add: '/assets/planets/math_planet_addition.png',
  math_sub: '/assets/planets/math_planet_subtraction.png',
  math_mul: '/assets/planets/math_planet_multiplication.png',
  math_div: '/assets/planets/math_planet_division.png',
  math_frac: '/assets/planets/math_planet_fractions.png',
  math_logic: '/assets/planets/math_planet_logic.png',
  english: '/assets/planets/planet_english_world.png',
};

export const IllustratedPlanetSVG: React.FC<{
  theme: PlanetVisualTheme;
  accent: string;
  secondary: string;
  ringColor?: string;
  locked?: boolean;
  size?: number;
  className?: string;
}> = ({ theme, accent, locked = false, size = 90, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const customPng = CUSTOM_PLANET_PNG[theme];
  if (customPng) {
    return (
      <img
        src={customPng}
        alt=""
        width={size}
        height={size}
        referrerPolicy="no-referrer"
        className={`${className} object-contain select-none pointer-events-none transition-all duration-300`}
        style={{
          width: size,
          height: size,
          filter: locked
            ? 'grayscale(0.95) brightness(0.6) contrast(0.92)'
            : 'drop-shadow(0 8px 18px rgba(2,6,23,0.52))',
        }}
        aria-hidden="true"
      />
    );
  }

  const spriteKey = getSpriteKeyForTheme(theme);
  const crop = PLANET_SPRITE_CROPS[spriteKey];
  // Scale the transparent sprite sheet cleanly inside a square 540x540 viewBox centered on the planet
  const viewSize = 540;
  const imgX = viewSize / 2 - crop.cx;
  const imgY = viewSize / 2 - crop.cy;
  const glowColor = locked ? '#64748b' : accent || crop.glow;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${viewSize} ${viewSize}`}
      className={`${className} transition-all duration-300`}
      style={{
        filter: locked ? 'grayscale(0.95) brightness(0.62) contrast(0.92)' : 'drop-shadow(0 6px 14px rgba(2,6,23,0.45))',
      }}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`pl-atmo-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="32%" stopColor={glowColor} stopOpacity={locked ? '0.16' : '0.38'} />
          <stop offset="68%" stopColor={glowColor} stopOpacity={locked ? '0.06' : '0.16'} />
          <stop offset="100%" stopColor={glowColor} stopOpacity="0" />
        </radialGradient>
        <clipPath id={`pl-quad-${uid}`}>
          <rect
            x={imgX + crop.clipX}
            y={imgY + crop.clipY}
            width={crop.clipW}
            height={crop.clipH}
          />
        </clipPath>
      </defs>

      {/* Soft atmospheric outer glow matching planet accent */}
      <circle cx={viewSize / 2} cy={viewSize / 2} r={viewSize * 0.48} fill={`url(#pl-atmo-${uid})`} />

      {/* Direct reference to the attached transparent 4-planet sprite sheet */}
      <image
        href="/assets/aistudio/image_91f6fcf6.png"
        x={imgX}
        y={imgY}
        width={1152}
        height={864}
        clipPath={`url(#pl-quad-${uid})`}
        preserveAspectRatio="xMidYMid meet"
      />
    </svg>
  );
};
