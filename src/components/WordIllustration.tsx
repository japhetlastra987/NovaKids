import React from 'react';

export type IllustrationKey =
  | 'arana'
  | 'mano'
  | 'mesa'
  | 'miel'
  | 'cereza'
  | 'cisne'
  | 'sol'
  | 'luna'
  | 'gato'
  | 'casa'
  | 'pato'
  | 'cohete'
  | 'perro'
  | 'estrella'
  | 'arbol'
  | 'nina_leer'
  | 'nino_agua'
  | 'nave_marte'
  | 'gato_dormido'
  | 'nino_plantar';

export const WordIllustration: React.FC<{ id: IllustrationKey; size?: number; className?: string }> = ({
  id,
  size = 76,
  className = '',
}) => {
  const s = size;
  return (
    <svg
      width={s}
      height={s}
      viewBox="0 0 96 96"
      className={`shrink-0 ${className}`}
      aria-label={id}
    >
      <rect width="96" height="96" rx="20" fill="#0f1b3d" />
      {id === 'arana' && (
        <g>
          <g stroke="#cbd5e1" strokeWidth="3.5" strokeLinecap="round" fill="none">
            <path d="M36,44 Q20,30 16,42" />
            <path d="M34,52 Q16,52 14,64" />
            <path d="M38,60 Q22,68 20,78" />
            <path d="M60,44 Q76,30 80,42" />
            <path d="M62,52 Q80,52 82,64" />
            <path d="M58,60 Q74,68 76,78" />
          </g>
          <circle cx="48" cy="54" r="18" fill="#475569" stroke="#e2e8f0" strokeWidth="2" />
          <circle cx="42" cy="50" r="4" fill="#ffffff" />
          <circle cx="54" cy="50" r="4" fill="#ffffff" />
          <circle cx="42" cy="50" r="2" fill="#0f172a" />
          <circle cx="54" cy="50" r="2" fill="#0f172a" />
          <path d="M43,61 Q48,65 53,61" stroke="#fde047" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </g>
      )}
      {id === 'mano' && (
        <g>
          <rect x="28" y="42" width="40" height="36" rx="14" fill="#fdba74" stroke="#fed7aa" strokeWidth="2" />
          <rect x="30" y="20" width="8" height="26" rx="4" fill="#fdba74" />
          <rect x="40" y="14" width="8" height="32" rx="4" fill="#fdba74" />
          <rect x="50" y="17" width="8" height="29" rx="4" fill="#fdba74" />
          <rect x="60" y="26" width="8" height="22" rx="4" fill="#fdba74" />
          <rect x="19" y="46" width="14" height="8" rx="4" fill="#fdba74" transform="rotate(-32 25 50)" />
        </g>
      )}
      {id === 'mesa' && (
        <g>
          <rect x="14" y="34" width="68" height="12" rx="4" fill="#d97706" stroke="#fde68a" strokeWidth="2" />
          <rect x="22" y="46" width="8" height="34" rx="2" fill="#92400e" />
          <rect x="66" y="46" width="8" height="34" rx="2" fill="#92400e" />
          <ellipse cx="48" cy="30" rx="10" ry="6" fill="#34d399" />
        </g>
      )}
      {id === 'miel' && (
        <g>
          <rect x="26" y="32" width="44" height="46" rx="14" fill="#f59e0b" stroke="#fef08a" strokeWidth="2.5" />
          <rect x="28" y="22" width="40" height="12" rx="4" fill="#92400e" />
          <path d="M26,46 Q36,54 44,44 Q52,58 70,46" fill="#fde047" />
          <circle cx="48" cy="60" r="9" fill="#fef3c7" opacity="0.7" />
        </g>
      )}
      {id === 'cereza' && (
        <g>
          <path d="M48,22 Q36,36 32,54" stroke="#4ade80" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M48,22 Q60,36 64,54" stroke="#4ade80" strokeWidth="4" fill="none" strokeLinecap="round" />
          <ellipse cx="56" cy="22" rx="10" ry="5" fill="#22c55e" transform="rotate(-18 56 22)" />
          <circle cx="32" cy="62" r="15" fill="#e11d48" stroke="#fda4af" strokeWidth="2" />
          <circle cx="64" cy="62" r="15" fill="#e11d48" stroke="#fda4af" strokeWidth="2" />
          <circle cx="27" cy="56" r="3.5" fill="#ffe4e6" opacity="0.75" />
          <circle cx="59" cy="56" r="3.5" fill="#ffe4e6" opacity="0.75" />
        </g>
      )}
      {id === 'cisne' && (
        <g>
          <path d="M20,66 Q48,80 76,66 Q72,50 56,52 Q42,50 38,34 Q38,22 48,22" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
          <circle cx="49" cy="23" r="8" fill="#f8fafc" />
          <polygon points="56,22 66,25 56,28" fill="#fb923c" />
          <circle cx="50" cy="21" r="1.8" fill="#0f172a" />
          <path d="M14,72 Q48,78 82,72" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
        </g>
      )}
      {id === 'sol' && (
        <g>
          <circle cx="48" cy="48" r="22" fill="#facc15" stroke="#fef08a" strokeWidth="3" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="48"
              y1="14"
              x2="48"
              y2="22"
              stroke="#fde047"
              strokeWidth="4.5"
              strokeLinecap="round"
              transform={`rotate(${deg} 48 48)`}
            />
          ))}
          <circle cx="42" cy="45" r="2.6" fill="#0f172a" />
          <circle cx="54" cy="45" r="2.6" fill="#0f172a" />
          <path d="M41,54 Q48,61 55,54" stroke="#0f172a" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        </g>
      )}
      {id === 'luna' && (
        <g>
          <path d="M62,22 A28,28 0 1,0 74,64 A22,22 0 1,1 62,22 Z" fill="#fde047" stroke="#fef9c3" strokeWidth="2" />
          <circle cx="64" cy="26" r="3" fill="#38bdf8" />
          <circle cx="74" cy="40" r="2" fill="#ffffff" />
        </g>
      )}
      {id === 'gato' && (
        <g>
          <polygon points="24,42 28,16 44,32" fill="#a78bfa" />
          <polygon points="72,42 68,16 52,32" fill="#a78bfa" />
          <circle cx="48" cy="52" r="25" fill="#c4b5fd" />
          <circle cx="39" cy="49" r="3.4" fill="#0f172a" />
          <circle cx="57" cy="49" r="3.4" fill="#0f172a" />
          <polygon points="48,54 44,59 52,59" fill="#fb7185" />
          <path d="M18,54 L34,56 M18,62 L34,60 M78,54 L62,56 M78,62 L62,60" stroke="#4c1d95" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}
      {id === 'casa' && (
        <g>
          <polygon points="48,16 14,46 82,46" fill="#fb7185" stroke="#fecdd3" strokeWidth="2" strokeLinejoin="round" />
          <rect x="22" y="46" width="52" height="34" rx="4" fill="#fef3c7" />
          <rect x="40" y="56" width="16" height="24" rx="3" fill="#92400e" />
          <rect x="27" y="53" width="10" height="10" rx="2" fill="#38bdf8" />
          <rect x="59" y="53" width="10" height="10" rx="2" fill="#38bdf8" />
        </g>
      )}
      {id === 'pato' && (
        <g>
          <ellipse cx="50" cy="60" rx="25" ry="17" fill="#facc15" />
          <circle cx="34" cy="38" r="14" fill="#facc15" />
          <polygon points="22,36 10,41 22,45" fill="#f97316" />
          <circle cx="31" cy="34" r="2.6" fill="#0f172a" />
          <ellipse cx="54" cy="58" rx="12" ry="7" fill="#eab308" />
        </g>
      )}
      {id === 'cohete' && (
        <g>
          <polygon points="40,68 48,84 56,68" fill="#facc15" />
          <polygon points="34,64 20,76 34,50" fill="#fb7185" />
          <polygon points="62,64 76,76 62,50" fill="#fb7185" />
          <path d="M48,14 Q68,36 62,68 L34,68 Q28,36 48,14 Z" fill="#e2e8f0" stroke="#38bdf8" strokeWidth="2.5" />
          <circle cx="48" cy="42" r="9" fill="#38bdf8" stroke="#ffffff" strokeWidth="2" />
        </g>
      )}
      {id === 'perro' && (
        <g>
          <ellipse cx="22" cy="46" rx="9" ry="18" fill="#92400e" />
          <ellipse cx="74" cy="46" rx="9" ry="18" fill="#92400e" />
          <circle cx="48" cy="48" r="24" fill="#d97706" />
          <ellipse cx="48" cy="58" rx="14" ry="10" fill="#fef3c7" />
          <circle cx="39" cy="43" r="3.4" fill="#0f172a" />
          <circle cx="57" cy="43" r="3.4" fill="#0f172a" />
          <ellipse cx="48" cy="54" rx="4.5" ry="3" fill="#0f172a" />
        </g>
      )}
      {id === 'estrella' && (
        <g>
          <path
            d="M48,14 L57,36 L81,38 L63,54 L68,78 L48,65 L28,78 L33,54 L15,38 L39,36 Z"
            fill="#facc15"
            stroke="#fef9c3"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </g>
      )}
      {id === 'arbol' && (
        <g>
          <rect x="42" y="54" width="12" height="28" rx="3" fill="#92400e" />
          <circle cx="48" cy="38" r="22" fill="#22c55e" />
          <circle cx="34" cy="44" r="14" fill="#16a34a" />
          <circle cx="62" cy="44" r="14" fill="#16a34a" />
          <circle cx="44" cy="34" r="3.5" fill="#fb7185" />
          <circle cx="56" cy="42" r="3.5" fill="#fb7185" />
        </g>
      )}
      {id === 'nina_leer' && (
        <g>
          <circle cx="48" cy="34" r="15" fill="#fed7aa" />
          <path d="M32,32 Q48,12 64,32 Z" fill="#a78bfa" />
          <rect x="24" y="52" width="48" height="28" rx="6" fill="#34d399" stroke="#d1fae5" strokeWidth="2" />
          <line x1="48" y1="52" x2="48" y2="80" stroke="#065f46" strokeWidth="3" />
          <circle cx="43" cy="35" r="2" fill="#0f172a" />
          <circle cx="53" cy="35" r="2" fill="#0f172a" />
        </g>
      )}
      {id === 'nino_agua' && (
        <g>
          <path d="M48,16 Q72,46 72,62 A24,24 0 1,1 24,62 Q24,46 48,16 Z" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="2.5" />
          <path d="M38,54 Q48,66 58,54" stroke="#ffffff" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.7" />
        </g>
      )}
      {id === 'nave_marte' && (
        <g>
          <circle cx="68" cy="60" r="20" fill="#ea580c" stroke="#fdba74" strokeWidth="2" />
          <path d="M22,56 L42,24 L54,36 L34,68 Z" fill="#e2e8f0" stroke="#22d3ee" strokeWidth="2" />
          <polygon points="22,56 12,72 32,68" fill="#facc15" />
        </g>
      )}
      {id === 'gato_dormido' && (
        <g>
          <ellipse cx="48" cy="60" rx="26" ry="18" fill="#a78bfa" />
          <path d="M36,56 Q41,60 46,56 M52,56 Q57,60 62,56" stroke="#0f172a" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <text x="64" y="34" fontSize="14" fontWeight="700" fill="#fde047">Z</text>
          <text x="74" y="24" fontSize="10" fontWeight="700" fill="#fef08a">z</text>
        </g>
      )}
      {id === 'nino_plantar' && (
        <g>
          <rect x="20" y="68" width="56" height="12" rx="4" fill="#92400e" />
          <path d="M48,68 L48,40" stroke="#4ade80" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="36" cy="42" rx="12" ry="7" fill="#22c55e" transform="rotate(-25 36 42)" />
          <ellipse cx="60" cy="36" rx="12" ry="7" fill="#4ade80" transform="rotate(25 60 36)" />
        </g>
      )}
    </svg>
  );
};
