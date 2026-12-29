import React, { useState } from 'react';
import { ArrowLeft, Moon, Play, Sparkles, Sun, Zap } from 'lucide-react';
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
import { sfxTap } from '../lib/audio';

interface GalaxyMapScreenProps {
  profile: Profile;
  galaxy: GalaxyType;
  dailyLimitReached: boolean;
  onStartMission: (galaxy: GalaxyType, planetId: string | undefined, mode: MissionMode) => void;
  onBack: () => void;
}

export const GalaxyMapScreen: React.FC<GalaxyMapScreenProps> = ({
  profile,
  galaxy,
  dailyLimitReached,
  onStartMission,
  onBack,
}) => {
  const meta = GALAXY_META[galaxy];
  const planets = PLANET_CATALOG[galaxy];
  const [activeMoonPlanet, setActiveMoonPlanet] = useState<PlanetDef | null>(null);

  const masteredCount = planets.filter((p) => (profile.planetProgress[p.id] || 0) >= 100).length;
  const sunPct = profile.planetProgress[meta.sunId] || 0;
  const avgPct = Math.round(
    planets.reduce((acc, p) => acc + (profile.planetProgress[p.id] || 0), 0) / planets.length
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
          className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
          Galaxias
        </button>
        <div className="text-right tabular-nums">
          <div className="text-[11px] text-slate-400">Progreso del sistema</div>
          <div className="font-display text-lg font-bold" style={{ color: meta.accent }}>
            {masteredCount}/{planets.length} · {avgPct}%
          </div>
        </div>
      </div>

      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">{meta.title}</h1>
        <p className="text-sm text-slate-400 mt-0.5">{meta.subtitle}</p>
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

      {/* Interactive Orbital Solar System SVG */}
      <section className="rounded-3xl border border-slate-800/90 bg-[#0d1735]/90 p-3 sm:p-5 overflow-hidden">
        <svg
          viewBox="0 0 340 290"
          className="w-full max-w-[460px] mx-auto h-auto select-none"
          role="img"
          aria-label={`Sistema solar de ${meta.title}`}
        >
          <defs>
            <radialGradient id={`sun-glow-${galaxy}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fde047" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#f59e0b" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Orbital ellipse */}
          <ellipse
            cx="170"
            cy="145"
            rx="122"
            ry="102"
            fill="none"
            stroke="#334155"
            strokeWidth="1.8"
            strokeDasharray="6 6"
          />

          {/* Sun Boss in Center */}
          <g
            className={dailyLimitReached ? 'opacity-50' : 'cursor-pointer'}
            onClick={() => {
              if (dailyLimitReached) return;
              sfxTap();
              onStartMission(galaxy, meta.sunId, 'sun');
            }}
          >
            <circle cx="170" cy="145" r="54" fill={`url(#sun-glow-${galaxy})`} />
            <circle
              cx="170"
              cy="145"
              r="32"
              fill={sunPct >= 100 ? '#fde047' : '#f59e0b'}
              stroke="#fef9c3"
              strokeWidth="3"
            />
            <text x="170" y="142" textAnchor="middle" fontSize="11" fontWeight="800" fill="#081128">
              SOL
            </text>
            <text x="170" y="156" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#451a03">
              {sunPct >= 100 ? '100%' : 'JEFE'}
            </text>
          </g>

          {/* Orbiting Planets with SVG 0-100% progress rings */}
          {orbitPositions.map(({ pl, x, y, pct }) => {
            const r = 21;
            const circ = 2 * Math.PI * r;
            const dashOffset = circ - (pct / 100) * circ;
            return (
              <g
                key={pl.id}
                className={dailyLimitReached ? 'opacity-50' : 'cursor-pointer'}
                onClick={() => {
                  if (dailyLimitReached) return;
                  sfxTap();
                  onStartMission(galaxy, pl.id, 'planet');
                }}
              >
                {/* Progress ring track */}
                <circle cx={x} cy={y} r={r + 4} fill="#081128" stroke="#1e293b" strokeWidth="4" />
                <circle
                  cx={x}
                  cy={y}
                  r={r + 4}
                  fill="none"
                  stroke={pct >= 100 ? '#facc15' : pl.color}
                  strokeWidth="4"
                  strokeDasharray={circ}
                  strokeDashoffset={dashOffset}
                  strokeLinecap="round"
                  transform={`rotate(-90 ${x} ${y})`}
                />
                {/* Planet orb */}
                <circle cx={x} cy={y} r={r - 1} fill={pl.color} opacity={pct >= 100 ? 1 : 0.85} />
                {/* Cute orbiting moon dot */}
                <circle
                  cx={x + 24}
                  cy={y - 16}
                  r="6"
                  fill="#c7d2fe"
                  stroke="#081128"
                  strokeWidth="1.5"
                />
                {/* Percentage text */}
                <text x={x} y={y + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill="#081128">
                  {pct}%
                </text>
                {/* Label below/above */}
                <text
                  x={x}
                  y={y > 145 ? y + 39 : y - 31}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="700"
                  fill="#f1f5f9"
                >
                  {pl.shortName}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Sun Boss & Comet Mode Quick Actions */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            disabled={dailyLimitReached}
            onClick={() => {
              sfxTap();
              onStartMission(galaxy, meta.sunId, 'sun');
            }}
            className="min-h-[60px] px-4 py-3 rounded-2xl border border-amber-400/50 bg-amber-400/15 hover:bg-amber-400/25 text-left flex items-center justify-between gap-3 transition active:scale-[0.98] disabled:opacity-50"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0">
                <Sun className="w-5 h-5" />
              </div>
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
            className="min-h-[60px] px-4 py-3 rounded-2xl border border-fuchsia-400/45 bg-fuchsia-500/15 hover:bg-fuchsia-500/25 text-left flex items-center justify-between gap-3 transition active:scale-[0.98] disabled:opacity-50"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-fuchsia-400 text-slate-950 flex items-center justify-center shrink-0">
                <Zap className="w-5 h-5" />
              </div>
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
                className={`rounded-2xl border p-4 flex flex-col justify-between gap-3 ${
                  mastered
                    ? 'border-amber-400/40 bg-amber-400/10'
                    : 'border-slate-800 bg-[#0d1735]/90'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-3.5 h-3.5 rounded-full shrink-0"
                        style={{ backgroundColor: pl.color }}
                      />
                      <h3 className="font-display text-base font-bold text-white truncate">
                        {pl.name}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">{pl.subtitle}</p>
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
                    className="flex-1 min-h-[44px] px-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-semibold text-sm inline-flex items-center justify-center gap-1.5 transition active:scale-[0.98] disabled:opacity-50"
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
