import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Home,
  Lock,
  Play,
  Rocket,
  Sparkles,
  Star,
  Volume2,
} from 'lucide-react';
import { Profile } from '../types';
import {
  STAR_GALAXIES,
  StarGalaxyDef,
  StarMapGalaxyId,
  StarPlanetDef,
  StarTerritoryDef,
  getGalaxyCompletion,
  getPlanetCompletion,
  getUniverseTotals,
  isStarPlanetUnlocked,
  isTerritoryCompleted,
  isTerritoryEarthDone,
} from '../lib/starMapCatalog';
import { WorldChapterId } from '../lib/worldMapCatalog';
import {
  IllustratedPlanetSVG,
  RadiantSunSVG,
  SpiralGalaxySVG,
} from './StarMapArt';
import { EstrellitaAccessoryOverlay } from './CompanionGuide';
import { VISUAL_ASSETS } from '../lib/visualAssets';
import { sfxBad, sfxOk, sfxTap } from '../lib/audio';
import { speakText } from '../lib/speech';

interface InteractiveStarMapProps {
  profile: Profile;
  onUnlockWorld: (worldId: WorldChapterId, cost: number) => boolean;
  onOpenTerritory: (territoryId: string) => void;
}

type MapLevel = 'galaxies' | 'planets' | 'territories';
type TransitionAnim = 'arrive' | 'zoom-in-out' | 'zoom-out-out';

const TWINKLE_STARS = [
  { left: '6%', top: '14%', size: 2.5, delay: '0s' },
  { left: '15%', top: '42%', size: 1.8, delay: '0.8s' },
  { left: '24%', top: '20%', size: 2.2, delay: '1.4s' },
  { left: '34%', top: '76%', size: 2.0, delay: '0.4s' },
  { left: '43%', top: '12%', size: 2.6, delay: '1.9s' },
  { left: '52%', top: '62%', size: 1.7, delay: '0.7s' },
  { left: '61%', top: '24%', size: 2.4, delay: '2.1s' },
  { left: '72%', top: '70%', size: 2.0, delay: '1.1s' },
  { left: '79%', top: '18%', size: 2.7, delay: '0.2s' },
  { left: '88%', top: '46%', size: 1.9, delay: '1.6s' },
  { left: '94%', top: '78%', size: 2.3, delay: '0.9s' },
  { left: '11%', top: '82%', size: 2.1, delay: '2.4s' },
  { left: '48%', top: '88%', size: 1.6, delay: '1.3s' },
  { left: '68%', top: '38%', size: 2.0, delay: '0.5s' },
];

