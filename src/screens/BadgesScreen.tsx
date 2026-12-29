import React from 'react';
import {
  BookOpen,
  Flame,
  Heart,
  Lock,
  Rocket,
  Shield,
  Sparkles,
  Star,
  Trophy,
  Zap,
} from 'lucide-react';
import { BADGE_DEFS, BadgeDef, Profile } from '../types';
import { getZdpSummary } from '../lib/pedagogyEngine';

interface BadgesScreenProps {
  profile: Profile;
}

const ICONS: Record<BadgeDef['icon'], React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  flame: Flame,
  star: Star,
  trophy: Trophy,
  shield: Shield,
  rocket: Rocket,
  book: BookOpen,
  heart: Heart,
  zap: Zap,
};

const BRANCH_PATHS = [
  'M158 156 Q130 144 102 128',
  'M162 146 Q192 134 220 118',
  'M158 122 Q158 84 160 44',
  'M156 116 Q116 92 84 86',
  'M164 114 Q204 92 238 82',
  'M158 92 Q132 70 116 54',
  'M162 90 Q188 68 206 50',
];

const LEAF_SPOTS = [
  { x: 102, y: 124 }, { x: 120, y: 112 }, { x: 138, y: 98 },
  { x: 218, y: 114 }, { x: 196, y: 102 }, { x: 178, y: 90 },
  { x: 88, y: 84 }, { x: 112, y: 66 }, { x: 134, y: 56 },
  { x: 234, y: 80 }, { x: 204, y: 62 }, { x: 182, y: 52 },
];

const FLOWER_SPOTS = [
  { x: 110, y: 120, color: '#facc15' },
  { x: 210, y: 115, color: '#fb7185' },
  { x: 160, y: 78, color: '#fde047' },
  { x: 86, y: 92, color: '#f472b6' },
  { x: 234, y: 90, color: '#a78bfa' },
  { x: 132, y: 60, color: '#fb923c' },
  { x: 190, y: 58, color: '#facc15' },
  { x: 160, y: 112, color: '#fb7185' },
  { x: 160, y: 38, color: '#fef08a' },
  { x: 120, y: 140, color: '#f472b6' },
];

