import React, { useState } from 'react';
import { ChevronRight, Gamepad2, Palette, Play, Sparkles } from 'lucide-react';
import { GALAXY_META, GALAXY_ORDER, GalaxyType, PLANET_CATALOG, Profile } from '../types';
import { AvatarSVG, ShipSVG } from '../components/VectorArt';
import { CompanionGuide, CompanionMood } from '../components/CompanionGuide';
import { getRank } from '../lib/storage';
import { sfxTap } from '../lib/audio';
import { speakText } from '../lib/speech';
import { estrellitaAvatarTap } from '../lib/dialogues';

interface HubScreenProps {
  profile: Profile;
  dailyLimitReached: boolean;
  remainingMinutes: number | null;
  onOpenGalaxy: (type: GalaxyType) => void;
  onOpenHangar: () => void;
  onOpenArcade: () => void;
  onOpenConstellations: () => void;
}

export const HubScreen: React.FC<HubScreenProps> = ({
  profile,
  dailyLimitReached,
  remainingMinutes,
  onOpenGalaxy,
  onOpenHangar,
  onOpenArcade,
  onOpenConstellations,
}) => {
  const [anim, setAnim] = useState<'none' | 'jump' | 'wave' | 'spin'>('none');
  const [guideMood, setGuideMood] = useState<CompanionMood>('welcome');
  const [burstKey, setBurstKey] = useState(0);
  const [bubble, setBubble] = useState(`¡Hola ${profile.name}! Qué emoción verte hoy. ¿A qué galaxia volamos?`);
  const rank = getRank(profile.stars);
  const progressPct = rank.nextStars
    ? Math.min(100, Math.round(((profile.stars - rank.minStars) / (rank.nextStars - rank.minStars)) * 100))
    : 100;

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

  return (
    <main className="relative z-10 mx-auto max-w-5xl px-4 pt-5 pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Living Avatar & Ship Station */}
        <section className="lg:col-span-5 rounded-3xl border border-slate-800 bg-[#0d1735]/85 p-5 sm:p-6 flex flex-col items-center text-center">
          <div className="w-full flex items-center justify-between text-xs text-slate-400 mb-2">
            <span>Estación central</span>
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
              <AvatarSVG avatar={profile.avatar} size={146} mood={anim !== 'none' ? 'happy' : 'normal'} />
            </div>
          </button>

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
          <p className="mt-1.5 text-[11px] text-slate-400">Toca a tu explorador o a Estrellita para saludar</p>

          <div className="w-full mt-5 pt-4 border-t border-slate-800/80">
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
            <ShipSVG ship={profile.ship} size={96} />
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
        </section>

        {/* Right: 4 Interactive Solar System Galaxies */}
        <section className="lg:col-span-7">
          <div className="flex items-end justify-between gap-2 mb-4 px-1">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Mapa de galaxias
              </h1>
              <p className="text-sm text-slate-400 mt-0.5">
                Abre una galaxia para explorar sus planetas, lunas, Sol y Modo Cometa.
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
              ¡Gran exploración por hoy, {profile.name}! Se alcanzó el límite diario configurado por tus padres.
            </div>
          )}

          <div className="relative space-y-3.5">
            {GALAXY_ORDER.map((type, idx) => {
              const g = GALAXY_META[type];
              const planets = PLANET_CATALOG[type];
              const masteredCount = planets.filter((p) => (profile.planetProgress[p.id] || 0) >= 100).length;
              const avgPct = Math.round(
                planets.reduce((acc, p) => acc + (profile.planetProgress[p.id] || 0), 0) / planets.length
              );
              return (
                <button
                  key={type}
                  onClick={() => {
                    sfxTap();
                    onOpenGalaxy(type);
                  }}
                  className="group relative w-full text-left rounded-3xl border border-slate-800 bg-[#0d1735]/90 p-3.5 sm:p-4 flex items-center gap-4 transition hover:border-cyan-400/55 hover:bg-[#122047] active:scale-[0.99]"
                >
                  <div className="relative shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-[#0b122b] border border-slate-700/60">
                    <img
                      src={g.image}
                      alt={g.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-slate-400 flex flex-wrap items-center gap-1.5">
                      <span>0{idx + 1}. {g.planetName}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums font-medium" style={{ color: g.accent }}>
                        {masteredCount}/{planets.length} planetas
                      </span>
                    </div>
                    <h2 className="font-display text-lg sm:text-xl font-semibold text-white mt-0.5 truncate">
                      {g.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-300 mt-0.5 line-clamp-1">
                      {g.subtitle}
                    </p>

                    <div className="mt-2.5 flex items-center gap-2.5">
                      <div className="flex-1 h-1.5 rounded-full bg-slate-950 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${Math.max(avgPct > 0 ? 6 : 0, avgPct)}%`,
                            backgroundColor: avgPct >= 100 ? '#facc15' : g.accent,
                          }}
                        />
                      </div>
                      <span className="text-[11px] font-medium text-slate-300 tabular-nums">
                        {avgPct}% sistema
                      </span>
                    </div>
                  </div>

                  <div className="shrink-0 w-10 h-10 rounded-xl bg-slate-900/90 border border-slate-700/70 flex items-center justify-center text-slate-300 group-hover:bg-cyan-400 group-hover:text-slate-950 group-hover:border-cyan-400 transition">
                    {idx === 0 ? <Play className="w-4 h-4 fill-current" /> : <ChevronRight className="w-5 h-5" />}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
};
