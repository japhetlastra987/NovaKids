import React, { useId } from 'react';
import { AvatarConfig, AvatarTrail, ShipConfig } from '../types';

export function getTrailColors(trail?: AvatarTrail): string[] {
  switch (trail) {
    case 'cyan':
      return ['#22d3ee', '#38bdf8', '#a5f3fc'];
    case 'emerald':
      return ['#34d399', '#10b981', '#a7f3d0'];
    case 'gold':
      return ['#facc15', '#fbbf24', '#fef08a'];
    case 'rainbow':
      return ['#fb7185', '#facc15', '#34d399', '#38bdf8', '#a78bfa'];
    default:
      return [];
  }
}

export const AvatarSVG: React.FC<{
  avatar: AvatarConfig;
  size?: number;
  className?: string;
  mood?: 'normal' | 'happy' | 'gold' | 'think';
  dusty?: boolean;
}> = ({ avatar, size = 110, className = '', mood = 'normal', dusty = false }) => {
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');
  const c = mood === 'gold' ? '#facc15' : avatar.color || '#22d3ee';
  const accent = avatar.accentColor || '#facc15';
  const hairCol = avatar.hairColor || '';
  const skinCol = avatar.skinTone || '';
  const trailColors = getTrailColors(avatar.trail);
  const trailMain = trailColors[0] || c;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 132 132"
      className={className}
      aria-label="Avatar explorador"
    >
      <defs>
        <radialGradient id={`av-glow-${uid}`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor={trailMain} stopOpacity={avatar.trail && avatar.trail !== 'none' ? '0.42' : '0.28'} />
          <stop offset="100%" stopColor={c} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`av-shell-${uid}`} x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#f8fafc" stopOpacity="0.26" />
          <stop offset="35%" stopColor={c} />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id={`av-accent-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={c} />
          <stop offset="100%" stopColor="#0284c7" stopOpacity="0.85" />
        </linearGradient>
        <radialGradient id={`av-visor-${uid}`} cx="38%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#263c7a" />
          <stop offset="55%" stopColor="#0f1c42" />
          <stop offset="100%" stopColor="#060c1f" />
        </radialGradient>
        <linearGradient id={`av-rainbow-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#fb7185" />
          <stop offset="28%" stopColor="#facc15" />
          <stop offset="55%" stopColor="#34d399" />
          <stop offset="80%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#a78bfa" />
        </linearGradient>
        <radialGradient id={`av-suit-${uid}`} cx="40%" cy="20%" r="85%">
          <stop offset="0%" stopColor={c} />
          <stop offset="100%" stopColor="#0f172a" />
        </radialGradient>
      </defs>

      {/* Ambient halo */}
      <circle cx="66" cy="64" r="56" fill={`url(#av-glow-${uid})`} />

      {/* Trail aura behind character */}
      {avatar.trail && avatar.trail !== 'none' && (
        <g opacity="0.65">
          <ellipse
            cx="66"
            cy="104"
            rx="38"
            ry="10"
            fill="none"
            stroke={avatar.trail === 'rainbow' ? `url(#av-rainbow-${uid})` : trailMain}
            strokeWidth="4"
            strokeDasharray="16 8"
          />
          <circle cx="24" cy="96" r="3" fill={trailColors[0]} />
          <circle cx="108" cy="92" r="2.6" fill={trailColors[1] || trailColors[0]} />
          <circle cx="32" cy="109" r="2.2" fill={trailColors[2] || trailColors[0]} />
        </g>
      )}

      {/* Ground soft drop shadow */}
      <ellipse cx="66" cy="116" rx="28" ry="6" fill="#020617" opacity="0.52" />

      {/* Back accessories */}
      {avatar.acc === 'wings' && (
        <g>
          <path
            d="M34,74 Q4,42 15,90 Q27,82 36,83"
            fill={`url(#av-accent-${uid})`}
            stroke="#e0f2fe"
            strokeWidth="1.8"
          />
          <path
            d="M98,74 Q128,42 117,90 Q105,82 96,83"
            fill={`url(#av-accent-${uid})`}
            stroke="#e0f2fe"
            strokeWidth="1.8"
          />
        </g>
      )}
      {avatar.acc === 'halo' && (
        <ellipse
          cx="66"
          cy="18"
          rx="25"
          ry="6.5"
          fill="none"
          stroke="#fde047"
          strokeWidth="4.2"
        />
      )}

      {/* Guardián de Luz celestial white-and-gold cape */}
      {avatar.shape === 'wizard' && (
        <path
          d="M32,86 L24,114 Q66,122 108,114 L100,86 Z"
          fill="#f8fafc"
          stroke="#facc15"
          strokeWidth="2.4"
        />
      )}

      {/* Chibi spacesuit shoulders & arms */}
      <g>
        <ellipse cx="32" cy="102" rx="8.5" ry="11" fill={avatar.shape === 'wizard' ? '#f8fafc' : c} stroke={avatar.shape === 'wizard' ? '#facc15' : undefined} strokeWidth={avatar.shape === 'wizard' ? '1.6' : undefined} transform="rotate(18 32 102)" />
        <ellipse cx="100" cy="102" rx="8.5" ry="11" fill={avatar.shape === 'wizard' ? '#f8fafc' : c} stroke={avatar.shape === 'wizard' ? '#facc15' : undefined} strokeWidth={avatar.shape === 'wizard' ? '1.6' : undefined} transform="rotate(-18 100 102)" />
        <rect
          x="37"
          y="92"
          width="58"
          height="22"
          rx="11"
          fill={avatar.shape === 'wizard' ? '#f8fafc' : `url(#av-suit-${uid})`}
          stroke={avatar.shape === 'wizard' ? '#facc15' : '#e2e8f0'}
          strokeWidth={avatar.shape === 'wizard' ? '2.2' : '1.4'}
          strokeOpacity={avatar.shape === 'wizard' ? '0.95' : '0.45'}
        />
        {avatar.shirt === 'sh_stars' ? (
          <g>
            <rect x="38" y="92" width="56" height="19" rx="9" fill="#1e3a8a" stroke="#fde047" strokeWidth="1.2" />
            <circle cx="52" cy="100" r="2" fill="#fde047" />
            <circle cx="66" cy="98" r="2.6" fill="#fef9c3" />
            <circle cx="80" cy="101" r="1.8" fill="#fde047" />
            <line x1="52" y1="100" x2="66" y2="98" stroke="#fde047" strokeWidth="0.9" opacity="0.7" />
            <line x1="66" y1="98" x2="80" y2="101" stroke="#fde047" strokeWidth="0.9" opacity="0.7" />
          </g>
        ) : avatar.shirt === 'sh_galaxy' ? (
          <g>
            <rect x="38" y="92" width="56" height="19" rx="9" fill="#5b21b6" stroke="#f472b6" strokeWidth="1.4" />
            <path d="M40,103 Q66,95 92,103" fill="none" stroke="#f472b6" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="66" cy="101" r="2.2" fill="#fef08a" />
          </g>
        ) : avatar.shirt === 'sh_captain' ? (
          <g>
            <rect x="38" y="92" width="56" height="19" rx="9" fill="#0f766e" stroke="#facc15" strokeWidth="1.5" />
            <rect x="61" y="92" width="10" height="19" fill="#facc15" opacity="0.9" />
            <circle cx="52" cy="100" r="3" fill="#fde047" />
          </g>
        ) : avatar.shirt === 'sh_royal' ? (
          <g>
            <rect x="38" y="92" width="56" height="19" rx="9" fill="#f8fafc" stroke="#f59e0b" strokeWidth="2" />
            <path d="M66,94 L68.4,98.6 L73.5,99.3 L69.8,102.9 L70.6,108 L66,105.5 L61.4,108 L62.2,102.9 L58.5,99.3 L63.6,98.6 Z" fill="#f59e0b" />
          </g>
        ) : avatar.shape === 'wizard' ? (
          <path d="M66,95 L68.6,100.2 L74.2,101 L70.1,105 L71.1,110.5 L66,107.8 L60.9,110.5 L61.9,105 L57.8,101 L63.4,100.2 Z" fill="#facc15" stroke="#fef08a" strokeWidth="1" />
        ) : (
          <>
            <rect x="52" y="96" width="28" height="12" rx="5" fill="#081128" opacity="0.82" />
            <circle cx="59" cy="102" r="2.6" fill={accent} />
            <circle cx="66" cy="102" r="2.6" fill="#38bdf8" />
            <circle cx="73" cy="102" r="2.6" fill="#34d399" />
          </>
        )}

        {/* Modular pants / base boots */}
        {avatar.pants === 'pt_astro' && (
          <g>
            <rect x="44" y="109" width="18" height="11" rx="5" fill="#334155" stroke="#38bdf8" strokeWidth="1.4" />
            <rect x="70" y="109" width="18" height="11" rx="5" fill="#334155" stroke="#38bdf8" strokeWidth="1.4" />
          </g>
        )}
        {avatar.pants === 'pt_cargo' && (
          <g>
            <rect x="44" y="109" width="18" height="11" rx="4" fill="#4d7c0f" stroke="#facc15" strokeWidth="1.3" />
            <rect x="70" y="109" width="18" height="11" rx="4" fill="#4d7c0f" stroke="#facc15" strokeWidth="1.3" />
          </g>
        )}
        {avatar.pants === 'pt_boots' && (
          <g>
            <rect x="42" y="109" width="20" height="12" rx="6" fill="#0369a1" stroke="#fb923c" strokeWidth="1.8" />
            <rect x="70" y="109" width="20" height="12" rx="6" fill="#0369a1" stroke="#fb923c" strokeWidth="1.8" />
            <ellipse cx="52" cy="122" rx="6" ry="2.2" fill="#fb923c" opacity="0.85" />
            <ellipse cx="80" cy="122" rx="6" ry="2.2" fill="#fb923c" opacity="0.85" />
          </g>
        )}
      </g>

      {/* --- 9 ILLUSTRATED SKINS --- */}
      {avatar.shape === 'astro' && (
        <g>
          <rect x="21" y="54" width="12" height="24" rx="6" fill={c} stroke="#e0f2fe" strokeWidth="1.4" />
          <rect x="99" y="54" width="12" height="24" rx="6" fill={c} stroke="#e0f2fe" strokeWidth="1.4" />
          <circle cx="66" cy="63" r="35" fill={`url(#av-shell-${uid})`} stroke={c} strokeWidth="2.4" />
          <ellipse cx="66" cy="64" rx="28" ry="26" fill={`url(#av-visor-${uid})`} stroke="#e0f2fe" strokeWidth="1.4" strokeOpacity="0.55" />
        </g>
      )}

      {avatar.shape === 'robot' && (
        <g>
          <rect x="23" y="52" width="11" height="22" rx="4" fill="#94a3b8" stroke={c} strokeWidth="1.8" />
          <rect x="98" y="52" width="11" height="22" rx="4" fill="#94a3b8" stroke={c} strokeWidth="1.8" />
          <rect x="31" y="30" width="70" height="64" rx="18" fill={`url(#av-shell-${uid})`} stroke={c} strokeWidth="2.5" />
          <rect x="38" y="39" width="56" height="46" rx="12" fill={`url(#av-visor-${uid})`} stroke="#e0f2fe" strokeWidth="1.2" strokeOpacity="0.45" />
          <circle cx="43" cy="45" r="2" fill="#e2e8f0" opacity="0.6" />
          <circle cx="89" cy="45" r="2" fill="#e2e8f0" opacity="0.6" />
        </g>
      )}

      {avatar.shape === 'cat' && (
        <g>
          <path d="M35,48 L36,15 L58,34 Z" fill={c} stroke="#e0f2fe" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M97,48 L96,15 L74,34 Z" fill={c} stroke="#e0f2fe" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M40,42 L41,24 L52,35 Z" fill="#fda4af" opacity="0.9" />
          <path d="M92,42 L91,24 L80,35 Z" fill="#fda4af" opacity="0.9" />
          <ellipse cx="66" cy="64" rx="34" ry="32" fill={`url(#av-shell-${uid})`} stroke={c} strokeWidth="2.4" />
          <ellipse cx="66" cy="65" rx="28" ry="25" fill={`url(#av-visor-${uid})`} />
          {/* Cute whiskers */}
          <g stroke="#e0f2fe" strokeWidth="1.8" strokeLinecap="round" opacity="0.65">
            <line x1="28" y1="68" x2="39" y2="70" />
            <line x1="27" y1="75" x2="39" y2="74" />
            <line x1="104" y1="68" x2="93" y2="70" />
            <line x1="105" y1="75" x2="93" y2="74" />
          </g>
        </g>
      )}

      {avatar.shape === 'fox' && (
        <g>
          <path d="M31,49 L30,12 L59,34 Z" fill="#ea580c" stroke="#fed7aa" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M101,49 L102,12 L73,34 Z" fill="#ea580c" stroke="#fed7aa" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M37,43 L37,24 L51,36 Z" fill="#fef08a" />
          <path d="M95,43 L95,24 L81,36 Z" fill="#fef08a" />
          <path
            d="M31,61 Q31,31 66,31 Q101,31 101,61 Q101,89 66,96 Q31,89 31,61 Z"
            fill={`url(#av-shell-${uid})`}
            stroke={c}
            strokeWidth="2.4"
          />
          <ellipse cx="66" cy="64" rx="28" ry="24" fill={`url(#av-visor-${uid})`} />
          <path d="M40,80 Q66,96 92,80 Q80,94 66,95 Q52,94 40,80 Z" fill="#fef3c7" opacity="0.25" />
        </g>
      )}

      {avatar.shape === 'cube' && (
        <g>
          <rect x="30" y="29" width="72" height="68" rx="14" fill={`url(#av-shell-${uid})`} stroke={c} strokeWidth="2.8" />
          <rect x="37" y="36" width="58" height="54" rx="9" fill={`url(#av-visor-${uid})`} stroke={c} strokeWidth="1.5" strokeOpacity="0.6" />
          <path d="M44,88 L88,88" stroke={c} strokeWidth="2" strokeDasharray="6 4" opacity="0.55" />
        </g>
      )}

      {avatar.shape === 'dino' && (
        <g>
          {/* Dino crest spikes */}
          <path d="M51,32 L46,16 L60,26 Z" fill="#34d399" stroke="#d1fae5" strokeWidth="1.4" />
          <path d="M62,28 L66,11 L73,27 Z" fill="#facc15" stroke="#fef9c3" strokeWidth="1.4" />
          <path d="M74,30 L84,17 L83,34 Z" fill="#34d399" stroke="#d1fae5" strokeWidth="1.4" />
          {/* Little dino cheeks / ear fins */}
          <ellipse cx="29" cy="66" rx="7" ry="11" fill="#10b981" />
          <ellipse cx="103" cy="66" rx="7" ry="11" fill="#10b981" />
          {/* Helmet shell with dino green tint */}
          <circle cx="66" cy="64" r="35" fill="#059669" stroke="#6ee7b7" strokeWidth="2.8" />
          <circle cx="51" cy="40" r="3.5" fill="#fef08a" opacity="0.55" />
          <circle cx="84" cy="42" r="2.8" fill="#fef08a" opacity="0.5" />
          <ellipse cx="66" cy="65" rx="28" ry="25" fill={`url(#av-visor-${uid})`} stroke="#a7f3d0" strokeWidth="1.6" />
        </g>
      )}

      {avatar.shape === 'knight' && (
        <g>
          {/* Helmet plume */}
          <path d="M62,29 Q54,6 76,12 Q84,17 75,30 Z" fill="#facc15" stroke="#fef08a" strokeWidth="1.6" />
          {/* Side armor bolts */}
          <path d="M26,48 L34,42 L34,82 L26,76 Z" fill="#94a3b8" stroke="#e2e8f0" strokeWidth="1.5" />
          <path d="M106,48 L98,42 L98,82 L106,76 Z" fill="#94a3b8" stroke="#e2e8f0" strokeWidth="1.5" />
          {/* Star armor helmet */}
          <path
            d="M32,56 Q32,27 66,27 Q100,27 100,56 L96,85 Q66,99 36,85 Z"
            fill="#475569"
            stroke="#e2e8f0"
            strokeWidth="2.6"
          />
          <path d="M66,28 L66,40" stroke="#facc15" strokeWidth="3.5" strokeLinecap="round" />
          <path
            d="M40,51 Q66,44 92,51 L90,78 Q66,89 42,78 Z"
            fill={`url(#av-visor-${uid})`}
            stroke="#facc15"
            strokeWidth="1.8"
          />
        </g>
      )}

      {avatar.shape === 'ninja' && (
        <g>
          {/* Flowing headband tails */}
          <path d="M98,44 Q118,38 119,52 Q109,50 98,52 Z" fill="#fb7185" />
          <path d="M97,49 Q115,55 113,65 Q105,60 95,57 Z" fill="#e11d48" />
          {/* Matte obsidian cowl */}
          <circle cx="66" cy="64" r="35" fill="#1e1b4b" stroke={c} strokeWidth="2.6" />
          {/* Glowing headband */}
          <path d="M33,48 Q66,38 99,48 L98,55 Q66,45 34,55 Z" fill="#fb7185" />
          <rect x="57" y="42" width="18" height="10" rx="3" fill="#e2e8f0" stroke="#0f172a" strokeWidth="1.2" />
          <circle cx="66" cy="47" r="2.2" fill="#e11d48" />
          {/* Mask eye slit */}
          <rect x="38" y="55" width="56" height="24" rx="10" fill={`url(#av-visor-${uid})`} stroke="#22d3ee" strokeWidth="1.6" />
        </g>
      )}

      {avatar.shape === 'wizard' && (
        <g>
          {/* Radiant golden crest ring behind helmet */}
          <ellipse cx="66" cy="56" rx="41" ry="37" fill="none" stroke="#fde047" strokeWidth="2.2" opacity="0.55" />
          {/* Side golden winged ear guards */}
          <path d="M26,56 L17,40 L31,48 Z" fill="#fef08a" stroke="#f59e0b" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M106,56 L115,40 L101,48 Z" fill="#fef08a" stroke="#f59e0b" strokeWidth="1.6" strokeLinejoin="round" />
          {/* White & gold celestial helmet */}
          <circle cx="66" cy="63" r="35" fill="#f8fafc" stroke="#facc15" strokeWidth="3.2" />
          {/* Inner golden crest crown band */}
          <path d="M36,47 Q66,30 96,47" fill="none" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
          {/* Shining forehead star emblem */}
          <path d="M66,24 L69.5,32 L78,33 L71.5,38.5 L73.2,46.8 L66,42.5 L58.8,46.8 L60.5,38.5 L54,33 L62.5,32 Z" fill="#facc15" stroke="#fffbeb" strokeWidth="1.4" />
          {/* Warm dark visor window */}
          <ellipse cx="66" cy="66" rx="27" ry="23" fill={`url(#av-visor-${uid})`} stroke="#fde047" strokeWidth="1.8" />
        </g>
      )}

      {/* Glossy curved visor reflection */}
      <path
        d={avatar.shape === 'wizard' ? 'M47,55 Q56,47 72,49' : 'M44,50 Q55,39 74,40'}
        fill="none"
        stroke="#ffffff"
        strokeWidth="3.2"
        strokeLinecap="round"
        opacity="0.38"
      />
      <circle cx="43" cy="56" r="2.1" fill="#ffffff" opacity="0.35" />

      {/* Rosy cheeks */}
      <ellipse cx="44" cy={avatar.shape === 'wizard' ? 72 : 70} rx="5" ry="2.7" fill="#fb7185" opacity="0.38" />
      <ellipse cx="88" cy={avatar.shape === 'wizard' ? 72 : 70} rx="5" ry="2.7" fill="#fb7185" opacity="0.38" />

      {/* Face / Visor expressions */}
      {(() => {
        const ey = avatar.shape === 'wizard' ? 64 : 62;
        const my = avatar.shape === 'wizard' ? 78 : 75;
        if (avatar.visor === 'happy') {
          return (
            <g>
              <g className="anim-blink">
                <ellipse cx="53" cy={ey} rx="5.2" ry="5.8" fill="#ffffff" />
                <ellipse cx="79" cy={ey} rx="5.2" ry="5.8" fill="#ffffff" />
                <circle cx="54.2" cy={ey + 0.5} r="2.8" fill="#0f172a" />
                <circle cx="80.2" cy={ey + 0.5} r="2.8" fill="#0f172a" />
                <circle cx="52.6" cy={ey - 1.4} r="1.4" fill="#ffffff" />
                <circle cx="78.6" cy={ey - 1.4} r="1.4" fill="#ffffff" />
              </g>
              {mood === 'think' ? (
                <line x1="57" y1={my} x2="75" y2={my} stroke="#facc15" strokeWidth="3.6" strokeLinecap="round" />
              ) : (
                <path
                  d={`M54,${my - 1} Q66,${my + 12} 78,${my - 1}`}
                  stroke={mood === 'happy' || mood === 'gold' ? '#fde047' : '#34d399'}
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />
              )}
            </g>
          );
        }
        if (avatar.visor === 'cool') {
          return (
            <g>
              <rect x="40" y={ey - 7} width="22" height="14" rx="5" fill="#22d3ee" stroke="#e0f2fe" strokeWidth="1.4" />
              <rect x="70" y={ey - 7} width="22" height="14" rx="5" fill="#22d3ee" stroke="#e0f2fe" strokeWidth="1.4" />
              <line x1="62" y1={ey - 1} x2="70" y2={ey - 1} stroke="#e0f2fe" strokeWidth="3" />
              <path d={`M44,${ey - 3} L51,${ey - 3}`} stroke="#ffffff" strokeWidth="2" opacity="0.65" />
              <path d={`M55,${my - 1} Q66,${my + 9} 77,${my - 1}`} stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            </g>
          );
        }
        if (avatar.visor === 'cyber') {
          return (
            <g>
              <rect x="39" y={ey - 7} width="54" height="15" rx="7.5" fill="#fb7185" stroke="#ffe4e6" strokeWidth="1.4" />
              <rect x="46" y={ey - 3} width="22" height="4" rx="2" fill="#fff1f2" opacity="0.88" />
              <line x1="57" y1={my} x2="75" y2={my} stroke={c} strokeWidth="3.6" strokeLinecap="round" />
            </g>
          );
        }
        return (
          <g>
            <path d={`M53 ${ey - 7}l2.2 4.8 4.8 2.2-4.8 2.2L53 ${ey + 7}l-2.2-4.8L46 ${ey}l4.8-2.2z`} fill="#fde047" />
            <path d={`M79 ${ey - 7}l2.2 4.8 4.8 2.2-4.8 2.2L79 ${ey + 7}l-2.2-4.8L72 ${ey}l4.8-2.2z`} fill="#fde047" />
            <path d={`M54,${my - 1} Q66,${my + 10} 78,${my - 1}`} stroke="#fde047" strokeWidth="3.8" strokeLinecap="round" fill="none" />
          </g>
        );
      })()}

      {/* Optional inner skin tone glow behind face when chosen */}
      {skinCol && (
        <ellipse cx="66" cy={avatar.shape === 'wizard' ? 68 : 66} rx="22" ry="18" fill={skinCol} opacity="0.22" />
      )}

      {/* Optional stylized hair tuft peeking above visor */}
      {hairCol && (
        <path
          d="M42,46 Q52,32 66,35 Q80,31 90,46 Q78,40 66,43 Q54,40 42,46 Z"
          fill={hairCol}
          stroke="#ffffff"
          strokeWidth="0.9"
          strokeOpacity="0.35"
        />
      )}

      {/* Top accessories (hide antenna/crown overlap on wizard tall hat by lifting slightly) */}
      {avatar.acc === 'antenna' && avatar.shape !== 'wizard' && !avatar.hat && (
        <g>
          <line x1="66" y1="28" x2="66" y2="11" stroke={c} strokeWidth="4" strokeLinecap="round" />
          <circle cx="66" cy="10" r="6.5" fill={accent} stroke="#fef9c3" strokeWidth="1.5" />
        </g>
      )}
      {avatar.acc === 'crown' && avatar.shape !== 'wizard' && !avatar.hat && (
        <polygon
          points="45,32 49,13 66,23 83,13 87,32"
          fill="#facc15"
          stroke="#fef08a"
          strokeWidth="1.6"
        />
      )}

      {/* Modular Hats & Helmets */}
      {avatar.hat === 'hat_cap' && (
        <g>
          <path d="M36,41 Q66,18 96,41 Z" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1.8" />
          <path d="M34,40 Q66,46 105,40 Q94,35 34,40 Z" fill="#0284c7" stroke="#fde047" strokeWidth="1.4" />
          <circle cx="66" cy="29" r="3" fill="#fde047" />
        </g>
      )}
      {avatar.hat === 'hat_explorer' && (
        <g>
          <path d="M31,42 Q66,15 101,42 Z" fill="#10b981" stroke="#a7f3d0" strokeWidth="1.8" />
          <rect x="30" y="39" width="72" height="6" rx="3" fill="#047857" />
          <circle cx="66" cy="30" r="5" fill="#fef08a" stroke="#ffffff" strokeWidth="1.5" />
        </g>
      )}
      {avatar.hat === 'hat_aviator' && (
        <g>
          <path d="M33,43 Q66,18 99,43 Z" fill="#92400e" stroke="#fde68a" strokeWidth="1.6" />
          <rect x="44" y="34" width="16" height="9" rx="4" fill="#bae6fd" stroke="#facc15" strokeWidth="1.6" />
          <rect x="72" y="34" width="16" height="9" rx="4" fill="#bae6fd" stroke="#facc15" strokeWidth="1.6" />
        </g>
      )}
      {avatar.hat === 'hat_crown' && (
        <g>
          <polygon
            points="41,37 46,12 58,24 66,8 74,24 86,12 91,37"
            fill="#facc15"
            stroke="#fffbeb"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="66" cy="26" r="3.2" fill="#38bdf8" />
        </g>
      )}
      {avatar.hat === 'hat_halo' && (
        <ellipse
          cx="66"
          cy="17"
          rx="27"
          ry="7"
          fill="none"
          stroke="#fef08a"
          strokeWidth="4.6"
        />
      )}

      {/* Modular Glasses & Visors */}
      {avatar.glasses === 'gl_science' && (
        <g>
          <circle cx="53" cy={avatar.shape === 'wizard' ? 64 : 62} r="9" fill="#67e8f9" fillOpacity="0.22" stroke="#e2e8f0" strokeWidth="2.4" />
          <circle cx="79" cy={avatar.shape === 'wizard' ? 64 : 62} r="9" fill="#67e8f9" fillOpacity="0.22" stroke="#e2e8f0" strokeWidth="2.4" />
          <line x1="62" y1={avatar.shape === 'wizard' ? 64 : 62} x2="70" y2={avatar.shape === 'wizard' ? 64 : 62} stroke="#e2e8f0" strokeWidth="2.4" />
        </g>
      )}
      {avatar.glasses === 'gl_sun' && (
        <g>
          <rect x="41" y={(avatar.shape === 'wizard' ? 64 : 62) - 7} width="22" height="14" rx="5" fill="#0f172a" stroke="#f472b6" strokeWidth="2" />
          <rect x="69" y={(avatar.shape === 'wizard' ? 64 : 62) - 7} width="22" height="14" rx="5" fill="#0f172a" stroke="#f472b6" strokeWidth="2" />
          <line x1="63" y1={avatar.shape === 'wizard' ? 64 : 62} x2="69" y2={avatar.shape === 'wizard' ? 64 : 62} stroke="#f472b6" strokeWidth="2.5" />
        </g>
      )}
      {avatar.glasses === 'gl_monocle' && (
        <g>
          <circle cx="79" cy={avatar.shape === 'wizard' ? 64 : 62} r="9.5" fill="#bae6fd" fillOpacity="0.2" stroke="#facc15" strokeWidth="2.6" />
          <path d="M88,65 Q94,76 90,88" fill="none" stroke="#facc15" strokeWidth="1.6" />
        </g>
      )}
      {avatar.glasses === 'gl_holo' && (
        <g>
          <rect x="38" y={(avatar.shape === 'wizard' ? 64 : 62) - 8} width="56" height="16" rx="7" fill="#22d3ee" fillOpacity="0.28" stroke="#22d3ee" strokeWidth="2.2" />
          <line x1="44" y1={(avatar.shape === 'wizard' ? 64 : 62) - 2} x2="58" y2={(avatar.shape === 'wizard' ? 64 : 62) - 2} stroke="#f472b6" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      )}

      {/* --- ANIMATED FLOATING PETS --- */}
      {avatar.pet === 'starling' && (
        <g className="anim-float" transform="translate(107 26)">
          <path d="M0,-12 L3.5,-3.5 L12,0 L3.5,3.5 L0,12 L-3.5,3.5 L-12,0 L-3.5,-3.5 Z" fill="#facc15" stroke="#fef9c3" strokeWidth="1" />
          <circle cx="-2.6" cy="0" r="1.4" fill="#081128" />
          <circle cx="2.6" cy="0" r="1.4" fill="#081128" />
        </g>
      )}
      {avatar.pet === 'starbaby' && (
        <g className="anim-float" transform="translate(107 28)">
          <circle cx="0" cy="0" r="11" fill="#fde047" stroke="#fffbeb" strokeWidth="1.8" />
          <path d="M-4,-8 L0,-14 L4,-8" fill="#fde047" />
          <circle cx="-3.5" cy="-1" r="1.8" fill="#0f172a" />
          <circle cx="3.5" cy="-1" r="1.8" fill="#0f172a" />
          <ellipse cx="-5.5" cy="2.5" rx="2" ry="1.2" fill="#fb7185" opacity="0.6" />
          <ellipse cx="5.5" cy="2.5" rx="2" ry="1.2" fill="#fb7185" opacity="0.6" />
          <path d="M-2.5,3.5 Q0,6 2.5,3.5" stroke="#0f172a" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </g>
      )}
      {avatar.pet === 'drone' && (
        <g className="anim-float" transform="translate(107 28)">
          <line x1="-12" y1="-2" x2="12" y2="-2" stroke="#94a3b8" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="0" cy="0" r="8.5" fill="#1e293b" stroke="#22d3ee" strokeWidth="2.4" />
          <circle cx="0" cy="0" r="3.2" fill="#34d399" />
          <circle cx="-1.2" cy="-1.2" r="1.1" fill="#ffffff" />
        </g>
      )}
      {avatar.pet === 'dragon' && (
        <g className="anim-float" transform="translate(107 29)">
          {/* Wings */}
          <path d="M-7,-2 L-16,-9 L-12,3 Z" fill="#f97316" />
          <path d="M7,-2 L16,-9 L12,3 Z" fill="#f97316" />
          {/* Little dragon head */}
          <circle cx="0" cy="0" r="9.5" fill="#ef4444" stroke="#fed7aa" strokeWidth="1.6" />
          <path d="M-5,-8 L-8,-14 L-1,-9 Z" fill="#facc15" />
          <path d="M5,-8 L8,-14 L1,-9 Z" fill="#facc15" />
          <circle cx="-3.3" cy="-1" r="1.9" fill="#fef08a" />
          <circle cx="3.3" cy="-1" r="1.9" fill="#fef08a" />
          <circle cx="-3.3" cy="-1" r="0.9" fill="#0f172a" />
          <circle cx="3.3" cy="-1" r="0.9" fill="#0f172a" />
          {/* Tiny fire puff */}
          <circle cx="0" cy="11" r="2.6" fill="#fde047" />
        </g>
      )}
      {avatar.pet === 'comet' && (
        <g className="anim-float" transform="translate(107 26)">
          <path d="M-2,2 Q-14,12 -18,17 Q-7,13 5,4" fill="#fb7185" opacity="0.8" />
          <circle cx="1" cy="-1" r="8" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="2" />
          <circle cx="-1.5" cy="-3" r="2.4" fill="#ffffff" opacity="0.6" />
        </g>
      )}
      {avatar.pet === 'bot' && (
        <g className="anim-float" transform="translate(106 28)">
          <rect x="-9" y="-8" width="18" height="15" rx="4.5" fill="#1e293b" stroke="#a78bfa" strokeWidth="2.4" />
          <circle cx="-3.2" cy="0" r="2" fill="#facc15" />
          <circle cx="3.2" cy="0" r="2" fill="#facc15" />
          <line x1="0" y1="-8" x2="0" y2="-14" stroke="#a78bfa" strokeWidth="2" />
          <circle cx="0" cy="-15" r="2.5" fill="#34d399" />
        </g>
      )}

      {/* Space dust smudges & gentle tired puff when habits >24h overdue */}
      {dusty && (
        <g pointerEvents="none">
          <circle cx="42" cy="84" r="6.5" fill="#78716c" opacity="0.52" />
          <circle cx="48" cy="88" r="4" fill="#57534e" opacity="0.48" />
          <circle cx="88" cy="76" r="5.5" fill="#78716c" opacity="0.5" />
          <circle cx="82" cy="96" r="4.5" fill="#a8a29e" opacity="0.45" />
          <circle cx="56" cy="102" r="3.8" fill="#57534e" opacity="0.46" />
          <circle cx="94" cy="48" r="3.2" fill="#a8a29e" opacity="0.42" />
          {/* Gentle tired sneeze / dust puff bubble */}
          <g transform="translate(18, 42)">
            <circle cx="0" cy="0" r="7" fill="#e7e5e4" opacity="0.72" />
            <circle cx="-7" cy="-5" r="4.2" fill="#d6d3d1" opacity="0.65" />
            <circle cx="-11" cy="-1" r="2.8" fill="#f5f5f4" opacity="0.6" />
          </g>
        </g>
      )}
    </svg>
  );
};

