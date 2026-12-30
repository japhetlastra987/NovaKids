import React from 'react';

export type BibleSceneId =
  | 'creation'
  | 'eden'
  | 'noah'
  | 'david'
  | 'daniel'
  | 'samaritan'
  | 'storm'
  | 'lost_sheep';

export const BibleSceneSVG: React.FC<{
  scene: BibleSceneId;
  className?: string;
}> = ({ scene, className = '' }) => {
  return (
    <svg
      viewBox="0 0 360 180"
      className={`w-full h-auto rounded-2xl border border-slate-700/70 bg-[#0b1730] ${className}`}
      role="img"
      aria-label={`Escena bíblica: ${scene}`}
    >
      {scene === 'creation' && (
        <>
          <defs>
            <linearGradient id="crSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e3a8a" />
              <stop offset="60%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>
          <rect width="360" height="180" fill="url(#crSky)" />
          {/* Golden light rays */}
          <circle cx="92" cy="52" r="28" fill="#fde047" />
          <circle cx="92" cy="52" r="44" fill="#fde047" opacity="0.2" />
          {/* Moon & stars on night side */}
          <circle cx="290" cy="44" r="14" fill="#fef9c3" />
          <circle cx="296" cy="40" r="12" fill="#1e3a8a" />
          <circle cx="250" cy="30" r="2.2" fill="#fff" />
          <circle cx="322" cy="64" r="2" fill="#fff" />
          <circle cx="220" cy="56" r="1.8" fill="#fde047" />
          {/* Soft clouds */}
          <ellipse cx="165" cy="62" rx="28" ry="12" fill="#e0f2fe" opacity="0.88" />
          <ellipse cx="185" cy="56" rx="20" ry="11" fill="#f0f9ff" opacity="0.92" />
          {/* Earth globe */}
          <circle cx="180" cy="148" r="68" fill="#0ea5e9" />
          <path d="M130,118 Q155,104 176,122 Q168,144 142,146 Z" fill="#22c55e" />
          <path d="M188,112 Q218,108 226,132 Q208,148 184,136 Z" fill="#34d399" />
          {/* Little tree */}
          <rect x="150" y="100" width="5" height="16" fill="#78350f" />
          <circle cx="152" cy="96" r="10" fill="#16a34a" />
        </>
      )}

      {scene === 'eden' && (
        <>
          <defs>
            <linearGradient id="edSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#bae6fd" />
            </linearGradient>
          </defs>
          <rect width="360" height="180" fill="url(#edSky)" />
          <circle cx="302" cy="40" r="20" fill="#fde047" />
          {/* Rolling green hills */}
          <path d="M0,124 Q90,92 180,124 T360,118 L360,180 L0,180 Z" fill="#22c55e" />
          <path d="M0,142 Q120,124 240,146 T360,138 L360,180 L0,180 Z" fill="#16a34a" />
          {/* Calm river */}
          <path d="M156,118 Q186,136 168,180 L212,180 Q218,142 184,118 Z" fill="#38bdf8" />
          {/* Fruit tree */}
          <rect x="64" y="88" width="14" height="54" rx="4" fill="#78350f" />
          <circle cx="71" cy="76" r="30" fill="#15803d" />
          <circle cx="52" cy="82" r="20" fill="#16a34a" />
          <circle cx="92" cy="82" r="20" fill="#22c55e" />
          <circle cx="62" cy="70" r="4.5" fill="#fb7185" />
          <circle cx="80" cy="76" r="4.5" fill="#fb7185" />
          <circle cx="72" cy="88" r="4.5" fill="#fb7185" />
          {/* Adam & Eve silhouettes friendly */}
          <circle cx="248" cy="118" r="9" fill="#fed7aa" />
          <path d="M238,148 Q248,128 258,148 Z" fill="#0ea5e9" />
          <circle cx="276" cy="120" r="9" fill="#fed7aa" />
          <path d="M266,148 Q276,128 286,148 Z" fill="#f472b6" />
          {/* Little sheep */}
          <circle cx="118" cy="144" r="10" fill="#f8fafc" />
          <circle cx="128" cy="142" r="6" fill="#334155" />
        </>
      )}

      {scene === 'noah' && (
        <>
          <defs>
            <linearGradient id="noSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1d4ed8" />
              <stop offset="100%" stopColor="#60a5fa" />
            </linearGradient>
          </defs>
          <rect width="360" height="180" fill="url(#noSky)" />
          {/* Rainbow promise */}
          <path d="M40,145 A140,120 0 0,1 320,145" fill="none" stroke="#ef4444" strokeWidth="7" />
          <path d="M48,145 A132,112 0 0,1 312,145" fill="none" stroke="#facc15" strokeWidth="7" />
          <path d="M56,145 A124,104 0 0,1 304,145" fill="none" stroke="#22c55e" strokeWidth="7" />
          <path d="M64,145 A116,96 0 0,1 296,145" fill="none" stroke="#a855f7" strokeWidth="6" />
          {/* Wooden Ark */}
          <path d="M104,126 L256,126 L240,152 L120,152 Z" fill="#92400e" />
          <rect x="128" y="102" width="104" height="24" rx="4" fill="#b45309" />
          <path d="M120,104 L180,82 L240,104 Z" fill="#78350f" />
          <rect x="148" y="110" width="14" height="10" rx="2" fill="#fde68a" />
          <rect x="198" y="110" width="14" height="10" rx="2" fill="#fde68a" />
          {/* Peace dove */}
          <circle cx="272" cy="70" r="7" fill="#fff" />
          <path d="M266,70 Q256,56 248,68 Q260,72 268,75 Z" fill="#f8fafc" />
          {/* Waves */}
          <path d="M0,148 Q45,140 90,148 T180,148 T270,148 T360,148 L360,180 L0,180 Z" fill="#0284c7" />
          <path d="M0,162 Q60,154 120,162 T240,162 T360,162 L360,180 L0,180 Z" fill="#0369a1" />
        </>
      )}

      {scene === 'david' && (
        <>
          <defs>
            <linearGradient id="dvSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>
          <rect width="360" height="180" fill="url(#dvSky)" />
          <circle cx="180" cy="72" r="30" fill="#fde68a" opacity="0.85" />
          {/* Valley hills */}
          <path d="M0,130 Q80,96 165,134 L165,180 L0,180 Z" fill="#78350f" />
          <path d="M180,138 Q270,94 360,126 L360,180 L180,180 Z" fill="#92400e" />
          <rect y="142" width="360" height="38" fill="#65a30d" />
          {/* Brave little shepherd David */}
          <circle cx="110" cy="116" r="10" fill="#fed7aa" />
          <path d="M98,150 Q110,126 122,150 Z" fill="#38bdf8" />
          {/* Glowing stars of faith above David */}
          <circle cx="110" cy="86" r="4" fill="#fde047" />
          <circle cx="94" cy="96" r="2.5" fill="#fef08a" />
          {/* Tall shield silhouette representing giant challenge */}
          <rect x="238" y="68" width="36" height="84" rx="14" fill="#475569" opacity="0.9" />
          <circle cx="256" cy="54" r="15" fill="#64748b" />
          <rect x="228" y="84" width="12" height="58" rx="6" fill="#94a3b8" />
          {/* Stream pebbles */}
          <ellipse cx="164" cy="158" rx="8" ry="4" fill="#e2e8f0" />
          <ellipse cx="182" cy="162" rx="6" ry="3.5" fill="#cbd5e1" />
        </>
      )}

      {scene === 'samaritan' && (
        <>
          <defs>
            <linearGradient id="smSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#fed7aa" />
            </linearGradient>
          </defs>
          <rect width="360" height="180" fill="url(#smSky)" />
          <circle cx="64" cy="46" r="22" fill="#fde047" />
          {/* Desert hills */}
          <path d="M0,124 Q100,88 220,122 T360,114 L360,180 L0,180 Z" fill="#d97706" />
          {/* Winding warm road */}
          <path d="M120,180 Q180,140 160,112 L212,112 Q232,144 252,180 Z" fill="#fde68a" />
          {/* Helping friends */}
          <circle cx="152" cy="126" r="10" fill="#fed7aa" />
          <path d="M140,156 Q152,134 164,156 Z" fill="#22c55e" />
          <circle cx="186" cy="134" r="9.5" fill="#fed7aa" />
          <path d="M174,158 Q186,140 198,158 Z" fill="#38bdf8" />
          {/* Glowing heart of kindness */}
          <path
            d="M170,94 C170,86 158,86 158,95 C158,103 170,110 170,110 C170,110 182,103 182,95 C182,86 170,86 170,94 Z"
            fill="#fb7185"
          />
          {/* Olive tree */}
          <rect x="284" y="96" width="10" height="44" fill="#78350f" />
          <circle cx="289" cy="86" r="22" fill="#15803d" />
        </>
      )}

      {scene === 'storm' && (
        <>
          <defs>
            <linearGradient id="stSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="65%" stopColor="#1e3a8a" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
          </defs>
          <rect width="360" height="180" fill="url(#stSky)" />
          {/* Peace ray breaking clouds */}
          <path d="M180,0 L124,132 L236,132 Z" fill="#fef08a" opacity="0.22" />
          <circle cx="180" cy="48" r="18" fill="#fde68a" opacity="0.9" />
          {/* Soft clouds */}
          <ellipse cx="90" cy="48" rx="44" ry="18" fill="#475569" />
          <ellipse cx="272" cy="46" rx="46" ry="18" fill="#475569" />
          {/* Wooden boat */}
          <path d="M116,122 L244,122 L226,150 L134,150 Z" fill="#92400e" />
          <rect x="178" y="82" width="5" height="40" fill="#78350f" />
          <path d="M183,84 L218,116 L183,116 Z" fill="#f8fafc" />
          {/* Peaceful glowing Jesus silhouette standing */}
          <circle cx="154" cy="96" r="7.5" fill="#fef3c7" />
          <path d="M144,122 Q154,102 164,122 Z" fill="#f8fafc" />
          {/* Gentle calming sea */}
          <path d="M0,144 Q60,136 120,144 T240,144 T360,144 L360,180 L0,180 Z" fill="#0ea5e9" />
          <path d="M0,160 Q70,154 140,160 T280,160 T360,160 L360,180 L0,180 Z" fill="#0369a1" />
        </>
      )}

      {scene === 'daniel' && (
        <>
          <defs>
            <linearGradient id="dnSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e1b4b" />
              <stop offset="100%" stopColor="#312e81" />
            </linearGradient>
          </defs>
          <rect width="360" height="180" fill="url(#dnSky)" />
          {/* Warm beam of protection from above */}
          <path d="M180,0 L110,180 L250,180 Z" fill="#fde047" opacity="0.2" />
          <circle cx="180" cy="24" r="10" fill="#fef08a" opacity="0.9" />
          {/* Stone walls */}
          <rect x="0" y="54" width="66" height="126" fill="#475569" />
          <rect x="294" y="54" width="66" height="126" fill="#475569" />
          <rect x="0" y="146" width="360" height="34" fill="#92400e" />
          {/* Calm praying Daniel */}
          <circle cx="180" cy="106" r="10" fill="#fed7aa" />
          <path d="M167,148 Q180,120 193,148 Z" fill="#38bdf8" />
          {/* Peaceful resting lions */}
          <ellipse cx="118" cy="144" rx="22" ry="12" fill="#d97706" />
          <circle cx="136" cy="134" r="12" fill="#b45309" />
          <circle cx="138" cy="134" r="8" fill="#fbbf24" />
          <ellipse cx="244" cy="144" rx="22" ry="12" fill="#d97706" />
          <circle cx="226" cy="134" r="12" fill="#b45309" />
          <circle cx="224" cy="134" r="8" fill="#fbbf24" />
          {/* Stars of peace */}
          <circle cx="96" cy="34" r="2" fill="#fef08a" />
          <circle cx="268" cy="40" r="2.2" fill="#fef08a" />
        </>
      )}

      {scene === 'lost_sheep' && (
        <>
          <defs>
            <linearGradient id="lsSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e3a8a" />
              <stop offset="65%" stopColor="#fb923c" />
              <stop offset="100%" stopColor="#fde68a" />
            </linearGradient>
          </defs>
          <rect width="360" height="180" fill="url(#lsSky)" />
          <circle cx="290" cy="48" r="22" fill="#fef08a" />
          {/* Soft green pasture hills */}
          <path d="M0,118 Q90,82 190,122 T360,108 L360,180 L0,180 Z" fill="#22c55e" />
          <path d="M0,144 Q120,122 250,146 T360,136 L360,180 L0,180 Z" fill="#16a34a" />
          {/* Shepherd carrying staff */}
          <circle cx="176" cy="108" r="10" fill="#fed7aa" />
          <path d="M164,150 Q176,120 188,150 Z" fill="#f8fafc" />
          <line x1="196" y1="88" x2="196" y2="152" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
          <path d="M196,88 Q206,78 212,90" fill="none" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
          {/* Happy rescued little sheep */}
          <circle cx="144" cy="136" r="12" fill="#f8fafc" />
          <circle cx="136" cy="128" r="8" fill="#f8fafc" />
          <circle cx="154" cy="132" r="6.5" fill="#334155" />
          {/* Soft heart above */}
          <path
            d="M176,82 C176,74 164,74 164,83 C164,91 176,98 176,98 C176,98 188,91 188,83 C188,74 176,74 176,82 Z"
            fill="#fb7185"
          />
          {/* Distant flock */}
          <circle cx="272" cy="134" r="7" fill="#f8fafc" opacity="0.9" />
          <circle cx="290" cy="136" r="7" fill="#f8fafc" opacity="0.9" />
          <circle cx="308" cy="132" r="7" fill="#f8fafc" opacity="0.9" />
        </>
      )}
    </svg>
  );
};
