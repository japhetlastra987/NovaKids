import React, { useState } from 'react';
import { ArrowLeft, Compass, Moon, Play, Rocket, Sparkles, Star } from 'lucide-react';
import { GALAXY_META, GALAXY_ORDER, GalaxyType, PLANET_CATALOG, Profile } from '../types';
import { CompanionGuide } from '../components/CompanionGuide';
import { InteractiveStarMap } from '../components/InteractiveStarMap';
import { getUniverseTotals } from '../lib/starMapCatalog';
import { WorldChapterId } from '../lib/worldMapCatalog';
import { sfxTap } from '../lib/audio';

interface ConstellationsScreenProps {
  profile: Profile;
  onUnlockWorld: (worldId: WorldChapterId, cost: number) => boolean;
  onSelectTopic: (area: GalaxyType, level: number, planetId?: string) => void;
  onOpenTerritory: (territoryId: string) => void;
  onBack: () => void;
}

function getNodeCoords(index: number, total: number): { x: number; y: number } {
  const startX = 34;
  const endX = 286;
  const x = total === 1 ? 160 : startX + (index / (total - 1)) * (endX - startX);
  const yOffsets = [68, 34, 72, 30, 66];
  return { x, y: yOffsets[index % yOffsets.length] };
}

const GALAXY_PANEL_CLASS: Partial<Record<GalaxyType, string>> = {
  moral: 'holo-panel-gold holo-brackets-gold',
  music: 'holo-panel-music holo-brackets',
  math: 'holo-panel-emerald holo-brackets-emerald',
  reading: 'holo-panel-emerald holo-brackets-emerald',
  time: 'holo-panel-emerald holo-brackets-emerald',
};