export const ShipSVG: React.FC<{
  ship: ShipConfig;
  size?: number;
  className?: string;
}> = ({ ship, size = 140, className = '' }) => {
  const hull = ship.hullColor || '#22d3ee';
  const flameColor =
    ship.engineLevel === 3 ? '#facc15' : ship.engineLevel === 2 ? '#34d399' : '#38bdf8';

  return (
    <svg width={size} height={size * 0.72} viewBox="0 0 180 130" className={className} aria-label="Nave espacial">
      {/* Engine Flames */}
      <g>
        <path
          d={`M${ship.engineLevel === 1 ? '44' : '42'},65 Q${18 - ship.engineLevel * 5},65 ${
            24 - ship.engineLevel * 6
          },65 Q${34},54 46,56 Z`}
          fill={flameColor}
          opacity="0.85"
        />
        <polygon points="48,55 16,65 48,75" fill={flameColor} opacity="0.9" />
        {ship.engineLevel >= 2 && (
          <>
            <polygon points="50,42 26,48 50,53" fill="#22d3ee" opacity="0.8" />
            <polygon points="50,77 26,82 50,88" fill="#22d3ee" opacity="0.8" />
          </>
        )}
        {ship.engineLevel === 3 && (
          <polygon points="48,59 8,65 48,71" fill="#fef08a" opacity="0.95" />
        )}
      </g>

      {/* Wings */}
      {ship.wingStyle === 'classic' && (
        <g>
          <polygon points="62,48 44,18 96,46" fill={hull} opacity="0.85" stroke="#e2e8f0" strokeWidth="2" />
          <polygon points="62,82 44,112 96,84" fill={hull} opacity="0.85" stroke="#e2e8f0" strokeWidth="2" />
        </g>
      )}
      {ship.wingStyle === 'delta' && (
        <g>
          <polygon points="46,48 34,10 120,50" fill={hull} opacity="0.9" stroke="#facc15" strokeWidth="2" />
          <polygon points="46,82 34,120 120,80" fill={hull} opacity="0.9" stroke="#facc15" strokeWidth="2" />
        </g>
      )}
      {ship.wingStyle === 'solar' && (
        <g>
          <rect x="64" y="10" width="26" height="36" rx="4" fill="#1e3a8a" stroke="#facc15" strokeWidth="2.5" />
          <line x1="77" y1="10" x2="77" y2="46" stroke="#38bdf8" strokeWidth="1.5" />
          <rect x="64" y="84" width="26" height="36" rx="4" fill="#1e3a8a" stroke="#facc15" strokeWidth="2.5" />
          <line x1="77" y1="84" x2="77" y2="120" stroke="#38bdf8" strokeWidth="1.5" />
        </g>
      )}

      {/* Main hull */}
      <path
        d="M46,44 Q118,38 164,65 Q118,92 46,86 Z"
        fill="#132046"
        stroke={hull}
        strokeWidth="4.5"
      />
      {/* Stripe */}
      <path d="M56,65 L146,65" stroke={hull} strokeWidth="2.5" strokeDasharray="6 5" opacity="0.55" />
      {/* Cockpit */}
      <ellipse cx="116" cy="63" rx="18" ry="11" fill="#38bdf8" opacity="0.9" stroke="#e0f2fe" strokeWidth="2.5" />
      <path d="M106,58 Q116,52 126,57" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      {/* Rear nozzle */}
      <rect x="44" y="51" width="9" height="28" rx="3" fill="#475569" stroke={hull} strokeWidth="1.5" />
    </svg>
  );
};

