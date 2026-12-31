import React, { useId } from 'react';

export type BibleSceneId =
  | 'creation'
  | 'eden'
  | 'noah'
  | 'joseph'
  | 'red_sea'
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
    </svg>
  );
};
