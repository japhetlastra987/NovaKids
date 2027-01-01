import React, { useState } from 'react';
import { ArrowLeft, Film, Moon, Music, Play, Sparkles } from 'lucide-react';
import {
  GALAXY_META,
  GalaxyType,
  MissionMode,
  PLANET_CATALOG,
  PlanetDef,
  Profile,
} from '../types';
import { CompanionGuide } from '../components/CompanionGuide';
import { MiniComprehensionGame } from '../components/MiniComprehensionGame';
import { FreeBellPiano } from '../components/MusicalBells';
import { MoonOrbSVG, PlanetOrbSVG, SunBossSVG } from '../components/VectorArt';
import { sfxTap } from '../lib/audio';

const MATH_PLANET_PNG: Record<string, string> = {
  math_add: '/assets/planets/math_planet_addition.png',
  math_sub: '/assets/planets/math_planet_subtraction.png',
  math_mul: '/assets/planets/math_planet_multiplication.png',
  math_div: '/assets/planets/math_planet_division.png',
  math_frac: '/assets/planets/math_planet_fractions.png',
  math_frac_ops: '/assets/planets/math_planet_logic.png',
};

interface GalaxyMapScreenProps {
  profile: Profile;
  galaxy: GalaxyType;
  dailyLimitReached: boolean;
  onStartMission: (galaxy: GalaxyType, planetId: string | undefined, mode: MissionMode) => void;
  onOpenStories?: () => void;
  onOpenMusicTiles?: () => void;
  onOpenEnglishWorld?: () => void;
  onBack: () => void;
}