export function drawAvatarOnCanvas(
  ctx: CanvasRenderingContext2D,
  avatar: AvatarConfig,
  x: number,
  y: number,
  size: number,
  rotation = 0
) {
  const c = avatar.color || '#22d3ee';
  const trailColors = getTrailColors(avatar.trail);
  ctx.save();
  ctx.translate(x + size / 2, y + size / 2);
  ctx.rotate(rotation);
  const h = size / 2;

  // Ambient aura if trail equipped
  if (trailColors.length > 0) {
    ctx.strokeStyle = trailColors[0];
    ctx.globalAlpha = 0.45;
    ctx.lineWidth = Math.max(2, size * 0.06);
    ctx.beginPath();
    ctx.arc(0, 0, h * 1.15, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // Wings
  if (avatar.acc === 'wings') {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(-h * 0.8, 0);
    ctx.lineTo(-h * 1.38, -h * 0.58);
    ctx.lineTo(-h * 1.12, h * 0.45);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(h * 0.8, 0);
    ctx.lineTo(h * 1.38, -h * 0.58);
    ctx.lineTo(h * 1.12, h * 0.45);
    ctx.closePath();
    ctx.fill();
  }

  // Ninja headband tails
  if (avatar.shape === 'ninja') {
    ctx.fillStyle = '#fb7185';
    ctx.beginPath();
    ctx.moveTo(h * 0.72, -h * 0.3);
    ctx.lineTo(h * 1.32, -h * 0.52);
    ctx.lineTo(h * 1.24, -h * 0.08);
    ctx.closePath();
    ctx.fill();
  }

  // Ears / Spikes / Plume / Hat
  if (avatar.shape === 'cat' || avatar.shape === 'fox') {
    ctx.fillStyle = avatar.shape === 'fox' ? '#ea580c' : c;
    ctx.beginPath();
    ctx.moveTo(-h * 0.78, -h * 0.35);
    ctx.lineTo(-h * 0.62, -h * 1.22);
    ctx.lineTo(-h * 0.12, -h * 0.65);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(h * 0.78, -h * 0.35);
    ctx.lineTo(h * 0.62, -h * 1.22);
    ctx.lineTo(h * 0.12, -h * 0.65);
    ctx.fill();
  } else if (avatar.shape === 'dino') {
    ctx.fillStyle = '#34d399';
    ctx.beginPath();
    ctx.moveTo(-h * 0.48, -h * 0.8);
    ctx.lineTo(-h * 0.58, -h * 1.28);
    ctx.lineTo(-h * 0.15, -h * 0.92);
    ctx.fill();
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.moveTo(-h * 0.15, -h * 0.9);
    ctx.lineTo(0, -h * 1.42);
    ctx.lineTo(h * 0.18, -h * 0.9);
    ctx.fill();
  } else if (avatar.shape === 'knight') {
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.moveTo(-h * 0.1, -h * 0.95);
    ctx.lineTo(h * 0.28, -h * 1.42);
    ctx.lineTo(h * 0.45, -h * 0.88);
    ctx.closePath();
    ctx.fill();
  } else if (avatar.shape === 'wizard') {
    // Guardián de Luz golden side wings & star crest
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.moveTo(-h * 0.9, 0);
    ctx.lineTo(-h * 1.32, -h * 0.65);
    ctx.lineTo(-h * 0.78, -h * 0.35);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(h * 0.9, 0);
    ctx.lineTo(h * 1.32, -h * 0.65);
    ctx.lineTo(h * 0.78, -h * 0.35);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.moveTo(0, -h * 1.32);
    ctx.lineTo(h * 0.16, -h * 0.92);
    ctx.lineTo(h * 0.45, -h * 0.85);
    ctx.lineTo(h * 0.16, -h * 0.72);
    ctx.lineTo(0, -h * 0.56);
    ctx.lineTo(-h * 0.16, -h * 0.72);
    ctx.lineTo(-h * 0.45, -h * 0.85);
    ctx.lineTo(-h * 0.16, -h * 0.92);
    ctx.closePath();
    ctx.fill();
  }

  // Body fill per skin
  const bodyFill =
    avatar.shape === 'dino'
      ? '#065f46'
      : avatar.shape === 'knight'
      ? '#334155'
      : avatar.shape === 'ninja'
      ? '#1e1b4b'
      : avatar.shape === 'wizard'
      ? '#f8fafc'
      : '#132046';
  const strokeCol =
    avatar.shape === 'dino'
      ? '#6ee7b7'
      : avatar.shape === 'knight'
      ? '#e2e8f0'
      : avatar.shape === 'wizard'
      ? '#facc15'
      : c;

  ctx.fillStyle = bodyFill;
  ctx.strokeStyle = strokeCol;
  ctx.lineWidth = Math.max(2, size * 0.08);
  if (avatar.shape === 'cube' || avatar.shape === 'robot') {
    const r = avatar.shape === 'robot' ? h * 0.35 : h * 0.2;
    ctx.beginPath();
    ctx.roundRect(-h, -h, size, size, r);
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(0, 0, h, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Ninja red band across forehead
  if (avatar.shape === 'ninja') {
    ctx.fillStyle = '#fb7185';
    ctx.fillRect(-h * 0.88, -h * 0.45, h * 1.76, h * 0.22);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(-h * 0.26, -h * 0.48, h * 0.52, h * 0.26);
  }

  // Glossy curved visor reflection
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.beginPath();
  ctx.ellipse(-h * 0.25, -h * 0.45, h * 0.36, h * 0.14, -0.35, 0, Math.PI * 2);
  ctx.fill();

  // Visor eyes
  if (avatar.visor === 'cyber') {
    ctx.fillStyle = '#fb7185';
    ctx.fillRect(-h * 0.62, -h * 0.24, h * 1.24, h * 0.34);
  } else if (avatar.visor === 'cool') {
    ctx.fillStyle = '#22d3ee';
    ctx.fillRect(-h * 0.6, -h * 0.24, h * 0.48, h * 0.32);
    ctx.fillRect(h * 0.12, -h * 0.24, h * 0.48, h * 0.32);
  } else {
    ctx.fillStyle = avatar.visor === 'starry' ? '#facc15' : '#ffffff';
    ctx.beginPath();
    ctx.arc(-h * 0.32, -h * 0.08, h * 0.16, 0, Math.PI * 2);
    ctx.arc(h * 0.32, -h * 0.08, h * 0.16, 0, Math.PI * 2);
    ctx.fill();
  }

  // Smile
  ctx.strokeStyle = '#34d399';
  ctx.lineWidth = Math.max(1.8, size * 0.06);
  ctx.beginPath();
  ctx.arc(0, h * 0.16, h * 0.3, 0.2, Math.PI - 0.2);
  ctx.stroke();

  // Crown / Antenna (skip overlap on wizard hat)
  if (avatar.acc === 'crown' && avatar.shape !== 'wizard') {
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.moveTo(-h * 0.5, -h * 0.88);
    ctx.lineTo(-h * 0.35, -h * 1.35);
    ctx.lineTo(0, -h * 1.05);
    ctx.lineTo(h * 0.35, -h * 1.35);
    ctx.lineTo(h * 0.5, -h * 0.88);
    ctx.closePath();
    ctx.fill();
  }
  if (avatar.acc === 'antenna' && avatar.shape !== 'wizard') {
    ctx.strokeStyle = c;
    ctx.lineWidth = Math.max(1.6, size * 0.06);
    ctx.beginPath();
    ctx.moveTo(0, -h);
    ctx.lineTo(0, -h * 1.45);
    ctx.stroke();
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(0, -h * 1.48, h * 0.18, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

export function drawShipOnCanvas(
  ctx: CanvasRenderingContext2D,
  ship: ShipConfig,
  cx: number,
  cy: number,
  scale = 1,
  opts?: {
    tilt?: number;
    spin?: number;
    turbo?: boolean;
    shield?: boolean;
    hullOverride?: string;
    trail?: AvatarTrail;
  }
) {
  const hull = opts?.hullOverride || ship.hullColor || '#22d3ee';
  const tilt = opts?.tilt ?? 0;
  const spin = opts?.spin ?? 0;
  const turbo = !!opts?.turbo;
  const trailColors = getTrailColors(opts?.trail);

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(spin + tilt * 0.22);
  ctx.scale(scale, scale);

  // Equipped trail ribbon behind ship
  if (trailColors.length > 0) {
    trailColors.forEach((tc, i) => {
      ctx.fillStyle = tc;
      ctx.globalAlpha = turbo ? 0.55 : 0.35;
      const offsetX = (i - (trailColors.length - 1) / 2) * 6;
      const len = (turbo ? 62 : 34) + Math.random() * 14;
      ctx.beginPath();
      ctx.moveTo(offsetX - 4, 22);
      ctx.lineTo(offsetX, 22 + len);
      ctx.lineTo(offsetX + 4, 22);
      ctx.closePath();
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  }

  // Soft engine shadow on track
  ctx.fillStyle = 'rgba(0,0,0,0.38)';
  ctx.beginPath();
  ctx.ellipse(0, 26, 26, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Rear flames
  const flameLen = turbo ? 46 + Math.random() * 14 : 18 + ship.engineLevel * 7 + Math.random() * 5;
  const outerFlame = turbo
    ? '#facc15'
    : ship.engineLevel === 3
    ? '#facc15'
    : ship.engineLevel === 2
    ? '#34d399'
    : '#38bdf8';
  ctx.fillStyle = outerFlame;
  ctx.beginPath();
  ctx.moveTo(-10, 22);
  ctx.lineTo(0, 22 + flameLen);
  ctx.lineTo(10, 22);
  ctx.closePath();
  ctx.fill();

  if (turbo || ship.engineLevel >= 2) {
    ctx.fillStyle = turbo ? '#fb7185' : '#22d3ee';
    ctx.beginPath();
    ctx.moveTo(-18, 20);
    ctx.lineTo(-14, 20 + flameLen * 0.65);
    ctx.lineTo(-9, 20);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(9, 20);
    ctx.lineTo(14, 20 + flameLen * 0.65);
    ctx.lineTo(18, 20);
    ctx.fill();
  }

  // Wings
  if (ship.wingStyle === 'delta') {
    ctx.fillStyle = hull;
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-14, -4);
    ctx.lineTo(-42, 22);
    ctx.lineTo(-14, 20);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(14, -4);
    ctx.lineTo(42, 22);
    ctx.lineTo(14, 20);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (ship.wingStyle === 'solar') {
    ctx.fillStyle = '#1e3a8a';
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.roundRect(-42, 0, 24, 18, 3);
    ctx.roundRect(18, 0, 24, 18, 3);
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.fillStyle = hull;
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-12, -2);
    ctx.lineTo(-34, 18);
    ctx.lineTo(-10, 18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(12, -2);
    ctx.lineTo(34, 18);
    ctx.lineTo(10, 18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Main fuselage pointing up
  ctx.fillStyle = '#111d40';
  ctx.strokeStyle = turbo ? '#fde047' : hull;
  ctx.lineWidth = turbo ? 3.5 : 2.8;
  ctx.beginPath();
  ctx.moveTo(0, -32);
  ctx.quadraticCurveTo(21, -2, 16, 22);
  ctx.lineTo(-16, 22);
  ctx.quadraticCurveTo(-21, -2, 0, -32);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Cockpit glass
  ctx.fillStyle = turbo ? '#fef08a' : '#38bdf8';
  ctx.strokeStyle = '#e0f2fe';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(0, -6, 8, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Highlight stripe
  ctx.fillStyle = '#ffffff';
  ctx.globalAlpha = 0.6;
  ctx.beginPath();
  ctx.ellipse(-2.5, -10, 2.2, 5, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  // Magnetic shield ring
  if (opts?.shield) {
    ctx.strokeStyle = '#22d3ee';
    ctx.lineWidth = 3;
    ctx.fillStyle = 'rgba(34, 211, 238, 0.16)';
    ctx.beginPath();
    ctx.arc(0, 0, 44, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  ctx.restore();
}

/* ==================== COMMERCIAL-GRADE SPACE SVG ART ==================== */

export const SunBossSVG: React.FC<{ size?: number; pct?: number; className?: string }> = ({
  size = 110,
  pct = 0,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const mastered = pct >= 100;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 140 140"
      className={`select-none ${className}`}
      aria-label="Sol jefe del sistema"
    >
      <defs>
        <radialGradient id={`sun-outer-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={mastered ? '#fef08a' : '#fb923c'} stopOpacity="0.95" />
          <stop offset="52%" stopColor={mastered ? '#facc15' : '#f59e0b'} stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`sun-core-${uid}`} cx="38%" cy="34%" r="70%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="28%" stopColor="#fef08a" />
          <stop offset="68%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#c2410c" />
        </radialGradient>
        <filter id={`sun-blur-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Outer atmospheric glow */}
      <circle cx="70" cy="70" r="66" fill={`url(#sun-outer-${uid})`} />

      {/* Rotating solar corona flares */}
      <g filter={`url(#sun-blur-${uid})`}>
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 70 70"
          to="360 70 70"
          dur="26s"
          repeatCount="indefinite"
        />
        {Array.from({ length: 12 }).map((_, i) => {
          const ang = (i * 30 * Math.PI) / 180;
          const x1 = 70 + Math.cos(ang) * 38;
          const y1 = 70 + Math.sin(ang) * 38;
          const x2 = 70 + Math.cos(ang + 0.14) * (i % 2 === 0 ? 58 : 50);
          const y2 = 70 + Math.sin(ang + 0.14) * (i % 2 === 0 ? 58 : 50);
          const x3 = 70 + Math.cos(ang + 0.28) * 38;
          const y3 = 70 + Math.sin(ang + 0.28) * 38;
          return (
            <path
              key={i}
              d={`M${x1},${y1} Q${x2},${y2} ${x3},${y3} Z`}
              fill={i % 2 === 0 ? '#fde047' : '#fb923c'}
              opacity={i % 2 === 0 ? 0.8 : 0.62}
            />
          );
        })}
      </g>

      {/* Incandescent core */}
      <circle cx="70" cy="70" r="39" fill={`url(#sun-core-${uid})`} stroke="#fef9c3" strokeWidth="2.4" />
      <ellipse cx="56" cy="54" rx="14" ry="8" fill="#ffffff" opacity="0.45" transform="rotate(-24 56 54)" />
    </svg>
  );
};

export const CometSVG: React.FC<{ size?: number; className?: string }> = ({
  size = 90,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size * 0.56}
      viewBox="0 0 160 90"
      className={`select-none ${className}`}
      aria-label="Cometa estelar"
    >
      <defs>
        <linearGradient id={`cm-tail-${uid}`} x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#a855f7" stopOpacity="0" />
          <stop offset="32%" stopColor="#d946ef" stopOpacity="0.45" />
          <stop offset="66%" stopColor="#22d3ee" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#fef08a" stopOpacity="1" />
        </linearGradient>
        <linearGradient id={`cm-core-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#67e8f9" />
          <stop offset="100%" stopColor="#a855f7" />
        </linearGradient>
        <filter id={`cm-glow-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Flowing multi-color particle tail */}
      <path
        d="M6,56 Q44,24 114,34 Q122,45 114,56 Q56,64 16,66 Z"
        fill={`url(#cm-tail-${uid})`}
        filter={`url(#cm-glow-${uid})`}
      />
      <path
        d="M22,44 Q64,34 116,42"
        fill="none"
        stroke="#fef08a"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Sparkle particles */}
      <circle cx="28" cy="52" r="2.4" fill="#d946ef" />
      <circle cx="54" cy="36" r="2.8" fill="#22d3ee" />
      <circle cx="72" cy="58" r="2.2" fill="#fde047" />
      <circle cx="90" cy="32" r="2.2" fill="#ffffff" />

      {/* Faceted crystalline nucleus */}
      <g filter={`url(#cm-glow-${uid})`}>
        <polygon points="122,22 146,40 132,68 104,58 102,34" fill={`url(#cm-core-${uid})`} stroke="#ffffff" strokeWidth="1.8" />
        <polygon points="122,22 132,44 102,34" fill="#ffffff" opacity="0.6" />
        <polygon points="132,44 146,40 132,68" fill="#0ea5e9" opacity="0.55" />
      </g>
    </svg>
  );
};

export const PlanetOrbSVG: React.FC<{
  color: string;
  size?: number;
  pct?: number;
  hasRing?: boolean;
  className?: string;
}> = ({ color, size = 56, pct = 0, hasRing = false, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const mastered = pct >= 100;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 84 84"
      className={`select-none ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`pl-body-${uid}`} cx="34%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
          <stop offset="28%" stopColor={mastered ? '#facc15' : color} />
          <stop offset="78%" stopColor={color} />
          <stop offset="100%" stopColor="#081128" />
        </radialGradient>
        <radialGradient id={`pl-atm-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="68%" stopColor={mastered ? '#fde047' : color} stopOpacity="0" />
          <stop offset="92%" stopColor={mastered ? '#fde047' : color} stopOpacity="0.45" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Atmospheric halo */}
      <circle cx="42" cy="42" r="39" fill={`url(#pl-atm-${uid})`} />

      {/* Back ring */}
      {hasRing && (
        <ellipse
          cx="42"
          cy="44"
          rx="36"
          ry="11"
          fill="none"
          stroke={mastered ? '#fef08a' : '#bae6fd'}
          strokeWidth="4"
          opacity="0.42"
          transform="rotate(-16 42 44)"
        />
      )}

      {/* Glossy planet sphere */}
      <circle cx="42" cy="42" r="24" fill={`url(#pl-body-${uid})`} />

      {/* Cloud bands & craters with relief */}
      <path d="M22,38 Q42,32 62,38" fill="none" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" opacity="0.26" />
      <path d="M25,51 Q42,56 59,49" fill="none" stroke="#081128" strokeWidth="2.8" strokeLinecap="round" opacity="0.2" />
      <ellipse cx="33" cy="33" rx="5.5" ry="4.2" fill="#081128" opacity="0.18" />
      <ellipse cx="32" cy="32" rx="4.2" ry="3" fill="#ffffff" opacity="0.12" />
      <ellipse cx="50" cy="47" rx="4.5" ry="3.2" fill="#081128" opacity="0.2" />

      {/* Specular shine */}
      <ellipse cx="32" cy="27" rx="7" ry="4" fill="#ffffff" opacity="0.52" transform="rotate(-28 32 27)" />

      {/* Front ring arc */}
      {hasRing && (
        <path
          d="M8,52 A36,11 -16 0,0 76,34"
          fill="none"
          stroke={mastered ? '#fef08a' : '#e0f2fe'}
          strokeWidth="3.6"
          opacity="0.72"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
};

export const MoonOrbSVG: React.FC<{ size?: number; className?: string }> = ({
  size = 24,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`mn-g-${uid}`} cx="36%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="55%" stopColor="#c7d2fe" />
          <stop offset="100%" stopColor="#4338ca" />
        </radialGradient>
      </defs>
      <circle cx="18" cy="18" r="14" fill={`url(#mn-g-${uid})`} stroke="#e0e7ff" strokeWidth="1.2" />
      <circle cx="13" cy="14" r="3" fill="#6366f1" opacity="0.35" />
      <circle cx="23" cy="21" r="2.2" fill="#4338ca" opacity="0.38" />
      <circle cx="15" cy="24" r="1.6" fill="#6366f1" opacity="0.3" />
    </svg>
  );
};

export const SolarPanelFractionSVG: React.FC<{
  denominator: number;
  filledCells: number[];
  onToggleCell: (idx: number) => void;
}> = ({ denominator, filledCells, onToggleCell }) => {
  const uid = useId().replace(/:/g, '');
  const cellW = 44;
  const gap = 7;
  const totalW = denominator * cellW + (denominator - 1) * gap + 32;

  return (
    <svg
      viewBox={`0 0 ${totalW} 112`}
      className="w-full max-w-[440px] h-auto select-none"
      role="group"
      aria-label="Panel solar de fracciones interactivo"
    >
      <defs>
        <linearGradient id={`sp-frame-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="50%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id={`sp-on-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a7f3d0" />
          <stop offset="45%" stopColor="#34d399" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <linearGradient id={`sp-off-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#09132b" />
        </linearGradient>
        <filter id={`sp-glow-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Metallic reactor frame */}
      <rect
        x="2"
        y="4"
        width={totalW - 4}
        height="104"
        rx="16"
        fill={`url(#sp-frame-${uid})`}
        stroke="#64748b"
        strokeWidth="2.5"
      />
      <rect x="8" y="10" width={totalW - 16} height="92" rx="12" fill="#060e21" stroke="#334155" strokeWidth="1.2" />

      {/* Circuit bus line */}
      <line x1="16" y1="56" x2={totalW - 16} y2="56" stroke="#22d3ee" strokeWidth="1.8" opacity="0.25" />

      {/* Interactive crystalline photovoltaic cells */}
      {Array.from({ length: denominator }).map((_, i) => {
        const x = 16 + i * (cellW + gap);
        const active = filledCells.includes(i);
        return (
          <g
            key={i}
            className="cursor-pointer"
            onClick={() => onToggleCell(i)}
            role="button"
            aria-label={`Celda ${i + 1} ${active ? 'encendida' : 'apagada'}`}
          >
            <rect
              x={x}
              y="18"
              width={cellW}
              height="76"
              rx="8"
              fill={active ? `url(#sp-on-${uid})` : `url(#sp-off-${uid})`}
              stroke={active ? '#a7f3d0' : '#475569'}
              strokeWidth={active ? 2 : 1.4}
              filter={active ? `url(#sp-glow-${uid})` : undefined}
            />
            {/* Photovoltaic grid lines */}
            <line x1={x + 6} y1="43" x2={x + cellW - 6} y2="43" stroke={active ? '#ecfdf5' : '#334155'} strokeWidth="1" opacity="0.55" />
            <line x1={x + 6} y1="69" x2={x + cellW - 6} y2="69" stroke={active ? '#ecfdf5' : '#334155'} strokeWidth="1" opacity="0.55" />
            {/* Diagonal glass shine */}
            <path
              d={`M${x + 4},34 L${x + 18},18 L${x + 28},18 L${x + 4},46 Z`}
              fill="#ffffff"
              opacity={active ? 0.34 : 0.1}
            />
            {/* Energy core spark when charged */}
            {active && (
              <>
                <circle cx={x + cellW / 2} cy="56" r="4.5" fill="#fef08a" opacity="0.92" />
                <circle cx={x + cellW / 2 + 8} cy="31" r="2" fill="#ffffff" opacity="0.8" />
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
};

export const HoloPedestal: React.FC<{ color?: string; size?: number; className?: string }> = ({
  color = '#22d3ee',
  size = 180,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size * 0.34}
      viewBox="0 0 220 74"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`hp-beam-${uid}`} cx="50%" cy="55%" r="50%">
          <stop offset="0%" stopColor={color} stopOpacity="0.45" />
          <stop offset="62%" stopColor={color} stopOpacity="0.14" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`hp-base-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1e3a6e" />
          <stop offset="100%" stopColor="#091532" />
        </linearGradient>
      </defs>
      {/* Upward holographic glow pool */}
      <ellipse cx="110" cy="36" rx="102" ry="30" fill={`url(#hp-beam-${uid})`} />
      {/* Outer beveled metallic ring */}
      <ellipse cx="110" cy="48" rx="92" ry="21" fill={`url(#hp-base-${uid})`} stroke={color} strokeWidth="2" strokeOpacity="0.55" />
      <ellipse cx="110" cy="41" rx="84" ry="17" fill="#0d1e44" stroke="#e0f2fe" strokeWidth="1.2" strokeOpacity="0.45" />
      {/* Luminous inner rings */}
      <ellipse cx="110" cy="40" rx="68" ry="12" fill="none" stroke={color} strokeWidth="2.4" className="anim-holo-ring" />
      <ellipse cx="110" cy="40" rx="48" ry="7.5" fill="none" stroke="#e0f2fe" strokeWidth="1.5" strokeOpacity="0.7" />
      <ellipse cx="110" cy="40" rx="28" ry="4" fill={color} opacity="0.28" />
    </svg>
  );
};

export const StationMedallionSVG: React.FC<{
  kind: 'faith' | 'music' | 'curious' | 'adventure';
  size?: number;
}> = ({ kind, size = 128 }) => {
  const uid = useId().replace(/:/g, '');

  if (kind === 'faith') {
    return (
      <svg width={size} height={size} viewBox="0 0 140 140" aria-hidden="true">
        <defs>
          <radialGradient id={`st-faith-${uid}`} cx="50%" cy="46%" r="50%">
            <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.72" />
            <stop offset="52%" stopColor="#f59e0b" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="70" cy="70" r="64" fill={`url(#st-faith-${uid})`} />
        <ellipse cx="70" cy="72" rx="52" ry="18" fill="none" stroke="#fde047" strokeWidth="1.8" opacity="0.65" transform="rotate(-18 70 72)" />
        <circle cx="70" cy="70" r="44" fill="#1b182c" fillOpacity="0.35" stroke="#fde68a" strokeWidth="1.5" strokeOpacity="0.5" />
        {/* Glowing cross */}
        <path d="M66,28 L74,28 L74,46 L90,46 L90,54 L74,54 L74,78 L66,78 L66,54 L50,54 L50,46 L66,46 Z" fill="#fef08a" stroke="#f59e0b" strokeWidth="1.8" />
        {/* Open Bible */}
        <path d="M28,94 Q48,80 70,92 Q92,80 112,94 L106,108 Q86,96 70,108 Q54,96 34,108 Z" fill="#fef9c3" stroke="#f59e0b" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M70,92 L70,108" stroke="#d97706" strokeWidth="2.2" />
        {/* Little sparkle dots */}
        <circle cx="34" cy="48" r="3" fill="#fef08a" />
        <circle cx="106" cy="52" r="2.6" fill="#fde047" />
        <path d="M108,32 l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fef08a" />
      </svg>
    );
  }

  if (kind === 'music') {
    const bells = [
      { x: 26, c: '#ef4444' },
      { x: 40, c: '#f97316' },
      { x: 54, c: '#facc15' },
      { x: 68, c: '#22c55e' },
      { x: 82, c: '#38bdf8' },
      { x: 96, c: '#3b82f6' },
      { x: 110, c: '#a855f7' },
    ];
    return (
      <svg width={size} height={size} viewBox="0 0 140 140" aria-hidden="true">
        <defs>
          <radialGradient id={`st-mus-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.42" />
            <stop offset="55%" stopColor="#e879f9" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="70" cy="70" r="64" fill={`url(#st-mus-${uid})`} />
        {/* Flowing musical ribbon */}
        <path d="M16,66 Q48,30 78,62 T124,44" fill="none" stroke="#38bdf8" strokeWidth="2.5" opacity="0.65" />
        <path d="M16,74 Q50,38 80,68 T124,52" fill="none" stroke="#f472b6" strokeWidth="2" opacity="0.6" />
        {/* 7 Singing color bells arc */}
        {bells.map((b, i) => {
          const y = 38 + Math.abs(i - 3) * 3.5;
          return (
            <g key={b.c} transform={`translate(${b.x}, ${y})`}>
              <path d="M-5,10 Q-5,0 0,0 Q5,0 5,10 L7,14 L-7,14 Z" fill={b.c} stroke="#f8fafc" strokeWidth="1" />
              <circle cx="0" cy="16" r="2" fill="#fef08a" />
            </g>
          );
        })}
        {/* Mini piano keyboard */}
        <g transform="translate(34, 80)">
          <rect x="0" y="0" width="54" height="28" rx="4" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="2" />
          {[11, 22, 33, 44].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="28" stroke="#0f172a" strokeWidth="1.5" />
          ))}
          {[7, 18, 36].map((x) => (
            <rect key={x} x={x} y="0" width="7" height="16" rx="1.5" fill="#0f172a" />
          ))}
        </g>
        {/* Golden harp */}
        <path d="M98,108 L98,74 Q118,74 114,108 Z" fill="none" stroke="#facc15" strokeWidth="3.2" strokeLinejoin="round" />
        <line x1="103" y1="78" x2="103" y2="106" stroke="#fde68a" strokeWidth="1.2" />
        <line x1="108" y1="80" x2="108" y2="106" stroke="#fde68a" strokeWidth="1.2" />
      </svg>
    );
  }

  if (kind === 'curious') {
    return (
      <svg width={size} height={size} viewBox="0 0 140 140" aria-hidden="true">
        <defs>
          <radialGradient id={`st-cur-${uid}`} cx="50%" cy="48%" r="50%">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#0ea5e9" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="70" cy="70" r="64" fill={`url(#st-cur-${uid})`} />
        <circle cx="70" cy="72" r="32" fill="#0c4a6e" stroke="#6ee7b7" strokeWidth="2.5" />
        {/* Globe continents */}
        <path d="M52,60 Q64,54 74,62 Q68,74 56,70 Z" fill="#34d399" opacity="0.88" />
        <path d="M74,76 Q88,72 90,86 Q78,94 70,86 Z" fill="#34d399" opacity="0.88" />
        {/* Orbit math ring */}
        <ellipse cx="70" cy="72" rx="48" ry="16" fill="none" stroke="#a7f3d0" strokeWidth="1.8" transform="rotate(-16 70 72)" opacity="0.7" />
        {/* Telescope on top right */}
        <g transform="translate(86, 26) rotate(28)">
          <rect x="0" y="6" width="28" height="10" rx="3" fill="#e2e8f0" stroke="#34d399" strokeWidth="1.5" />
          <rect x="24" y="4" width="6" height="14" rx="2" fill="#34d399" />
        </g>
        {/* Crisp math symbols */}
        <text x="26" y="46" fill="#fef08a" fontSize="18" fontWeight="700" fontFamily="Outfit, sans-serif">Σ</text>
        <text x="108" y="96" fill="#6ee7b7" fontSize="18" fontWeight="700" fontFamily="Outfit, sans-serif">÷</text>
        <text x="22" y="98" fill="#a7f3d0" fontSize="16" fontWeight="700" fontFamily="Outfit, sans-serif">A</text>
        {/* Little gear */}
        <circle cx="102" cy="108" r="9" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeDasharray="4 3" />
      </svg>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 140 140" aria-hidden="true">
      <defs>
        <radialGradient id={`st-adv-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.48" />
          <stop offset="60%" stopColor="#fb923c" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="70" cy="70" r="64" fill={`url(#st-adv-${uid})`} />
      {/* Orbit track */}
      <ellipse cx="70" cy="78" rx="54" ry="20" fill="none" stroke="#c4b5fd" strokeWidth="2" transform="rotate(-14 70 78)" opacity="0.6" />
      {/* Launching rocket */}
      <g transform="translate(74, 58) rotate(-32)">
        <polygon points="0,-34 -12,-14 12,-14" fill="#fb7185" />
        <rect x="-12" y="-14" width="24" height="32" rx="6" fill="#e2e8f0" stroke="#a78bfa" strokeWidth="2" />
        <circle cx="0" cy="-2" r="6" fill="#38bdf8" stroke="#f8fafc" strokeWidth="1.8" />
        <polygon points="-12,6 -22,20 -12,18" fill="#a78bfa" />
        <polygon points="12,6 22,20 12,18" fill="#a78bfa" />
        <polygon points="-7,18 0,38 7,18" fill="#fb923c" />
        <polygon points="-4,18 0,30 4,18" fill="#fef08a" />
      </g>
      {/* Cute little mini-moon */}
      <circle cx="34" cy="40" r="10" fill="#cbd5e1" stroke="#f8fafc" strokeWidth="1.2" />
      <circle cx="31" cy="38" r="2" fill="#94a3b8" />
      {/* Starburst */}
      <path d="M108,34 l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fde047" />
      {/* Pair of friendly astronauts */}
      <g transform="translate(46, 98)">
        <circle cx="0" cy="0" r="10" fill="#f8fafc" stroke="#22d3ee" strokeWidth="1.8" />
        <circle cx="0" cy="0" r="6.5" fill="#0f172a" />
        <circle cx="-2.2" cy="-1" r="1.4" fill="#38bdf8" />
        <circle cx="2.2" cy="-1" r="1.4" fill="#38bdf8" />
      </g>
      <g transform="translate(86, 102)">
        <circle cx="0" cy="0" r="10" fill="#f8fafc" stroke="#f472b6" strokeWidth="1.8" />
        <circle cx="0" cy="0" r="6.5" fill="#0f172a" />
        <circle cx="-2.2" cy="-1" r="1.4" fill="#f472b6" />
        <circle cx="2.2" cy="-1" r="1.4" fill="#f472b6" />
      </g>
    </svg>
  );
};

export { EmotionMonsterSVG, EmotionIntensityPicker } from './EmotionMonsters';
export { BellCharacterSVG, FreeBellPiano } from './MusicalBells';
