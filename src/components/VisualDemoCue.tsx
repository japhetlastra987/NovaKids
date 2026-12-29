import React from 'react';
import { ChallengeKind } from '../lib/content';

interface VisualDemoCueProps {
  kind: ChallengeKind;
}

/**
 * Short, zero-text animated visual cue so children understand
 * how each game mechanic works just by watching.
 */
export const VisualDemoCue: React.FC<VisualDemoCueProps> = ({ kind }) => {
  if (kind === 'math-fraction-cells') {
    return (
      <div className="flex items-center justify-center gap-2 py-1" aria-hidden="true">
        <svg viewBox="0 0 140 36" className="w-36 h-9">
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={8 + i * 32}
              y="6"
              width="26"
              height="24"
              rx="6"
              fill={i < 2 ? '#34d399' : '#1e293b'}
              stroke={i < 2 ? '#a7f3d0' : '#475569'}
              strokeWidth="2"
            >
              {i < 2 && (
                <animate
                  attributeName="opacity"
                  values="0.35;1;0.35"
                  dur="1.6s"
                  begin={`${i * 0.4}s`}
                  repeatCount="indefinite"
                />
              )}
            </rect>
          ))}
        </svg>
      </div>
    );
  }

  if (kind === 'math-count-crystals' || kind === 'math-subtract') {
    const isSub = kind === 'math-subtract';
    return (
      <div className="flex items-center justify-center py-1" aria-hidden="true">
        <svg viewBox="0 0 120 32" className="w-32 h-8">
          {[0, 1, 2, 3].map((i) => (
            <circle
              key={i}
              cx={18 + i * 28}
              cy="16"
              r="9"
              fill={isSub && i >= 2 ? '#fb7185' : '#22d3ee'}
            >
              <animate
                attributeName="opacity"
                values={isSub && i >= 2 ? '0.9;0.2;0.9' : '0.4;1;0.4'}
                dur="1.8s"
                begin={`${i * 0.28}s`}
                repeatCount="indefinite"
              />
            </circle>
          ))}
        </svg>
      </div>
    );
  }

  if (kind === 'read-missing-letters' || kind === 'read-syllable') {
    return (
      <div className="flex items-center justify-center py-1" aria-hidden="true">
        <svg viewBox="0 0 120 34" className="w-32 h-8">
          {['A', '_', 'A'].map((ch, i) => (
            <g key={i}>
              <rect
                x={16 + i * 32}
                y="4"
                width="24"
                height="26"
                rx="6"
                fill={ch === '_' ? '#fde04725' : '#1e293b'}
                stroke={ch === '_' ? '#fde047' : '#475569'}
                strokeWidth="2"
              />
              <text
                x={28 + i * 32}
                y="22"
                textAnchor="middle"
                fontSize="13"
                fontWeight="800"
                fill={ch === '_' ? '#fde047' : '#e2e8f0'}
              >
                {ch}
              </text>
            </g>
          ))}
        </svg>
      </div>
    );
  }

  if (kind === 'time-sequence') {
    return (
      <div className="flex items-center justify-center py-1" aria-hidden="true">
        <svg viewBox="0 0 128 28" className="w-32 h-7">
          {[1, 2, 3].map((n, i) => (
            <g key={n}>
              <circle cx={22 + i * 42} cy="14" r="10" fill="#a78bfa" opacity="0.28" stroke="#c4b5fd" strokeWidth="1.8">
                <animate attributeName="opacity" values="0.25;0.95;0.25" dur="2.1s" begin={`${i * 0.5}s`} repeatCount="indefinite" />
              </circle>
              <text x={22 + i * 42} y="18" textAnchor="middle" fontSize="11" fontWeight="800" fill="#f5f3ff">{n}</text>
              {i < 2 && <path d={`M${36 + i * 42},14 L${49 + i * 42},14`} stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />}
            </g>
          ))}
        </svg>
      </div>
    );
  }

  return null;
};
