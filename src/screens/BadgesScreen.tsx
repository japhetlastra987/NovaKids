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

const BLOSSOM_SPOTS = [
  { x: 110, y: 120, color: '#facc15' },
  { x: 210, y: 115, color: '#34d399' },
  { x: 160, y: 78, color: '#22d3ee' },
  { x: 86, y: 92, color: '#fb7185' },
  { x: 234, y: 90, color: '#a78bfa' },
  { x: 132, y: 60, color: '#fde047' },
  { x: 190, y: 58, color: '#60a5fa' },
  { x: 160, y: 112, color: '#f472b6' },
  { x: 116, y: 146, color: '#fb923c' },
  { x: 204, y: 142, color: '#34d399' },
  { x: 160, y: 38, color: '#fef08a' },
  { x: 100, y: 64, color: '#38bdf8' },
];

export const BadgesScreen: React.FC<BadgesScreenProps> = ({ profile }) => {
  const unlockedSet = new Set(profile.unlockedBadges);
  const earnedCount = BADGE_DEFS.filter((b) => unlockedSet.has(b.id) || b.check(profile)).length;

  const blooms = Math.min(
    BLOSSOM_SPOTS.length,
    Math.max(
      1,
      (profile.perseveranceCount || 0) +
        (profile.ideasCreated || 0) +
        (profile.calmSessions || 0) +
        Math.floor((profile.synergyPoints || 0) / 5) +
        (profile.missionsCompleted || 0)
    )
  );

  const recentLogs = [...(profile.discoveryNodes || [])].reverse().slice(0, 6);

  return (
    <main className="relative z-10 mx-auto max-w-5xl px-4 pt-5 pb-24 space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Árbol de Descubrimientos
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Tu árbol cósmico florece cada vez que pruebas algo nuevo, respiras en calma o vuelves a intentarlo.
          </p>
        </div>
        <div className="text-sm font-semibold text-emerald-300 tabular-nums">
          {blooms} / {BLOSSOM_SPOTS.length} flores encendidas
        </div>
      </header>

      {/* Cosmic Discovery Tree SVG */}
      <section className="rounded-3xl border border-slate-800 bg-[#0d1735]/90 p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-6 rounded-2xl bg-[#081128] border border-slate-800/80 p-3">
          <svg
            viewBox="0 0 320 220"
            className="w-full h-auto max-h-[250px] mx-auto select-none"
            role="img"
            aria-label="Árbol cósmico de descubrimientos"
          >
            <defs>
              <radialGradient id="tree-aura" cx="50%" cy="45%" r="50%">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#081128" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="160" cy="100" r="95" fill="url(#tree-aura)" />

            {/* Ground planet arc */}
            <ellipse cx="160" cy="204" rx="115" ry="20" fill="#1e293b" />
            <ellipse cx="160" cy="198" rx="95" ry="12" fill="#0f766e" opacity="0.4" />

            {/* Trunk & Branches */}
            <path
              d="M150 198 Q154 150 158 118 Q162 150 170 198 Z"
              fill="#b45309"
            />
            <path
              d="M158 148 Q128 134 108 118 M160 138 Q190 126 212 112 M158 122 Q158 84 160 44 M158 112 Q122 92 92 88 M162 110 Q198 92 228 86"
              fill="none"
              stroke="#d97706"
              strokeWidth="6"
              strokeLinecap="round"
            />

            {/* Foliage clouds */}
            <circle cx="160" cy="86" r="46" fill="#065f46" opacity="0.55" />
            <circle cx="116" cy="112" r="34" fill="#047857" opacity="0.5" />
            <circle cx="204" cy="108" r="36" fill="#047857" opacity="0.5" />

            {/* Blossoms unlocked by effort, ideas, calm & synergy */}
            {BLOSSOM_SPOTS.map((spot, idx) => {
              const lit = idx < blooms;
              return (
                <g key={idx}>
                  {lit && <circle cx={spot.x} cy={spot.y} r="13" fill={spot.color} opacity="0.24" />}
                  <circle
                    cx={spot.x}
                    cy={spot.y}
                    r={lit ? 7.5 : 4.5}
                    fill={lit ? spot.color : '#334155'}
                    stroke={lit ? '#ffffff' : '#475569'}
                    strokeWidth={lit ? 1.5 : 1}
                  />
                </g>
              );
            })}
          </svg>
        </div>

        <div className="md:col-span-6 space-y-4">
          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="rounded-2xl bg-[#081128] border border-slate-800 p-3.5">
              <div className="font-display text-2xl font-bold text-emerald-300 tabular-nums">
                {profile.perseveranceCount || 0}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">Perseverancia</div>
            </div>
            <div className="rounded-2xl bg-[#081128] border border-slate-800 p-3.5">
              <div className="font-display text-2xl font-bold text-rose-300 tabular-nums">
                {profile.synergyPoints || 0}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">Puntos de Sinergia</div>
            </div>
            <div className="rounded-2xl bg-[#081128] border border-slate-800 p-3.5">
              <div className="font-display text-2xl font-bold text-amber-300 tabular-nums">
                {profile.ideasCreated || 0}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">Ideas creadas</div>
            </div>
            <div className="rounded-2xl bg-[#081128] border border-slate-800 p-3.5">
              <div className="font-display text-2xl font-bold text-sky-300 tabular-nums">
                {profile.calmSessions || 0}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">Pausas de calma</div>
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
