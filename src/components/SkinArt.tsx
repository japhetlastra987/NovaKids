import React, { useId } from 'react';
import { SpaceSkinDef } from '../lib/skinsCatalog';

/**
 * Unique SVG artwork for each of the 30 Hangar skins (traje, casco, nave, mascota),
 * rendered with distinct silhouettes, crests, visors, wings, and rarity glows.
 */
export const SpaceSkinSVG: React.FC<{
  skin: SpaceSkinDef;
  size?: number;
  className?: string;
}> = ({ skin, size = 84, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const { primary, secondary, accent, kind, rarity, id } = skin;
  const isLegend = rarity === 'legendario';
  const isEpic = rarity === 'epico';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label={skin.name}
    >
      <defs>
        <radialGradient id={`sg-${uid}`} cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor={primary} stopOpacity={isLegend ? '0.45' : isEpic ? '0.32' : '0.22'} />
          <stop offset="100%" stopColor={secondary} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`sl-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.95" />
          <stop offset="50%" stopColor={primary} />
          <stop offset="100%" stopColor={secondary} />
        </linearGradient>
      </defs>

      <circle cx="50" cy="50" r="46" fill={`url(#sg-${uid})`} />

      {isLegend && (
        <circle
          cx="50"
          cy="50"
          r="41"
          fill="none"
          stroke={accent}
          strokeWidth="1.6"
          strokeDasharray="6 5"
          opacity="0.7"
        />
      )}

      {/* === TRAJE === */}
      {kind === 'traje' && (
        <g>
          {/* Cape / wings for epic or legendary suits */}
          {(isEpic || isLegend || id.includes('guardian') || id.includes('comandante')) && (
            <path
              d="M22,42 L10,78 L34,68 M78,42 L90,78 L66,68"
              fill={primary}
              stroke={accent}
              strokeWidth="1.8"
              strokeLinejoin="round"
              opacity="0.88"
            />
          )}
          {/* Shoulders & torso */}
          <rect x="27" y="47" width="46" height="36" rx="14" fill={`url(#sl-${uid})`} stroke={accent} strokeWidth="2.2" />
          {/* Chest emblem */}
          {id.includes('galaxia') || id.includes('sonoro') ? (
            <path d="M50,53 L53,61 L61,62 L55,67 L57,75 L50,70 L43,75 L45,67 L39,62 L47,61 Z" fill={accent} />
          ) : id.includes('caballero') || id.includes('comandante') ? (
            <path d="M50,54 L60,59 L58,72 L50,77 L42,72 L40,59 Z" fill={secondary} stroke={accent} strokeWidth="1.8" />
          ) : (
            <circle cx="50" cy="64" r="7.5" fill={secondary} stroke={accent} strokeWidth="1.8" />
          )}
          {/* Helmet */}
          <circle cx="50" cy="31" r="19" fill={`url(#sl-${uid})`} stroke={accent} strokeWidth="2.2" />
          {id.includes('zorro') && (
            <>
              <polygon points="34,20 31,6 45,15" fill={primary} stroke={accent} strokeWidth="1.4" />
              <polygon points="66,20 69,6 55,15" fill={primary} stroke={accent} strokeWidth="1.4" />
            </>
          )}
          {id.includes('coral') && (
            <>
              <polygon points="34,21 36,9 46,16" fill={primary} stroke={accent} strokeWidth="1.4" />
              <polygon points="66,21 64,9 54,16" fill={primary} stroke={accent} strokeWidth="1.4" />
            </>
          )}
          {id.includes('botanico') && (
            <path d="M46,13 L50,5 L54,13 M40,16 L43,9 L48,14" fill={accent} stroke={primary} strokeWidth="1" />
          )}
          {/* Visor */}
          <ellipse cx="50" cy="32" rx="13" ry="10.5" fill="#07102a" stroke={accent} strokeWidth="1.5" />
          <path d="M41,28 Q47,23 55,27" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
          {isLegend && (
            <ellipse cx="50" cy="10" rx="13" ry="3.2" fill="none" stroke="#fde047" strokeWidth="2.2" />
          )}
        </g>
      )}

      {/* === CASCO === */}
      {kind === 'casco' && (
        <g>
          {id.includes('radar') && (
            <g>
              <line x1="50" y1="18" x2="50" y2="8" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="50" cy="7" r="4" fill={accent} />
            </g>
          )}
          {id.includes('corona') || id.includes('titan') ? (
            <polygon points="31,26 36,11 50,20 64,11 69,26" fill={accent} stroke="#fffbeb" strokeWidth="1.5" />
          ) : null}
          {id.includes('aurora') && (
            <ellipse cx="50" cy="17" rx="18" ry="4.5" fill="none" stroke={accent} strokeWidth="2.8" />
          )}
          {id.includes('samurai') && (
            <path d="M28,36 L14,20 L34,26 M72,36 L86,20 L66,26" fill={accent} stroke={primary} strokeWidth="1.4" />
          )}

          {id.includes('prisma') ? (
            <rect x="22" y="22" width="56" height="54" rx="12" fill={`url(#sl-${uid})`} stroke={accent} strokeWidth="2.6" />
          ) : (
            <path
              d="M20,52 Q20,18 50,18 Q80,18 80,52 Q80,82 50,82 Q20,82 20,52 Z"
              fill={`url(#sl-${uid})`}
              stroke={accent}
              strokeWidth="2.4"
            />
          )}
          {/* Ear pods */}
          <rect x="13" y="42" width="9" height="20" rx="4" fill={secondary} stroke={accent} strokeWidth="1.6" />
          <rect x="78" y="42" width="9" height="20" rx="4" fill={secondary} stroke={accent} strokeWidth="1.6" />
          {/* Visor */}
          <rect x="28" y="34" width="44" height="28" rx="13" fill="#060c1f" stroke={accent} strokeWidth="1.8" />
          <path d="M35,42 Q47,36 60,42" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.6" />
          <circle cx="42" cy="50" r="3" fill={accent} />
          <circle cx="58" cy="50" r="3" fill={accent} />
        </g>
      )}

      {/* === NAVE === */}
      {kind === 'nave' && (
        <g transform="rotate(-28 50 50)">
          {/* Flame */}
          <polygon points="38,76 50,98 62,76" fill={isLegend ? '#fde047' : accent} opacity="0.92" />
          <polygon points="44,76 50,90 56,76" fill="#ffffff" opacity="0.8" />
          {/* Wings */}
          {id.includes('aurora') || id.includes('tempestad') || id.includes('alba') ? (
            <>
              <rect x="12" y="46" width="20" height="26" rx="4" fill={secondary} stroke={accent} strokeWidth="2" />
              <rect x="68" y="46" width="20" height="26" rx="4" fill={secondary} stroke={accent} strokeWidth="2" />
            </>
          ) : id.includes('delta') || id.includes('nebulosa') || id.includes('arca') ? (
            <>
              <polygon points="32,46 10,74 36,72" fill={primary} stroke={accent} strokeWidth="1.8" />
              <polygon points="68,46 90,74 64,72" fill={primary} stroke={accent} strokeWidth="1.8" />
            </>
          ) : (
            <>
              <polygon points="34,50 18,72 36,68" fill={primary} stroke={accent} strokeWidth="1.6" />
              <polygon points="66,50 82,72 64,68" fill={primary} stroke={accent} strokeWidth="1.6" />
            </>
          )}
          {/* Fuselage */}
          <path
            d="M50,12 Q68,36 66,76 L34,76 Q32,36 50,12 Z"
            fill={`url(#sl-${uid})`}
            stroke={accent}
            strokeWidth="2.2"
          />
          {/* Cockpit window */}
          <ellipse cx="50" cy="44" rx="9" ry="12" fill="#07102a" stroke={accent} strokeWidth="1.8" />
          <ellipse cx="47" cy="40" rx="3" ry="5" fill="#ffffff" opacity="0.45" />
        </g>
      )}

      {/* === MASCOTA === */}
      {kind === 'mascota' && (
        <g>
          {id.includes('chispa') && (
            <>
              <path
                d="M50,14 L59,37 L84,39 L65,55 L71,79 L50,66 L29,79 L35,55 L16,39 L41,37 Z"
                fill={`url(#sl-${uid})`}
                stroke={accent}
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <circle cx="43" cy="48" r="3" fill="#0f172a" />
              <circle cx="57" cy="48" r="3" fill="#0f172a" />
              <path d="M44,56 Q50,61 56,56" stroke="#0f172a" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            </>
          )}
          {id.includes('dron') && (
            <>
              <line x1="20" y1="30" x2="80" y2="30" stroke={accent} strokeWidth="4" strokeLinecap="round" />
              <circle cx="24" cy="30" r="6" fill={primary} opacity="0.7" />
              <circle cx="76" cy="30" r="6" fill={primary} opacity="0.7" />
              <line x1="50" y1="30" x2="50" y2="40" stroke={accent} strokeWidth="3" />
              <circle cx="50" cy="56" r="21" fill={secondary} stroke={primary} strokeWidth="3.2" />
              <circle cx="50" cy="56" r="9" fill={accent} />
              <circle cx="47" cy="53" r="3" fill="#ffffff" />
            </>
          )}
          {id.includes('cometa') && (
            <>
              <path d="M22,78 Q38,52 62,36 L70,48 Q48,72 22,78 Z" fill={secondary} opacity="0.88" />
              <circle cx="64" cy="38" r="18" fill={`url(#sl-${uid})`} stroke={accent} strokeWidth="2.4" />
              <circle cx="58" cy="36" r="2.6" fill="#0f172a" />
              <circle cx="69" cy="36" r="2.6" fill="#0f172a" />
              <path d="M59,43 Q63,47 68,43" stroke="#0f172a" strokeWidth="2" fill="none" strokeLinecap="round" />
            </>
          )}
          {(id.includes('dragon') || id.includes('fenix')) && (
            <>
              <path
                d="M32,48 Q8,22 18,62 Q28,56 36,58 M68,48 Q92,22 82,62 Q72,56 64,58"
                fill={id.includes('fenix') ? '#facc15' : secondary}
                stroke={accent}
                strokeWidth="2"
              />
              <circle cx="50" cy="50" r="20" fill={`url(#sl-${uid})`} stroke={accent} strokeWidth="2.4" />
              <polygon points="39,34 33,18 47,30" fill={accent} />
              <polygon points="61,34 67,18 53,30" fill={accent} />
              <circle cx="42" cy="48" r="3.4" fill="#fef08a" />
              <circle cx="58" cy="48" r="3.4" fill="#fef08a" />
              <circle cx="42" cy="48" r="1.6" fill="#0f172a" />
              <circle cx="58" cy="48" r="1.6" fill="#0f172a" />
              <path d="M44,60 Q50,65 56,60" stroke="#fffbeb" strokeWidth="2" fill="none" strokeLinecap="round" />
            </>
          )}
          {id.includes('robotito') && (
            <>
              <line x1="50" y1="24" x2="50" y2="12" stroke={accent} strokeWidth="3" />
              <circle cx="50" cy="11" r="4.5" fill={accent} />
              <rect x="26" y="28" width="48" height="40" rx="12" fill={secondary} stroke={primary} strokeWidth="3" />
              <circle cx="41" cy="48" r="4.5" fill={accent} />
              <circle cx="59" cy="48" r="4.5" fill={accent} />
              <rect x="40" y="57" width="20" height="4" rx="2" fill={primary} />
            </>
          )}
        </g>
      )}
    </svg>
  );
};
