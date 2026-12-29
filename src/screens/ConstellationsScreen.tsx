import React from 'react';
import { ArrowLeft, Moon, Play, Star } from 'lucide-react';
import { GALAXY_META, GALAXY_ORDER, GalaxyType, PLANET_CATALOG, Profile } from '../types';
import { CompanionGuide } from '../components/CompanionGuide';
import { sfxTap } from '../lib/audio';

interface ConstellationsScreenProps {
  profile: Profile;
  onSelectTopic: (area: GalaxyType, level: number, planetId?: string) => void;
  onBack: () => void;
}

function getNodeCoords(index: number, total: number): { x: number; y: number } {
  const startX = 34;
  const endX = 286;
  const x = total === 1 ? 160 : startX + (index / (total - 1)) * (endX - startX);
  const yOffsets = [68, 34, 72, 30, 66];
  return { x, y: yOffsets[index % yOffsets.length] };
}

export const ConstellationsScreen: React.FC<ConstellationsScreenProps> = ({
  profile,
  onSelectTopic,
  onBack,
}) => {
  const totalTopics = GALAXY_ORDER.reduce((acc, g) => acc + PLANET_CATALOG[g].length, 0);
  const totalMastered = GALAXY_ORDER.reduce(
    (acc, g) => acc + PLANET_CATALOG[g].filter((pl) => (profile.planetProgress[pl.id] || 0) >= 100).length,
    0
  );

  return (
    <div className="mx-auto max-w-4xl px-4 pb-24 pt-2 space-y-5">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            sfxTap();
            onBack();
          }}
          className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
          Estación
        </button>
        <div className="text-right tabular-nums">
          <div className="text-xs text-slate-400">Planetas dominados</div>
          <div className="font-display text-lg font-bold text-amber-300">
            {totalMastered} / {totalTopics}
          </div>
        </div>
      </div>

      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
          Mapa de Constelaciones
        </h1>
        <p className="text-sm text-slate-400 mt-0.5">
          Las estrellas doradas ya las dominaste al 100%. Toca cualquier planeta para entrenar.
        </p>
      </div>

      <CompanionGuide
        mood={totalMastered > 0 ? 'celebrate' : 'welcome'}
        message={
          totalMastered > 0
            ? `¡Mira qué hermosa brilla tu galaxia, ${profile.name}! Cada planeta al 100% abre un Cofre Galáctico.`
            : `Toca cualquier estrella de tus 4 constelaciones, ${profile.name}, para empezar a iluminarlas.`
        }
        size={60}
        compact
      />

      <div className="space-y-4">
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

          return (
            <section
              key={area}
              className="rounded-3xl border border-slate-800/90 bg-[#0d1735]/90 p-4 sm:p-5 overflow-hidden"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <div>
                  <h2 className="font-display text-lg font-bold text-white">{meta.title}</h2>
                  <div className="text-xs text-slate-400">
                    {masteredCount} / {planets.length} planetas al 100%
                  </div>
                </div>
                <span className="text-xs font-mono font-semibold tabular-nums" style={{ color: meta.accent }}>
                  {meta.planetName}
                </span>
              </div>

              <div className="rounded-2xl bg-[#081128] border border-slate-800/80 p-2 sm:p-3 overflow-x-auto">
                <svg
                  viewBox="0 0 320 110"
                  className="w-full min-w-[280px] h-[112px] select-none"
                  role="img"
                  aria-label={`Constelación de ${meta.title}`}
                >
                  {nodes.slice(0, -1).map((n, i) => {
                    const next = nodes[i + 1];
                    return (
                      <line
                        key={`line-${n.pl.id}`}
                        x1={n.x}
                        y1={n.y}
                        x2={next.x}
                        y2={next.y}
                        stroke={n.isMastered ? '#facc15' : '#334155'}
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
                      {n.isMastered && <circle cx={n.x} cy={n.y} r="18" fill="#facc15" opacity="0.18" />}
                      <circle
                        cx={n.x}
                        cy={n.y}
                        r={n.isMastered ? 13 : 11}
                        fill={n.isMastered ? '#facc15' : n.pl.color}
                        stroke={n.isMastered ? '#fef08a' : '#e0f2fe'}
                        strokeWidth="2"
                      />
                      <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#081128">
                        {n.pl.level}
                      </text>
                      <text
                        x={n.x}
                        y={n.y > 52 ? n.y + 26 : n.y - 18}
                        textAnchor="middle"
                        fontSize="8.5"
                        fontWeight="600"
                        fill={n.isMastered ? '#fde047' : '#cbd5e1'}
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
                    className={`min-h-[46px] px-3 py-2 rounded-xl border text-left flex items-center justify-between gap-2 transition ${
                      n.isMastered
                        ? 'border-amber-400/35 bg-amber-400/10 text-amber-100 hover:bg-amber-400/15'
                        : 'border-slate-700/80 bg-[#081128]/70 text-slate-100 hover:border-cyan-400/60'
                    }`}
                  >
                    <div className="min-w-0 flex items-center gap-2">
                      {n.isMastered ? (
                        <Star className="w-4 h-4 text-amber-300 fill-amber-300 shrink-0" />
                      ) : n.pct > 0 ? (
                        <Play className="w-4 h-4 text-cyan-300 shrink-0" />
                      ) : (
                        <Moon className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      )}
                      <span className="text-xs sm:text-sm font-medium truncate">
                        {n.pl.shortName}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono tabular-nums shrink-0">
                      {n.pct}%
                    </span>
                  </button>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
