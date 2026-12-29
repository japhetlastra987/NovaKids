import React, { useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  Clock,
  Film,
  Gamepad2,
  Heart,
  Lightbulb,
  Music,
  Palette,
  Sigma,
  Sparkles,
  Users,
  Wind,
} from 'lucide-react';
import {
  AppScreen,
  EMOTION_DEFS,
  GALAXY_META,
  GalaxyType,
  PLANET_CATALOG,
  Profile,
  WORLD_META,
  WORLD_ORDER,
  WorldId,
} from '../types';
import { AvatarSVG, ShipSVG } from '../components/VectorArt';
import { CosmicPetSVG, getPetStage } from '../components/CosmicPetWidget';
import { CompanionGuide, CompanionMood } from '../components/CompanionGuide';
import { getRank, todayKey } from '../lib/storage';
import { sfxTap } from '../lib/audio';
import { speakText } from '../lib/speech';
import { estrellitaAvatarTap } from '../lib/dialogues';

interface HubScreenProps {
  profile: Profile;
  dailyLimitReached: boolean;
  remainingMinutes: number | null;
  onOpenGalaxy: (type: GalaxyType) => void;
  onOpenScreen: (screen: AppScreen) => void;
  onOpenHangar: () => void;
  onOpenArcade: () => void;
  onOpenConstellations: () => void;
}