export const InteractiveStarMap: React.FC<InteractiveStarMapProps> = ({
  profile,
  onUnlockWorld,
  onOpenTerritory,
}) => {
  const [level, setLevel] = useState<MapLevel>('galaxies');
  const [selectedGalaxyId, setSelectedGalaxyId] = useState<StarMapGalaxyId>('palabra_viva');
  const [selectedPlanetId, setSelectedPlanetId] = useState<string>('g01_genesis');
  const [anim, setAnim] = useState<TransitionAnim>('arrive');
  const [focusedGalaxyIdx, setFocusedGalaxyIdx] = useState<number>(0);

  const universeTotals = useMemo(() => getUniverseTotals(profile), [profile]);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const dragState = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
    movedDist: 0,
    rafId: 0,
  });

  const activeGalaxy: StarGalaxyDef = useMemo(
    () => STAR_GALAXIES.find((g) => g.id === selectedGalaxyId) || STAR_GALAXIES[0],
    [selectedGalaxyId]
  );

  const activePlanet: StarPlanetDef = useMemo(
    () =>
      activeGalaxy.planets.find((p) => p.id === selectedPlanetId) ||
      activeGalaxy.planets[0],
    [activeGalaxy, selectedPlanetId]
  );

  const stopInertia = useCallback(() => {
    if (dragState.current.rafId) {
      cancelAnimationFrame(dragState.current.rafId);
      dragState.current.rafId = 0;
    }
  }, []);

  useEffect(() => {
    return () => stopInertia();
  }, [stopInertia]);

  // Reset horizontal scroll position gently when changing levels
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    stopInertia();
    if (level === 'planets') {
      // Center around the radiant Sun
      const target = Math.max(0, (el.scrollWidth - el.clientWidth) / 2);
      el.scrollLeft = target;
    } else if (level === 'galaxies') {
      el.scrollLeft = 0;
    }
  }, [level, selectedGalaxyId, stopInertia]);

  // Pointer drag + smooth inertia handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el) return;
    stopInertia();
    dragState.current.active = true;
    dragState.current.startX = e.clientX;
    dragState.current.lastX = e.clientX;
    dragState.current.startScrollLeft = el.scrollLeft;
    dragState.current.lastTime = performance.now();
    dragState.current.velocity = 0;
    dragState.current.movedDist = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el || !dragState.current.active) return;
    const dx = e.clientX - dragState.current.startX;
    dragState.current.movedDist = Math.max(dragState.current.movedDist, Math.abs(dx));
    el.scrollLeft = dragState.current.startScrollLeft - dx;

    const now = performance.now();
    const dt = Math.max(1, now - dragState.current.lastTime);
    dragState.current.velocity = (dragState.current.lastX - e.clientX) / dt; // px/ms
    dragState.current.lastX = e.clientX;
    dragState.current.lastTime = now;

    if (level === 'galaxies') {
      const approxIdx = Math.min(
        STAR_GALAXIES.length - 1,
        Math.max(0, Math.round((el.scrollLeft + el.clientWidth * 0.3 - 120) / 290))
      );
      setFocusedGalaxyIdx(approxIdx);
    }
  };

  const endDrag = () => {
    const el = scrollRef.current;
    if (!dragState.current.active) return;
    dragState.current.active = false;
    if (!el) return;

    const isCalm = document.documentElement.classList.contains('calm-sensory');
    if (isCalm) return;

    let v = dragState.current.velocity * 18; // frame velocity
    const step = () => {
      if (Math.abs(v) < 0.4) {
        dragState.current.rafId = 0;
        return;
      }
      el.scrollLeft += v;
      v *= 0.91;
      dragState.current.rafId = requestAnimationFrame(step);
    };
    dragState.current.rafId = requestAnimationFrame(step);
  };

  const scrollByAmount = (delta: number) => {
    const el = scrollRef.current;
    if (!el) return;
    sfxTap();
    el.scrollBy({ left: delta, behavior: 'smooth' });
  };

  const guardTap = () => dragState.current.movedDist < 9;

  // Smooth zoom transitions
  const zoomToGalaxy = (g: StarGalaxyDef) => {
    if (!guardTap()) return;
    sfxTap();
    setAnim('zoom-in-out');
    setTimeout(() => {
      setSelectedGalaxyId(g.id);
      setLevel('planets');
      setAnim('arrive');
      speakText(`Entramos a la galaxia ${g.name}.`);
    }, 200);
  };

  const zoomToPlanet = (p: StarPlanetDef) => {
    if (!guardTap()) return;
    const unlocked = isStarPlanetUnlocked(p, profile);
    if (!unlocked) {
      if (p.worldChapterId && profile.stars >= p.fuelCost) {
        const ok = onUnlockWorld(p.worldChapterId, p.fuelCost);
        if (ok) {
          sfxOk();
          speakText(`¡Desbloqueaste ${p.name}! Aterrizamos en su órbita.`);
          setAnim('zoom-in-out');
          setTimeout(() => {
            setSelectedPlanetId(p.id);
            setLevel('territories');
            setAnim('arrive');
          }, 210);
        }
      } else {
        sfxBad();
        const missing = Math.max(0, p.fuelCost - profile.stars);
        speakText(
          `${p.name} necesita ${p.fuelCost} estrellas. Te faltan ${missing} para viajar aquí.`
        );
      }
      return;
    }

    sfxTap();
    setAnim('zoom-in-out');
    setTimeout(() => {
      setSelectedPlanetId(p.id);
      setLevel('territories');
      setAnim('arrive');
      speakText(`Aterrizaje orbital en ${p.name}. Elige un territorio.`);
    }, 210);
  };

  const zoomBackToGalaxies = () => {
    sfxTap();
    setAnim('zoom-out-out');
    setTimeout(() => {
      setLevel('galaxies');
      setAnim('arrive');
    }, 185);
  };

  const zoomBackToPlanets = () => {
    sfxTap();
    setAnim('zoom-out-out');
    setTimeout(() => {
      setLevel('planets');
      setAnim('arrive');
    }, 185);
  };

  const handleEnterTerritory = (t: StarTerritoryDef) => {
    sfxTap();
    onOpenTerritory(t.id);
  };

  // Identify "next available" planet & territory for luminous pulse highlight
  const nextPlanetId = useMemo(() => {
    const first = activeGalaxy.planets.find(
      (p) => isStarPlanetUnlocked(p, profile) && !getPlanetCompletion(p, profile).isComplete
    );
    return first?.id || null;
  }, [activeGalaxy, profile]);

  const nextTerritoryId = useMemo(() => {
    const first = activePlanet.territories.find((t) => !isTerritoryCompleted(t, profile));
    return first?.id || activePlanet.territories[0]?.id || null;
  }, [activePlanet, profile]);

  // Dynamic quadrant nebula tint across all 7 galaxies
  const stageNebulaBg =
    level === 'galaxies'
      ? 'radial-gradient(ellipse 26% 52% at 8% 50%, rgba(251,191,36,0.20) 0%, transparent 72%), radial-gradient(ellipse 26% 52% at 24% 38%, rgba(56,189,248,0.18) 0%, transparent 72%), radial-gradient(ellipse 26% 52% at 40% 58%, rgba(52,211,153,0.18) 0%, transparent 72%), radial-gradient(ellipse 26% 52% at 55% 40%, rgba(163,230,53,0.16) 0%, transparent 72%), radial-gradient(ellipse 26% 52% at 70% 60%, rgba(251,146,60,0.18) 0%, transparent 72%), radial-gradient(ellipse 26% 52% at 84% 40%, rgba(244,114,182,0.18) 0%, transparent 72%), radial-gradient(ellipse 26% 52% at 96% 55%, rgba(167,139,250,0.20) 0%, transparent 72%)'
      : activeGalaxy.nebulaGradient;

  // Dynamic Estrellita message per level
  const estrellitaMessage = useMemo(() => {
    if (level === 'galaxies') {
      return `¡Desliza el universo, ${profile.name}! Toca una de las 7 galaxias para acercarte a su sistema solar.`;
    }
    if (level === 'planets') {
      return `Estás en ${activeGalaxy.name}, orbitando el ${activeGalaxy.sunName}. Toca un planeta brillante para aterrizar.`;
    }
    return `¡Aterrizaste en ${activePlanet.name}! Elige un territorio conectado por las rutas estelares para aprender y ganar estrellas.`;
  }, [activeGalaxy.name, activeGalaxy.sunName, activePlanet.name, level, profile.name]);

  const animClass =
    anim === 'arrive'
      ? 'starmap-zoom-arrive'
      : anim === 'zoom-in-out'
        ? 'starmap-zoom-depart'
        : 'starmap-zoom-out-depart';

  const currentAccent = level === 'galaxies' ? '#38bdf8' : activeGalaxy.accent;

  return (
    <section
      className="relative rounded-[2rem] border border-sky-300/30 bg-[#050b1c] overflow-hidden shadow-2xl select-none"
      style={{ minHeight: '540px' }}
    >
      {/* Dynamic Nebula Backdrop */}
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-700"
        style={{ background: stageNebulaBg }}
        aria-hidden="true"
      />

      {/* Subtle Radar Grid */}
      <div className="absolute inset-0 pointer-events-none starmap-radar-grid opacity-80" aria-hidden="true" />

      {/* Twinkling Starfield (softens/stops automatically in Calm Sensory Mode) */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {TWINKLE_STARS.map((st, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-white starmap-twinkle"
            style={{
              left: st.left,
              top: st.top,
              width: `${st.size}px`,
              height: `${st.size}px`,
              animationDelay: st.delay,
            }}
          />
        ))}
      </div>

      {/* Top HUD Bar inside Map */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 px-4 pt-4">
        <div className="flex items-center gap-2">
          {level === 'planets' && (
            <button
              type="button"
              onClick={zoomBackToGalaxies}
              className="min-h-[42px] px-4 rounded-full holo-pill inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-white hover:border-cyan-300 transition"
            >
              <ArrowLeft className="w-4 h-4 text-cyan-300" />
              Volver a Galaxias
            </button>
          )}
          {level === 'territories' && (
            <button
              type="button"
              onClick={zoomBackToPlanets}
              className="min-h-[42px] px-4 rounded-full holo-pill inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-white hover:border-cyan-300 transition"
            >
              <ArrowLeft className="w-4 h-4 text-cyan-300" />
              Volver a Planetas
            </button>
          )}
          {level === 'galaxies' && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/75 border border-sky-300/30 text-xs font-bold text-sky-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              7 Galaxias · Desliza y explora
            </div>
          )}
        </div>

        {/* Global progress & Combustible Estelar badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-300/45 text-amber-200 text-xs font-bold tabular-nums">
          <span className="text-sky-200 hidden sm:inline">
            {universeTotals.doneTerritories}/{universeTotals.totalTerritories} territorios ·
          </span>
          <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
          {profile.stars} ★
        </div>
      </div>

      {/* Subtle Side Arrows for Pan / Carousel on Level 1 & Level 2 */}
      {(level === 'galaxies' || level === 'planets') && (
        <>
          <button
            type="button"
            aria-label="Desplazar mapa a la izquierda"
            onClick={() => scrollByAmount(-320)}
            className="hidden sm:inline-flex items-center justify-center absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-slate-950/70 border border-sky-300/35 text-cyan-200 hover:border-cyan-300 hover:bg-slate-900/90 transition"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            aria-label="Desplazar mapa a la derecha"
            onClick={() => scrollByAmount(320)}
            className="hidden sm:inline-flex items-center justify-center absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-slate-950/70 border border-sky-300/35 text-cyan-200 hover:border-cyan-300 hover:bg-slate-900/90 transition"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      {/* ==================== ZOOMABLE STAGE ==================== */}
      <div className={`relative z-10 ${animClass}`}>
        {/* ---------- NIVEL 1: GALAXIAS (UNIVERSO DESLIZABLE) ---------- */}
        {level === 'galaxies' && (
          <div className="pt-2 pb-24 sm:pb-20">
            <div
              ref={scrollRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              onPointerLeave={endDrag}
              className="overflow-x-auto starmap-no-scrollbar cursor-grab active:cursor-grabbing px-6 sm:px-14"
              style={{ touchAction: 'pan-y' }}
            >
              <div className="relative w-[2120px] h-[390px] mx-auto">
                {/* Luminous dotted star routes connecting the 7 galaxies */}
                <svg
                  viewBox="0 0 2120 390"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  aria-hidden="true"
                >
                  {STAR_GALAXIES.slice(0, -1).map((from, idx) => {
                    const to = STAR_GALAXIES[idx + 1];
                    const midX = (from.pos.x + to.pos.x) / 2;
                    const ctrlY = idx % 2 === 0 ? 110 : 270;
                    return (
                      <path
                        key={`${from.id}-${to.id}`}
                        d={`M ${from.pos.x} ${from.pos.y} Q ${midX} ${ctrlY} ${to.pos.x} ${to.pos.y}`}
                        fill="none"
                        stroke={to.accent}
                        strokeOpacity="0.45"
                        strokeWidth="2.4"
                        strokeDasharray="8 8"
                        className="world-route-flow"
                      />
                    );
                  })}
                </svg>

                {/* 7 Spiral Galaxies */}
                {STAR_GALAXIES.map((g, idx) => {
                  const prog = getGalaxyCompletion(g, profile);
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => zoomToGalaxy(g)}
                      onMouseEnter={() => setFocusedGalaxyIdx(idx)}
                      style={{
                        left: `${g.pos.x}px`,
                        top: `${g.pos.y}px`,
                      }}
                      className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center focus:outline-none transition-transform hover:scale-105 active:scale-95"
                    >
                      <div className="relative">
                        <div
                          className="absolute inset-0 rounded-full blur-2xl opacity-45 pointer-events-none"
                          style={{ background: g.accent }}
                        />
                        <SpiralGalaxySVG
                          accent={g.accent}
                          secondary={g.secondary}
                          size={186}
                        />
                        {/* Completion badge */}
                        {prog.pct >= 100 && (
                          <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shadow-lg border-2 border-white">
                            <Star className="w-4 h-4 fill-slate-950" />
                          </div>
                        )}
                      </div>

                      {/* Numbered label */}
                      <div
                        className="mt-1 px-3.5 py-1 rounded-full text-[11px] font-extrabold tracking-wider uppercase border bg-slate-950/85"
                        style={{
                          color: g.accent,
                          borderColor: `${g.accent}66`,
                        }}
                      >
                        {g.numberLabel}
                      </div>
                      <div className="mt-1 text-xs font-semibold text-slate-200 tabular-nums">
                        {prog.donePlanets}/{prog.totalPlanets} planetas · {prog.pct}%
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick dot indicators for Level 1 */}
            <div className="flex items-center justify-center gap-2 mt-1">
              {STAR_GALAXIES.map((g, idx) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => {
                    const el = scrollRef.current;
                    if (el) el.scrollTo({ left: Math.max(0, g.pos.x - el.clientWidth / 2), behavior: 'smooth' });
                    setFocusedGalaxyIdx(idx);
                    sfxTap();
                  }}
                  aria-label={`Ir a ${g.name}`}
                  className={`h-2 rounded-full transition-all ${
                    focusedGalaxyIdx === idx ? 'w-7' : 'w-2.5 opacity-45'
                  }`}
                  style={{ backgroundColor: g.accent }}
                />
              ))}
            </div>
          </div>
        )}

        {/* ---------- NIVEL 2: PLANETAS (SISTEMA SOLAR CON SOL CENTRAL) ---------- */}
        {level === 'planets' && (
          <div className="pt-2 pb-24 sm:pb-20">
            <div className="text-center px-4 mb-1">
              <div
                className="text-[11px] font-extrabold uppercase tracking-[0.14em]"
                style={{ color: activeGalaxy.accent }}
              >
                {activeGalaxy.numberLabel}
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                {activeGalaxy.sunName}
              </h2>
            </div>

            <div
              ref={scrollRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              onPointerLeave={endDrag}
              className="overflow-x-auto starmap-no-scrollbar cursor-grab active:cursor-grabbing px-4"
              style={{ touchAction: 'pan-y' }}
            >
              <div className="relative w-[980px] h-[420px] mx-auto">
                {/* Dashed orbits & luminous connector lines */}
                <svg
                  viewBox="0 0 980 420"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  aria-hidden="true"
                >
                  <ellipse
                    cx="490"
                    cy="210"
                    rx="270"
                    ry="136"
                    fill="none"
                    stroke={activeGalaxy.accent}
                    strokeOpacity="0.22"
                    strokeWidth="1.6"
                    strokeDasharray="6 8"
                  />
                  {activeGalaxy.planets.map((p) => {
                    const px = 490 + p.orbit.x;
                    const py = 210 + p.orbit.y;
                    const unlocked = isStarPlanetUnlocked(p, profile);
                    return (
                      <line
                        key={`ray-${p.id}`}
                        x1="490"
                        y1="210"
                        x2={px}
                        y2={py}
                        stroke={unlocked ? p.accent : '#64748b'}
                        strokeOpacity={unlocked ? 0.55 : 0.35}
                        strokeWidth="2.2"
                        strokeDasharray="6 7"
                        className={unlocked ? 'world-route-flow' : undefined}
                      />
                    );
                  })}
                </svg>

                {/* Radiant Central Sun */}
                <div
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none flex flex-col items-center"
                >
                  {activeGalaxy.id === 'matematicas_logica' ? (
                    <div className="relative flex flex-col items-center">
                      <img
                        src="/assets/planets/sun_math_golden.png"
                        alt={activeGalaxy.sunName}
                        width={186}
                        height={186}
                        referrerPolicy="no-referrer"
                        className="w-[186px] h-[186px] object-contain select-none pointer-events-none"
                        style={{
                          filter: 'drop-shadow(0 0 26px rgba(251, 191, 36, 0.52))',
                        }}
                      />
                      <span className="-mt-4 px-3 py-0.5 rounded-full bg-slate-950/85 border border-amber-300/60 font-display text-[11px] font-extrabold text-amber-200 tracking-wide whitespace-nowrap shadow">
                        {activeGalaxy.sunName}
                      </span>
                    </div>
                  ) : (
                    <RadiantSunSVG
                      label={activeGalaxy.sunName}
                      accent={activeGalaxy.accent}
                      secondary={activeGalaxy.secondary}
                      coreColor={activeGalaxy.sunCore}
                      size={168}
                    />
                  )}
                </div>

                {/* Orbiting Illustrated Planets */}
                {activeGalaxy.planets.map((p) => {
                  const unlocked = isStarPlanetUnlocked(p, profile);
                  const prog = getPlanetCompletion(p, profile);
                  const isNext = unlocked && p.id === nextPlanetId;
                  const leftPx = 490 + p.orbit.x;
                  const topPx = 210 + p.orbit.y;

                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => zoomToPlanet(p)}
                      style={{
                        left: `${leftPx}px`,
                        top: `${topPx}px`,
                      }}
                      className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center focus:outline-none transition-transform hover:scale-108 active:scale-95"
                    >
                      <div className="relative">
                        {/* Luminous pulse for next available planet */}
                        {isNext && (
                          <span
                            className="absolute -inset-2 rounded-full border-2 starmap-next-pulse pointer-events-none"
                            style={{ borderColor: p.accent }}
                          />
                        )}
                        <IllustratedPlanetSVG
                          theme={p.theme}
                          accent={p.accent}
                          secondary={p.secondary}
                          ringColor={p.ringColor}
                          locked={!unlocked}
                          size={p.orbit.size}
                        />

                        {/* Golden completed star badge */}
                        {unlocked && prog.isComplete && (
                          <span className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center border-2 border-white shadow-lg">
                            <Star className="w-3.5 h-3.5 fill-slate-950" />
                          </span>
                        )}

                        {/* Subtle star lock badge */}
                        {!unlocked && (
                          <span className="absolute -top-1 -right-1 px-2 py-0.5 rounded-full bg-slate-950/90 border border-amber-300/60 text-amber-200 text-[10px] font-bold inline-flex items-center gap-0.5 shadow">
                            <Lock className="w-2.5 h-2.5" /> {p.fuelCost}★
                          </span>
                        )}
                      </div>

                      <div className="mt-0.5 px-3 py-0.5 rounded-full bg-slate-950/85 border border-white/15 text-xs font-bold text-white whitespace-nowrap shadow">
                        {p.shortName}
                      </div>
                      <div
                        className="text-[10px] font-semibold tabular-nums mt-0.5"
                        style={{ color: unlocked ? p.accent : '#fbbf24' }}
                      >
                        {unlocked
                          ? prog.isComplete
                            ? 'Completado'
                            : `${prog.pct}%`
                          : profile.stars >= p.fuelCost
                            ? '¡Toca para desbloquear!'
                            : `Requiere ${p.fuelCost} ★`}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ---------- NIVEL 3: ATERRIZAJE ORBITAL (PLANETA GIGANTE + TERRITORIOS) ---------- */}
        {level === 'territories' && (
          <div className="relative px-4 pt-3 pb-28 sm:pb-24">
            <div className="text-center mb-2">
              <div
                className="text-[11px] font-extrabold uppercase tracking-[0.14em]"
                style={{ color: activePlanet.accent }}
              >
                {activePlanet.verseOrTag} · Aterrizaje Orbital
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {activePlanet.name}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
                {activePlanet.subtitle}
              </p>
            </div>

            <div className="hidden sm:block relative w-full max-w-[780px] h-[400px] mx-auto">
              {/* Luminous dashed star routes radiating from planet center */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                {activePlanet.territories.map((t) => (
                  <line
                    key={`tr-line-${t.id}`}
                    x1="50"
                    y1="50"
                    x2={t.pos.x}
                    y2={t.pos.y}
                    stroke={activePlanet.accent}
                    strokeOpacity="0.6"
                    strokeWidth="0.6"
                    strokeDasharray="2 2"
                    className="world-route-flow"
                  />
                ))}
                <circle
                  cx="50"
                  cy="50"
                  r="33"
                  fill="none"
                  stroke={activePlanet.accent}
                  strokeOpacity="0.22"
                  strokeWidth="0.4"
                  strokeDasharray="1.8 2.4"
                />
              </svg>

              {/* Giant centered Planet with radiant atmosphere */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                <div
                  className="absolute -inset-6 rounded-full blur-3xl opacity-45"
                  style={{ background: activePlanet.accent }}
                />
                <IllustratedPlanetSVG
                  theme={activePlanet.theme}
                  accent={activePlanet.accent}
                  secondary={activePlanet.secondary}
                  ringColor={activePlanet.ringColor}
                  size={216}
                />
              </div>

              {/* Connected Interactive Territory Islands */}
              {activePlanet.territories.map((t) => {
                const done = isTerritoryCompleted(t, profile);
                const earthDone = isTerritoryEarthDone(t, profile);
                const isNext = !done && t.id === nextTerritoryId;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => handleEnterTerritory(t)}
                    style={{
                      left: `${t.pos.x}%`,
                      top: `${t.pos.y}%`,
                    }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 w-[204px] rounded-2xl border border-sky-300/35 bg-[#07152e]/92 hover:bg-[#0d2147] p-3 text-left shadow-xl transition-transform hover:scale-105 active:scale-95"
                  >
                    {/* Luminous pulse ring on next territory */}
                    {isNext && (
                      <span
                        className="absolute -inset-1 rounded-2xl border-2 starmap-next-pulse pointer-events-none"
                        style={{ borderColor: activePlanet.accent }}
                      />
                    )}
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-display text-sm font-bold text-white leading-tight">
                        {t.title}
                      </span>
                      <div className="flex items-center gap-1 shrink-0">
                        {earthDone && (
                          <span
                            title="Misión en la Tierra completada"
                            className="w-5 h-5 rounded-full bg-emerald-500/25 border border-emerald-300/60 text-emerald-200 flex items-center justify-center"
                          >
                            <Home className="w-3 h-3" />
                          </span>
                        )}
                        {done ? (
                          <span className="w-6 h-6 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center">
                            <Star className="w-3.5 h-3.5 fill-slate-950" />
                          </span>
                        ) : (
                          <span
                            className="w-6 h-6 rounded-full flex items-center justify-center"
                            style={{
                              backgroundColor: `${activePlanet.accent}28`,
                              color: activePlanet.accent,
                            }}
                          >
                            <Play className="w-3 h-3 fill-current" />
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-snug mt-1">
                      {t.subtitle}
                    </p>
                    <div
                      className="mt-1.5 text-[10px] font-bold inline-flex items-center gap-1"
                      style={{ color: done ? '#fde047' : activePlanet.accent }}
                    >
                      {done ? 'Explorado · Repasar' : (
                        <>
                          <Rocket className="w-2.5 h-2.5" /> Entrar
                        </>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Clean mobile orbital landing layout */}
            <div className="sm:hidden space-y-4">
              <div className="flex justify-center py-2">
                <div className="relative">
                  <div
                    className="absolute -inset-4 rounded-full blur-2xl opacity-45"
                    style={{ background: activePlanet.accent }}
                  />
                  <IllustratedPlanetSVG
                    theme={activePlanet.theme}
                    accent={activePlanet.accent}
                    secondary={activePlanet.secondary}
                    ringColor={activePlanet.ringColor}
                    size={148}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-2.5">
                {activePlanet.territories.map((t) => {
                  const done = isTerritoryCompleted(t, profile);
                  const earthDone = isTerritoryEarthDone(t, profile);
                  const isNext = !done && t.id === nextTerritoryId;
                  return (
                    <button
                      key={`mob-${t.id}`}
                      type="button"
                      onClick={() => handleEnterTerritory(t)}
                      className="relative rounded-2xl border border-sky-300/35 bg-[#07152e]/92 p-3.5 text-left flex items-center justify-between gap-3 active:scale-[0.98] transition"
                    >
                      {isNext && (
                        <span
                          className="absolute -inset-0.5 rounded-2xl border-2 starmap-next-pulse pointer-events-none"
                          style={{ borderColor: activePlanet.accent }}
                        />
                      )}
                      <div className="min-w-0">
                        <div className="font-display text-sm font-bold text-white leading-tight">
                          {t.title}
                        </div>
                        <div className="text-xs text-slate-300 mt-0.5">{t.subtitle}</div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {earthDone && (
                          <span
                            title="Misión en la Tierra completada"
                            className="w-6 h-6 rounded-full bg-emerald-500/25 border border-emerald-300/60 text-emerald-200 flex items-center justify-center"
                          >
                            <Home className="w-3.5 h-3.5" />
                          </span>
                        )}
                        {done ? (
                          <span className="w-7 h-7 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center">
                            <Star className="w-3.5 h-3.5 fill-slate-950" />
                          </span>
                        ) : (
                          <span
                            className="w-7 h-7 rounded-full flex items-center justify-center"
                            style={{
                              backgroundColor: `${activePlanet.accent}28`,
                              color: activePlanet.accent,
                            }}
                          >
                            <Play className="w-3.5 h-3.5 fill-current" />
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ==================== TARJETA HOLOGRÁFICA FIJA DE ESTRELLITA (ESQ. INF. IZQ.) ==================== */}
      <div className="relative sm:absolute sm:left-4 sm:bottom-4 z-30 mx-3 mb-3 sm:m-0 sm:max-w-[330px]">
        <div
          className="rounded-2xl border bg-[#061229]/90 backdrop-blur-md p-2.5 flex items-center gap-2.5 shadow-xl"
          style={{ borderColor: `${currentAccent}66` }}
        >
          <div className="relative w-12 h-12 shrink-0 flex items-center justify-center">
            <img
              src={VISUAL_ASSETS.estrellitaMascot}
              alt="Estrellita"
              className="w-12 h-12 object-cover rounded-full border border-white/25"
            />
            <EstrellitaAccessoryOverlay acc={profile.equippedGuideAcc} size={48} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <span
                className="text-[10px] font-extrabold uppercase tracking-wider"
                style={{ color: currentAccent }}
              >
                Estrellita
              </span>
              <button
                type="button"
                aria-label="Escuchar mensaje de Estrellita"
                onClick={() => {
                  sfxTap();
                  speakText(estrellitaMessage);
                }}
                className="p-1 rounded-lg bg-white/10 hover:bg-white/20 text-cyan-200 transition"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-[11px] sm:text-xs text-slate-100 leading-snug mt-0.5">
              {estrellitaMessage}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
