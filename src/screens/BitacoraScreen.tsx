import React, { useState } from 'react';
import {
  ArrowLeft,
  BookMarked,
  CheckCircle2,
  Lock,
  Music,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { GALAXY_META, GALAXY_ORDER, PLANET_CATALOG, Profile } from '../types';
import {
  KNOWLEDGE_CARDS,
  KnowledgeCategory,
  isKnowledgeCardUnlocked,
} from '../lib/knowledgeCatalog';
import { speakText } from '../lib/speech';
import { sfxTap } from '../lib/audio';

interface BitacoraScreenProps {
  profile: Profile;
  onBack: () => void;
}

const CAT_META: Record<
  KnowledgeCategory,
  { label: string; color: string; icon: React.FC<{ className?: string; style?: React.CSSProperties }> }
> = {
  science: { label: 'Universo y Ciencia', color: '#38bdf8', icon: Sparkles },
  bible: { label: 'Personajes Bíblicos', color: '#facc15', icon: BookMarked },
  music: { label: 'Teoría Musical', color: '#f472b6', icon: Music },
};

export const BitacoraScreen: React.FC<BitacoraScreenProps> = ({ profile, onBack }) => {
  const [filter, setFilter] = useState<'all' | KnowledgeCategory>('all');

  const unlockedCount = KNOWLEDGE_CARDS.filter((c) => isKnowledgeCardUnlocked(c, profile)).length;
  const visible =
    filter === 'all' ? KNOWLEDGE_CARDS : KNOWLEDGE_CARDS.filter((c) => c.category === filter);

  return (
    <main className="relative z-10 mx-auto max-w-5xl px-3 sm:px-4 pt-4 pb-24 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-slate-300 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" /> Volver a la Cabina
        </button>
        <span className="text-xs font-mono font-bold text-amber-300 tabular-nums">
          {unlockedCount} / {KNOWLEDGE_CARDS.length} tarjetas descubiertas
        </span>
      </div>

      <section className="holo-panel holo-brackets rounded-3xl p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Bitácora Galáctica
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
              Tu álbum coleccionable de ciencia real, personajes bíblicos y música. Toca cualquier tarjeta descubierta para escucharla.
            </p>
          </div>
          <div className="w-full sm:w-48 space-y-1">
            <div className="flex justify-between text-[11px] font-bold text-cyan-200 tabular-nums">
              <span>Álbum completado</span>
              <span>{Math.round((unlockedCount / KNOWLEDGE_CARDS.length) * 100)}%</span>
            </div>
            <div className="h-2 rounded-full bg-slate-950 overflow-hidden border border-cyan-300/20">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${Math.max(6, (unlockedCount / KNOWLEDGE_CARDS.length) * 100)}%`,
                  background: 'linear-gradient(90deg, #38bdf8, #facc15, #f472b6)',
                }}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {(['all', 'science', 'bible', 'music'] as const).map((key) => {
            const active = filter === key;
            const label = key === 'all' ? `Todas (${KNOWLEDGE_CARDS.length})` : CAT_META[key].label;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  sfxTap();
                  setFilter(key);
                }}
                className={`min-h-[40px] px-3.5 rounded-xl border text-xs font-bold transition ${
                  active
                    ? 'border-cyan-300 bg-cyan-400/22 text-white'
                    : 'border-sky-300/20 bg-[#08132e]/80 text-slate-300 hover:border-cyan-300/45'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {visible.map((card) => {
            const unlocked = isKnowledgeCardUnlocked(card, profile);
            const meta = CAT_META[card.category];
            const Icon = meta.icon;
            return (
              <article
                key={card.id}
                className={`rounded-2xl border p-4 flex flex-col gap-2.5 transition ${
                  unlocked
                    ? 'bg-[#0b1b3f]/88 border-cyan-300/35'
                    : 'bg-[#070f23]/75 border-slate-800 opacity-80'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: unlocked ? `${card.color}28` : '#1e293b',
                      border: `1px solid ${unlocked ? card.color : '#334155'}`,
                    }}
                  >
                    {unlocked ? (
                      <Icon className="w-5 h-5" style={{ color: card.color }} />
                    ) : (
                      <Lock className="w-4 h-4 text-slate-500" />
                    )}
                  </div>
                  <span
                    className="px-2 py-0.5 rounded-md text-[10px] font-bold border"
                    style={{
                      color: unlocked ? card.color : '#94a3b8',
                      borderColor: unlocked ? `${card.color}66` : '#334155',
                      backgroundColor: unlocked ? `${card.color}18` : 'transparent',
                    }}
                  >
                    {card.virtueOrTag}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-base font-bold text-white leading-tight">
                    {unlocked ? card.title : 'Tarjeta por descubrir'}
                  </h3>
                  <div className="text-[11px] text-slate-300 mt-0.5">
                    {unlocked ? card.subtitle : card.unlockHint}
                  </div>
                </div>

                {unlocked ? (
                  <>
                    <p className="text-xs text-slate-200 leading-relaxed flex-1">{card.fact}</p>
                    <button
                      type="button"
                      onClick={() => {
                        sfxTap();
                        speakText(`${card.title}. ${card.fact}`);
                      }}
                      className="min-h-[38px] px-3 rounded-xl border border-cyan-300/35 bg-cyan-500/15 hover:bg-cyan-500/25 text-xs font-bold text-cyan-100 inline-flex items-center justify-center gap-1.5"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> Escuchar dato
                    </button>
                  </>
                ) : (
                  <div className="mt-auto pt-2 border-t border-slate-800 text-[11px] text-slate-400">
                    Sigue explorando para desbloquearla.
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Visual Sector / Planet Progress Map */}
      <section className="holo-panel rounded-3xl p-5 space-y-3">
        <h2 className="font-display text-lg font-bold text-white">
          Mapa de Progreso por Sectores
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {GALAXY_ORDER.map((g) => {
            const meta = GALAXY_META[g];
            const planets = PLANET_CATALOG[g];
            const avg = Math.round(
              planets.reduce((acc, pl) => acc + (profile.planetProgress[pl.id] || 0), 0) /
                Math.max(1, planets.length)
            );
            return (
              <div key={g} className="holo-well rounded-2xl p-3.5 space-y-2 border border-white/10">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-bold text-white truncate">
                    {meta.shortTitle}
                  </span>
                  <span className="text-xs font-mono font-bold tabular-nums" style={{ color: meta.accent }}>
                    {avg}%
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {planets.map((pl) => {
                    const pct = profile.planetProgress[pl.id] || 0;
                    const done = pct >= 100;
                    return (
                      <div
                        key={pl.id}
                        title={`${pl.name}: ${pct}%`}
                        className={`w-7 h-7 rounded-full border flex items-center justify-center text-[10px] font-bold ${
                          done
                            ? 'border-emerald-300 bg-emerald-500/25 text-emerald-200'
                            : pct > 0
                              ? 'border-amber-300 bg-amber-500/20 text-amber-200'
                              : 'border-slate-700 bg-slate-900 text-slate-500'
                        }`}
                      >
                        {done ? <CheckCircle2 className="w-3.5 h-3.5" /> : pl.level}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
};