export const HubScreen: React.FC<HubScreenProps> = ({
  profile,
  dailyLimitReached,
  remainingMinutes,
  onOpenGalaxy,
  onOpenScreen,
  onOpenHangar,
  onOpenArcade,
  onOpenConstellations,
}) => {
  const [anim, setAnim] = useState<'none' | 'jump' | 'wave' | 'spin'>('none');
  const [guideMood, setGuideMood] = useState<CompanionMood>('welcome');
  const [burstKey, setBurstKey] = useState(0);
  const [expandedWorld, setExpandedWorld] = useState<WorldId | null>('mind');
  const [bubble, setBubble] = useState(
    `¡Hola ${profile.name}! ¿A qué mundo vamos hoy?`
  );

  const rank = getRank(profile.stars);
  const progressPct = rank.nextStars
    ? Math.min(100, Math.round(((profile.stars - rank.minStars) / (rank.nextStars - rank.minStars)) * 100))
    : 100;

  const todayEmotionDef =
    profile.dailyEmotion?.date === todayKey()
      ? EMOTION_DEFS.find((e) => e.id === profile.dailyEmotion?.emotion)
      : undefined;

  const tapAvatar = () => {
    const anims: Array<'jump' | 'wave' | 'spin'> = ['jump', 'wave', 'spin'];
    const a = anims[Math.floor(Math.random() * anims.length)];
    const m = estrellitaAvatarTap(profile.name);
    sfxTap();
    setAnim(a);
    setGuideMood('celebrate');
    setBurstKey((k) => k + 1);
    setBubble(m);
    speakText(m);
    setTimeout(() => setAnim('none'), 650);
  };

  const getWorldProgress = (wid: WorldId): number => {
    if (wid === 'interior') {
      const a = profile.planetProgress.int_emotions || 0;
      const b = profile.planetProgress.int_calm || 0;
      return Math.round((a + b) / 2);
    }
    if (wid === 'mind') {
      const list = [...PLANET_CATALOG.math, ...PLANET_CATALOG.reading, ...PLANET_CATALOG.time, ...PLANET_CATALOG.music];
      const sum = list.reduce((acc, pl) => acc + (profile.planetProgress[pl.id] || 0), 0);
      return Math.round(sum / Math.max(1, list.length));
    }
    if (wid === 'ethics') {
      const ids = ['eth_honesty', 'eth_justice', 'eth_courage'];
      return Math.round(ids.reduce((acc, id) => acc + (profile.planetProgress[id] || 0), 0) / ids.length);
    }
    const ids = ['soc_share', 'soc_listen', 'soc_help', 'soc_repair'];
    return Math.round(ids.reduce((acc, id) => acc + (profile.planetProgress[id] || 0), 0) / ids.length);
  };

  const handleWorldClick = (wid: WorldId) => {
    sfxTap();
    if (wid === 'ethics') {
      onOpenScreen('ethics');
      return;
    }
    if (wid === 'world') {
      onOpenScreen('social');
      return;
    }
    setExpandedWorld((prev) => (prev === wid ? null : wid));
  };

  return (
    <main className="relative z-10 mx-auto max-w-5xl px-4 pt-5 pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Living Avatar & Ship Station */}
        <section className="lg:col-span-5 rounded-3xl border border-slate-800 bg-[#0d1735]/85 p-5 sm:p-6 flex flex-col items-center text-center">
          <div className="w-full flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Estación AstroMente</span>
            {remainingMinutes !== null && (
              <span className={remainingMinutes <= 5 ? 'text-amber-300 font-medium tabular-nums' : 'tabular-nums'}>
                Tiempo hoy: {remainingMinutes} min
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={tapAvatar}
            aria-label="Saludar a tu avatar"
            className="relative group my-1 p-2 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 active:scale-95 transition-transform"
          >
            <div
              className={
                anim === 'jump'
                  ? 'anim-jump'
                  : anim === 'wave'
                    ? 'anim-wave'
                    : anim === 'spin'
                      ? 'anim-spin'
                      : 'anim-float'
              }
            >
              <AvatarSVG avatar={profile.avatar} size={142} mood={anim !== 'none' ? 'happy' : 'normal'} />
            </div>
          </button>

          {/* Living Evolving Cosmic Pet badge */}
          {(() => {
            const petInfo = getPetStage(profile);
            return (
              <button
                type="button"
                onClick={onOpenHangar}
                className="mb-2 inline-flex items-center gap-2 px-3 py-1 rounded-2xl border border-violet-400/35 bg-violet-500/15 hover:bg-violet-500/25 transition"
              >
                <CosmicPetSVG stage={petInfo.stage} size={32} />
                <span className="text-xs font-bold text-violet-200">{petInfo.label}</span>
              </button>
            );
          })()}

          <div className="w-full text-left mt-1">
            <CompanionGuide
              mood={guideMood}
              message={bubble}
              size={58}
              compact
              burstKey={burstKey}
              onTap={tapAvatar}
            />
          </div>

          {/* Subtle emotional & synergy summary */}
          <div className="w-full mt-4 flex items-center justify-between gap-2 text-xs">
            <button
              type="button"
              onClick={() => {
                sfxTap();
                onOpenScreen('emotions');
              }}
              className="flex-1 min-h-[42px] px-3 rounded-xl border border-slate-700/80 bg-[#081128] flex items-center justify-center gap-2 text-slate-200 hover:border-emerald-400/50 transition"
            >
              <span
                className="w-3 h-3 rounded-full shrink-0"
                style={{ backgroundColor: todayEmotionDef?.color || '#64748b' }}
              />
              <span className="truncate font-medium">
                {todayEmotionDef ? todayEmotionDef.label : '¿Cómo te sientes?'}
              </span>
            </button>
            <div className="min-h-[42px] px-3 rounded-xl border border-rose-400/30 bg-rose-500/10 flex items-center gap-1.5 text-rose-200 font-semibold tabular-nums shrink-0">
              <Heart className="w-3.5 h-3.5 fill-rose-300 text-rose-300" />
              {profile.synergyPoints || 0} Sinergia
            </div>
          </div>

          <div className="w-full mt-4 pt-4 border-t border-slate-800/80">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span style={{ color: rank.color }} className="font-semibold">
                Rango: {rank.title}
              </span>
              <span className="text-slate-400 tabular-nums">
                {rank.nextStars ? `${profile.stars} / ${rank.nextStars} estrellas` : 'Rango máximo'}
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-slate-950 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${progressPct}%`,
                  background: 'linear-gradient(90deg, #22d3ee, #34d399, #facc15)',
                }}
              />
            </div>
          </div>

          <div className="w-full mt-5 flex items-center justify-between gap-3">
            <ShipSVG ship={profile.ship} size={92} />
            <div className="flex-1 flex flex-col gap-2">
              <button
                onClick={onOpenHangar}
                className="min-h-[44px] w-full rounded-xl border border-slate-700 bg-slate-900/75 text-slate-100 text-sm font-medium inline-flex items-center justify-center gap-2 hover:border-cyan-400/60 transition"
              >
                <Palette className="w-4 h-4 text-cyan-300" />
                Hangar
              </button>
              <button
                onClick={onOpenArcade}
                className="min-h-[44px] w-full rounded-xl border border-slate-700 bg-slate-900/75 text-slate-100 text-sm font-medium inline-flex items-center justify-center gap-2 hover:border-violet-400/60 transition"
              >
                <Gamepad2 className="w-4 h-4 text-violet-300" />
                Zona Arcade
              </button>
            </div>
          </div>

          {/* Expressive & Creative Quick Portals */}
          <div className="w-full mt-3 grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => onOpenScreen('drawing')}
              className="min-h-[58px] px-2 rounded-2xl border border-pink-400/35 bg-pink-500/10 hover:bg-pink-500/20 flex flex-col items-center justify-center gap-1 text-[11px] font-bold text-pink-200 transition active:scale-95"
            >
              <Palette className="w-4 h-4" />
              Dibujar
            </button>
            <button
              type="button"
              onClick={() => onOpenScreen('stories')}
              className="min-h-[58px] px-2 rounded-2xl border border-emerald-400/35 bg-emerald-500/10 hover:bg-emerald-500/20 flex flex-col items-center justify-center gap-1 text-[11px] font-bold text-emerald-200 transition active:scale-95"
            >
              <Film className="w-4 h-4" />
              Cuentos
            </button>
            <button
              type="button"
              onClick={() => onOpenScreen('duo')}
              className="min-h-[58px] px-2 rounded-2xl border border-amber-400/35 bg-amber-500/10 hover:bg-amber-500/20 flex flex-col items-center justify-center gap-1 text-[11px] font-bold text-amber-200 transition active:scale-95"
            >
              <Users className="w-4 h-4" />
              En Equipo
            </button>
          </div>
        </section>

        {/* Right: 4 Progressive Humanist Galaxies */}
        <section className="lg:col-span-7">
          <div className="flex items-end justify-between gap-2 mb-4 px-1">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Elige tu galaxia
              </h1>
              <p className="text-sm text-slate-400 mt-0.5">
                Toca un mundo para jugar.
              </p>
            </div>
            <button
              onClick={onOpenConstellations}
              className="min-h-[44px] px-3 rounded-xl border border-amber-400/35 bg-amber-400/10 text-amber-200 text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-amber-400/20 transition whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-4 h-4" />
              Mapa
            </button>
          </div>

          {dailyLimitReached && (
            <div className="mb-4 rounded-2xl border border-amber-400/40 bg-amber-500/10 p-4 text-sm text-amber-100">
              ¡Buen viaje hoy, {profile.name}! Hora de descansar.
            </div>
          )}

          <div className="space-y-3.5">
            {WORLD_ORDER.map((wid) => {
              const w = WORLD_META[wid];
              const pct = getWorldProgress(wid);
              const isExpandable = wid === 'interior' || wid === 'mind';
              const isOpen = expandedWorld === wid;

              return (
                <div
                  key={wid}
                  className="rounded-3xl border border-slate-800 bg-[#0d1735]/90 overflow-hidden transition hover:border-slate-700"
                >
                  <button
                    type="button"
                    onClick={() => handleWorldClick(wid)}
                    className="group w-full text-left p-3.5 sm:p-4 flex items-center gap-4 hover:bg-[#122047]/80 transition active:scale-[0.99]"
                  >
                    <div className="relative shrink-0 w-20 h-20 rounded-2xl overflow-hidden bg-[#0b122b] border border-slate-700/60">
                      <img
                        src={w.image}
                        alt={w.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-slate-400 flex flex-wrap items-center gap-1.5">
                        <span style={{ color: w.accent }} className="font-semibold">
                          0{w.order}. {w.inspiration}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{w.subLabel}</span>
                      </div>
                      <h2 className="font-display text-lg sm:text-xl font-semibold text-white mt-0.5 truncate">
                        {w.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-300 mt-0.5 line-clamp-1">
                        {w.subtitle}
                      </p>

                      <div className="mt-2.5 flex items-center gap-2.5">
                        <div className="flex-1 h-1.5 rounded-full bg-slate-950 overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${Math.max(pct > 0 ? 6 : 0, pct)}%`,
                              backgroundColor: pct >= 100 ? '#facc15' : w.accent,
                            }}
                          />
                        </div>
                        <span className="text-[11px] font-medium text-slate-300 tabular-nums">
                          {pct}%
                        </span>
                      </div>
                    </div>

                    <div className="shrink-0 w-10 h-10 rounded-xl bg-slate-900/90 border border-slate-700/70 flex items-center justify-center text-slate-300 group-hover:bg-cyan-400 group-hover:text-slate-950 group-hover:border-cyan-400 transition">
                      {isExpandable && isOpen ? (
                        <ChevronDown className="w-5 h-5" />
                      ) : (
                        <ChevronRight className="w-5 h-5" />
                      )}
                    </div>
                  </button>

                  {/* Expanded submenu for Mi Mundo Interior */}
                  {wid === 'interior' && isOpen && (
                    <div className="px-4 pb-4 pt-1 grid grid-cols-1 sm:grid-cols-2 gap-2.5 border-t border-slate-800/80 bg-[#081128]/60">
                      <button
                        type="button"
                        onClick={() => {
                          sfxTap();
                          onOpenScreen('emotions');
                        }}
                        className="min-h-[60px] p-3.5 rounded-2xl border border-amber-400/35 bg-amber-400/10 hover:bg-amber-400/15 text-left flex items-center gap-3 transition"
                      >
                        <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center shrink-0">
                          <Heart className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="font-display text-sm font-bold text-white">Planeta Emociones</div>
                          <div className="text-[11px] text-slate-300">Termómetro por colores</div>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          sfxTap();
                          onOpenScreen('calm');
                        }}
                        className="min-h-[60px] p-3.5 rounded-2xl border border-emerald-400/35 bg-emerald-500/10 hover:bg-emerald-500/15 text-left flex items-center gap-3 transition"
                      >
                        <div className="w-10 h-10 rounded-xl bg-emerald-400/20 text-emerald-300 flex items-center justify-center shrink-0">
                          <Wind className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="font-display text-sm font-bold text-white">Planeta Calma</div>
                          <div className="text-[11px] text-slate-300">Estrella y caja de calma</div>
                        </div>
                      </button>
                    </div>
                  )}

                  {/* Expanded submenu for Mi Mente Exploradora */}
                  {wid === 'mind' && isOpen && (
                    <div className="px-4 pb-4 pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5 border-t border-slate-800/80 bg-[#081128]/60">
                      {(
                        [
                          { id: 'math', icon: Sigma, label: 'Matemáticas', sub: 'Conteo a fracciones' },
                          { id: 'reading', icon: BookOpen, label: 'Letras y Voz', sub: 'Sílabas, cuentos y voz' },
                          { id: 'time', icon: Clock, label: 'Tiempo', sub: 'Ayer, Hoy y Mañana' },
                          { id: 'music', icon: Music, label: 'Galaxia Sonora', sub: 'Campanitas y música' },
                        ] as const
                      ).map((sub) => {
                        const g = GALAXY_META[sub.id];
                        const Icon = sub.icon;
                        const mastered = PLANET_CATALOG[sub.id].filter(
                          (pl) => (profile.planetProgress[pl.id] || 0) >= 100
                        ).length;
                        return (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() => {
                              sfxTap();
                              onOpenGalaxy(sub.id);
                            }}
                            className="min-h-[60px] p-3 rounded-2xl border border-slate-700/80 bg-[#0d1735] hover:border-cyan-400/50 text-left flex items-center gap-3 transition"
                          >
                            <div
                              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                              style={{ backgroundColor: `${g.accent}22`, color: g.accent }}
                            >
                              <Icon className="w-5 h-5" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="font-display text-sm font-bold text-white truncate">
                                {sub.label}
                              </div>
                              <div className="text-[11px] text-slate-400 truncate">
                                {sub.sub} · {mastered}/{PLANET_CATALOG[sub.id].length}
                              </div>
                            </div>
                          </button>
                        );
                      })}

                      <button
                        type="button"
                        onClick={() => {
                          sfxTap();
                          onOpenScreen('ideacanvas');
                        }}
                        className="min-h-[60px] p-3 rounded-2xl border border-amber-400/40 bg-amber-400/10 hover:bg-amber-400/20 text-left flex items-center gap-3 transition"
                      >
                        <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center shrink-0">
                          <Lightbulb className="w-5 h-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="font-display text-sm font-bold text-amber-100 truncate">
                            Laboratorio de Ideas
                          </div>
                          <div className="text-[11px] text-amber-200/80 truncate">
                            Lienzo de creación libre
                          </div>
                        </div>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
};
