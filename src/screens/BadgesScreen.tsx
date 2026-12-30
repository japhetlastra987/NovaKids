import React from 'react';
import {
  BookOpen,
  Flame,
  Heart,
  Lock,
  Mic,
  Rocket,
  Shield,
  Sparkles,
  Star,
  Trophy,
  Zap,
} from 'lucide-react';
import { BADGE_DEFS, BadgeDef, Profile } from '../types';
import { getZdpSummary } from '../lib/pedagogyEngine';
import { AvatarSVG } from '../components/VectorArt';
import { VISUAL_ASSETS } from '../lib/visualAssets';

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

  const flowersCount = Math.min(10, profile.gritScore || 0);

  const zdp = getZdpSummary(profile);
  const recentLogs = [...(profile.discoveryNodes || [])].reverse().slice(0, 4);
  const totalLeaves = (profile.curiosityCount || 0) + (profile.ideasCreated || 0);
  const treeLevel =
    flowersCount >= 8 ? 'Árbol Estelar' : flowersCount >= 4 ? 'Árbol en Flor' : 'Brote Cósmico';
  const remainingForNext = Math.max(0, 6 - earnedCount);

  return (
    <main className="relative z-10 mx-auto max-w-6xl px-3 sm:px-4 pt-5 pb-24 space-y-5">
      <header className="text-center space-y-1">
        <h1 className="font-display text-2xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-white to-amber-200 tracking-tight">
          Logros y Crecimiento — Tu Árbol Cósmico
        </h1>
        <p className="text-xs sm:text-sm text-slate-300">
          Celebra cada paso, cada descubrimiento y cada acto de amor
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* LEFT: Árbol de Descubrimientos holographic panel */}
        <section className="lg:col-span-5 holo-panel-gold holo-brackets-gold rounded-3xl p-5 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-xl font-bold text-white">
              Árbol de Descubrimientos
            </h2>
            <span className="text-[11px] font-mono text-amber-200 tabular-nums">
              ZDP: {zdp.flourishing.length} en flor
            </span>
          </div>

          <div className="relative holo-well rounded-2xl p-3 flex flex-col items-center">
            {/* Floating metric callout badges around tree */}
            <div className="absolute right-2.5 top-3 z-10 px-2.5 py-1 rounded-xl bg-emerald-950/85 border border-emerald-400/50 text-[10px] font-semibold text-emerald-200 tabular-nums">
              {totalLeaves} Hojas de Curiosidad
            </div>
            <div className="absolute left-2.5 bottom-12 z-10 px-2.5 py-1 rounded-xl bg-amber-950/85 border border-amber-400/55 text-[10px] font-semibold text-amber-200 tabular-nums">
              {profile.gritScore || 0} Flores de Perseverancia
            </div>
            <div className="absolute right-2.5 bottom-10 z-10 px-2.5 py-1 rounded-xl bg-cyan-950/85 border border-cyan-400/50 text-[10px] font-semibold text-cyan-200 tabular-nums">
              {profile.offlineMissionsDone || 0} Ramas de Servicio
            </div>

            <div className="relative w-full max-w-[300px] aspect-square rounded-2xl overflow-hidden bg-[#060d21] border border-cyan-300/25">
              <img
                src={VISUAL_ASSETS.cosmicTree}
                alt="Árbol cósmico evolutivo de descubrimientos"
                className="w-full h-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060d21]/60 via-transparent to-transparent" />
            </div>
          </div>

          {/* Estrellita message card */}
          <div className="holo-well rounded-2xl p-3.5 border border-cyan-300/30 flex items-center gap-3">
            <div className="shrink-0 flex flex-col items-center">
              <AvatarSVG avatar={profile.avatar} size={52} mood="happy" />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                Estrellita
              </div>
              <p className="text-xs sm:text-sm font-medium text-white leading-snug">
                ¡Cada intento hace florecer tu árbol, {profile.name}!
              </p>
              <div className="text-[11px] text-cyan-200 mt-0.5 tabular-nums">
                Nivel del Árbol: <strong className="text-white">{treeLevel}</strong>
                {remainingForNext > 0 ? ` · Faltan ${remainingForNext} logros` : ''}
              </div>
            </div>
          </div>
        </section>

        {/* RIGHT: Insignias de Misión + Bitácora */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <section className="holo-panel rounded-3xl p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-white">
                Insignias de Misión
              </h2>
              <span className="px-3 py-1 rounded-full holo-pill text-xs font-bold text-amber-300 tabular-nums">
                {earnedCount} / {BADGE_DEFS.length}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {BADGE_DEFS.map((b) => {
                const unlocked = unlockedSet.has(b.id) || b.check(profile);
                const Icon = ICONS[b.icon];
                return (
                  <article
                    key={b.id}
                    className={`rounded-2xl border p-4 flex flex-col gap-2.5 transition ${
                      unlocked
                        ? 'holo-card-btn border-amber-300/45'
                        : 'bg-[#09132b]/70 border-slate-700/60 opacity-65'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-12 rounded-2xl shrink-0 flex items-center justify-center border"
                        style={
                          unlocked
                            ? {
                                backgroundColor: `${b.color}26`,
                                borderColor: `${b.color}88`,
                                boxShadow: `0 0 18px -6px ${b.color}`,
                              }
                            : { backgroundColor: '#0f172a', borderColor: '#334155' }
                        }
                      >
                        {unlocked ? (
                          <Icon className="w-6 h-6" style={{ color: b.color }} />
                        ) : (
                          <Lock className="w-5 h-5 text-slate-400" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-sm font-bold text-white leading-tight">
                          {b.title}
                        </h3>
                        <div className="text-[10px] font-semibold mt-0.5 flex items-center gap-0.5">
                          {[0, 1, 2].map((s) => (
                            <Star
                              key={s}
                              className={`w-3 h-3 ${
                                unlocked
                                  ? 'text-amber-300 fill-amber-300'
                                  : 'text-slate-600'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-slate-300 leading-snug">{b.desc}</p>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="holo-panel-violet rounded-3xl p-5 flex-1 flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-white inline-flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-300" />
                Bitácora de Curiosidad y Gratitud
              </h2>
              <span className="text-xs font-semibold text-violet-200 tabular-nums">
                {profile.synergyPoints || 0} Sinergia
              </span>
            </div>

            {recentLogs.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {recentLogs.map((n) => (
                  <div
                    key={n.id}
                    className="holo-well rounded-2xl p-3.5 border border-cyan-300/20 flex flex-col justify-between gap-1.5"
                  >
                    <div className="text-xs font-semibold text-cyan-200 flex items-center gap-1.5">
                      <Mic className="w-3.5 h-3.5 text-violet-300" />
                      {n.kind === 'effort'
                        ? 'Perseverancia'
                        : n.kind === 'synergy'
                          ? 'Trabajo en equipo'
                          : 'Mi Descubrimiento'}
                    </div>
                    <div className="text-sm font-medium text-white leading-snug">{n.title}</div>
                    <div className="text-[10px] text-slate-400 tabular-nums">{n.date}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="holo-well rounded-2xl p-4 text-center text-xs text-slate-300">
                Tus preguntas curiosas, notas de gratitud y retos de perseverancia aparecerán aquí.
              </div>
            )}

            <div className="grid grid-cols-3 gap-2 pt-1 text-center">
              <div className="holo-well rounded-xl py-2 px-2">
                <div className="font-display text-lg font-bold text-amber-300 tabular-nums">
                  {profile.gritScore || 0}
                </div>
                <div className="text-[10px] text-slate-300">Flores (Grit)</div>
              </div>
              <div className="holo-well rounded-xl py-2 px-2">
                <div className="font-display text-lg font-bold text-emerald-300 tabular-nums">
                  {totalLeaves}
                </div>
                <div className="text-[10px] text-slate-300">Hojas</div>
              </div>
              <div className="holo-well rounded-xl py-2 px-2">
                <div className="font-display text-lg font-bold text-rose-300 tabular-nums">
                  {profile.synergyPoints || 0}
                </div>
                <div className="text-[10px] text-slate-300">Sinergia</div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};