export const GalaxyMapScreen: React.FC<GalaxyMapScreenProps> = ({
  profile,
  galaxy,
  dailyLimitReached,
  onStartMission,
  onOpenStories,
  onOpenMusicTiles,
  onOpenEnglishWorld,
  onBack,
}) => {
  const meta = GALAXY_META[galaxy];
  const planets = PLANET_CATALOG[galaxy];
  const [activeMoonPlanet, setActiveMoonPlanet] = useState<PlanetDef | null>(null);

  const progressMap = profile.planetProgress || {};
  const masteredCount = planets.filter((p) => (progressMap[p.id] || 0) >= 100).length;
  const sunPct = progressMap[meta.sunId] || 0;
  const avgPct = Math.round(
    planets.reduce((acc, p) => acc + (progressMap[p.id] || 0), 0) / planets.length
  );

  // Orbital node coordinates around central Sun (170, 145) in viewBox 340x290
  const orbitPositions = planets.map((pl, idx) => {
    const angle = (-Math.PI / 2) + (idx / planets.length) * Math.PI * 2;
    const rx = 122;
    const ry = 102;
    return {
      pl,
      x: 170 + Math.cos(angle) * rx,
      y: 145 + Math.sin(angle) * ry,
      pct: profile.planetProgress[pl.id] || 0,
    };
  });

  if (activeMoonPlanet) {
    return (
      <main className="relative z-10 mx-auto max-w-3xl px-4 pt-4 pb-24 space-y-4">
        <button
          type="button"
          onClick={() => {
            sfxTap();
            setActiveMoonPlanet(null);
          }}
          className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver a {meta.title}
        </button>

        <MiniComprehensionGame
          area={galaxy}
          level={activeMoonPlanet.level}
          moonKind={activeMoonPlanet.moonKind}
          moonName={activeMoonPlanet.moonName}
          childName={profile.name}
          onComplete={() => {
            const target = activeMoonPlanet;
            setActiveMoonPlanet(null);
            if (!dailyLimitReached) {
              onStartMission(galaxy, target.id, 'planet');
            }
          }}
        />
      </main>
    );
  }

  return (
    <main className="relative z-10 mx-auto max-w-4xl px-4 pt-4 pb-24 space-y-5">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            sfxTap();
            onBack();
          }}
          className="min-h-[44px] px-4 rounded-full holo-pill inline-flex items-center gap-2 text-sm font-medium text-cyan-100 hover:border-cyan-300 transition"
        >
          <ArrowLeft className="w-4 h-4 text-cyan-300" />
          Galaxias
        </button>
        <div className="holo-pill rounded-2xl px-4 py-1.5 text-right tabular-nums">
          <div className="text-[10px] text-cyan-200">Progreso del sistema</div>
          <div className="font-display text-lg font-bold" style={{ color: meta.accent }}>
            {masteredCount}/{planets.length} · {avgPct}%
          </div>
        </div>
      </div>

      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-white to-amber-200">
          {meta.title}
        </h1>
        <p className="text-sm text-slate-300 mt-0.5">{meta.subtitle}</p>
      </div>

      <CompanionGuide
        mood={masteredCount === planets.length ? 'celebrate' : 'welcome'}
        message={
          masteredCount === planets.length
            ? `¡Increíble, ${profile.name}! Dominaste los planetas. Prueba el ${meta.sunName} o el ${meta.cometName} por doble batería.`
            : `Toca cualquier planeta para entrenarlo o visita su Luna Didáctica sin reloj cuando quieras practicar jugando.`
        }
        size={58}
        compact
      />

      {(galaxy === 'math' || galaxy === 'reading') && onOpenEnglishWorld && (
        <button
          type="button"
          onClick={() => {
            sfxTap();
            onOpenEnglishWorld();
          }}
          className="w-full min-h-[76px] px-5 py-3 rounded-3xl border-2 border-sky-400/55 bg-sky-500/15 hover:bg-sky-500/25 flex items-center justify-between gap-3 text-left transition active:scale-[0.98]"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <img
              src="/assets/planets/planet_english_world.png"
              alt=""
              width={56}
              height={56}
              referrerPolicy="no-referrer"
              className="w-14 h-14 object-contain shrink-0 pointer-events-none"
              style={{ filter: 'drop-shadow(0 4px 12px rgba(56, 189, 248, 0.45))' }}
              aria-hidden="true"
            />
            <div className="min-w-0">
              <div className="font-display text-base sm:text-lg font-bold text-white leading-tight">
                Planeta English World
              </div>
              <div className="text-xs text-sky-100/85 leading-snug">
                Aprende inglés desde cero: familia, saludos, hábitos, colores y animales con voz dual
              </div>
            </div>
          </div>
          <Play className="w-5 h-5 text-sky-200 fill-current shrink-0" />
        </button>
      )}

      {galaxy === 'reading' && onOpenStories && (
        <button
          type="button"
          onClick={() => {
            sfxTap();
            onOpenStories();
          }}
          className="w-full min-h-[68px] px-5 rounded-3xl border-2 border-emerald-400/50 bg-emerald-500/15 hover:bg-emerald-500/25 flex items-center justify-between gap-3 text-left transition active:scale-[0.98]"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-400/25 text-emerald-200 flex items-center justify-center shrink-0">
              <Film className="w-6 h-6" />
            </div>
            <div>
              <div className="font-display text-base font-bold text-white">
                Estudio de Cuentos con tu Voz
              </div>
              <div className="text-xs text-emerald-100/80">
                Crea escenarios, graba tu historia y mírala animada
              </div>
            </div>
          </div>
          <Play className="w-5 h-5 text-emerald-200 fill-current shrink-0" />
        </button>
      )}

      {galaxy === 'music' && (
        <div className="space-y-3">
          <FreeBellPiano />
          {onOpenMusicTiles && (
            <button
              type="button"
              onClick={() => {
                sfxTap();
                onOpenMusicTiles();
              }}
              className="w-full min-h-[68px] px-5 rounded-3xl border-2 border-pink-400/50 bg-pink-500/15 hover:bg-pink-500/25 flex items-center justify-between gap-3 text-left transition active:scale-[0.98]"
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-pink-400/25 text-pink-200 flex items-center justify-center shrink-0">
                  <Music className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-display text-base font-bold text-white">
                    Piano Tiles: Campanitas Estelares
                  </div>
                  <div className="text-xs text-pink-100/80">
                    Toca Estrellita, Feliz Cumpleaños e Himno de la Alegría
                  </div>
                </div>
              </div>
              <Play className="w-5 h-5 text-pink-200 fill-current shrink-0" />
            </button>
          )}
        </div>
      )}

      {/* Interactive Orbital Solar System Stage */}
      <section className={`${galaxy === 'music' ? 'holo-panel-music holo-brackets' : galaxy === 'moral' ? 'holo-panel-gold holo-brackets-gold' : 'holo-panel holo-brackets'} rounded-3xl p-4 sm:p-6 overflow-hidden`}>
        <div className="relative w-full max-w-[460px] h-[300px] sm:h-[320px] mx-auto select-none">
          {/* Dashed orbital ellipse */}
          <svg viewBox="0 0 340 290" className="w-full h-full pointer-events-none" aria-hidden="true">
            <ellipse
              cx="170"
              cy="145"
              rx="124"
              ry="104"
              fill="none"
              stroke="#334155"
              strokeWidth="1.8"
              strokeDasharray="6 6"
            />
          </svg>

          {/* Rich Sun Boss centered */}
          <button
            type="button"
            disabled={dailyLimitReached}
            onClick={() => {
              sfxTap();
              onStartMission(galaxy, meta.sunId, 'sun');
            }}
            aria-label={`Desafío ${meta.sunName}`}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center transition-transform hover:scale-105 active:scale-95 disabled:opacity-50"
          >
            {galaxy === 'math' ? (
              <div className="relative flex flex-col items-center">
                <img
                  src="/assets/planets/sun_math_golden.png"
                  alt=""
                  width={126}
                  height={126}
                  referrerPolicy="no-referrer"
                  className="w-[126px] h-[126px] object-contain pointer-events-none"
                  style={{
                    filter: sunPct >= 100
                      ? 'drop-shadow(0 0 22px rgba(251, 191, 36, 0.78))'
                      : 'drop-shadow(0 0 16px rgba(251, 191, 36, 0.48))',
                  }}
                  aria-hidden="true"
                />
                <span className="-mt-3 px-2.5 py-0.5 rounded-full bg-slate-950/85 border border-amber-300/60 font-display text-[10px] font-extrabold text-amber-200 tracking-wide shadow">
                  SOL
                </span>
              </div>
            ) : (
              <>
                <SunBossSVG size={112} pct={sunPct} />
                <span className="absolute font-display text-[11px] font-extrabold text-slate-950 tracking-wide drop-shadow">
                  SOL
                </span>
              </>
            )}
          </button>

          {/* Orbiting multi-layered planets with craters, rings & moons */}
          {orbitPositions.map(({ pl, x, y, pct }, idx) => {
            const leftPct = (x / 340) * 100;
            const topPct = (y / 290) * 100;
            return (
              <button
                key={pl.id}
                type="button"
                disabled={dailyLimitReached}
                onClick={() => {
                  sfxTap();
                  onStartMission(galaxy, pl.id, 'planet');
                }}
                style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group transition-transform hover:scale-110 active:scale-95 disabled:opacity-50"
              >
                <div className="relative">
                  {MATH_PLANET_PNG[pl.id] ? (
                    <img
                      src={MATH_PLANET_PNG[pl.id]}
                      alt={pl.name}
                      width={pl.id === 'math_mul' ? 70 : 62}
                      height={pl.id === 'math_mul' ? 70 : 62}
                      referrerPolicy="no-referrer"
                      className="object-contain select-none pointer-events-none"
                      style={{
                        width: pl.id === 'math_mul' ? 70 : 62,
                        height: pl.id === 'math_mul' ? 70 : 62,
                        filter: pct >= 100
                          ? `drop-shadow(0 0 12px ${pl.color})`
                          : 'drop-shadow(0 6px 14px rgba(2,6,23,0.55))',
                      }}
                    />
                  ) : (
                    <PlanetOrbSVG color={pl.color} size={58} pct={pct} hasRing={idx % 2 === 1} />
                  )}
                  <div className="absolute -right-1 -top-1">
                    <MoonOrbSVG size={18} />
                  </div>
                </div>
                <span className="text-[10px] font-bold text-white leading-tight drop-shadow whitespace-nowrap -mt-1">
                  {pl.shortName} · <span style={{ color: pct >= 100 ? '#fde047' : pl.color }}>{pct}%</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Sun Boss & Comet Mode Quick Actions */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            disabled={dailyLimitReached}
            onClick={() => {
              sfxTap();
              onStartMission(galaxy, meta.sunId, 'sun');
            }}
            className="min-h-[68px] px-4 py-2.5 rounded-2xl border border-amber-400/50 bg-amber-400/15 hover:bg-amber-400/25 text-left flex items-center justify-between gap-2 transition active:scale-[0.98] disabled:opacity-50"
          >
            <div className="flex items-center gap-2 min-w-0">
              {galaxy === 'math' ? (
                <img
                  src="/assets/planets/sun_math_golden.png"
                  alt=""
                  width={52}
                  height={52}
                  referrerPolicy="no-referrer"
                  className="w-[52px] h-[52px] object-contain shrink-0 pointer-events-none"
                  style={{ filter: 'drop-shadow(0 0 10px rgba(251, 191, 36, 0.45))' }}
                  aria-hidden="true"
                />
              ) : (
                <SunBossSVG size={48} pct={sunPct} className="shrink-0" />
              )}
              <div className="min-w-0">
                <div className="font-display font-bold text-sm sm:text-base text-amber-200 truncate">
                  {meta.sunName}
                </div>
                <div className="text-xs text-amber-100/75 truncate">
                  Desafío jefe · {sunPct}% completado
                </div>
              </div>
            </div>
            <Play className="w-4 h-4 text-amber-300 shrink-0 fill-current" />
          </button>

          <button
            type="button"
            disabled={dailyLimitReached}
            onClick={() => {
              sfxTap();
              onStartMission(galaxy, meta.cometId, 'comet');
            }}
            className="min-h-[68px] px-4 py-2.5 rounded-2xl border border-fuchsia-400/45 bg-fuchsia-500/15 hover:bg-fuchsia-500/25 text-left flex items-center justify-between gap-2 transition active:scale-[0.98] disabled:opacity-50"
          >
            <div className="flex items-center gap-2 min-w-0">
              <img
                src="/assets/planets/comet_cosmic.png"
                alt=""
                width={58}
                height={58}
                referrerPolicy="no-referrer"
                className="w-14 h-14 object-contain shrink-0 pointer-events-none"
                style={{ filter: 'drop-shadow(0 0 10px rgba(192, 132, 252, 0.45))' }}
                aria-hidden="true"
              />
              <div className="min-w-0">
                <div className="font-display font-bold text-sm sm:text-base text-fuchsia-200 truncate">
                  {meta.cometName}
                </div>
                <div className="text-xs text-fuchsia-100/75 truncate">
                  Mezcla rápida · 2× batería de juego
                </div>
              </div>
            </div>
            <Sparkles className="w-4 h-4 text-fuchsia-300 shrink-0" />
          </button>
        </div>
      </section>

      {/* Planet Cards with Play & Didactic Moon Buttons */}
      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-white px-1">
          Planetas y Lunas Didácticas
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {planets.map((pl) => {
            const pct = profile.planetProgress[pl.id] || 0;
            const mastered = pct >= 100;
            return (
              <div
                key={pl.id}
                className={`rounded-2xl p-4 flex flex-col justify-between gap-3 ${
                  mastered
                    ? 'holo-panel-gold'
                    : 'holo-panel'
                }`}
              >
                <div className="flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    {MATH_PLANET_PNG[pl.id] ? (
                      <img
                        src={MATH_PLANET_PNG[pl.id]}
                        alt=""
                        width={46}
                        height={46}
                        referrerPolicy="no-referrer"
                        className="w-11 h-11 object-contain shrink-0 pointer-events-none"
                        aria-hidden="true"
                      />
                    ) : (
                      <span
                        className="w-3.5 h-3.5 rounded-full shrink-0"
                        style={{ backgroundColor: pl.color }}
                      />
                    )}
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-bold text-white truncate">
                        {pl.name}
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">{pl.subtitle}</p>
                    </div>
                  </div>
                  <span
                    className="font-mono text-xs font-bold tabular-nums shrink-0"
                    style={{ color: mastered ? '#fde047' : pl.color }}
                  >
                    {pct}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="h-2 rounded-full bg-slate-950 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${Math.max(pct > 0 ? 5 : 0, pct)}%`,
                      backgroundColor: mastered ? '#facc15' : pl.color,
                    }}
                  />
                </div>

                <div className="flex items-center gap-2 pt-0.5">
                  <button
                    type="button"
                    disabled={dailyLimitReached}
                    onClick={() => {
                      sfxTap();
                      onStartMission(galaxy, pl.id, 'planet');
                    }}
                    className="flex-1 min-h-[44px] px-3 rounded-xl holo-btn-cyan font-bold text-sm inline-flex items-center justify-center gap-1.5 disabled:opacity-50"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    {mastered ? 'Repasar' : 'Explorar'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      sfxTap();
                      setActiveMoonPlanet(pl);
                    }}
                    className="min-h-[44px] px-3.5 rounded-xl border border-indigo-400/45 bg-indigo-500/15 hover:bg-indigo-500/25 text-indigo-200 font-semibold text-xs inline-flex items-center gap-1.5 whitespace-nowrap transition active:scale-[0.98]"
                    title={pl.moonName}
                  >
                    <Moon className="w-4 h-4" />
                    Luna
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
};
