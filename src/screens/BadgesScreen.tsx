import React from 'react';
import {
  BookOpen,
  Flame,
  Heart,
  Lock,
  Rocket,
  Shield,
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

export const BadgesScreen: React.FC<BadgesScreenProps> = ({ profile }) => {
  const unlockedSet = new Set(profile.unlockedBadges);
  const earnedCount = BADGE_DEFS.filter((b) => unlockedSet.has(b.id) || b.check(profile)).length;

  return (
    <main className="relative z-10 mx-auto max-w-5xl px-4 pt-5 pb-24">
      <header className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Álbum de insignias
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Colecciona medallas por tus rachas diarias y tu avance en cada galaxia.
          </p>
        </div>
        <div className="text-sm font-semibold text-amber-300 tabular-nums">
          {earnedCount} de {BADGE_DEFS.length} desbloqueadas
        </div>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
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
                    ? {
                        backgroundColor: `${b.color}20`,
                        borderColor: `${b.color}66`,
                      }
                    : {
                        backgroundColor: '#0f172a',
                        borderColor: '#1e293b',
                      }
                }
              >
                {unlocked ? (
                  <Icon className="w-6 h-6" style={{ color: b.color }} />
                ) : (
                  <Lock className="w-5 h-5 text-slate-500" />
                )}
              </div>

              <div className="min-w-0">
                <div className="text-[11px] font-medium text-slate-400 capitalize">
                  {b.category === 'racha' ? 'Racha diaria' : b.category === 'maestria' ? 'Maestría' : 'Hazaña'}
                  {unlocked ? ' · Lograda' : ''}
                </div>
                <h2 className="font-display text-base font-semibold text-white mt-0.5">
                  {b.title}
                </h2>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">{b.desc}</p>
              </div>
            </article>
          );
        })}
      </section>

      <section className="mt-6 rounded-3xl border border-slate-800 bg-[#0d1735]/85 p-5 grid grid-cols-3 gap-4 text-center">
        <div>
          <div className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
            {profile.missionsCompleted || 0}
          </div>
          <div className="text-xs text-slate-400 mt-0.5">Misiones</div>
        </div>
        <div>
          <div className="font-display text-2xl sm:text-3xl font-bold text-emerald-300 tabular-nums">
            {profile.bestStreak || 1}d
          </div>
          <div className="text-xs text-slate-400 mt-0.5">Mejor racha</div>
        </div>
        <div>
          <div className="font-display text-2xl sm:text-3xl font-bold text-amber-300 tabular-nums">
            {profile.goldenRuns || 0}
          </div>
          <div className="text-xs text-slate-400 mt-0.5">Rachas doradas</div>
        </div>
      </section>
    </main>
  );
};
