import React, { useId } from 'react';

export type BibleSceneId =
  | 'creation'
  | 'eden'
  | 'cain_abel'
  | 'noah'
  | 'tower_babel'
  | 'abraham_lot'
  | 'abraham_isaac'
  | 'jacob'
  | 'joseph'
  | 'baby_moses'
  | 'burning_bush'
  | 'red_sea'
  | 'plagues'
  | 'ten_commandments'
  | 'balaam'
  | 'jonah'
  | 'david'
  | 'daniel'
  | 'samaritan'
  | 'storm'
  | 'lost_sheep'
  | 'armor';

const SparkleStar: React.FC<{ cx: number; cy: number; r?: number; delay?: string; color?: string }> = ({
  cx,
  cy,
  r = 3,
  delay = '0s',
  color = '#fef08a',
}) => (
  <path
    d={`M${cx},${cy - r * 2} L${cx + r * 0.55},${cy - r * 0.55} L${cx + r * 2},${cy} L${cx + r * 0.55},${cy + r * 0.55} L${cx},${cy + r * 2} L${cx - r * 0.55},${cy + r * 0.55} L${cx - r * 2},${cy} L${cx - r * 0.55},${cy - r * 0.55} Z`}
    fill={color}
    className="scene-twinkle"
    style={{ animationDelay: delay }}
  />
);

const CharacterFigure: React.FC<{
  x: number;
  y: number;
  tunic: string;
  tunicDark: string;
  hair: string;
  skin?: string;
  scale?: number;
  headWrap?: string;
  beard?: boolean;
  sash?: string;
  handsRaised?: boolean;
}> = ({
  x,
  y,
  tunic,
  tunicDark,
  hair,
  skin = '#f7caa0',
  scale = 1,
  headWrap,
  beard = false,
  sash,
  handsRaised = false,
}) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    {/* Ground soft shadow */}
    <ellipse cx="0" cy="40" rx="16" ry="4" fill="#020617" opacity="0.28" />
    {/* Robe back & fold */}
    <path d="M-13,40 Q-12,12 -7,4 L7,4 Q12,12 13,40 Z" fill={tunic} />
    <path d="M-13,40 Q-11,16 -4,5 L2,5 Q-2,24 -4,40 Z" fill={tunicDark} opacity="0.32" />
    {/* Arms */}
    {handsRaised ? (
      <>
        <path d="M-7,9 Q-16,-2 -13,-12" fill="none" stroke={tunic} strokeWidth="5.5" strokeLinecap="round" />
        <path d="M7,9 Q16,-2 13,-12" fill="none" stroke={tunic} strokeWidth="5.5" strokeLinecap="round" />
        <circle cx="-13" cy="-13" r="3" fill={skin} />
        <circle cx="13" cy="-13" r="3" fill={skin} />
      </>
    ) : (
      <>
        <path d="M-8,10 Q-13,20 -10,28" fill="none" stroke={tunicDark} strokeWidth="4.5" strokeLinecap="round" opacity="0.85" />
        <path d="M8,10 Q13,20 10,28" fill="none" stroke={tunic} strokeWidth="4.5" strokeLinecap="round" />
      </>
    )}
    {/* Sash */}
    {sash && <rect x="-9" y="21" width="18" height="4.5" rx="2" fill={sash} opacity="0.92" />}
    {/* Head */}
    <circle cx="0" cy="-6" r="10.5" fill={skin} />
    {/* Hair */}
    {headWrap ? (
      <>
        <path d="M-11,-7 Q-11,-20 0,-20 Q11,-20 11,-7 L12,4 Q8,6 7,-4 Q0,-10 -7,-4 Q-8,6 -12,4 Z" fill={headWrap} />
        <path d="M-10.5,-11 Q0,-15 10.5,-11" fill="none" stroke="#92400e" strokeWidth="2.5" opacity="0.55" />
      </>
    ) : (
      <path d="M-10.5,-7 Q-11,-19 0,-18.5 Q11,-19 10.5,-7 Q6,-12 0,-12 Q-6,-12 -10.5,-7 Z" fill={hair} />
    )}
    {/* Beard */}
    {beard && <path d="M-8,-2 Q0,10 8,-2 Q6,5 0,6 Q-6,5 -8,-2 Z" fill={hair} opacity="0.92" />}
    {/* Expressive gentle face */}
    <circle cx="-3.6" cy="-6.5" r="1.4" fill="#1e293b" />
    <circle cx="3.6" cy="-6.5" r="1.4" fill="#1e293b" />
    <circle cx="-5.5" cy="-3.8" r="1.8" fill="#fb7185" opacity="0.32" />
    <circle cx="5.5" cy="-3.8" r="1.8" fill="#fb7185" opacity="0.32" />
    <path d="M-3,-2.2 Q0,0.6 3,-2.2" fill="none" stroke="#7c2d12" strokeWidth="1.25" strokeLinecap="round" />
  </g>
);