export const ConstellationsScreen: React.FC<ConstellationsScreenProps> = ({
  profile,
  onUnlockWorld,
  onSelectTopic,
  onOpenTerritory,
  onBack,
}) => {
  const [view, setView] = useState<'worlds' | 'constellations'>('worlds');
  const isTeen = profile.ageStage === 'adolescentes';
  const universeTotals = getUniverseTotals(profile);
  const totalTopics = GALAXY_ORDER.reduce((acc, g) => acc + PLANET_CATALOG[g].length, 0);
  const totalMastered = GALAXY_ORDER.reduce(
    (acc, g) => acc + PLANET_CATALOG[g].filter((pl) => (profile.planetProgress[pl.id] || 0) >= 100).length,
    0
  );

  const firstPending = (() => {
    for (const area of GALAXY_ORDER) {
      const next = PLANET_CATALOG[area].find((pl) => (profile.planetProgress[pl.id] || 0) < 100);
      if (next) return { area, pl: next };
    }
    return { area: GALAXY_ORDER[0], pl: PLANET_CATALOG[GALAXY_ORDER[0]][0] };
  })();

  return (
    <div className="mx-auto max-w-6xl px-3 sm:px-4 pb-24 pt-4 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            sfxTap();
            onBack();
          }}
          className="min-h-[44px] px-4 rounded-full holo-pill inline-flex items-center gap-2 text-sm font-medium text-cyan-100 hover:border-cyan-300 transition"
        >
          <ArrowLeft className="w-4 h-4 text-cyan-300" />
          Estación
        </button>

        <div className="text-center flex-1 min-w-[200px]">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            {view === 'worlds'
              ? isTeen
                ? 'Rutas de Estudio Progresivo'
                : 'Mapa de Mundos'
              : 'Constelaciones por Materia'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            {view === 'worlds'
              ? 'Cada estrella que ganas impulsa tu viaje al siguiente planeta.'
              : 'Explora las galaxias y completa retos paso a paso.'}
          </p>
        </div>

        <div className="holo-pill rounded-2xl px-4 py-1.5 text-right tabular-nums">
          <div className="text-[10px] text-cyan-200">
            {view === 'worlds' ? 'Territorios explorados' : 'Planetas dominados'}
          </div>
          <div className="font-display text-lg font-bold text-amber-300">
            {view === 'worlds'
              ? `${universeTotals.doneTerritories} / ${universeTotals.totalTerritories}`
              : `${totalMastered} / ${totalTopics}`}
          </div>
        </div>
      </div>

      {/* View Switcher */}
      <div className="flex justify-center">
        <div className="inline-flex p-1 rounded-2xl bg-[#081430]/85 border border-sky-300/25 gap-1">
          <button
            type="button"
            onClick={() => {
              sfxTap();
              setView('worlds');
            }}
            className={`min-h-[40px] px-4 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition ${
              view === 'worlds'
                ? 'bg-cyan-400/25 border border-cyan-300/70 text-white'
                : 'border border-transparent text-slate-300 hover:text-white'
            }`}
          >
            <Compass className="w-4 h-4 text-cyan-300" />
            Mapa de Mundos
          </button>
          <button
            type="button"
            onClick={() => {
              sfxTap();
              setView('constellations');
            }}
            className={`min-h-[40px] px-4 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition ${
              view === 'constellations'
                ? 'bg-amber-400/25 border border-amber-300/70 text-white'
                : 'border border-transparent text-slate-300 hover:text-white'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            Constelaciones
          </button>
        </div>
      </div>

      {view === 'worlds' ? (
        <InteractiveStarMap
          profile={profile}
          onUnlockWorld={onUnlockWorld}
          onOpenTerritory={onOpenTerritory}
        />
      ) : (
        <>
          {/* 2-column holographic constellation clusters */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {GALAXY_ORDER.map((area) => {
              const meta = GALAXY_META[area];
              const planets = PLANET_CATALOG[area];
              const masteredCount = planets.filter((pl) => (profile.planetProgress[pl.id] || 0) >= 100).length;
          const nodes = planets.map((pl, idx) => {
            const pct = profile.planetProgress[pl.id] || 0;
            return {
              pl,
              pct,
              isMastered: pct >= 100,
              ...getNodeCoords(idx, planets.length),
            };
          });
          const panelClass = GALAXY_PANEL_CLASS[area] || 'holo-panel holo-brackets';

          return (
            <section key={area} className={`${panelClass} rounded-3xl p-4 sm:p-5 overflow-hidden`}>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div>
                  <span
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border mb-1"
                    style={{
                      color: meta.accent,
                      borderColor: `${meta.accent}66`,
                      backgroundColor: `${meta.accent}18`,
                    }}
                  >
                    {meta.planetName}
                  </span>
                  <h2 className="font-display text-lg font-bold text-white leading-tight">
                    {meta.title}
                  </h2>
                </div>
                <span className="holo-pill px-3 py-1 rounded-full text-xs font-mono font-bold text-amber-300 tabular-nums shrink-0">
                  {masteredCount}/{planets.length}
                </span>
              </div>

              <div className="holo-well rounded-2xl p-2 sm:p-3 overflow-x-auto">
                <svg
                  viewBox="0 0 320 110"
                  className="w-full min-w-[260px] h-[112px] select-none"
                  role="img"
                  aria-label={`Constelación de ${meta.title}`}
                >
                  <defs>
                    <filter id={`glow-${area}`} x="-40%" y="-40%" width="180%" height="180%">
                      <feGaussianBlur stdDeviation="3" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {nodes.slice(0, -1).map((n, i) => {
                    const next = nodes[i + 1];
                    return (
                      <line
                        key={`line-${n.pl.id}`}
                        x1={n.x}
                        y1={n.y}
                        x2={next.x}
                        y2={next.y}
                        stroke={n.isMastered ? '#facc15' : meta.accent}
                        strokeOpacity={n.isMastered ? 0.9 : 0.45}
                        strokeWidth={n.isMastered ? 2.6 : 1.8}
                        strokeDasharray={n.isMastered ? undefined : '5 5'}
                        strokeLinecap="round"
                      />
                    );
                  })}

                  {nodes.map((n) => (
                    <g
                      key={n.pl.id}
                      className="cursor-pointer"
                      onClick={() => {
                        sfxTap();
                        onSelectTopic(area, n.pl.level, n.pl.id);
                      }}
                    >
                      <circle
                        cx={n.x}
                        cy={n.y}
                        r={n.isMastered ? 20 : 15}
                        fill={n.isMastered ? '#facc15' : n.pl.color}
                        opacity={n.isMastered ? 0.25 : 0.16}
                      />
                      <circle
                        cx={n.x}
                        cy={n.y}
                        r={n.isMastered ? 13 : 11}
                        fill={n.isMastered ? '#facc15' : n.pl.color}
                        stroke={n.isMastered ? '#fef08a' : '#e0f2fe'}
                        strokeWidth="2"
                        filter={`url(#glow-${area})`}
                      />
                      <text x={n.x} y={n.y + 3.8} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#061224">
                        {n.pl.level}
                      </text>
                      <text
                        x={n.x}
                        y={n.y > 52 ? n.y + 26 : n.y - 18}
                        textAnchor="middle"
                        fontSize="8.5"
                        fontWeight="700"
                        fill={n.isMastered ? '#fde047' : '#e2e8f0'}
                      >
                        {n.pct}%
                      </text>
                    </g>
                  ))}
                </svg>
              </div>

              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {nodes.map((n) => (
                  <button
                    key={n.pl.id}
                    type="button"
                    onClick={() => {
                      sfxTap();
                      onSelectTopic(area, n.pl.level, n.pl.id);
                    }}
                    className={`min-h-[44px] px-3 py-2 rounded-xl border text-left flex items-center justify-between gap-2 transition ${
                      n.isMastered
                        ? 'holo-btn-gold'
                        : 'holo-card-btn text-slate-100'
                    }`}
                  >
                    <div className="min-w-0 flex items-center gap-2">
                      {n.isMastered ? (
                        <Star className="w-4 h-4 text-amber-300 fill-amber-300 shrink-0" />
                      ) : n.pct > 0 ? (
                        <Play className="w-4 h-4 text-cyan-300 shrink-0" />
                      ) : (
                        <Moon className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                      )}
                      <span className="text-xs sm:text-sm font-medium truncate">
                        {n.pl.shortName}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono tabular-nums shrink-0 text-cyan-200">
                      {n.pct}%
                    </span>
                  </button>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Bottom progress summary & quick continue button */}
      <section className={`${isTeen ? 'tactical-panel' : 'holo-panel-gold'} rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4`}>
        <div className="flex-1 min-w-0 w-full">
          {isTeen ? (
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-sky-300 mb-1">
                Siguiente módulo recomendado
              </div>
              <p className="text-sm text-slate-200 leading-snug">
                Continúa con <span className="font-semibold text-white">{firstPending.pl.shortName}</span> para avanzar en tu ruta de estudio.
              </p>
            </div>
          ) : (
            <CompanionGuide
              mood={totalMastered > 0 ? 'celebrate' : 'welcome'}
              equippedAcc={profile.equippedGuideAcc}
              message={
                totalMastered > 0
                  ? `¡Cada estrella dorada es un tema que ya dominaste, ${profile.name}!`
                  : `Toca cualquier estrella de tus constelaciones, ${profile.name}, para empezar a iluminarlas.`
              }
              size={56}
              compact
            />
          )}
        </div>
        <div className="flex items-center gap-4 shrink-0 w-full sm:w-auto justify-between sm:justify-end">
          <div className="text-left sm:text-right tabular-nums text-xs space-y-0.5">
            <div className="text-amber-300 font-bold">★ Estrellas: {profile.stars}</div>
            <div className="text-cyan-200">Explorados: {totalMastered}/{totalTopics}</div>
          </div>
          <button
            type="button"
            onClick={() => {
              sfxTap();
              onSelectTopic(firstPending.area, firstPending.pl.level, firstPending.pl.id);
            }}
            className="min-h-[48px] px-5 rounded-2xl holo-btn-cyan font-display font-bold text-sm inline-flex items-center gap-2 whitespace-nowrap"
          >
            Continuar Misión <Rocket className="w-4 h-4" />
          </button>
        </div>
      </section>
        </>
      )}
    </div>
  );
};