export const BadgesScreen: React.FC<BadgesScreenProps> = ({ profile }) => {
  const unlockedSet = new Set(profile.unlockedBadges);
  const earnedCount = BADGE_DEFS.filter((b) => unlockedSet.has(b.id) || b.check(profile)).length;

  const branchesCount = Math.min(BRANCH_PATHS.length, 3 + (profile.offlineMissionsDone || 0));
  const leavesCount = Math.min(
    LEAF_SPOTS.length,
    Math.max(1, (profile.curiosityCount || 0) + (profile.ideasCreated || 0))
  );
  const flowersCount = Math.min(
    FLOWER_SPOTS.length,
    profile.gritScore || 0
  );

  const zdp = getZdpSummary(profile);
  const recentLogs = [...(profile.discoveryNodes || [])].reverse().slice(0, 6);

  return (
    <main className="relative z-10 mx-auto max-w-5xl px-4 pt-5 pb-24 space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Árbol Cósmico de Descubrimientos
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Crece hojas por tu curiosidad, flores cuando te equivocas y vuelves a intentarlo, y ramas por tus retos reales fuera de pantalla.
          </p>
        </div>
        <div className="text-xs font-semibold text-amber-300 tabular-nums shrink-0">
          Índice Grit: {profile.gritScore || 0} flores
        </div>
      </header>

      {/* Evolving Cosmic Discovery Tree SVG */}
      <section className="rounded-3xl border border-slate-800 bg-[#0d1735]/90 p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-6 rounded-2xl bg-[#081128] border border-slate-800/80 p-3">
          <svg
            viewBox="0 0 320 220"
            className="w-full h-auto max-h-[260px] mx-auto select-none"
            role="img"
            aria-label="Árbol cósmico evolutivo"
          >
            <defs>
              <radialGradient id="tree-aura" cx="50%" cy="45%" r="50%">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#081128" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="160" cy="100" r="95" fill="url(#tree-aura)" />

            {/* Ground planet arc */}
            <ellipse cx="160" cy="204" rx="115" ry="20" fill="#1e293b" />
            <ellipse cx="160" cy="198" rx="95" ry="12" fill="#0f766e" opacity="0.45" />

            {/* Trunk */}
            <path d="M148 198 Q154 152 158 118 Q162 152 172 198 Z" fill="#b45309" />

            {/* Branches (offline real-world challenges) */}
            {BRANCH_PATHS.map((d, i) => (
              <path
                key={i}
                d={d}
                fill="none"
                stroke={i < branchesCount ? '#d97706' : '#334155'}
                strokeWidth={i < branchesCount ? 6 : 2.5}
                strokeLinecap="round"
                opacity={i < branchesCount ? 1 : 0.4}
              />
            ))}

            {/* Foliage shadow */}
            <circle cx="160" cy="86" r="44" fill="#064e3b" opacity="0.4" />
            <circle cx="116" cy="112" r="32" fill="#064e3b" opacity="0.35" />
            <circle cx="204" cy="108" r="34" fill="#064e3b" opacity="0.35" />

            {/* Leaves (curiosity & ideas) */}
            {LEAF_SPOTS.map((pt, i) => (
              <ellipse
                key={`leaf-${i}`}
                cx={pt.x}
                cy={pt.y}
                rx="10"
                ry="6"
                transform={`rotate(${(i % 2 === 0 ? -25 : 25)} ${pt.x} ${pt.y})`}
                fill={i < leavesCount ? '#34d399' : '#1e293b'}
                opacity={i < leavesCount ? 0.92 : 0.35}
              />
            ))}

            {/* Flowers (gritScore — perseverance after mistakes!) */}
            {FLOWER_SPOTS.map((spot, idx) => {
              const lit = idx < flowersCount;
              return (
                <g key={`flower-${idx}`}>
                  {lit && <circle cx={spot.x} cy={spot.y} r="13" fill={spot.color} opacity="0.25" />}
                  {lit ? (
                    <>
                      <circle cx={spot.x - 4} cy={spot.y - 3} r="3.5" fill={spot.color} />
                      <circle cx={spot.x + 4} cy={spot.y - 3} r="3.5" fill={spot.color} />
                      <circle cx={spot.x - 4} cy={spot.y + 3} r="3.5" fill={spot.color} />
                      <circle cx={spot.x + 4} cy={spot.y + 3} r="3.5" fill={spot.color} />
                      <circle cx={spot.x} cy={spot.y} r="3.2" fill="#ffffff" />
                    </>
                  ) : (
                    <circle cx={spot.x} cy={spot.y} r="3" fill="#475569" opacity="0.5" />
                  )}
                </g>
              );
            })}
          </svg>

          <div className="mt-2 flex flex-wrap justify-center gap-3 text-[11px] text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              Hojas: curiosidad ({leavesCount})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-300" />
              Flores: perseverancia ({flowersCount})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-600" />
              Ramas: retos reales ({profile.offlineMissionsDone || 0})
            </span>
          </div>
        </div>

        <div className="md:col-span-6 space-y-4">
          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="rounded-2xl bg-[#081128] border border-slate-800 p-3.5">
              <div className="font-display text-2xl font-bold text-amber-300 tabular-nums">
                {profile.gritScore || 0}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">Flores (Grit)</div>
            </div>
            <div className="rounded-2xl bg-[#081128] border border-slate-800 p-3.5">
              <div className="font-display text-2xl font-bold text-emerald-300 tabular-nums">
                {(profile.curiosityCount || 0) + (profile.ideasCreated || 0)}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">Hojas (Curiosidad)</div>
            </div>
            <div className="rounded-2xl bg-[#081128] border border-slate-800 p-3.5">
              <div className="font-display text-2xl font-bold text-rose-300 tabular-nums">
                {profile.synergyPoints || 0}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">Sinergia</div>
            </div>
            <div className="rounded-2xl bg-[#081128] border border-slate-800 p-3.5">
              <div className="font-display text-2xl font-bold text-sky-300 tabular-nums">
                {zdp.flourishing.length}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">ZDP en flor</div>
            </div>
          </div>

          {recentLogs.length > 0 && (
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                Bitácora reciente
              </div>
              <ul className="space-y-1 text-xs text-slate-300">
                {recentLogs.map((n) => (
                  <li
                    key={n.id}
                    className="rounded-xl bg-[#081128]/80 border border-slate-800/80 px-3 py-2 flex items-center justify-between gap-2"
                  >
                    <span className="truncate">{n.title}</span>
                    <span className="text-[10px] text-slate-500 tabular-nums shrink-0">{n.date}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Medals */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h2 className="font-display text-lg font-bold text-white">
            Medallas al esfuerzo y logros
          </h2>
          <span className="text-xs font-semibold text-amber-300 tabular-nums">
            {earnedCount} / {BADGE_DEFS.length}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {BADGE_DEFS.map((b) => {
            const unlocked = unlockedSet.has(b.id) || b.check(profile);
            const Icon = ICONS[b.icon];
            return (
              <article
                key={b.id}
                className={`rounded-3xl border p-5 flex items-start gap-4 transition ${
                  unlocked
                    ? 'border-slate-700 bg-[#101d42]/90'
                    : 'border-slate-800/80 bg-[#0b132b]/70 opacity-65'
                }`}
              >
                <div
                  className="w-12 h-12 rounded-2xl shrink-0 flex items-center justify-center border"
                  style={
                    unlocked
                      ? { backgroundColor: `${b.color}20`, borderColor: `${b.color}66` }
                      : { backgroundColor: '#0f172a', borderColor: '#1e293b' }
                  }
                >
                  {unlocked ? (
                    <Icon className="w-6 h-6" style={{ color: b.color }} />
                  ) : (
                    <Lock className="w-5 h-5 text-slate-500" />
                  )}
                </div>

                <div className="min-w-0">
                  <div className="text-[11px] font-medium text-slate-400">
                    {b.category === 'racha' ? 'Racha diaria' : b.category === 'maestria' ? 'Maestría' : 'Esfuerzo'}
                    {unlocked ? ' · Lograda' : ''}
                  </div>
                  <h3 className="font-display text-base font-semibold text-white mt-0.5">
                    {b.title}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">{b.desc}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
};