export const BibleSceneSVG: React.FC<{
  scene: BibleSceneId;
  className?: string;
}> = ({ scene, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const id = (name: string) => `${uid}_${name}`;

  return (
    <svg
      viewBox="0 0 360 180"
      className={`w-full h-auto rounded-2xl border border-sky-300/25 bg-[#081229] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] ${className}`}
      role="img"
      aria-label={`Escena bíblica: ${scene}`}
    >
      <defs>
        <filter id={id('glow')} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id={id('softShadow')} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#020617" floodOpacity="0.4" />
        </filter>
      </defs>

      {scene === 'creation' && (
        <>
          <defs>
            <linearGradient id={id('sky')} x1="0" y1="0" x2="1" y2="0.85">
              <stop offset="0%" stopColor="#0ea5e9" />
              <stop offset="46%" stopColor="#1e3a8a" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <radialGradient id={id('sunGlow')} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="1" />
              <stop offset="42%" stopColor="#facc15" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={id('ocean')} cx="45%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="55%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#0c4a6e" />
            </radialGradient>
            <linearGradient id={id('land')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4ade80" />
              <stop offset="100%" stopColor="#15803d" />
            </linearGradient>
          </defs>
          <rect width="360" height="180" fill={`url(#${id('sky')})`} />
          {/* Radiant beams of Day 1 */}
          <polygon points="74,48 -20,180 42,180" fill="#fef08a" className="scene-ray" />
          <polygon points="74,48 92,180 158,180" fill="#fde047" className="scene-ray" style={{ animationDelay: '1.2s' }} />
          {/* Luminous sun */}
          <circle cx="74" cy="48" r="56" fill={`url(#${id('sunGlow')})`} />
          <circle cx="74" cy="48" r="22" fill="#fef9c3" filter={`url(#${id('glow')})`} />
          {/* Crescent moon & twinkling night stars */}
          <path d="M294,28 A16,16 0 1,0 308,52 A12.5,12.5 0 1,1 294,28 Z" fill="#fef9c3" filter={`url(#${id('glow')})`} />
          <SparkleStar cx={246} cy={28} r={2.8} delay="0.2s" />
          <SparkleStar cx={326} cy={62} r={2.4} delay="1.1s" color="#bae6fd" />
          <SparkleStar cx={216} cy={52} r={2} delay="0.7s" />
          <circle cx="268" cy="58" r="1.4" fill="#fff" opacity="0.85" />
          <circle cx="336" cy="24" r="1.6" fill="#fde68a" opacity="0.8" />
          {/* Layered drifting clouds */}
          <g className="scene-drift" opacity="0.9">
            <path d="M126,64 Q126,48 144,48 Q154,36 172,44 Q186,44 188,60 Q198,60 198,68 L124,68 Z" fill="#f0f9ff" />
            <path d="M124,68 L198,68 Q194,72 184,72 L134,72 Q126,72 124,68 Z" fill="#bae6fd" />
          </g>
          {/* Glowing Earth horizon */}
          <circle cx="180" cy="156" r="82" fill="#38bdf8" opacity="0.24" />
          <circle cx="180" cy="156" r="74" fill={`url(#${id('ocean')})`} />
          {/* Detailed continents */}
          <path d="M124,126 Q142,102 174,116 Q180,132 162,148 Q140,156 122,142 Z" fill={`url(#${id('land')})`} />
          <path d="M192,110 Q224,104 236,130 Q222,150 198,144 Q186,128 192,110 Z" fill={`url(#${id('land')})`} />
          {/* Water shimmer */}
          <path d="M148,158 Q180,152 214,158" fill="none" stroke="#bae6fd" strokeWidth="2" strokeLinecap="round" opacity="0.55" className="scene-wave" />
          {/* Little lush tree & tiny bird */}
          <rect x="148" y="96" width="5.5" height="16" rx="2" fill="#78350f" />
          <circle cx="150" cy="92" r="10.5" fill="#16a34a" />
          <circle cx="143" cy="96" r="6.5" fill="#22c55e" />
          <circle cx="157" cy="95" r="6" fill="#4ade80" />
          <path d="M210,82 Q216,76 222,82 Q228,76 234,82" fill="none" stroke="#f8fafc" strokeWidth="2" strokeLinecap="round" className="scene-bob" />
          {/* Tiny jumping fish silhouette */}
          <path d="M174,142 Q181,136 187,142 Q181,148 174,142 Z" fill="#fef08a" opacity="0.82" />
        </>
      )}

      {scene === 'eden' && (
        <>
          <defs>
            <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0284c7" />
              <stop offset="55%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#fef3c7" />
            </linearGradient>
            <radialGradient id={id('sun')} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="50%" stopColor="#fde047" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={id('hillFar')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4ade80" />
              <stop offset="100%" stopColor="#16a34a" />
            </linearGradient>
            <linearGradient id={id('hillNear')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22c55e" />
              <stop offset="100%" stopColor="#14532d" />
            </linearGradient>
            <linearGradient id={id('river')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7dd3fc" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
          </defs>
          <rect width="360" height="180" fill={`url(#${id('sky')})`} />
          <circle cx="304" cy="40" r="46" fill={`url(#${id('sun')})`} />
          <circle cx="304" cy="40" r="17" fill="#fef9c3" filter={`url(#${id('glow')})`} />
          {/* Soft clouds */}
          <g className="scene-drift" opacity="0.88">
            <ellipse cx="142" cy="42" rx="28" ry="11" fill="#f8fafc" />
            <ellipse cx="164" cy="38" rx="20" ry="10" fill="#fff" />
          </g>
          {/* Layered garden hills */}
          <path d="M0,116 Q75,86 155,112 T360,104 L360,180 L0,180 Z" fill="#86efac" opacity="0.65" />
          <path d="M0,126 Q92,94 185,126 T360,116 L360,180 L0,180 Z" fill={`url(#${id('hillFar')})`} />
          {/* Winding sparkling river */}
          <path d="M158,118 Q192,138 158,180 L218,180 Q222,140 184,118 Z" fill={`url(#${id('river')})`} />
          <path d="M170,132 Q186,144 176,162" fill="none" stroke="#e0f2fe" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" className="scene-wave" />
          {/* Foreground hills */}
          <path d="M0,148 Q75,134 148,154 L148,180 L0,180 Z" fill={`url(#${id('hillNear')})`} />
          <path d="M220,152 Q290,132 360,146 L360,180 L220,180 Z" fill={`url(#${id('hillNear')})`} />
          {/* Detailed fruit tree */}
          <g filter={`url(#${id('softShadow')})`}>
            <path d="M62,146 Q68,112 66,88 L78,88 Q76,114 84,146 Z" fill="#78350f" />
            <circle cx="71" cy="74" r="30" fill="#15803d" />
            <circle cx="50" cy="82" r="20" fill="#16a34a" />
            <circle cx="94" cy="80" r="21" fill="#22c55e" />
            <circle cx="70" cy="64" r="18" fill="#4ade80" opacity="0.55" />
            <circle cx="58" cy="72" r="4.5" fill="#fb7185" />
            <circle cx="82" cy="74" r="4.5" fill="#f43f5e" />
            <circle cx="70" cy="88" r="4.2" fill="#fb7185" />
            <circle cx="92" cy="86" r="3.8" fill="#f43f5e" />
          </g>
          {/* Garden flowers */}
          {[[26,158,'#fde047'],[46,164,'#fb7185'],[104,160,'#fff'],[324,158,'#fde047'],[302,164,'#f472b6']].map(([cx,cy,col], i) => (
            <g key={i}>
              <circle cx={cx as number} cy={cy as number} r="3.5" fill={col as string} />
              <circle cx={cx as number} cy={cy as number} r="1.4" fill="#b45309" />
            </g>
          ))}
          {/* Expressive Adam & Eve */}
          <CharacterFigure x={248} y={118} tunic="#0ea5e9" tunicDark="#0369a1" hair="#451a03" sash="#fde68a" scale={0.95} />
          <CharacterFigure x={282} y={120} tunic="#ec4899" tunicDark="#be185d" hair="#713f12" sash="#fef3c7" scale={0.92} />
          {/* Fluffy little lamb */}
          <g transform="translate(116,144)" className="scene-bob">
            <ellipse cx="0" cy="8" rx="12" ry="3" fill="#052e16" opacity="0.3" />
            <circle cx="-4" cy="0" r="7" fill="#f8fafc" />
            <circle cx="4" cy="0" r="7" fill="#f1f5f9" />
            <circle cx="0" cy="-4" r="6" fill="#fff" />
            <circle cx="10" cy="-1" r="5" fill="#334155" />
            <circle cx="11.5" cy="-2" r="1" fill="#fff" />
          </g>
        </>
      )}

      {scene === 'noah' && (
        <>
          <defs>
            <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e3a8a" />
              <stop offset="48%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#bae6fd" />
            </linearGradient>
            <linearGradient id={id('wood')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#b45309" />
              <stop offset="55%" stopColor="#92400e" />
              <stop offset="100%" stopColor="#451a03" />
            </linearGradient>
            <linearGradient id={id('cabin')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#78350f" />
            </linearGradient>
            <linearGradient id={id('sea1')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
            <linearGradient id={id('sea2')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#0c4a6e" />
            </linearGradient>
          </defs>
          <rect width="360" height="180" fill={`url(#${id('sky')})`} />
          {/* Luminous Rainbow of Promise */}
          <g opacity="0.85" filter={`url(#${id('glow')})`}>
            <path d="M24,152 A156,132 0 0,1 336,152" fill="none" stroke="#ef4444" strokeWidth="6" />
            <path d="M31,152 A149,125 0 0,1 329,152" fill="none" stroke="#fb923c" strokeWidth="6" />
            <path d="M38,152 A142,118 0 0,1 322,152" fill="none" stroke="#facc15" strokeWidth="6" />
            <path d="M45,152 A135,111 0 0,1 315,152" fill="none" stroke="#22c55e" strokeWidth="6" />
            <path d="M52,152 A128,104 0 0,1 308,152" fill="none" stroke="#38bdf8" strokeWidth="6" />
            <path d="M59,152 A121,97 0 0,1 301,152" fill="none" stroke="#a855f7" strokeWidth="5.5" />
          </g>
          {/* Soft drifting clouds */}
          <g className="scene-drift" opacity="0.86">
            <ellipse cx="66" cy="46" rx="28" ry="12" fill="#f0f9ff" />
            <ellipse cx="88" cy="42" rx="18" ry="10" fill="#fff" />
          </g>
          {/* Detailed Wooden Ark bobbing gently */}
          <g className="scene-bob" filter={`url(#${id('softShadow')})`}>
            {/* Cabin */}
            <rect x="118" y="96" width="124" height="30" rx="4" fill={`url(#${id('cabin')})`} />
            <path d="M110,98 L180,74 L250,98 Z" fill="#78350f" />
            <path d="M110,98 L180,74 L250,98" fill="none" stroke="#fde68a" strokeWidth="1.8" opacity="0.65" />
            {/* Warm glowing windows */}
            {[134, 158, 182, 206].map((wx) => (
              <g key={wx}>
                <rect x={wx} y="106" width="14" height="12" rx="3" fill="#fef08a" stroke="#451a03" strokeWidth="1.5" />
                <line x1={wx + 7} y1="106" x2={wx + 7} y2="118" stroke="#78350f" strokeWidth="1.2" />
              </g>
            ))}
            {/* Hull */}
            <path d="M84,122 L276,122 Q264,154 244,156 L116,156 Q96,154 84,122 Z" fill={`url(#${id('wood')})`} />
            <path d="M90,130 L270,130" stroke="#facc15" strokeWidth="3.2" opacity="0.88" />
            <path d="M96,140 L264,140" stroke="#451a03" strokeWidth="1.6" opacity="0.5" />
            <path d="M104,149 L256,149" stroke="#451a03" strokeWidth="1.6" opacity="0.5" />
          </g>
          {/* Peace dove carrying olive twig */}
          <g transform="translate(274,64)" className="scene-bob" style={{ animationDelay: '0.8s' }}>
            <path d="M-12,2 Q-22,-12 -6,-8 Q0,-2 -2,6 Z" fill="#fff" />
            <ellipse cx="0" cy="4" rx="8.5" ry="5.5" fill="#f8fafc" />
            <circle cx="7" cy="0" r="4.5" fill="#fff" />
            <path d="M11,0 L16,1 L11,3 Z" fill="#f59e0b" />
            <circle cx="8" cy="-1" r="0.9" fill="#1e293b" />
            <path d="M13,2 Q19,5 22,1" fill="none" stroke="#22c55e" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="20" cy="3" r="1.8" fill="#16a34a" />
          </g>
          {/* Textured layered waves */}
          <g className="scene-wave">
            <path d="M-20,148 Q25,138 70,148 T160,148 T250,148 T340,148 T420,148 L420,180 L-20,180 Z" fill={`url(#${id('sea1')})`} />
            <path d="M-20,148 Q25,138 70,148 T160,148 T250,148 T340,148 T420,148" fill="none" stroke="#e0f2fe" strokeWidth="2.2" opacity="0.7" />
          </g>
          <path d="M-10,162 Q50,154 110,162 T230,162 T370,162 L370,180 L-10,180 Z" fill={`url(#${id('sea2')})`} />
          <SparkleStar cx={180} cy={40} r={2.8} delay="0.3s" />
        </>
      )}

      {scene === 'joseph' && (
        <>
          <defs>
            <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0f766e" />
              <stop offset="56%" stopColor="#14b8a6" />
              <stop offset="100%" stopColor="#fde68a" />
            </linearGradient>
            <linearGradient id={id('dune')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#eab308" />
              <stop offset="100%" stopColor="#a16207" />
            </linearGradient>
          </defs>
          <rect width="360" height="180" fill={`url(#${id('sky')})`} />
          <circle cx="62" cy="46" r="34" fill="#fde047" opacity="0.35" />
          <circle cx="62" cy="46" r="18" fill="#fef9c3" filter={`url(#${id('glow')})`} />
          {/* Shaded pyramids */}
          <polygon points="212,144 260,72 260,144" fill="#d97706" />
          <polygon points="260,72 308,144 260,144" fill="#92400e" />
          <polygon points="274,144 314,88 314,144" fill="#f59e0b" />
          <polygon points="314,88 352,144 314,144" fill="#78350f" />
          <path d="M0,136 Q95,120 190,138 T360,130 L360,180 L0,180 Z" fill={`url(#${id('dune')})`} />
          {/* Golden wheat sheaves */}
          {[46, 62, 78].map((wx, i) => (
            <g key={wx} transform={`translate(${wx},${130 - (i % 2) * 5})`}>
              <line x1="0" y1="24" x2="0" y2="0" stroke="#fde047" strokeWidth="3.5" strokeLinecap="round" />
              <ellipse cx="-3" cy="6" rx="3" ry="1.8" fill="#facc15" transform="rotate(-35 -3 6)" />
              <ellipse cx="3" cy="8" rx="3" ry="1.8" fill="#fef08a" transform="rotate(35 3 8)" />
              <ellipse cx="-3" cy="14" rx="3" ry="1.8" fill="#eab308" transform="rotate(-35 -3 14)" />
              <ellipse cx="3" cy="16" rx="3" ry="1.8" fill="#facc15" transform="rotate(35 3 16)" />
            </g>
          ))}
          <CharacterFigure x={144} y={114} tunic="#2563eb" tunicDark="#1e40af" hair="#3b1d0a" sash="#facc15" scale={1} />
          <rect x="134" y="138" width="20" height="4.5" rx="2" fill="#fb7185" />
          <CharacterFigure x={186} y={117} tunic="#10b981" tunicDark="#047857" hair="#451a03" sash="#fef3c7" scale={0.94} />
          <path d="M165,86 C165,77 152,77 152,87 C152,96 165,104 165,104 C165,104 178,96 178,87 C178,77 165,77 165,86 Z" fill="#fb7185" filter={`url(#${id('glow')})`} className="scene-bob" />
          <SparkleStar cx={124} cy={72} r={2.4} delay="0.4s" />
        </>
      )}

      {scene === 'red_sea' && (
        <>
          <defs>
            <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="54%" stopColor="#0369a1" />
              <stop offset="100%" stopColor="#7dd3fc" />
            </linearGradient>
            <linearGradient id={id('wallL')} x1="0" y1="0" x2="1" y2="0.4">
              <stop offset="0%" stopColor="#0c4a6e" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
            <linearGradient id={id('wallR')} x1="1" y1="0" x2="0" y2="0.4">
              <stop offset="0%" stopColor="#0c4a6e" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
            <linearGradient id={id('sand')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
          </defs>
          <rect width="360" height="180" fill={`url(#${id('sky')})`} />
          <polygon points="180,0 112,180 248,180" fill="#fef08a" className="scene-ray" />
          <circle cx="180" cy="34" r="14" fill="#fef9c3" filter={`url(#${id('glow')})`} />
          {/* Tower walls of parted water */}
          <path d="M0,38 Q68,26 124,70 L126,180 L0,180 Z" fill={`url(#${id('wallL')})`} />
          <path d="M360,38 Q292,26 236,70 L234,180 L360,180 Z" fill={`url(#${id('wallR')})`} />
          <path d="M12,62 Q64,54 118,92" fill="none" stroke="#e0f2fe" strokeWidth="2.5" opacity="0.65" className="scene-wave" />
          <path d="M348,62 Q296,54 242,92" fill="none" stroke="#e0f2fe" strokeWidth="2.5" opacity="0.65" className="scene-wave" />
          {/* Dry golden path */}
          <polygon points="150,86 210,86 244,180 116,180" fill={`url(#${id('sand')})`} />
          <CharacterFigure x={176} y={114} tunic="#f8fafc" tunicDark="#cbd5e1" hair="#64748b" headWrap="#e2e8f0" beard sash="#0284c7" scale={0.96} />
          <line x1="194" y1="84" x2="194" y2="152" stroke="#78350f" strokeWidth="4.2" strokeLinecap="round" />
          <circle cx="118" cy="74" r="9" fill="#e0f2fe" opacity="0.88" />
          <circle cx="242" cy="74" r="9" fill="#e0f2fe" opacity="0.88" />
          <SparkleStar cx={180} cy={62} r={2.5} delay="0.5s" />
        </>
      )}

      {scene === 'david' && (
        <>
          <defs>
            <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e1b4b" />
              <stop offset="56%" stopColor="#9333ea" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
            <linearGradient id={id('valley')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#84cc16" />
              <stop offset="100%" stopColor="#3f6212" />
            </linearGradient>
          </defs>
          <rect width="360" height="180" fill={`url(#${id('sky')})`} />
          <circle cx="180" cy="70" r="44" fill="#fde047" opacity="0.28" />
          <circle cx="180" cy="70" r="22" fill="#fef08a" filter={`url(#${id('glow')})`} />
          <path d="M0,126 Q85,90 175,134 L175,180 L0,180 Z" fill="#78350f" />
          <path d="M180,136 Q275,92 360,122 L360,180 L180,180 Z" fill="#92400e" />
          <rect y="142" width="360" height="38" fill={`url(#${id('valley')})`} />
          <CharacterFigure x={112} y={114} tunic="#38bdf8" tunicDark="#0284c7" hair="#713f12" sash="#facc15" scale={0.95} />
          <SparkleStar cx={112} cy={78} r={3.6} delay="0.1s" />
          <SparkleStar cx={88} cy={92} r={2.2} delay="0.9s" />
          {/* Goliath silhouette softened with armor sheen */}
          <g filter={`url(#${id('softShadow')})`}>
            <rect x="234" y="64" width="42" height="86" rx="14" fill="#334155" stroke="#64748b" strokeWidth="2" />
            <circle cx="255" cy="48" r="15" fill="#475569" stroke="#94a3b8" strokeWidth="2" />
            <path d="M242,40 L268,40" stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round" />
            <rect x="220" y="78" width="16" height="62" rx="7" fill="#64748b" stroke="#cbd5e1" strokeWidth="1.5" />
          </g>
          {/* Smooth stream pebbles */}
          {[[158,158],[172,162],[184,159],[166,166],[179,165]].map(([cx, cy], i) => (
            <ellipse key={i} cx={cx} cy={cy} rx="6" ry="3.2" fill={i % 2 === 0 ? '#e2e8f0' : '#cbd5e1'} />
          ))}
        </>
      )}

      {scene === 'daniel' && (
        <>
          <defs>
            <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#312e81" />
            </linearGradient>
          </defs>
          <rect width="360" height="180" fill={`url(#${id('sky')})`} />
          <polygon points="180,0 100,180 260,180" fill="#fde047" className="scene-ray" />
          <SparkleStar cx={180} cy={28} r={4} delay="0s" />
          <SparkleStar cx={96} cy={36} r={2.2} delay="0.7s" />
          <SparkleStar cx={268} cy={38} r={2.4} delay="1.2s" />
          {/* Stone walls */}
          <rect x="0" y="54" width="66" height="126" fill="#334155" />
          <rect x="294" y="54" width="66" height="126" fill="#334155" />
          <line x1="0" y1="90" x2="66" y2="90" stroke="#1e293b" strokeWidth="2" />
          <line x1="0" y1="126" x2="66" y2="126" stroke="#1e293b" strokeWidth="2" />
          <line x1="294" y1="90" x2="360" y2="90" stroke="#1e293b" strokeWidth="2" />
          <line x1="294" y1="126" x2="360" y2="126" stroke="#1e293b" strokeWidth="2" />
          <rect x="0" y="146" width="360" height="34" fill="#78350f" />
          <CharacterFigure x={180} y={110} tunic="#38bdf8" tunicDark="#0284c7" hair="#451a03" sash="#fde68a" handsRaised scale={1} />
          {/* Peaceful resting lions */}
          <g>
            <ellipse cx="116" cy="144" rx="22" ry="12" fill="#d97706" />
            <circle cx="136" cy="134" r="13" fill="#92400e" />
            <circle cx="138" cy="134" r="8.5" fill="#fcd34d" />
            <path d="M134,133 L137,133 M140,133 L143,133" stroke="#1e293b" strokeWidth="1.4" strokeLinecap="round" />
          </g>
          <g>
            <ellipse cx="244" cy="144" rx="22" ry="12" fill="#d97706" />
            <circle cx="224" cy="134" r="13" fill="#92400e" />
            <circle cx="222" cy="134" r="8.5" fill="#fcd34d" />
            <path d="M217,133 L220,133 M223,133 L226,133" stroke="#1e293b" strokeWidth="1.4" strokeLinecap="round" />
          </g>
        </>
      )}

      {scene === 'samaritan' && (
        <>
          <defs>
            <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#fed7aa" />
            </linearGradient>
            <linearGradient id={id('hills')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
          </defs>
          <rect width="360" height="180" fill={`url(#${id('sky')})`} />
          <circle cx="64" cy="44" r="34" fill="#fde047" opacity="0.35" />
          <circle cx="64" cy="44" r="19" fill="#fef9c3" filter={`url(#${id('glow')})`} />
          <path d="M0,124 Q100,86 220,122 T360,114 L360,180 L0,180 Z" fill={`url(#${id('hills')})`} />
          <path d="M118,180 Q180,140 160,112 L214,112 Q232,144 256,180 Z" fill="#fde68a" />
          <CharacterFigure x={152} y={118} tunic="#16a34a" tunicDark="#14532d" hair="#451a03" sash="#fde68a" scale={0.96} />
          <CharacterFigure x={190} y={122} tunic="#0ea5e9" tunicDark="#0369a1" hair="#3b1d0a" sash="#fff" scale={0.9} />
          <path d="M170,88 C170,79 157,79 157,89 C157,98 170,106 170,106 C170,106 183,98 183,89 C183,79 170,79 170,88 Z" fill="#fb7185" filter={`url(#${id('glow')})`} className="scene-bob" />
          {/* Detailed olive tree */}
          <rect x="284" y="96" width="11" height="44" rx="3" fill="#78350f" />
          <circle cx="289" cy="84" r="24" fill="#15803d" />
          <circle cx="274" cy="90" r="16" fill="#22c55e" />
          <circle cx="304" cy="88" r="15" fill="#4ade80" opacity="0.7" />
        </>
      )}

      {scene === 'storm' && (
        <>
          <defs>
            <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="56%" stopColor="#1e3a8a" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
          </defs>
          <rect width="360" height="180" fill={`url(#${id('sky')})`} />
          <polygon points="180,0 112,140 248,140" fill="#fef08a" className="scene-ray" />
          <circle cx="180" cy="44" r="17" fill="#fef9c3" filter={`url(#${id('glow')})`} />
          <g className="scene-drift">
            <ellipse cx="86" cy="46" rx="46" ry="18" fill="#475569" />
            <ellipse cx="274" cy="44" rx="48" ry="18" fill="#475569" />
          </g>
          <g className="scene-bob" filter={`url(#${id('softShadow')})`}>
            <path d="M110,122 L250,122 Q238,150 222,152 L138,152 Q122,150 110,122 Z" fill="#92400e" />
            <rect x="178" y="76" width="5" height="46" fill="#78350f" />
            <path d="M183,78 L226,116 L183,116 Z" fill="#f8fafc" />
            <CharacterFigure x={152} y={96} tunic="#f8fafc" tunicDark="#cbd5e1" hair="#451a03" beard handsRaised scale={0.78} />
          </g>
          <g className="scene-wave">
            <path d="M-20,144 Q40,134 100,144 T220,144 T340,144 T420,144 L420,180 L-20,180 Z" fill="#0ea5e9" />
            <path d="M-20,144 Q40,134 100,144 T220,144 T340,144 T420,144" fill="none" stroke="#bae6fd" strokeWidth="2.2" opacity="0.7" />
          </g>
          <path d="M0,160 Q70,154 140,160 T280,160 T360,160 L360,180 L0,180 Z" fill="#0369a1" />
        </>
      )}

      {scene === 'lost_sheep' && (
        <>
          <defs>
            <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e3a8a" />
              <stop offset="56%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#fde68a" />
            </linearGradient>
          </defs>
          <rect width="360" height="180" fill={`url(#${id('sky')})`} />
          <circle cx="290" cy="48" r="34" fill="#fef08a" opacity="0.35" />
          <circle cx="290" cy="48" r="19" fill="#fef9c3" filter={`url(#${id('glow')})`} />
          <path d="M0,118 Q92,82 194,122 T360,108 L360,180 L0,180 Z" fill="#22c55e" />
          <path d="M0,144 Q120,122 250,146 T360,136 L360,180 L0,180 Z" fill="#15803d" />
          <CharacterFigure x={176} y={110} tunic="#f8fafc" tunicDark="#cbd5e1" hair="#451a03" headWrap="#e2e8f0" beard sash="#0284c7" scale={0.98} />
          <line x1="196" y1="84" x2="196" y2="152" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
          <path d="M196,84 Q206,74 212,86" fill="none" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
          <g transform="translate(144,136)" className="scene-bob">
            <circle cx="-4" cy="0" r="8" fill="#f8fafc" />
            <circle cx="4" cy="0" r="8" fill="#f1f5f9" />
            <circle cx="11" cy="-2" r="5.5" fill="#334155" />
          </g>
          <path d="M176,74 C176,65 163,65 163,75 C163,84 176,92 176,92 C176,92 189,84 189,75 C189,65 176,65 176,74 Z" fill="#fb7185" filter={`url(#${id('glow')})`} className="scene-bob" />
          {[[270,132],[288,136],[306,131]].map(([cx,cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="7.5" fill="#f8fafc" opacity="0.92" />
          ))}
        </>
      )}

      {scene === 'armor' && (
        <>
          <defs>
            <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="56%" stopColor="#1e3a8a" />
              <stop offset="100%" stopColor="#2563eb" />
            </linearGradient>
            <linearGradient id={id('metal')} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="50%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#64748b" />
            </linearGradient>
            <linearGradient id={id('gold')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
          </defs>
          <rect width="360" height="180" fill={`url(#${id('sky')})`} />
          <circle cx="180" cy="88" r="68" fill="#38bdf8" opacity="0.16" className="scene-ray" />
          <circle cx="180" cy="88" r="46" fill="#fde047" opacity="0.16" />
          {/* Helmet of salvation */}
          <path d="M156,64 Q180,28 204,64 L200,78 L160,78 Z" fill={`url(#${id('metal')})`} stroke="#38bdf8" strokeWidth="2.5" filter={`url(#${id('softShadow')})`} />
          <path d="M174,38 L186,38 L182,22 L178,22 Z" fill={`url(#${id('gold')})`} />
          {/* Breastplate */}
          <path d="M150,82 L210,82 L203,136 L157,136 Z" fill={`url(#${id('metal')})`} stroke="#facc15" strokeWidth="2.5" filter={`url(#${id('softShadow')})`} />
          {/* Belt of truth */}
          <rect x="155" y="118" width="50" height="11" rx="3" fill="#92400e" stroke="#fde047" strokeWidth="2" />
          <rect x="175" y="119" width="10" height="9" rx="1.5" fill="#facc15" />
          {/* Shield of faith */}
          <g filter={`url(#${id('softShadow')})`}>
            <path d="M84,68 L134,68 L134,110 Q109,138 84,110 Z" fill="#1d4ed8" stroke={`url(#${id('gold')})`} strokeWidth="3.5" />
            <line x1="109" y1="78" x2="109" y2="114" stroke="#fef08a" strokeWidth="4.5" strokeLinecap="round" />
            <line x1="94" y1="93" x2="124" y2="93" stroke="#fef08a" strokeWidth="4.5" strokeLinecap="round" />
          </g>
          {/* Sword of the Spirit */}
          <g filter={`url(#${id('glow')})`}>
            <rect x="248" y="48" width="8" height="60" rx="3" fill="#f0f9ff" />
            <polygon points="248,48 256,48 252,28" fill="#ffffff" />
            <rect x="234" y="106" width="36" height="8" rx="3" fill={`url(#${id('gold')})`} />
            <rect x="248" y="114" width="8" height="19" rx="3" fill="#92400e" />
          </g>
          {/* Sandals of peace */}
          <rect x="148" y="148" width="24" height="10" rx="5" fill="#38bdf8" />
          <rect x="188" y="148" width="24" height="10" rx="5" fill="#38bdf8" />
          <SparkleStar cx={62} cy={44} r={3} delay="0.2s" />
          <SparkleStar cx={296} cy={50} r={3} delay="1s" color="#38bdf8" />
          <SparkleStar cx={288} cy={130} r={2.4} delay="0.6s" />
        </>
      )}

      {scene === 'cain_abel' && (
        <>
          <defs>
            <linearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="55%" stopColor="#bae6fd" />
              <stop offset="100%" stopColor="#fef3c7" />
            </linearGradient>
            <linearGradient id={id('hillLeft')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a3e635" />
              <stop offset="100%" stopColor="#4d7c0f" />
            </linearGradient>
            <linearGradient id={id('hillRight')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4ade80" />
              <stop offset="100%" stopColor="#15803d" />
            </linearGradient>
            <radialGradient id={id('altarGlow')} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="360" height="180" fill={`url(#${id('sky')})`} />
          {/* Sun */}
          <circle cx="180" cy="40" r="32" fill={`url(#${id('altarGlow')})`} />
          <circle cx="180" cy="40" r="15" fill="#fef9c3" filter={`url(#${id('glow')})`} />
          {/* Soft clouds */}
          <ellipse cx="64" cy="36" rx="26" ry="10" fill="#ffffff" opacity="0.8" />
          <ellipse cx="294" cy="44" rx="28" ry="10" fill="#ffffff" opacity="0.78" />
          {/* Left cornfield hill (Cain) */}
          <path d="M0,108 Q96,88 184,116 L184,180 L0,180 Z" fill={`url(#${id('hillLeft')})`} />
          {/* Right pasture hill (Abel) */}
          <path d="M174,116 Q268,84 360,104 L360,180 L174,180 Z" fill={`url(#${id('hillRight')})`} />
          {/* Golden corn stalks on left */}
          {[26, 48, 70].map((cx) => (
            <g key={cx}>
              <line x1={cx} y1="146" x2={cx} y2="94" stroke="#3f6212" strokeWidth="3" strokeLinecap="round" />
              <path d={`M${cx},118 Q${cx - 10},108 ${cx - 12},116`} fill="none" stroke="#65a30d" strokeWidth="2.5" strokeLinecap="round" />
              <ellipse cx={cx + 5} cy="110" rx="4" ry="8" fill="#facc15" transform={`rotate(18 ${cx + 5} 110)`} />
            </g>
          ))}
          {/* Harvest basket */}
          <path d="M84,136 L112,136 L108,150 L88,150 Z" fill="#b45309" stroke="#78350f" strokeWidth="1.5" />
          <circle cx="92" cy="134" r="5" fill="#fb923c" />
          <circle cx="100" cy="132" r="5.5" fill="#facc15" />
          <circle cx="107" cy="135" r="4.5" fill="#ef4444" />
          {/* Center stone altar & offering flame */}
          <circle cx="180" cy="108" r="28" fill={`url(#${id('altarGlow')})`} className="scene-pulse" />
          <rect x="160" y="130" width="40" height="10" rx="4" fill="#94a3b8" stroke="#475569" strokeWidth="1" />
          <rect x="163" y="121" width="34" height="10" rx="4" fill="#cbd5e1" stroke="#64748b" strokeWidth="1" />
          <path
            d="M180,88 Q190,104 185,118 Q180,122 175,118 Q170,104 180,88 Z"
            fill="#fb923c"
            className="scene-bob"
          />
          <path
            d="M180,98 Q185,108 182,117 Q180,119 178,117 Q175,108 180,98 Z"
            fill="#fef08a"
            className="scene-bob"
          />
          {/* Cain & Abel figures */}
          <CharacterFigure x={128} y={114} tunic="#b45309" tunicDark="#78350f" hair="#1c1917" headWrap="#f8fafc" scale={0.86} />
          <CharacterFigure x={232} y={114} tunic="#fb7185" tunicDark="#be123c" hair="#78350f" handsRaised scale={0.86} />
          {/* Fluffy white sheep on right */}
          {[
            [278, 134],
            [308, 142],
            [334, 128],
          ].map(([sx, sy], i) => (
            <g key={i} transform={`translate(${sx},${sy})`}>
              <ellipse cx="0" cy="6" rx="10" ry="6.5" fill="#f8fafc" />
              <circle cx="-6" cy="3" r="4.5" fill="#f1f5f9" />
              <circle cx="5" cy="2" r="4.5" fill="#f8fafc" />
              <circle cx="10" cy="4" r="3.6" fill="#334155" />
              <line x1="-5" y1="11" x2="-5" y2="16" stroke="#334155" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="4" y1="11" x2="4" y2="16" stroke="#334155" strokeWidth="1.8" strokeLinecap="round" />
            </g>
          ))}
          <SparkleStar cx={180} cy={68} r={2.8} delay="0.3s" color="#fef08a" />
          <SparkleStar cx={146} cy={78} r={2.1} delay="1s" color="#fef9c3" />
          <SparkleStar cx={214} cy={76} r={2.1} delay="0.7s" color="#fef9c3" />
        </>
      )}

      {scene === 'plagues' && (
        <>
          <defs>
            <linearGradient id={id('plSky')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="55%" stopColor="#64748b" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.65" />
            </linearGradient>
            <linearGradient id={id('plSand')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
            <linearGradient id={id('plRiver')} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#dc2626" />
              <stop offset="50%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#b91c1c" />
            </linearGradient>
          </defs>
          <rect width="360" height="180" fill={`url(#${id('plSky')})`} />
          {/* Dusk clouds & subtle golden break */}
          <ellipse cx="95" cy="36" rx="44" ry="13" fill="#475569" opacity="0.8" />
          <ellipse cx="268" cy="30" rx="52" ry="14" fill="#334155" opacity="0.82" />
          {/* Distant Egyptian pyramids */}
          <polygon points="108,108 168,38 228,108" fill="#d97706" />
          <polygon points="168,38 228,108 188,108" fill="#b45309" opacity="0.55" />
          <polygon points="196,108 242,56 288,108" fill="#f59e0b" />
          <polygon points="242,56 288,108 258,108" fill="#b45309" opacity="0.5" />
          {/* Desert dunes */}
          <path d="M0,104 Q100,90 190,104 T360,98 L360,180 L0,180 Z" fill={`url(#${id('plSand')})`} />
          {/* River turned crimson */}
          <path d="M0,126 Q90,118 180,128 T360,122 L360,152 Q270,158 180,148 T0,154 Z" fill={`url(#${id('plRiver')})`} />
          <path d="M24,135 Q68,130 112,136" fill="none" stroke="#fca5a5" strokeWidth="2" opacity="0.65" strokeLinecap="round" />
          <path d="M188,139 Q238,133 288,140" fill="none" stroke="#fca5a5" strokeWidth="2" opacity="0.65" strokeLinecap="round" />
          {/* Foreground grassy shore */}
          <path d="M0,152 Q95,145 185,154 T360,149 L360,180 L0,180 Z" fill="#65a30d" />
          {/* Moses with staff on left */}
          <line x1="78" y1="88" x2="78" y2="152" stroke="#78350f" strokeWidth="3.5" strokeLinecap="round" />
          <CharacterFigure x={54} y={114} tunic="#ef4444" tunicDark="#991b1b" hair="#e2e8f0" beard scale={0.86} />
          {/* Pharaoh on right */}
          <CharacterFigure x={212} y={108} tunic="#f8fafc" tunicDark="#cbd5e1" hair="#1e293b" headWrap="#0284c7" sash="#eab308" scale={0.82} />
          {/* Cute frogs on riverbank */}
          {[
            [118, 148],
            [162, 152],
          ].map(([fx, fy], i) => (
            <g key={i} transform={`translate(${fx},${fy})`}>
              <ellipse cx="0" cy="4" rx="9" ry="6.5" fill="#4ade80" stroke="#166534" strokeWidth="1" />
              <circle cx="-4.5" cy="-2.5" r="3" fill="#4ade80" />
              <circle cx="4.5" cy="-2.5" r="3" fill="#4ade80" />
              <circle cx="-4.5" cy="-2.8" r="1.3" fill="#0f172a" />
              <circle cx="4.5" cy="-2.8" r="1.3" fill="#0f172a" />
              <path d="M-3,3 Q0,6 3,3" fill="none" stroke="#166534" strokeWidth="1.2" strokeLinecap="round" />
            </g>
          ))}
          {/* Tiny buzzing insects */}
          {[
            [244, 78],
            [264, 92],
            [230, 96],
          ].map(([bx, by], i) => (
            <g key={i} transform={`translate(${bx},${by})`}>
              <ellipse cx="-2" cy="-2.5" rx="3" ry="1.6" fill="#e0f2fe" opacity="0.8" transform="rotate(-25)" />
              <ellipse cx="2" cy="-2.5" rx="3" ry="1.6" fill="#e0f2fe" opacity="0.8" transform="rotate(25)" />
              <circle cx="0" cy="0" r="2.2" fill="#1e293b" />
            </g>
          ))}
          {/* Passover house door marked with red sign on right */}
          <g transform="translate(292,98)">
            <rect x="0" y="0" width="46" height="58" rx="3" fill="#fef3c7" stroke="#92400e" strokeWidth="1.5" />
            <rect x="9" y="12" width="28" height="46" fill="#78350f" />
            {/* Red Passover lintel & doorposts */}
            <rect x="5" y="7" width="36" height="5.5" rx="1.5" fill="#dc2626" />
            <rect x="5" y="10" width="5" height="48" fill="#dc2626" />
            <rect x="36" y="10" width="5" height="48" fill="#dc2626" />
            <circle cx="31" cy="36" r="2" fill="#fde047" />
          </g>
          <SparkleStar cx={315} cy={82} r={2.8} delay="0.4s" color="#fef08a" />
        </>
      )}

      {scene === 'jonah' && (
        <>
          <defs>
            <linearGradient id={id('joSky')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="52%" stopColor="#1e3a8a" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
            <linearGradient id={id('joSea')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0ea5e9" />
              <stop offset="55%" stopColor="#0369a1" />
              <stop offset="100%" stopColor="#082f49" />
            </linearGradient>
            <radialGradient id={id('joMercy')} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="360" height="180" fill={`url(#${id('joSky')})`} />
          {/* Beam of God's mercy from the sky */}
          <polygon points="292,0 242,130 338,130" fill="#fef08a" opacity="0.16" />
          <circle cx="292" cy="24" r="32" fill={`url(#${id('joMercy')})`} />
          {/* Storm clouds */}
          <ellipse cx="78" cy="34" rx="46" ry="15" fill="#475569" opacity="0.88" />
          <ellipse cx="148" cy="28" rx="42" ry="14" fill="#334155" opacity="0.86" />
          {/* Back ocean wave */}
          <path d="M0,104 Q48,88 96,104 T192,100 T288,104 T360,96 L360,180 L0,180 Z" fill="#0284c7" opacity="0.72" />
          {/* Tilting wooden sailing ship */}
          <g transform="translate(88,82) rotate(-11)">
            <path d="M-36,12 L36,12 L26,28 L-26,28 Z" fill="#92400e" stroke="#451a03" strokeWidth="1.5" />
            <line x1="0" y1="-34" x2="0" y2="12" stroke="#78350f" strokeWidth="4" />
            <path d="M-24,-26 Q4,-18 26,-26 Q18,-6 24,2 Q-4,-4 -24,2 Z" fill="#fef3c7" stroke="#d6d3d1" strokeWidth="1" />
          </g>
          {/* Giant friendly fish rising from the sea */}
          <g transform="translate(232,108)" className="scene-bob">
            {/* Tail fin */}
            <path d="M52,6 Q76,-14 82,4 Q72,12 82,22 Q70,32 50,16 Z" fill="#6366f1" />
            {/* Dorsal fin */}
            <path d="M-6,-28 Q8,-44 20,-26 Z" fill="#818cf8" />
            {/* Body */}
            <ellipse cx="6" cy="2" rx="54" ry="30" fill="#8b5cf6" stroke="#4c1d95" strokeWidth="1.5" />
            <ellipse cx="-2" cy="14" rx="40" ry="15" fill="#ddd6fe" opacity="0.55" />
            {/* Open smiling mouth */}
            <path d="M-46,2 Q-30,18 -14,6" fill="#fda4af" stroke="#4c1d95" strokeWidth="1.5" />
            {/* Friendly eye */}
            <circle cx="-24" cy="-8" r="6" fill="#ffffff" />
            <circle cx="-25" cy="-8" r="3" fill="#0f172a" />
            <circle cx="-26" cy="-9.5" r="1" fill="#ffffff" />
            {/* Water spout sparkles */}
            <path d="M2,-30 Q-6,-44 -14,-40" fill="none" stroke="#bae6fd" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M8,-30 Q16,-44 24,-40" fill="none" stroke="#bae6fd" strokeWidth="2.5" strokeLinecap="round" />
          </g>
          {/* Jonah praying safely near the shore/fish */}
          <CharacterFigure x={162} y={96} tunic="#facc15" tunicDark="#a16207" hair="#b45309" beard handsRaised scale={0.78} />
          {/* Foreground rolling waves */}
          <path d="M0,130 Q54,114 108,130 T216,128 T324,130 L360,126 L360,180 L0,180 Z" fill={`url(#${id('joSea')})`} />
          <path d="M18,144 Q58,134 98,144" fill="none" stroke="#bae6fd" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
          <path d="M196,154 Q244,142 292,154" fill="none" stroke="#e0f2fe" strokeWidth="2.5" strokeLinecap="round" opacity="0.75" />
          {/* Distant shore of Nineveh on far right */}
          <path d="M312,118 Q336,102 360,110 L360,138 L312,138 Z" fill="#a3e635" opacity="0.88" />
          <SparkleStar cx={292} cy={46} r={2.8} delay="0.3s" color="#fef08a" />
          <SparkleStar cx={268} cy={68} r={2.0} delay="1.1s" color="#bae6fd" />
        </>
      )}

      {scene === 'burning_bush' && (
        <>
          <defs>
            <linearGradient id={id('bbSky')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="52%" stopColor="#fdba74" />
              <stop offset="100%" stopColor="#fb923c" />
            </linearGradient>
            <radialGradient id={id('bbAura')} cx="50%" cy="55%" r="50%">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#fb923c" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#fb923c" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={id('bbSand')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
            <linearGradient id={id('bbFlame')} x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#ea580c" />
              <stop offset="48%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#fef9c3" />
            </linearGradient>
          </defs>
          <rect width="360" height="180" fill={`url(#${id('bbSky')})`} />
          {/* Warm desert sun */}
          <circle cx="118" cy="48" r="24" fill="#fef9c3" opacity="0.92" />
          <circle cx="118" cy="48" r="36" fill="#fef08a" opacity="0.28" />
          {/* Sandstone cliffs */}
          <path d="M0,118 L24,68 L58,64 L78,108 L108,82 L134,118 Z" fill="#c2410c" opacity="0.72" />
          <path d="M210,122 L238,76 L266,72 L288,106 L318,70 L360,96 L360,132 L210,132 Z" fill="#c2410c" opacity="0.65" />
          {/* Desert ground dunes */}
          <path d="M0,126 Q90,108 180,126 T360,120 L360,180 L0,180 Z" fill={`url(#${id('bbSand')})`} />
          <path d="M0,148 Q120,134 240,148 T360,144 L360,180 L0,180 Z" fill="#d97706" opacity="0.55" />
          {/* Holy light aura behind the bush */}
          <circle cx="118" cy="112" r="66" fill={`url(#${id('bbAura')})`} />
          {/* Non-consuming green bush */}
          <g transform="translate(118,128)">
            <ellipse cx="0" cy="18" rx="44" ry="8" fill="#78350f" opacity="0.32" />
            <circle cx="-26" cy="4" r="18" fill="#15803d" />
            <circle cx="24" cy="4" r="19" fill="#15803d" />
            <circle cx="-12" cy="-12" r="22" fill="#16a34a" />
            <circle cx="12" cy="-10" r="20" fill="#16a34a" />
            <circle cx="0" cy="-2" r="21" fill="#22c55e" />
            {/* Vibrant flames that do not consume the leaves */}
            <path d="M-30,2 Q-38,-22 -22,-34 Q-20,-18 -14,-22 Q-18,-48 -4,-58 Q4,-38 8,-26 Q18,-44 28,-32 Q24,-14 34,-20 Q40,-2 24,10 Q0,16 -30,2 Z" fill={`url(#${id('bbFlame')})`} opacity="0.72" className="scene-twinkle" />
            <path d="M-16,0 Q-22,-18 -8,-28 Q-6,-14 0,-42 Q12,-24 10,-10 Q20,-22 20,-2 Q4,12 -16,0 Z" fill="#fef08a" opacity="0.62" />
          </g>
          {/* Moses standing reverently with shepherd's staff */}
          <CharacterFigure x={236} y={102} tunic="#dc2626" tunicDark="#991b1b" hair="#e5e7eb" beard sash="#fef3c7" scale={1.0} />
          <line x1="252" y1="76" x2="256" y2="144" stroke="#78350f" strokeWidth="3.5" strokeLinecap="round" />
          {/* Sandals taken off on holy ground */}
          <g transform="translate(190,148)">
            <ellipse cx="0" cy="0" rx="8" ry="3.2" fill="#78350f" />
            <path d="M-4,-1 Q0,-4 4,-1" fill="none" stroke="#d97706" strokeWidth="1.5" />
            <ellipse cx="18" cy="4" rx="8" ry="3.2" fill="#78350f" />
            <path d="M14,3 Q18,0 22,3" fill="none" stroke="#d97706" strokeWidth="1.5" />
          </g>
          {/* Cute white sheep */}
          <g transform="translate(302,134)" className="scene-bob">
            <ellipse cx="0" cy="12" rx="14" ry="3.5" fill="#78350f" opacity="0.25" />
            <rect x="-8" y="4" width="3" height="8" rx="1.2" fill="#44403c" />
            <rect x="4" y="4" width="3" height="8" rx="1.2" fill="#44403c" />
            <circle cx="-8" cy="-1" r="7" fill="#fafaf9" />
            <circle cx="0" cy="-4" r="8.5" fill="#ffffff" />
            <circle cx="9" cy="-1" r="7" fill="#fafaf9" />
            <circle cx="1" cy="2" r="7" fill="#f5f5f4" />
            <ellipse cx="-14" cy="-2" rx="6" ry="4.5" fill="#e7e5e4" />
            <circle cx="-16" cy="-3" r="1.1" fill="#1c1917" />
          </g>
          {/* Distant desert birds */}
          <path d="M46,38 Q50,34 54,38 Q58,34 62,38" fill="none" stroke="#7c2d12" strokeWidth="1.4" strokeLinecap="round" opacity="0.6" />
          <path d="M266,34 Q270,30 274,34 Q278,30 282,34" fill="none" stroke="#7c2d12" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
          <SparkleStar cx={92} cy={78} r={2.6} delay="0.2s" color="#fef9c3" />
          <SparkleStar cx={148} cy={72} r={2.2} delay="0.9s" color="#fef08a" />
          <SparkleStar cx={120} cy={58} r={2.0} delay="1.4s" color="#ffffff" />
        </>
      )}

      {scene === 'ten_commandments' && (
        <>
          <defs>
            <linearGradient id={id('tcSky')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e1b4b" />
              <stop offset="46%" stopColor="#3730a3" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
            <linearGradient id={id('tcMtn')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#92400e" />
              <stop offset="100%" stopColor="#451a03" />
            </linearGradient>
            <linearGradient id={id('tcStone')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e7e5e4" />
              <stop offset="100%" stopColor="#a8a29e" />
            </linearGradient>
            <radialGradient id={id('tcGlow')} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="360" height="180" fill={`url(#${id('tcSky')})`} />
          {/* Light rays from heaven above Sinai */}
          <polygon points="180,0 108,120 252,120" fill="#fef08a" opacity="0.16" />
          <circle cx="180" cy="36" r="46" fill={`url(#${id('tcGlow')})`} />
          {/* Mount Sinai peaks */}
          <path d="M0,152 L72,78 L118,108 L180,34 L246,104 L298,74 L360,152 L360,180 L0,180 Z" fill={`url(#${id('tcMtn')})`} />
          <path d="M180,34 L148,106 L180,94 L212,108 Z" fill="#b45309" opacity="0.55" />
          {/* Majestic cloud & soft lightning at peak */}
          <ellipse cx="152" cy="36" rx="34" ry="12" fill="#e2e8f0" opacity="0.88" />
          <ellipse cx="208" cy="34" rx="36" ry="13" fill="#cbd5e1" opacity="0.85" />
          <ellipse cx="180" cy="26" rx="40" ry="14" fill="#f8fafc" opacity="0.92" />
          <polyline points="146,46 138,60 146,60 137,76" fill="none" stroke="#fef08a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="scene-twinkle" />
          <polyline points="214,44 222,58 214,58 223,74" fill="none" stroke="#fef08a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="scene-twinkle" style={{ animationDelay: '0.7s' }} />
          {/* Green hillside foreground */}
          <path d="M0,144 Q90,126 180,140 T360,136 L360,180 L0,180 Z" fill="#15803d" />
          <path d="M0,158 Q120,146 240,158 T360,154 L360,180 L0,180 Z" fill="#16a34a" opacity="0.85" />
          {/* Stone Tablet 1 (1-4: Amar a Dios) */}
          <g transform="translate(106,90)">
            <rect x="-26" y="-8" width="52" height="68" rx="18" fill={`url(#${id('tcStone')})`} stroke="#57534e" strokeWidth="2" />
            <text x="0" y="14" textAnchor="middle" fill="#1e293b" fontSize="11" fontWeight="800" fontFamily="sans-serif">1–4</text>
            <line x1="-14" y1="24" x2="14" y2="24" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="-14" y1="32" x2="14" y2="32" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="-14" y1="40" x2="14" y2="40" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="-14" y1="48" x2="10" y2="48" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
          </g>
          {/* Stone Tablet 2 (5-10: Amar a otros) */}
          <g transform="translate(254,90)">
            <rect x="-26" y="-8" width="52" height="68" rx="18" fill={`url(#${id('tcStone')})`} stroke="#57534e" strokeWidth="2" />
            <text x="0" y="14" textAnchor="middle" fill="#1e293b" fontSize="11" fontWeight="800" fontFamily="sans-serif">5–10</text>
            <line x1="-14" y1="24" x2="14" y2="24" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="-14" y1="32" x2="14" y2="32" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="-14" y1="40" x2="14" y2="40" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="-14" y1="48" x2="10" y2="48" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
          </g>
          {/* Moses standing smiling between the two stone tablets */}
          <CharacterFigure x={180} y={108} tunic="#f97316" tunicDark="#c2410c" hair="#e5e7eb" beard sash="#fef08a" handsRaised scale={0.96} />
          <line x1="199" y1="88" x2="205" y2="148" stroke="#78350f" strokeWidth="3.2" strokeLinecap="round" />
          <SparkleStar cx={106} cy={70} r={2.3} delay="0.3s" color="#fef08a" />
          <SparkleStar cx={254} cy={70} r={2.3} delay="1.0s" color="#fef08a" />
          <SparkleStar cx={180} cy={62} r={2.8} delay="0.6s" color="#ffffff" />
        </>
      )}

      {scene === 'abraham_isaac' && (
        <>
          <defs>
            <linearGradient id={id('aiSky')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="55%" stopColor="#bae6fd" />
              <stop offset="100%" stopColor="#fef9c3" />
            </linearGradient>
            <radialGradient id={id('aiAngel')} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#fde68a" stopOpacity="0.36" />
              <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={id('aiHill')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22c55e" />
              <stop offset="100%" stopColor="#15803d" />
            </linearGradient>
          </defs>
          <rect width="360" height="180" fill={`url(#${id('aiSky')})`} />
          {/* Beam of God's provision from heaven */}
          <polygon points="180,0 120,130 240,130" fill="#fef08a" opacity="0.22" />
          <circle cx="180" cy="30" r="34" fill={`url(#${id('aiAngel')})`} />
          {/* Soft clouds */}
          <ellipse cx="76" cy="34" rx="34" ry="12" fill="#ffffff" opacity="0.88" />
          <ellipse cx="290" cy="40" rx="38" ry="13" fill="#ffffff" opacity="0.86" />
          {/* Distant Mount Moriah ridges */}
          <path d="M0,126 L70,74 L132,118 L210,72 L288,116 L360,82 L360,180 L0,180 Z" fill="#92400e" opacity="0.35" />
          {/* Green hillside foreground */}
          <path d="M0,134 Q100,104 184,116 T360,126 L360,180 L0,180 Z" fill={`url(#${id('aiHill')})`} />
          {/* Stone altar with wood & gentle warm glow */}
          <g transform="translate(178,108)">
            <rect x="-24" y="10" width="48" height="12" rx="3" fill="#78716c" stroke="#44403c" strokeWidth="1.2" />
            <rect x="-20" y="0" width="40" height="12" rx="3" fill="#a8a29e" stroke="#44403c" strokeWidth="1.2" />
            <line x1="-18" y1="-2" x2="18" y2="-6" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
            <line x1="-16" y1="-6" x2="16" y2="-2" stroke="#92400e" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M-10,-8 Q-8,-22 0,-28 Q6,-18 10,-8 Q4,0 -10,-8 Z" fill="#facc15" opacity="0.85" className="scene-twinkle" />
            <path d="M-5,-8 Q0,-20 5,-8 Z" fill="#fef9c3" />
          </g>
          {/* Ram provided by God near green bush on right */}
          <g transform="translate(278,118)" className="scene-bob">
            <ellipse cx="0" cy="-2" rx="28" ry="18" fill="#15803d" opacity="0.9" />
            <circle cx="-18" cy="4" r="14" fill="#16a34a" />
            <circle cx="18" cy="4" r="14" fill="#16a34a" />
            {/* Ram body */}
            <rect x="-4" y="12" width="3.2" height="10" rx="1.2" fill="#57534e" />
            <rect x="8" y="12" width="3.2" height="10" rx="1.2" fill="#57534e" />
            <circle cx="-3" cy="6" r="8.5" fill="#fafaf9" />
            <circle cx="6" cy="5" r="9.5" fill="#ffffff" />
            <circle cx="14" cy="7" r="7.5" fill="#f5f5f4" />
            {/* Head & curved golden horn */}
            <ellipse cx="-12" cy="5" rx="6" ry="5" fill="#e7e5e4" />
            <path d="M-12,0 Q-18,-8 -10,-10 Q-5,-10 -8,-4" fill="none" stroke="#d97706" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="-14" cy="4" r="1.2" fill="#1c1917" />
          </g>
          {/* Abraham & Isaac standing joyfully together */}
          <CharacterFigure x={88} y={96} tunic="#3b82f6" tunicDark="#1d4ed8" hair="#64748b" beard headWrap="#e2e8f0" sash="#dbeafe" scale={0.96} />
          <CharacterFigure x={122} y={108} tunic="#8b5cf6" tunicDark="#6d28d9" hair="#451a03" scale={0.74} />
          {/* Little flowers */}
          <circle cx="48" cy="148" r="2.8" fill="#fef08a" />
          <circle cx="64" cy="156" r="2.5" fill="#f472b6" />
          <circle cx="222" cy="152" r="2.6" fill="#fef08a" />
          <SparkleStar cx={180} cy={38} r={3.2} delay="0.2s" color="#fef08a" />
          <SparkleStar cx={154} cy={62} r={2.2} delay="0.9s" color="#ffffff" />
          <SparkleStar cx={206} cy={58} r={2.2} delay="1.3s" color="#ffffff" />
        </>
      )}

      {scene === 'jacob' && (
        <>
          <defs>
            <linearGradient id={id('jbSky')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="48%" stopColor="#1e3a8a" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
            <linearGradient id={id('jbDunes')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#92400e" />
            </linearGradient>
            <linearGradient id={id('jbBeam')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#fef08a" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          <rect width="360" height="180" fill={`url(#${id('jbSky')})`} />
          {/* Golden heavenly ladder / stairs of Bethel dream */}
          <polygon points="274,0 244,126 306,126" fill={`url(#${id('jbBeam')})`} />
          <g stroke="#fef08a" strokeWidth="2.2" opacity="0.72" strokeLinecap="round">
            <line x1="258" y1="12" x2="278" y2="118" />
            <line x1="292" y1="12" x2="298" y2="118" />
            <line x1="261" y1="26" x2="292" y2="26" />
            <line x1="264" y1="44" x2="294" y2="44" />
            <line x1="267" y1="62" x2="295" y2="62" />
            <line x1="270" y1="80" x2="296" y2="80" />
            <line x1="273" y1="98" x2="297" y2="98" />
          </g>
          {/* Desert hills */}
          <path d="M0,124 Q85,96 175,118 T360,114 L360,180 L0,180 Z" fill={`url(#${id('jbDunes')})`} />
          <path d="M0,144 Q120,126 240,144 T360,138 L360,180 L0,180 Z" fill="#b45309" opacity="0.6" />
          {/* Nomad tent */}
          <g transform="translate(64,96)">
            <polygon points="-34,34 0,0 34,34" fill="#fef3c7" stroke="#92400e" strokeWidth="1.4" />
            <polygon points="-10,34 0,14 10,34" fill="#78350f" />
          </g>
          {/* Small cooking pot & warm fire (soup) */}
          <g transform="translate(118,128)">
            <path d="M-8,12 Q0,0 8,12 Z" fill="#fb923c" className="scene-twinkle" />
            <ellipse cx="0" cy="4" rx="10" ry="6" fill="#44403c" />
            <ellipse cx="0" cy="1" rx="8" ry="2.6" fill="#f59e0b" />
          </g>
          {/* Reconciled twin brothers Jacob & Esau smiling close together */}
          <CharacterFigure x={196} y={100} tunic="#0ea5e9" tunicDark="#0369a1" hair="#d97706" beard sash="#f8fafc" handsRaised scale={0.92} />
          <CharacterFigure x={228} y={100} tunic="#eab308" tunicDark="#a16207" hair="#b45309" beard sash="#fef3c7" handsRaised scale={0.92} />
          {/* Glowing heart of forgiveness above them */}
          <path
            d="M212,86 C212,80 202,78 202,86 C202,91 212,98 212,98 C212,98 222,91 222,86 C222,78 212,80 212,86 Z"
            fill="#fb7185"
            className="scene-bob"
          />
          {/* Twinkling promise stars */}
          <SparkleStar cx={42} cy={30} r={2.2} delay="0.1s" color="#fef9c3" />
          <SparkleStar cx={118} cy={22} r={2.8} delay="0.6s" color="#fef08a" />
          <SparkleStar cx={176} cy={38} r={2.0} delay="1.2s" color="#fde68a" />
          <SparkleStar cx={276} cy={14} r={3.2} delay="0.3s" color="#fef08a" />
          <SparkleStar cx={322} cy={46} r={2.4} delay="0.9s" color="#ffffff" />
        </>
      )}

      {/* ==================== ABRAHAM Y LOT (Génesis 13) ==================== */}
      {scene === 'abraham_lot' && (
        <>
          <defs>
            <linearGradient id={id('alSky')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="65%" stopColor="#bae6fd" />
              <stop offset="100%" stopColor="#fef9c3" />
            </linearGradient>
            <linearGradient id={id('alGreen')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4ade80" />
              <stop offset="100%" stopColor="#16a34a" />
            </linearGradient>
            <linearGradient id={id('alGold')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
          </defs>
          <rect width="360" height="180" fill={`url(#${id('alSky')})`} />
          {/* Warm sun */}
          <circle cx="58" cy="36" r="18" fill="#fef08a" opacity="0.9" className="scene-twinkle" />
          {/* Soft clouds */}
          <g fill="#ffffff" opacity="0.82">
            <ellipse cx="145" cy="40" rx="22" ry="9" />
            <ellipse cx="164" cy="37" rx="18" ry="8" />
            <ellipse cx="285" cy="46" rx="24" ry="9" />
            <ellipse cx="305" cy="43" rx="18" ry="7" />
          </g>
          {/* Left golden Canaan hillside (Abraham) */}
          <path d="M0,104 Q72,78 168,106 L168,180 L0,180 Z" fill={`url(#${id('alGold')})`} />
          <path d="M0,128 Q80,108 175,130 L175,180 L0,180 Z" fill="#ca8a04" opacity="0.55" />
          {/* Right lush green Jordan valley (Lot) */}
          <path d="M180,108 Q265,78 360,102 L360,180 L180,180 Z" fill={`url(#${id('alGreen')})`} />
          <path d="M175,130 Q268,112 360,128 L360,180 L175,180 Z" fill="#15803d" opacity="0.65" />
          {/* Sparkling Jordan river dividing both paths */}
          <path d="M174,104 Q162,130 176,152 Q188,166 172,180 L194,180 Q206,162 192,146 Q180,128 190,104 Z" fill="#38bdf8" />
          <path d="M179,116 Q174,128 182,140" stroke="#e0f2fe" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M186,152 Q184,162 179,170" stroke="#e0f2fe" strokeWidth="2" strokeLinecap="round" fill="none" />
          {/* Cute fluffy sheep on both sides */}
          {[{ x: 48, y: 140 }, { x: 84, y: 148 }, { x: 282, y: 144 }, { x: 318, y: 138 }].map((sh, idx) => (
            <g key={idx} transform={`translate(${sh.x},${sh.y})`} className="scene-bob" style={{ animationDelay: `${idx * 0.25}s` }}>
              <line x1="-6" y1="6" x2="-6" y2="12" stroke="#475569" strokeWidth="2" />
              <line x1="6" y1="6" x2="6" y2="12" stroke="#475569" strokeWidth="2" />
              <ellipse cx="0" cy="0" rx="12" ry="8" fill="#f8fafc" />
              <circle cx="9" cy="-2" r="5" fill="#475569" />
              <circle cx="10.5" cy="-3" r="1" fill="#ffffff" />
            </g>
          ))}
          {/* Abraham on the left waving peacefully with staff */}
          <CharacterFigure x={122} y={96} tunic="#38bdf8" tunicDark="#0284c7" hair="#cbd5e1" beard sash="#fde047" handsRaised scale={0.94} />
          {/* Lot on the right looking toward the green valley */}
          <CharacterFigure x={242} y={96} tunic="#f59e0b" tunicDark="#b45309" hair="#57534e" beard sash="#fef3c7" handsRaised scale={0.94} />
          {/* Gentle doves flying */}
          <path d="M210,34 Q215,28 220,34 Q225,28 230,34" stroke="#f8fafc" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M238,24 Q242,19 246,24 Q250,19 254,24" stroke="#f8fafc" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          <SparkleStar cx={98} cy={52} r={2.2} delay="0.4s" color="#fef9c3" />
          <SparkleStar cx={182} cy={70} r={2.8} delay="0.9s" color="#fef08a" />
        </>
      )}

      {/* ==================== EL BEBÉ MOISÉS (Éxodo 1–2:10) ==================== */}
      {scene === 'baby_moses' && (
        <>
          <defs>
            <linearGradient id={id('bmSky')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0284c7" />
              <stop offset="52%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#fde68a" />
            </linearGradient>
            <linearGradient id={id('bmRiver')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0ea5e9" />
              <stop offset="100%" stopColor="#0369a1" />
            </linearGradient>
          </defs>
          <rect width="360" height="180" fill={`url(#${id('bmSky')})`} />
          {/* Distant golden Egyptian sun & pyramids */}
          <circle cx="290" cy="48" r="22" fill="#fef08a" opacity="0.92" className="scene-twinkle" />
          <polygon points="222,102 252,58 282,102" fill="#d97706" opacity="0.72" />
          <polygon points="252,58 282,102 262,102" fill="#92400e" opacity="0.65" />
          <polygon points="274,102 296,70 318,102" fill="#f59e0b" opacity="0.7" />
          {/* Distant green riverbank */}
          <path d="M0,98 Q95,84 195,98 T360,94 L360,114 L0,114 Z" fill="#65a30d" />
          {/* Shimmering Nile River */}
          <rect x="0" y="102" width="360" height="78" fill={`url(#${id('bmRiver')})`} />
          {/* Gentle water ripples */}
          <g stroke="#bae6fd" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.68">
            <path d="M24,122 Q44,118 64,122" />
            <path d="M225,118 Q250,114 275,118" />
            <path d="M270,148 Q296,144 322,148" />
            <path d="M56,158 Q84,154 112,158" />
          </g>
          {/* Woven floating basket with swaddled Baby Moses */}
          <g transform="translate(178,128)" className="scene-bob">
            {/* Water shadow/ripple ring */}
            <ellipse cx="0" cy="18" rx="46" ry="7" fill="#e0f2fe" opacity="0.45" />
            {/* Basket rim & woven body */}
            <path d="M-36,0 L-28,16 Q0,24 28,16 L36,0 Z" fill="#b45309" stroke="#78350f" strokeWidth="1.6" />
            <path d="M-32,6 Q0,13 32,6 M-29,12 Q0,18 29,12" stroke="#fcd34d" strokeWidth="1.3" fill="none" opacity="0.7" />
            <ellipse cx="0" cy="0" rx="36" ry="10" fill="#d97706" stroke="#78350f" strokeWidth="1.5" />
            <ellipse cx="0" cy="0" rx="29" ry="7" fill="#fef3c7" />
            {/* Swaddled baby blanket */}
            <ellipse cx="-2" cy="1" rx="20" ry="7" fill="#38bdf8" />
            <path d="M-12,-4 Q-4,2 4,-4 M-4,-5 Q4,3 10,-3" stroke="#bae6fd" strokeWidth="1.5" fill="none" />
            {/* Baby face smiling peacefully */}
            <circle cx="14" cy="-3" r="8.5" fill="#fde68a" />
            <path d="M9,-10 Q14,-14 20,-9" fill="#44403c" />
            <circle cx="12" cy="-3" r="1.2" fill="#1e293b" />
            <circle cx="16.5" cy="-3" r="1.2" fill="#1e293b" />
            <path d="M12.5,0 Q14.2,2.2 16,0" stroke="#78350f" strokeWidth="1" fill="none" strokeLinecap="round" />
          </g>
          {/* Miriam watching gently from the left bank */}
          <CharacterFigure x={82} y={76} tunic="#ec4899" tunicDark="#be185d" hair="#78350f" sash="#fde68a" scale={0.82} />
          {/* Tall green Nile reeds & papyrus framing both edges */}
          <g stroke="#15803d" strokeWidth="3.5" strokeLinecap="round" fill="none">
            <path d="M22,180 Q18,128 32,88" />
            <path d="M36,180 Q44,126 30,96" />
            <path d="M114,180 Q120,142 108,118" />
            <path d="M312,180 Q306,136 320,98" />
            <path d="M334,180 Q328,124 344,86" />
          </g>
          <g fill="#78350f">
            <ellipse cx="32" cy="88" rx="4" ry="9" />
            <ellipse cx="320" cy="98" rx="4" ry="9" />
            <ellipse cx="344" cy="86" rx="4" ry="9" />
          </g>
          <SparkleStar cx={178} cy={78} r={3} delay="0.3s" color="#fef08a" />
          <SparkleStar cx={142} cy={46} r={2.2} delay="1s" color="#ffffff" />
          <SparkleStar cx={216} cy={36} r={2.4} delay="0.6s" color="#fef9c3" />
        </>
      )}

      {scene === 'tower_babel' && (
        <>
          <defs>
            <linearGradient id={id('tbSky')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="65%" stopColor="#bae6fd" />
              <stop offset="100%" stopColor="#fef3c7" />
            </linearGradient>
            <linearGradient id={id('tbTower')} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="50%" stopColor="#fcd34d" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
            <linearGradient id={id('tbHill')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#92400e" />
            </linearGradient>
          </defs>
          <rect width="360" height="180" fill={`url(#${id('tbSky')})`} />
          {/* Warm sun */}
          <circle cx="58" cy="42" r="21" fill="#fef08a" opacity="0.92" className="scene-twinkle" />
          {/* Fluffy clouds wrapping the top of the tower */}
          <g fill="#ffffff" opacity="0.9">
            <ellipse cx="132" cy="44" rx="34" ry="12" />
            <ellipse cx="118" cy="36" rx="18" ry="11" />
            <ellipse cx="232" cy="40" rx="36" ry="13" />
            <ellipse cx="248" cy="32" rx="19" ry="11" />
            <ellipse cx="182" cy="28" rx="32" ry="10" opacity="0.82" />
          </g>
          {/* Stepped brick ziggurat tower */}
          <g stroke="#78350f" strokeWidth="1.2">
            <rect x="158" y="34" width="44" height="22" rx="2" fill={`url(#${id('tbTower')})`} />
            <rect x="144" y="54" width="72" height="24" rx="2" fill={`url(#${id('tbTower')})`} />
            <rect x="128" y="76" width="104" height="26" rx="2" fill={`url(#${id('tbTower')})`} />
            <rect x="110" y="100" width="140" height="28" rx="2" fill={`url(#${id('tbTower')})`} />
            <rect x="92" y="126" width="176" height="32" rx="2" fill={`url(#${id('tbTower')})`} />
          </g>
          {/* Arched gate & subtle brick lines */}
          <path d="M168,158 L168,136 A12,12 0 0 1 192,136 L192,158 Z" fill="#451a03" opacity="0.72" />
          <g stroke="#78350f" strokeWidth="1" opacity="0.45">
            <line x1="150" y1="66" x2="210" y2="66" />
            <line x1="136" y1="89" x2="224" y2="89" />
            <line x1="118" y1="114" x2="242" y2="114" />
            <line x1="100" y1="142" x2="162" y2="142" />
            <line x1="198" y1="142" x2="260" y2="142" />
          </g>
          {/* Speech bubbles representing many languages */}
          <g>
            <rect x="64" y="72" width="48" height="20" rx="10" fill="#ffffff" stroke="#0284c7" strokeWidth="1.4" />
            <text x="88" y="85.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0369a1">Hola!</text>
            <rect x="248" y="64" width="44" height="20" rx="10" fill="#ffffff" stroke="#059669" strokeWidth="1.4" />
            <text x="270" y="77.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#047857">Hello!</text>
            <rect x="266" y="96" width="54" height="20" rx="10" fill="#ffffff" stroke="#7c3aed" strokeWidth="1.4" />
            <text x="293" y="109.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#6d28d9">Bonjour!</text>
          </g>
          {/* Golden plain hills */}
          <path d="M0,148 Q90,134 180,150 T360,144 L360,180 L0,180 Z" fill={`url(#${id('tbHill')})`} />
          <path d="M0,160 Q110,148 220,162 T360,156 L360,180 L0,180 Z" fill="#65a30d" opacity="0.82" />
          {/* Families scattering peacefully in different directions */}
          <CharacterFigure x={46} y={118} tunic="#2563eb" tunicDark="#1e40af" hair="#44403c" sash="#fde047" scale={0.72} />
          <CharacterFigure x={72} y={124} tunic="#ec4899" tunicDark="#be185d" hair="#78350f" scale={0.62} />
          <CharacterFigure x={286} y={120} tunic="#10b981" tunicDark="#047857" hair="#1c1917" headWrap="#fef3c7" scale={0.72} />
          <CharacterFigure x={316} y={125} tunic="#f97316" tunicDark="#c2410c" hair="#44403c" scale={0.6} />
          <SparkleStar cx={180} cy={14} r={2.8} delay="0.2s" color="#fef08a" />
          <SparkleStar cx={302} cy={46} r={2.2} delay="0.9s" color="#ffffff" />
        </>
      )}

      {scene === 'balaam' && (
        <>
          <defs>
            <linearGradient id={id('blSky')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="68%" stopColor="#e0f2fe" />
              <stop offset="100%" stopColor="#fef3c7" />
            </linearGradient>
            <linearGradient id={id('blPath')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f5d08a" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
            <radialGradient id={id('blGlow')} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fef9c3" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#fde047" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="360" height="180" fill={`url(#${id('blSky')})`} />
          {/* Rolling green hills in the distance */}
          <path d="M0,96 Q80,68 180,88 T360,76 L360,126 L0,126 Z" fill="#65a30d" opacity="0.72" />
          {/* Stone wall along the vineyard path */}
          <path d="M0,104 L360,100 L360,128 L0,132 Z" fill="#d6b48c" stroke="#92400e" strokeWidth="1.2" />
          <g stroke="#a16207" strokeWidth="1" opacity="0.55">
            <line x1="0" y1="114" x2="360" y2="110" />
            <line x1="56" y1="104" x2="56" y2="114" />
            <line x1="116" y1="103" x2="116" y2="113" />
            <line x1="184" y1="102" x2="184" y2="112" />
            <line x1="252" y1="101" x2="252" y2="111" />
            <line x1="312" y1="100" x2="312" y2="110" />
          </g>
          {/* Warm sandy path */}
          <path d="M0,128 Q180,118 360,126 L360,180 L0,180 Z" fill={`url(#${id('blPath')})`} />
          {/* Radiant Angel of the Lord with wings & light sword */}
          <circle cx="272" cy="88" r="56" fill={`url(#${id('blGlow')})`} className="scene-twinkle" />
          <g transform="translate(272,88)">
            {/* Wings */}
            <path d="M-8,-6 Q-36,-30 -44,-2 Q-30,10 -6,12 Z" fill="#ffffff" stroke="#fde047" strokeWidth="1.2" />
            <path d="M8,-6 Q36,-30 44,-2 Q30,10 6,12 Z" fill="#ffffff" stroke="#fde047" strokeWidth="1.2" />
            {/* Shining robe */}
            <path d="M-12,38 Q-10,8 -6,0 L6,0 Q10,8 12,38 Z" fill="#fffbeb" stroke="#fcd34d" strokeWidth="1.2" />
            <rect x="-8" y="16" width="16" height="4" rx="2" fill="#facc15" />
            {/* Head */}
            <circle cx="0" cy="-10" r="9.5" fill="#fde68a" />
            <path d="M-9,-12 Q0,-22 9,-12" fill="#f59e0b" opacity="0.65" />
            <circle cx="-3" cy="-10" r="1.1" fill="#1e293b" />
            <circle cx="3" cy="-10" r="1.1" fill="#1e293b" />
            {/* Light sword held up */}
            <path d="M-18,12 L-30,-22 L-24,-24 L-12,10 Z" fill="#fef08a" stroke="#f59e0b" strokeWidth="1.2" />
            <rect x="-21" y="8" width="11" height="3.5" rx="1.5" fill="#d97706" transform="rotate(-18 -15 10)" />
          </g>
          {/* Balaam astonished on the left */}
          <CharacterFigure x={84} y={108} tunic="#0ea5e9" tunicDark="#0369a1" hair="#44403c" headWrap="#0284c7" beard sash="#f97316" scale={0.95} handsRaised />
          {/* Gentle smiling gray donkey speaking */}
          <g transform="translate(154,132)">
            <ellipse cx="0" cy="24" rx="34" ry="6" fill="#78350f" opacity="0.24" />
            {/* Legs */}
            <rect x="-20" y="6" width="7" height="18" rx="3" fill="#64748b" />
            <rect x="-8" y="8" width="7" height="16" rx="3" fill="#94a3b8" />
            <rect x="8" y="8" width="7" height="16" rx="3" fill="#64748b" />
            <rect x="18" y="6" width="7" height="18" rx="3" fill="#94a3b8" />
            {/* Body & red saddle blanket */}
            <ellipse cx="0" cy="2" rx="26" ry="14" fill="#94a3b8" stroke="#475569" strokeWidth="1.2" />
            <path d="M-14,-11 L12,-11 L16,4 L-16,4 Z" fill="#dc2626" stroke="#facc15" strokeWidth="1.6" />
            {/* Neck & friendly head turning toward Balaam */}
            <path d="M12,-4 Q22,-18 28,-22 L38,-14 Q28,0 20,6 Z" fill="#94a3b8" />
            <ellipse cx="30" cy="-22" rx="11" ry="8.5" fill="#cbd5e1" stroke="#475569" strokeWidth="1.2" />
            {/* Long ears */}
            <ellipse cx="22" cy="-35" rx="3.8" ry="10" transform="rotate(-18 22 -35)" fill="#94a3b8" stroke="#475569" strokeWidth="1" />
            <ellipse cx="31" cy="-36" rx="3.8" ry="10" transform="rotate(14 31 -36)" fill="#94a3b8" stroke="#475569" strokeWidth="1" />
            {/* Smiling eyes & open mouth speaking */}
            <circle cx="28" cy="-24" r="1.6" fill="#1e293b" />
            <circle cx="35" cy="-24" r="1.6" fill="#1e293b" />
            <path d="M31,-17 Q36,-13 40,-18" fill="#7c2d12" />
            {/* Subtle speech bubble */}
            <circle cx="52" cy="-36" r="3" fill="#ffffff" opacity="0.9" />
            <rect x="44" y="-58" width="44" height="17" rx="8.5" fill="#ffffff" stroke="#0284c7" strokeWidth="1.2" />
            <text x="66" y="-46.5" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#0369a1">¡Detente!</text>
          </g>
          {/* Wildflowers in lower corner */}
          <g>
            <circle cx="24" cy="164" r="4" fill="#fb7185" />
            <circle cx="24" cy="164" r="1.6" fill="#fef08a" />
            <circle cx="36" cy="168" r="3.5" fill="#facc15" />
            <circle cx="36" cy="168" r="1.4" fill="#b45309" />
            <circle cx="326" cy="166" r="4" fill="#f472b6" />
            <circle cx="326" cy="166" r="1.6" fill="#fef08a" />
            <circle cx="340" cy="160" r="3.5" fill="#a78bfa" />
          </g>
          <SparkleStar cx={238} cy={38} r={2.8} delay="0.3s" color="#fef08a" />
          <SparkleStar cx={312} cy={42} r={2.4} delay="0.9s" color="#ffffff" />
        </>
      )}
    </svg>
  );
};
