import React, { useMemo, useState } from 'react';
import { BookOpen, Check, Compass, Lock, Music, Play, Rocket, Sparkles, Star } from 'lucide-react';
import { AppScreen, GalaxyType, Profile } from '../types';
import { WORLD_CHAPTERS, WorldActivityDef, WorldChapterDef, WorldChapterId } from '../lib/worldMapCatalog';
import { sfxBad, sfxOk, sfxTap } from '../lib/audio';
import { speakText } from '../lib/speech';

interface WorldMapViewProps {
  profile: Profile;
  onUnlockWorld: (worldId: WorldChapterId, cost: number) => boolean;
  onLaunchGalaxy: (galaxy: GalaxyType, level?: number, planetId?: string) => void;
  onOpenScreen: (screen: AppScreen) => void;
}

const PILLAR_ICON: Record<WorldActivityDef['pillar'], React.ComponentType<{ className?: string }>> = {
  'Palabra Viva': BookOpen,
  'Mente Curiosa': Compass,
  Música: Music,
};

const PILLAR_TONE: Record<WorldActivityDef['pillar'], string> = {
  'Palabra Viva': 'text-amber-300 border-amber-300/35 bg-amber-500/12',
  'Mente Curiosa': 'text-emerald-300 border-emerald-300/35 bg-emerald-500/12',
  Música: 'text-fuchsia-300 border-fuchsia-300/35 bg-fuchsia-500/12',
};

export const WorldMapView: React.FC<WorldMapViewProps> = ({
  profile,
  onUnlockWorld,
  onLaunchGalaxy,
  onOpenScreen,
}) => {
  const unlockedSet = useMemo(
    () => new Set(['genesis', ...(profile.unlockedWorlds || [])]),
    [profile.unlockedWorlds]
  );

  const [selectedId, setSelectedId] = useState<WorldChapterId>('genesis');
  const selectedWorld: WorldChapterDef =
    WORLD_CHAPTERS.find((w) => w.id === selectedId) || WORLD_CHAPTERS[0];
  const isSelectedUnlocked = unlockedSet.has(selectedWorld.id);

  const handleSelectWorld = (w: WorldChapterDef) => {
    sfxTap();
    setSelectedId(w.id);
    if (unlockedSet.has(w.id)) {
      speakText(`${w.name}. ${w.summary}`);
    } else {
      speakText(`${w.name} necesita ${w.fuelCost} estrellas de combustible estelar para viajar.`);
    }
  };

  const handleUnlockClick = (w: WorldChapterDef) => {
    if (profile.stars < w.fuelCost) {
      sfxBad();
      speakText(`Necesitas ${w.fuelCost - profile.stars} estrellas más para viajar a ${w.name}.`);
      return;
    }
    const ok = onUnlockWorld(w.id, w.fuelCost);
    if (ok) {
      sfxOk();
      speakText(`¡Despegamos hacia ${w.name}! Ya puedes explorar sus misiones.`);
    }
  };

  const handleLaunchActivity = (act: WorldActivityDef) => {
    sfxTap();
    if (act.kind === 'galaxy' && act.galaxy) {
      onLaunchGalaxy(act.galaxy, act.level, act.planetId);
    } else if (act.screen) {
      onOpenScreen(act.screen);
    }
  };

  return (
    <div className="space-y-4">
      {/* Interactive SVG Route Map */}
      <section className="holo-panel rounded-3xl p-4 sm:p-5 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-white">
              Ruta de Mundos Bíblicos y Científicos
            </h2>
            <p className="text-xs text-slate-300">
              Usa tus estrellas ganadas (1 por misión completa) como Combustible Estelar para avanzar.
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-300/40 text-amber-200 text-xs font-bold tabular-nums">
            <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
            Combustible: {profile.stars} ★
          </div>
        </div>

        <div className="holo-well rounded-2xl p-2 sm:p-3 overflow-x-auto">
          <svg
            viewBox="0 0 680 250"
            className="w-full min-w-[540px] h-[220px] sm:h-[250px] select-none"
            role="img"
            aria-label="Mapa progresivo de planetas conectados por rutas luminosas"
          >
            <defs>
              <filter id="worldGlow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              {WORLD_CHAPTERS.map((w) => (
                <radialGradient key={`grad-${w.id}`} id={`planetGrad-${w.id}`} cx="32%" cy="28%" r="72%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
                  <stop offset="32%" stopColor={w.accent} stopOpacity="1" />
                  <stop offset="100%" stopColor="#0f172a" stopOpacity="0.95" />
                </radialGradient>
              ))}
            </defs>

            {/* Subtle background star specks */}
            <circle cx="48" cy="40" r="1.4" fill="#cbd5e1" opacity="0.45" />
            <circle cx="170" cy="34" r="1.2" fill="#bae6fd" opacity="0.4" />
            <circle cx="350" cy="212" r="1.5" fill="#fde68a" opacity="0.45" />
            <circle cx="512" cy="46" r="1.3" fill="#e9d5ff" opacity="0.45" />
            <circle cx="634" cy="202" r="1.4" fill="#bae6fd" opacity="0.4" />

            {/* Connecting luminous routes */}
            {WORLD_CHAPTERS.slice(0, -1).map((from, i) => {
              const to = WORLD_CHAPTERS[i + 1];
              const unlocked = unlockedSet.has(to.id);
              const midX = (from.coords.x + to.coords.x) / 2;
              const ctrlY = i % 2 === 0 ? Math.min(from.coords.y, to.coords.y) - 24 : Math.max(from.coords.y, to.coords.y) + 28;
              const d = `M ${from.coords.x} ${from.coords.y} Q ${midX} ${ctrlY} ${to.coords.x} ${to.coords.y}`;
              return (
                <g key={`route-${from.id}-${to.id}`}>
                  <path
                    d={d}
                    fill="none"
                    stroke={unlocked ? to.accent : '#475569'}
                    strokeOpacity={unlocked ? 0.25 : 0.35}
                    strokeWidth={unlocked ? 8 : 3}
                    strokeLinecap="round"
                  />
                  <path
                    d={d}
                    fill="none"
                    stroke={unlocked ? to.accent : '#94a3b8'}
                    strokeOpacity={unlocked ? 0.92 : 0.55}
                    strokeWidth={unlocked ? 3 : 2}
                    strokeLinecap="round"
                    className={unlocked ? 'world-route-flow' : undefined}
                    strokeDasharray={unlocked ? '8 6' : '4 8'}
                  />
                </g>
              );
            })}

            {/* Planet nodes */}
            {WORLD_CHAPTERS.map((w) => {
              const unlocked = unlockedSet.has(w.id);
              const isSelected = selectedId === w.id;
              const r = isSelected ? 34 : 29;
              return (
                <g
                  key={w.id}
                  transform={`translate(${w.coords.x}, ${w.coords.y})`}
                  className="cursor-pointer"
                  onClick={() => handleSelectWorld(w)}
                >
                  {/* Selection halo */}
                  {isSelected && (
                    <circle
                      r={r + 11}
                      fill="none"
                      stroke={w.accent}
                      strokeOpacity="0.85"
                      strokeWidth="2.5"
                      strokeDasharray="6 4"
                    />
                  )}

                  {/* Outer glow */}
                  <circle
                    r={r + 5}
                    fill={unlocked ? w.accent : '#475569'}
                    opacity={unlocked ? 0.2 : 0.08}
                  />

                  {/* Saturn-style ring */}
                  {w.ringColor && (
                    <ellipse
                      rx={r + 16}
                      ry="10"
                      fill="none"
                      stroke={unlocked ? w.ringColor : 'rgba(148,163,184,0.3)'}
                      strokeWidth="4"
                      transform="rotate(-14)"
                    />
                  )}

                  {/* Planet body */}
                  <circle
                    r={r}
                    fill={unlocked ? `url(#planetGrad-${w.id})` : '#1e293b'}
                    stroke={unlocked ? '#f8fafc' : '#64748b'}
                    strokeWidth={isSelected ? 2.5 : 1.8}
                    filter={unlocked ? 'url(#worldGlow)' : undefined}
                  />

                  {/* Order number or lock text */}
                  <text
                    y={unlocked ? 5 : 4}
                    textAnchor="middle"
                    fontSize={unlocked ? '16' : '11'}
                    fontWeight="800"
                    fill={unlocked ? '#061224' : '#e2e8f0'}
                  >
                    {unlocked ? w.order : `${w.fuelCost}★`}
                  </text>

                  {/* Planet label below */}
                  <text
                    y={r + 21}
                    textAnchor="middle"
                    fontSize="12.5"
                    fontWeight="700"
                    fill={isSelected ? '#ffffff' : unlocked ? '#e2e8f0' : '#94a3b8'}
                  >
                    {w.name}
                  </text>
                  <text
                    y={r + 36}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="600"
                    fill={unlocked ? w.accent : '#fbbf24'}
                  >
                    {unlocked ? 'Desbloqueado' : `Requiere ${w.fuelCost} ★`}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Accessible pill buttons below map for fast mobile switching */}
        <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
          {WORLD_CHAPTERS.map((w) => {
            const unlocked = unlockedSet.has(w.id);
            const active = selectedId === w.id;
            return (
              <button
                key={w.id}
                type="button"
                onClick={() => handleSelectWorld(w)}
                className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs font-semibold flex items-center justify-between gap-2 transition ${
                  active
                    ? 'border-cyan-300 bg-cyan-400/18 text-white'
                    : 'border-sky-300/20 bg-[#081532]/75 text-slate-200 hover:border-sky-200/45'
                }`}
              >
                <span className="truncate">{w.shortName}</span>
                {unlocked ? (
                  <Check className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                ) : (
                  <span className="inline-flex items-center gap-0.5 text-amber-300 tabular-nums shrink-0">
                    <Lock className="w-3 h-3" /> {w.fuelCost}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Selected Planet Chapter Card */}
      <section
        className="holo-panel rounded-3xl p-4 sm:p-5 space-y-4"
        style={{ borderColor: `${selectedWorld.accent}55` }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold" style={{ color: selectedWorld.accent }}>
              <Sparkles className="w-3.5 h-3.5" />
              <span>Capítulo {selectedWorld.order} · {selectedWorld.verse}</span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
              {selectedWorld.name}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">{selectedWorld.summary}</p>
          </div>

          {!isSelectedUnlocked && (
            <button
              type="button"
              onClick={() => handleUnlockClick(selectedWorld)}
              className="min-h-[48px] px-5 rounded-2xl holo-btn-gold font-display font-bold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
            >
              <Rocket className="w-4 h-4" />
              Desbloquear ({selectedWorld.fuelCost} ★)
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {selectedWorld.activities.map((act) => {
            const Icon = PILLAR_ICON[act.pillar];
            return (
              <button
                key={act.id}
                type="button"
                disabled={!isSelectedUnlocked}
                onClick={() => handleLaunchActivity(act)}
                className={`min-h-[82px] p-3.5 rounded-2xl border text-left transition flex items-start justify-between gap-3 ${
                  isSelectedUnlocked
                    ? 'holo-card-btn hover:border-cyan-300/60'
                    : 'border-slate-700/60 bg-slate-900/50 opacity-60 cursor-not-allowed'
                }`}
              >
                <div className="min-w-0 space-y-1">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border text-[11px] font-semibold ${PILLAR_TONE[act.pillar]}`}
                  >
                    <Icon className="w-3 h-3" /> {act.pillar}
                  </span>
                  <div className="font-display text-sm sm:text-base font-bold text-white leading-tight">
                    {act.title}
                  </div>
                  <p className="text-xs text-slate-300 leading-snug">{act.subtitle}</p>
                </div>
                <div className="shrink-0 mt-1">
                  {isSelectedUnlocked ? (
                    <span className="w-9 h-9 rounded-xl bg-cyan-400/15 border border-cyan-300/40 text-cyan-200 flex items-center justify-center">
                      <Play className="w-4 h-4" />
                    </span>
                  ) : (
                    <Lock className="w-4 h-4 text-slate-400" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
