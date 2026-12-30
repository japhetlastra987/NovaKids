import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Clock,
  Play,
  RotateCw,
  Shield,
  Star,
  Square,
  Zap,
} from 'lucide-react';
import { GROWTH_MINDSET_FAIL_MESSAGE, GameType, Profile } from '../types';
import { AvatarSVG, ShipSVG, drawAvatarOnCanvas, drawShipOnCanvas, getTrailColors } from '../components/VectorArt';
import { PianoTilesGame } from '../components/PianoTilesGame';
import { sfxBad, sfxGold, sfxJump, sfxLineClear, sfxOk, sfxTap, sfxTick } from '../lib/audio';
import { ARCADE_TIME_UP_MESSAGE, formatMmSs } from '../lib/storage';
import { speakText } from '../lib/speech';

interface ArcadeScreenProps {
  profile: Profile;
  secondsRemaining: number;
  dailyGoalMet: boolean;
  raceBonus?: boolean;
  onConsumeSecond: () => void;
  onAddStars: (stars: number) => void;
  onExit: () => void;
}

const GAMES: Array<{ id: GameType; label: string; short: string; color: string }> = [
  { id: 'race', label: 'Carreras Lunares', short: 'Carreras', color: '#facc15' },
  { id: 'dash', label: 'Geometry Dash Neón', short: 'Dash Neón', color: '#22d3ee' },
  { id: 'tetris', label: 'Tetris Galáctico', short: 'Tetris', color: '#a78bfa' },
  { id: 'mem', label: 'Memorama Espacial', short: 'Memorama', color: '#34d399' },
  { id: 'tiles', label: 'Piano Tiles: Campanitas', short: 'Campanitas', color: '#f472b6' },
];

export const ArcadeScreen: React.FC<ArcadeScreenProps> = ({
  profile,
  secondsRemaining,
  dailyGoalMet,
  raceBonus = false,
  onConsumeSecond,
  onAddStars,
  onExit,
}) => {
  const [phase, setPhase] = useState<'roulette' | 'playing' | 'done'>(() =>
    dailyGoalMet && secondsRemaining > 0 ? 'roulette' : 'done'
  );
  const [selectedGame, setSelectedGame] = useState<GameType>('race');
  const [wheelAngle, setWheelAngle] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [spunOnce, setSpunOnce] = useState(false);
  const [timerPaused, setTimerPaused] = useState(false);
  const [timeExhausted, setTimeExhausted] = useState(secondsRemaining <= 0);

  const [score, setScore] = useState(0);
  const [bonusStars, setBonusStars] = useState(0);
  const dragStartRef = useRef<number | null>(null);
  const scoreRef = useRef(0);
  const timerPausedRef = useRef(false);
  const secondsRef = useRef(secondsRemaining);
  const onConsumeSecondRef = useRef(onConsumeSecond);
  const onAddStarsRef = useRef(onAddStars);
  timerPausedRef.current = timerPaused;
  secondsRef.current = secondsRemaining;
  onConsumeSecondRef.current = onConsumeSecond;
  onAddStarsRef.current = onAddStars;

  useEffect(() => {
    scoreRef.current = score;
  }, [score]);

  // Persistent countdown while playing — decrements localStorage-backed reward timer
  useEffect(() => {
    if (phase !== 'playing') return;
    const id = window.setInterval(() => {
      if (timerPausedRef.current) return;
      if (secondsRef.current <= 1) {
        onConsumeSecondRef.current();
        window.clearInterval(id);
        setBonusStars(0);
        setTimeExhausted(true);
        sfxOk();
        speakText(ARCADE_TIME_UP_MESSAGE, 0.92);
        setPhase('done');
        return;
      }
      onConsumeSecondRef.current();
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  // Guard if parent/storage reduces remaining time to 0 or locks arcade mid-session
  useEffect(() => {
    if (phase === 'playing' && (!dailyGoalMet || secondsRemaining <= 0)) {
      setBonusStars(0);
      setTimeExhausted(secondsRemaining <= 0);
      if (secondsRemaining <= 0) {
        sfxOk();
        speakText(ARCADE_TIME_UP_MESSAGE, 0.92);
      }
      setPhase('done');
    }
  }, [dailyGoalMet, secondsRemaining, phase]);

  const finishGameNow = () => {
    setBonusStars(0);
    setTimeExhausted(secondsRemaining <= 0);
    if (scoreRef.current <= 0) {
      speakText(GROWTH_MINDSET_FAIL_MESSAGE, 0.92);
    }
    setPhase('done');
  };

  const spinWheel = () => {
    if (spinning || !dailyGoalMet || secondsRemaining <= 0) return;
    setSpinning(true);
    setSpunOnce(false);
    sfxTap();
    const targetIdx = Math.floor(Math.random() * GAMES.length);
    // 10 balanced segments (2x each game)
    const chosenSeg = targetIdx + (Math.random() > 0.5 ? GAMES.length : 0);
    const segAngle = 360 / (GAMES.length * 2);
    const landingCenter = chosenSeg * segAngle + segAngle / 2;
    const finalAngle = wheelAngle + 1440 + (360 - (landingCenter % 360) - (wheelAngle % 360));
    setWheelAngle(finalAngle);

    let tick = 0;
    const tickId = window.setInterval(() => {
      sfxTick(tick++);
      if (tick >= 16) window.clearInterval(tickId);
    }, 125);

    window.setTimeout(() => {
      window.clearInterval(tickId);
      setSpinning(false);
      setSpunOnce(true);
      setSelectedGame(GAMES[chosenSeg % GAMES.length].id);
      sfxOk();
    }, 2400);
  };

  const startPlaying = (gameId?: GameType) => {
    if (!dailyGoalMet || secondsRemaining <= 0) {
      setTimeExhausted(secondsRemaining <= 0);
      setPhase('done');
      return;
    }
    if (gameId) setSelectedGame(gameId);
    setScore(0);
    scoreRef.current = 0;
    setTimeExhausted(false);
    setPhase('playing');
  };

  const activeGameMeta = GAMES.find((g) => g.id === selectedGame)!;
  const formattedReward = formatMmSs(secondsRemaining);

  return (
    <main className="relative z-10 min-h-dvh mx-auto max-w-4xl px-4 py-4 pb-10">
      {/* Header */}
      <header className="flex items-center justify-between gap-3 mb-4">
        <button
          onClick={onExit}
          aria-label="Volver a la estación"
          className="holo-circle-btn w-11 h-11 text-cyan-200"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        {phase === 'playing' ? (
          <div className="holo-pill rounded-full px-5 py-2 flex items-center gap-4 text-sm font-bold tabular-nums">
            <span className="text-cyan-300 inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4" /> {formattedReward}
            </span>
            <span className="h-4 w-px bg-cyan-300/30" aria-hidden="true" />
            <span className="text-amber-300 inline-flex items-center gap-1.5">
              <Star className="w-4 h-4 fill-amber-300" /> {score} pts
            </span>
          </div>
        ) : (
          <div className="font-display text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-white to-amber-200">
            Zona Arcade
          </div>
        )}

        {phase === 'playing' ? (
          <button
            onClick={finishGameNow}
            className="min-h-[42px] px-4 rounded-xl holo-btn-danger text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Square className="w-3.5 h-3.5 fill-current" /> Salir
          </button>
        ) : (
          <div className="holo-pill px-3.5 py-1.5 rounded-full text-xs font-mono font-bold text-emerald-300 tabular-nums">
            {formattedReward} min
          </div>
        )}
      </header>

      {/* ROULETTE PHASE */}
      {phase === 'roulette' && (
        <section className="holo-panel holo-brackets rounded-3xl p-5 sm:p-8 flex flex-col items-center text-center anim-pop-in">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Gira la ruleta táctil
          </h1>
          <p className="text-sm text-slate-300 mt-1 max-w-sm">
            Tienes{' '}
            <strong className="text-emerald-300 tabular-nums">
              {formattedReward} min de recompensa
            </strong>{' '}
            para jugar hoy. ¡Disfrútalos, comandante!
          </p>

          {/* Interactive SVG Wheel */}
          <div
            className="relative my-6 select-none touch-none cursor-grab active:cursor-grabbing"
            onPointerDown={(e) => {
              dragStartRef.current = e.clientY;
            }}
            onPointerUp={(e) => {
              if (dragStartRef.current !== null && Math.abs(e.clientY - dragStartRef.current) > 12) {
                spinWheel();
              } else {
                spinWheel();
              }
              dragStartRef.current = null;
            }}
          >
            {/* Top pointer */}
            <div
              className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[20px] border-t-amber-300 drop-shadow"
            />

            <svg
              width="268"
              height="268"
              viewBox="0 0 240 240"
              style={{
                transform: `rotate(${wheelAngle}deg)`,
                transition: spinning ? 'transform 2.35s cubic-bezier(0.12, 0.85, 0.18, 1)' : 'none',
              }}
              aria-label="Ruleta de juegos"
            >
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
                const game = GAMES[i % GAMES.length];
                const segAngle = 360 / (GAMES.length * 2);
                const a1 = ((i * segAngle - 90) * Math.PI) / 180;
                const a2 = (((i + 1) * segAngle - 90) * Math.PI) / 180;
                const x1 = 120 + 108 * Math.cos(a1);
                const y1 = 120 + 108 * Math.sin(a1);
                const x2 = 120 + 108 * Math.cos(a2);
                const y2 = 120 + 108 * Math.sin(a2);
                const mid = ((i * segAngle + segAngle / 2 - 90) * Math.PI) / 180;
                const tx = 120 + 70 * Math.cos(mid);
                const ty = 120 + 70 * Math.sin(mid);
                return (
                  <g key={i}>
                    <path
                      d={`M120,120 L${x1},${y1} A108,108 0 0,1 ${x2},${y2} Z`}
                      fill={game.color}
                      stroke="#081128"
                      strokeWidth="2.2"
                    />
                    <text
                      x={tx}
                      y={ty}
                      fill="#081128"
                      fontSize="8.5"
                      fontWeight="700"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      transform={`rotate(${i * segAngle + segAngle / 2} ${tx} ${ty})`}
                    >
                      {game.short}
                    </text>
                  </g>
                );
              })}
              <circle cx="120" cy="120" r="24" fill="#081128" stroke="#facc15" strokeWidth="4" />
              <circle cx="120" cy="120" r="6" fill="#facc15" />
            </svg>
          </div>

          {!spunOnce ? (
            <button
              onClick={spinWheel}
              disabled={spinning}
              className="min-h-[54px] px-8 rounded-2xl bg-amber-300 text-slate-950 font-semibold text-base hover:bg-amber-200 disabled:opacity-60 transition active:scale-[0.98]"
            >
              {spinning ? 'Girando...' : 'Girar ruleta'}
            </button>
          ) : (
            <div className="space-y-3 anim-pop-in">
              <div className="text-sm text-slate-300">¡Te tocó jugar!</div>
              <div
                className="font-display text-2xl font-bold"
                style={{ color: activeGameMeta.color }}
              >
                {activeGameMeta.label}
              </div>
              <button
                onClick={() => startPlaying(selectedGame)}
                className="min-h-[54px] px-8 rounded-2xl bg-emerald-400 text-slate-950 font-semibold text-base inline-flex items-center gap-2 hover:bg-emerald-300 active:scale-[0.98] transition"
              >
                <Play className="w-5 h-5 fill-current" />
                Jugar ahora
              </button>
            </div>
          )}

          {/* Direct quick access for returning players */}
          <div className="mt-7 pt-5 border-t border-cyan-300/20 w-full flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs text-cyan-200 mr-1">O elige directo:</span>
            {GAMES.map((g) => (
              <button
                key={g.id}
                onClick={() => startPlaying(g.id)}
                className="min-h-[40px] px-3.5 rounded-xl holo-card-btn text-xs font-semibold text-slate-100"
              >
                {g.short}
              </button>
            ))}
          </div>
        </section>
      )}

      {/* PLAYING PHASE */}
      {phase === 'playing' && (
        <section className="holo-panel holo-brackets-gold rounded-3xl p-4 sm:p-6">
          <div className="text-center mb-4">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {activeGameMeta.label}
            </h1>
            <p className="text-xs text-slate-400">
              {selectedGame === 'race'
                ? raceBonus
                  ? '¡Turbo Inicial cargado! Esquiva rocas y recoge cajas de poderes'
                  : 'Conduce tu nave contra 3 rivales y recoge cajas de poderes'
                : selectedGame === 'dash'
                  ? 'Toca cualquier parte de la pantalla o ESPACIO para saltar'
                  : selectedGame === 'tetris'
                    ? 'Usa los botones grandes de abajo para mover y rotar'
                    : selectedGame === 'tiles'
                      ? 'Toca cada campanita de color cuando baje su luz'
                      : 'Encuentra las parejas (¡incluyendo tu avatar y tu nave!)'}
            </p>
          </div>

          {selectedGame === 'race' && (
            <LunarRaceGame
              profile={profile}
              raceBonus={raceBonus}
              onScore={(pts) => setScore((s) => s + pts)}
              onPauseChange={setTimerPaused}
            />
          )}

          {selectedGame === 'dash' && (
            <NeonDashGame
              profile={profile}
              onScore={(pts) => setScore((s) => s + pts)}
            />
          )}

          {selectedGame === 'tetris' && (
            <GalacticTetrisGame
              profile={profile}
              onScore={(pts) => setScore((s) => s + pts)}
            />
          )}

          {selectedGame === 'mem' && (
            <SpaceMemoryGame
              profile={profile}
              onScore={(pts) => setScore((s) => s + pts)}
            />
          )}

          {selectedGame === 'tiles' && (
            <PianoTilesGame
              compact
              onScore={(pts) => setScore((s) => s + pts)}
            />
          )}
        </section>
      )}

      {/* DONE PHASE */}
      {phase === 'done' && (
        <section className="holo-panel-gold holo-brackets-gold rounded-3xl p-7 text-center anim-pop-in max-w-md mx-auto">
          <div className="flex justify-center mb-3">
            <AvatarSVG avatar={profile.avatar} size={108} mood="happy" />
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            {timeExhausted || secondsRemaining <= 0
              ? '¡Tiempo de premio terminado!'
              : !dailyGoalMet
                ? 'Modo Arcade bloqueado'
                : score <= 0
                  ? 'Hoy no lo logramos'
                  : '¡Buena partida!'}
          </h1>
          <p className="mt-2.5 text-sm text-slate-200 leading-relaxed">
            {timeExhausted || secondsRemaining <= 0 ? (
              ARCADE_TIME_UP_MESSAGE
            ) : !dailyGoalMet ? (
              'Primero completa tus misiones diarias para cargar el combustible del Arcade.'
            ) : score <= 0 ? (
              GROWTH_MINDSET_FAIL_MESSAGE
            ) : (
              <>
                Gran partida, {profile.name}. Lograste{' '}
                <strong className="text-amber-300 tabular-nums">{score} puntos</strong> en este
                descanso. Aún te quedan{' '}
                <strong className="text-emerald-300 tabular-nums">
                  {formattedReward} min de recompensa
                </strong>{' '}
                hoy.
              </>
            )}
          </p>
          {score > 0 && (timeExhausted || secondsRemaining <= 0) && (
            <div className="mt-3 text-xs text-amber-200 tabular-nums">
              Puntos de tu última partida: <strong>{score}</strong>
            </div>
          )}
          <div className="mt-6 flex flex-col gap-2.5">
            {dailyGoalMet && secondsRemaining > 0 && (
              <button
                onClick={() => setPhase('roulette')}
                className="w-full min-h-[52px] rounded-2xl bg-emerald-400 text-slate-950 font-semibold text-base hover:bg-emerald-300 transition"
              >
                Seguir jugando ({formattedReward} min)
              </button>
            )}
            <button
              onClick={onExit}
              className="w-full min-h-[52px] rounded-2xl bg-cyan-400 text-slate-950 font-semibold text-base hover:bg-cyan-300 transition"
            >
              Volver a la estación
            </button>
          </div>
        </section>
      )}
    </main>
  );
};

/* =========================================================================
   1. GEOMETRY DASH NEÓN (60fps DPR-scaled, touch-anywhere jump, delta-time)
   ========================================================================= */
const NeonDashGame: React.FC<{ profile: Profile; onScore: (pts: number) => void }> = ({
  profile,
  onScore,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const jumpRef = useRef<() => void>(() => {});
  const onScoreRef = useRef(onScore);
  onScoreRef.current = onScore;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 720;
    const H = 310;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    const groundY = 252;
    const player = { x: 96, y: groundY - 40, s: 40, vy: 0, grounded: true, rot: 0 };
    const obstacles: Array<{ x: number; w: number; h: number; passed: boolean }> = [];
    const stars: Array<{ x: number; y: number; taken: boolean }> = [];
    const trail: Array<{ x: number; y: number; alpha: number }> = [];
    let spawnTimer = 0.8;
    let last = performance.now();
    let raf = 0;

    const jump = () => {
      if (player.grounded) {
        player.vy = -560;
        player.grounded = false;
        sfxJump();
      }
    };
    jumpRef.current = jump;

    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        jump();
      }
    };
    window.addEventListener('keydown', onKey);

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      // Clear background
      ctx.fillStyle = '#060c1f';
      ctx.fillRect(0, 0, W, H);

      // Subtle horizon grid
      ctx.strokeStyle = 'rgba(34,211,238,0.12)';
      ctx.lineWidth = 1;
      for (let gx = (-(now * 0.14) % 48); gx < W; gx += 48) {
        ctx.beginPath();
        ctx.moveTo(gx, groundY);
        ctx.lineTo(gx - 20, H);
        ctx.stroke();
      }

      // Ground neon line
      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.lineTo(W, groundY);
      ctx.stroke();

      // Player physics
      player.vy += 1550 * dt;
      player.y += player.vy * dt;
      if (player.y + player.s >= groundY) {
        player.y = groundY - player.s;
        player.vy = 0;
        player.grounded = true;
        player.rot = 0;
      } else {
        player.rot += 6.2 * dt;
      }

      const trailPalette = getTrailColors(profile.avatar.trail);
      trail.push({ x: player.x + 8, y: player.y + player.s / 2, alpha: 0.72 });
      if (trail.length > 16) trail.shift();
      for (let ti = 0; ti < trail.length; ti++) {
        const tr = trail[ti];
        tr.x -= 280 * dt;
        tr.alpha -= 1.4 * dt;
        if (tr.alpha > 0) {
          ctx.fillStyle = trailPalette.length > 0 ? trailPalette[ti % trailPalette.length] : '#22d3ee';
          ctx.globalAlpha = Math.max(0, tr.alpha);
          ctx.fillRect(tr.x, tr.y - 4, 12, 8);
          ctx.globalAlpha = 1;
        }
      }

      // Spawn obstacles & stars
      spawnTimer -= dt;
      if (spawnTimer <= 0) {
        obstacles.push({
          x: W + 30,
          w: 28 + Math.random() * 10,
          h: 34 + Math.random() * 14,
          passed: false,
        });
        if (Math.random() > 0.35) {
          stars.push({ x: W + 45, y: groundY - 96 - Math.random() * 28, taken: false });
        }
        spawnTimer = 1.05 + Math.random() * 0.55;
      }

      // Draw & check obstacles
      const speed = 290 + profile.ship.engineLevel * 20;
      for (let i = obstacles.length - 1; i >= 0; i--) {
        const o = obstacles[i];
        o.x -= speed * dt;
        ctx.fillStyle = '#fb7185';
        ctx.beginPath();
        ctx.moveTo(o.x, groundY);
        ctx.lineTo(o.x + o.w / 2, groundY - o.h);
        ctx.lineTo(o.x + o.w, groundY);
        ctx.closePath();
        ctx.fill();

        const hit =
          player.x + 7 < o.x + o.w - 6 &&
          player.x + player.s - 7 > o.x + 6 &&
          player.y + player.s - 5 > groundY - o.h + 8;

        if (hit) {
          sfxBad();
          obstacles.splice(i, 1);
          onScoreRef.current(-10);
          continue;
        }
        if (!o.passed && o.x + o.w < player.x) {
          o.passed = true;
          onScoreRef.current(15);
        }
        if (o.x + o.w < -20) obstacles.splice(i, 1);
      }

      // Draw & check stars
      for (let i = stars.length - 1; i >= 0; i--) {
        const st = stars[i];
        st.x -= speed * dt;
        if (!st.taken) {
          ctx.fillStyle = '#facc15';
          ctx.beginPath();
          ctx.arc(st.x, st.y, 9, 0, Math.PI * 2);
          ctx.fill();
          const dx = player.x + player.s / 2 - st.x;
          const dy = player.y + player.s / 2 - st.y;
          if (Math.hypot(dx, dy) < 30) {
            st.taken = true;
            sfxOk();
            onScoreRef.current(25);
          }
        }
        if (st.x < -30 || st.taken) stars.splice(i, 1);
      }

      drawAvatarOnCanvas(ctx, profile.avatar, player.x, player.y, player.s, player.rot);
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', onKey);
    };
  }, [profile.avatar, profile.ship.engineLevel]);

  return (
    <div className="space-y-3">
      <div
        onPointerDown={(e) => {
          e.preventDefault();
          jumpRef.current();
        }}
        className="w-full rounded-2xl overflow-hidden holo-panel holo-brackets-gold bg-[#060c1f] touch-none cursor-pointer"
      >
        <canvas ref={canvasRef} className="w-full h-auto block" />
      </div>
      <button
        type="button"
        onPointerDown={(e) => {
          e.preventDefault();
          jumpRef.current();
        }}
        className="w-full min-h-[60px] rounded-2xl holo-pill border-cyan-300/65 text-white font-display font-bold text-base active:scale-[0.98] touch-none hover:border-cyan-200 transition"
      >
        Tocar para saltar
      </button>
    </div>
  );
};

/* =========================================================================
   2. TETRIS GALÁCTICO (Ergonomic bottom touch pad, never covers board)
   ========================================================================= */
const SHAPES: number[][][] = [
  [[1, 1, 1, 1]],
  [[1, 1], [1, 1]],
  [[0, 1, 0], [1, 1, 1]],
  [[1, 0, 0], [1, 1, 1]],
  [[0, 0, 1], [1, 1, 1]],
  [[1, 1, 0], [0, 1, 1]],
];
const T_COLORS = ['#22d3ee', '#facc15', '#a78bfa', '#34d399', '#38bdf8', '#fb7185'];

const GalacticTetrisGame: React.FC<{ profile: Profile; onScore: (pts: number) => void }> = ({
  profile,
  onScore,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ctrlRef = useRef<{
    left: () => void;
    right: () => void;
    down: () => void;
    rotate: () => void;
  }>({ left: () => {}, right: () => {}, down: () => {}, rotate: () => {} });
  const onScoreRef = useRef(onScore);
  onScoreRef.current = onScore;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const COLS = 10;
    const ROWS = 14;
    const CELL = 22;
    const W = COLS * CELL;
    const H = ROWS * CELL;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    let board: (string | 0)[][] = Array.from({ length: ROWS }, () => Array(COLS).fill(0));
    const spawn = () => {
      const i = Math.floor(Math.random() * SHAPES.length);
      return {
        m: SHAPES[i].map((r) => [...r]),
        c: T_COLORS[i],
        x: Math.floor((COLS - SHAPES[i][0].length) / 2),
        y: 0,
      };
    };
    let pc = spawn();

    const collides = (p: typeof pc) => {
      for (let y = 0; y < p.m.length; y++) {
        for (let x = 0; x < p.m[y].length; x++) {
          if (!p.m[y][x]) continue;
          const nx = x + p.x;
          const ny = y + p.y;
          if (nx < 0 || nx >= COLS || ny >= ROWS) return true;
          if (ny >= 0 && board[ny][nx]) return true;
        }
      }
      return false;
    };

    const mergeAndClear = () => {
      for (let y = 0; y < pc.m.length; y++) {
        for (let x = 0; x < pc.m[y].length; x++) {
          if (pc.m[y][x] && y + pc.y >= 0) board[y + pc.y][x + pc.x] = pc.c;
        }
      }
      let cleared = 0;
      for (let r = ROWS - 1; r >= 0; r--) {
        if (board[r].every((v) => v !== 0)) {
          board.splice(r, 1);
          board.unshift(Array(COLS).fill(0));
          cleared++;
          r++;
        }
      }
      if (cleared > 0) {
        sfxLineClear();
        onScoreRef.current(cleared * 50);
      } else {
        onScoreRef.current(5);
      }
      pc = spawn();
      if (collides(pc)) {
        board = Array.from({ length: ROWS }, () => Array(COLS).fill(0));
      }
    };

    const left = () => {
      pc.x--;
      if (collides(pc)) pc.x++;
      else sfxTap();
    };
    const right = () => {
      pc.x++;
      if (collides(pc)) pc.x--;
      else sfxTap();
    };
    const down = () => {
      pc.y++;
      if (collides(pc)) {
        pc.y--;
        mergeAndClear();
      }
    };
    const rotate = () => {
      const old = pc.m;
      const rot = pc.m[0].map((_, i) => pc.m.map((row) => row[i]).reverse());
      pc.m = rot;
      if (collides(pc)) pc.m = old;
      else sfxTap();
    };
    ctrlRef.current = { left, right, down, rotate };

    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'ArrowLeft') { e.preventDefault(); left(); }
      if (e.code === 'ArrowRight') { e.preventDefault(); right(); }
      if (e.code === 'ArrowDown') { e.preventDefault(); down(); }
      if (e.code === 'ArrowUp' || e.code === 'Space') { e.preventDefault(); rotate(); }
    };
    window.addEventListener('keydown', onKey);

    let last = performance.now();
    let acc = 0;
    let raf = 0;

    const render = (now: number) => {
      const dt = now - last;
      last = now;
      acc += dt;
      if (acc >= 540) {
        down();
        acc = 0;
      }

      ctx.fillStyle = '#060c1f';
      ctx.fillRect(0, 0, W, H);

      // Subtle grid
      ctx.strokeStyle = 'rgba(148,163,184,0.1)';
      ctx.lineWidth = 1;
      for (let x = 0; x <= COLS; x++) {
        ctx.beginPath(); ctx.moveTo(x * CELL, 0); ctx.lineTo(x * CELL, H); ctx.stroke();
      }
      for (let y = 0; y <= ROWS; y++) {
        ctx.beginPath(); ctx.moveTo(0, y * CELL); ctx.lineTo(W, y * CELL); ctx.stroke();
      }

      // Locked blocks
      for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
          const val = board[y][x];
          if (val) {
            ctx.fillStyle = val;
            ctx.beginPath();
            ctx.roundRect(x * CELL + 1.5, y * CELL + 1.5, CELL - 3, CELL - 3, 4);
            ctx.fill();
          }
        }
      }

      // Ghost drop
      let gy = pc.y;
      while (!collides({ ...pc, y: gy + 1 })) gy++;
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      for (let y = 0; y < pc.m.length; y++) {
        for (let x = 0; x < pc.m[y].length; x++) {
          if (pc.m[y][x]) {
            ctx.beginPath();
            ctx.roundRect((pc.x + x) * CELL + 2, (gy + y) * CELL + 2, CELL - 4, CELL - 4, 4);
            ctx.fill();
          }
        }
      }

      // Active piece
      ctx.fillStyle = pc.c;
      for (let y = 0; y < pc.m.length; y++) {
        for (let x = 0; x < pc.m[y].length; x++) {
          if (pc.m[y][x]) {
            ctx.beginPath();
            ctx.roundRect((pc.x + x) * CELL + 1.5, (pc.y + y) * CELL + 1.5, CELL - 3, CELL - 3, 4);
            ctx.fill();
          }
        }
      }

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full">
        <div className="hidden sm:flex flex-col items-center justify-center gap-3 holo-panel holo-brackets rounded-3xl p-5 min-w-[175px]">
          <AvatarSVG avatar={profile.avatar} size={88} mood="happy" />
          <ShipSVG ship={profile.ship} size={110} />
          <span className="text-xs font-semibold text-cyan-200">Tu piloto y nave</span>
        </div>
        <div className="holo-panel-violet holo-brackets-violet rounded-3xl p-2">
          <canvas
            ref={canvasRef}
            className="rounded-2xl bg-[#060c1f] block"
            style={{ width: 220, height: 308 }}
          />
        </div>
      </div>

      {/* Big ergonomic touch buttons below the board */}
      <div className="grid grid-cols-4 gap-2.5 w-full max-w-md">
        <button
          type="button"
          onPointerDown={(e) => { e.preventDefault(); ctrlRef.current.left(); }}
          aria-label="Mover izquierda"
          className="min-h-[60px] rounded-2xl holo-card-btn text-white flex items-center justify-center active:scale-95 touch-none"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <button
          type="button"
          onPointerDown={(e) => { e.preventDefault(); ctrlRef.current.rotate(); }}
          aria-label="Rotar pieza"
          className="min-h-[60px] rounded-2xl holo-btn-violet flex items-center justify-center active:scale-95 touch-none"
        >
          <RotateCw className="w-6 h-6" />
        </button>
        <button
          type="button"
          onPointerDown={(e) => { e.preventDefault(); ctrlRef.current.right(); }}
          aria-label="Mover derecha"
          className="min-h-[60px] rounded-2xl holo-card-btn text-white flex items-center justify-center active:scale-95 touch-none"
        >
          <ArrowRight className="w-6 h-6" />
        </button>
        <button
          type="button"
          onPointerDown={(e) => { e.preventDefault(); ctrlRef.current.down(); }}
          aria-label="Bajar rápido"
          className="min-h-[60px] rounded-2xl holo-pill border-cyan-300/65 text-cyan-200 flex items-center justify-center active:scale-95 touch-none"
        >
          <ArrowDown className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

/* =========================================================================
   3. MEMORAMA ESPACIAL (Features player's own Avatar & Ship pairs!)
   ========================================================================= */
type MemItem = { uid: number; pairKey: string; label: string };

const buildDeck = (): MemItem[] => {
  const keys = [
    { pairKey: 'avatar', label: 'Tu Avatar' },
    { pairKey: 'ship', label: 'Tu Nave' },
    { pairKey: 'star', label: 'Estrella' },
    { pairKey: 'planet', label: 'Planeta' },
    { pairKey: 'comet', label: 'Cometa' },
    { pairKey: 'moon', label: 'Luna' },
  ];
  const doubled = [...keys, ...keys].map((it, idx) => ({ ...it, uid: idx }));
  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled;
};

const SpaceMemoryGame: React.FC<{ profile: Profile; onScore: (pts: number) => void }> = ({
  profile,
  onScore,
}) => {
  const [deck, setDeck] = useState<MemItem[]>(buildDeck);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const lockRef = useRef(false);

  const flipCard = (idx: number) => {
    if (lockRef.current) return;
    const item = deck[idx];
    if (flipped.includes(idx) || matched.includes(item.pairKey)) return;
    sfxTap();
    const next = [...flipped, idx];
    setFlipped(next);

    if (next.length === 2) {
      lockRef.current = true;
      const a = deck[next[0]];
      const b = deck[next[1]];
      if (a.pairKey === b.pairKey) {
        sfxOk();
        const nextMatched = [...matched, a.pairKey];
        setMatched(nextMatched);
        onScore(40);
        setFlipped([]);
        lockRef.current = false;
        if (nextMatched.length === 6) {
          window.setTimeout(() => {
            setDeck(buildDeck());
            setMatched([]);
            onScore(50);
          }, 700);
        }
      } else {
        window.setTimeout(() => {
          setFlipped([]);
          lockRef.current = false;
        }, 620);
      }
    }
  };

  const renderSymbol = (pairKey: string) => {
    if (pairKey === 'avatar') return <AvatarSVG avatar={profile.avatar} size={58} />;
    if (pairKey === 'ship') return <ShipSVG ship={profile.ship} size={62} />;
    if (pairKey === 'star') {
      return (
        <svg width="42" height="42" viewBox="0 0 24 24" fill="#facc15">
          <path d="M12 2l2.9 6.3L22 9.2l-5 4.9L18.2 21 12 17.6 5.8 21 7 14.1 2 9.2l7.1-.9z" />
        </svg>
      );
    }
    if (pairKey === 'planet') {
      return (
        <svg width="46" height="46" viewBox="0 0 48 48">
          <circle cx="24" cy="24" r="12" fill="#22d3ee" />
          <ellipse cx="24" cy="24" rx="20" ry="6" fill="none" stroke="#a78bfa" strokeWidth="3.5" transform="rotate(-18 24 24)" />
        </svg>
      );
    }
    if (pairKey === 'comet') {
      return (
        <svg width="44" height="44" viewBox="0 0 48 48">
          <path d="M10 38L28 16L34 22L10 38Z" fill="#fb7185" opacity="0.8" />
          <circle cx="32" cy="18" r="8" fill="#38bdf8" />
        </svg>
      );
    }
    return (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="#fde047">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
    );
  };

  return (
    <div className="holo-well rounded-3xl p-4 sm:p-5 border border-cyan-300/30 max-w-lg mx-auto">
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 sm:gap-3">
        {deck.map((item, idx) => {
          const isUp = flipped.includes(idx) || matched.includes(item.pairKey);
          const isDone = matched.includes(item.pairKey);
          return (
            <button
              key={item.uid}
              type="button"
              onClick={() => flipCard(idx)}
              aria-label={isUp ? item.label : 'Carta oculta'}
              className="mem-perspective aspect-square w-full active:scale-95 transition-transform"
            >
              <div className={`mem-inner ${isUp ? 'is-flipped' : ''}`}>
                <div className="mem-face rounded-2xl border border-cyan-300/45 bg-gradient-to-br from-[#122b5e] to-[#0a183b] shadow-[inset_0_0_16px_rgba(34,211,238,0.18)] flex items-center justify-center">
                  <Star className="w-7 h-7 text-cyan-300/80 drop-shadow-[0_0_8px_rgba(34,211,238,0.65)]" />
                </div>
                <div
                  className={`mem-face mem-back rounded-2xl border-2 flex items-center justify-center p-1 ${
                    isDone
                      ? 'border-emerald-300 bg-emerald-500/20 shadow-[0_0_18px_-4px_rgba(52,211,153,0.6)]'
                      : 'border-amber-300/80 bg-[#08132e] shadow-[0_0_16px_-4px_rgba(251,191,36,0.45)]'
                  }`}
                >
                  {renderSymbol(item.pairKey)}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* =========================================================================
   4. CARRERAS LUNARES (Perspective vertical track, 3 rivals, power-ups,
      pedagogical Turbo Inicial + optional Impulso Relámpago math boost)
   ========================================================================= */
type RacePower = 'turbo' | 'hazard' | 'shield' | null;

const POWER_META: Record<Exclude<RacePower, null>, { label: string; short: string; color: string }> = {
  turbo: { label: 'Turbo Estelar', short: '⚡ Turbo', color: '#facc15' },
  hazard: { label: 'Banana Cósmica', short: '🍌 Trampa', color: '#fb923c' },
  shield: { label: 'Escudo Magnético', short: '🛡️ Escudo', color: '#22d3ee' },
};

interface QuickBoostQuiz {
  prompt: string;
  answer: number;
  options: number[];
}

function makeQuickBoostQuiz(mathLevel: number): QuickBoostQuiz {
  let prompt = '';
  let answer = 0;
  if (mathLevel <= 1) {
    const a = 2 + Math.floor(Math.random() * 6);
    const b = 2 + Math.floor(Math.random() * 5);
    answer = a + b;
    prompt = `${a} + ${b} = ?`;
  } else if (mathLevel === 2) {
    const a = 8 + Math.floor(Math.random() * 14);
    const b = 3 + Math.floor(Math.random() * 9);
    answer = a + b;
    prompt = `${a} + ${b} = ?`;
  } else {
    const a = 2 + Math.floor(Math.random() * 6);
    const b = 2 + Math.floor(Math.random() * 6);
    answer = a * b;
    prompt = `${a} × ${b} = ?`;
  }
  const opts = new Set<number>([answer]);
  while (opts.size < 3) {
    const candidate = Math.max(1, answer + (Math.floor(Math.random() * 7) - 3));
    opts.add(candidate);
  }
  return {
    prompt,
    answer,
    options: Array.from(opts).sort(() => Math.random() - 0.5),
  };
}

const LunarRaceGame: React.FC<{
  profile: Profile;
  raceBonus: boolean;
  onScore: (pts: number) => void;
  onPauseChange: (paused: boolean) => void;
}> = ({ profile, raceBonus, onScore, onPauseChange }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const inputRef = useRef({ left: false, right: false });
  const usePowerRef = useRef<() => void>(() => {});
  const activateMegaTurboRef = useRef<() => void>(() => {});
  const pausedRef = useRef(false);
  const onScoreRef = useRef(onScore);
  onScoreRef.current = onScore;

  const [heldPower, setHeldPower] = useState<RacePower>(raceBonus ? 'turbo' : null);
  const [shieldActive, setShieldActive] = useState(false);
  const [turboActive, setTurboActive] = useState(false);
  const [position, setPosition] = useState(4);
  const [speedKmh, setSpeedKmh] = useState(140);
  const [boostCooldown, setBoostCooldown] = useState(0);
  const [quiz, setQuiz] = useState<QuickBoostQuiz | null>(null);
  const [banner, setBanner] = useState<string>(
    raceBonus ? '¡Turbo Inicial listo por tu misión rápida!' : ''
  );

  pausedRef.current = !!quiz;

  useEffect(() => {
    onPauseChange(!!quiz);
    return () => onPauseChange(false);
  }, [quiz, onPauseChange]);

  useEffect(() => {
    if (!banner) return;
    const t = window.setTimeout(() => setBanner(''), 2400);
    return () => window.clearTimeout(t);
  }, [banner]);

  useEffect(() => {
    const t = window.setInterval(() => {
      if (!pausedRef.current) {
        setBoostCooldown((c) => Math.max(0, c - 1));
      }
    }, 1000);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 400;
    const H = 440;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    // Track perspective constants
    const horizonY = 82;
    const bottomY = H;
    const roadTopHalf = 46;
    const roadBottomHalf = 178;

    const project = (laneX: number, z: number) => {
      // z: 0 = horizon (far), 1 = bottom (near camera)
      const p = z * z;
      const y = horizonY + p * (bottomY - horizonY);
      const halfW = roadTopHalf + p * (roadBottomHalf - roadTopHalf);
      const x = W / 2 + laneX * halfW;
      const scale = 0.28 + p * 0.85;
      return { x, y, halfW, scale };
    };

    // Game state (pure refs/locals — zero React re-renders per frame!)
    let playerLane = 0; // -1..1
    let playerTilt = 0;
    let playerSpinTimer = 0;
    let playerSpinAngle = 0;
    let playerTurboTimer = raceBonus ? 1.8 : 0; // Short initial burst if bonus earned!
    let playerShield = false;
    let power: RacePower = raceBonus ? 'turbo' : null;
    let distance = 0;
    let baseSpeed = 0.56 + profile.ship.engineLevel * 0.04;
    let currentSpeed = baseSpeed;
    let scoreTick = 0;
    let hudTick = 0;

    // Entities on track (z: 0..1.18)
    const crates: Array<{ lane: number; z: number }> = [];
    const rocks: Array<{ lane: number; z: number }> = [];
    const droppedHazards: Array<{ lane: number; z: number; type: 'banana' | 'rock' }> = [];

    // 3 Galactic Rivals
    const rivals = [
      { name: 'Cometa', color: '#fb7185', lane: -0.55, targetLane: -0.55, progress: 18, baseSpd: 0.61, spin: 0, laneTimer: 1.5 },
      { name: 'Nova', color: '#a78bfa', lane: 0.55, targetLane: 0.55, progress: 30, baseSpd: 0.64, spin: 0, laneTimer: 2.2 },
      { name: 'Astro-X', color: '#34d399', lane: 0.05, targetLane: 0.05, progress: 42, baseSpd: 0.66, spin: 0, laneTimer: 1.8 },
    ];

    const starDots = Array.from({ length: 28 }, () => ({
      x: Math.random() * W,
      y: Math.random() * (horizonY - 8),
      r: 0.7 + Math.random() * 1.4,
    }));

    let crateTimer = raceBonus ? 1.2 : 2.1;
    let rockTimer = 1.6;

    const triggerPower = () => {
      if (!power || pausedRef.current) return;
      if (power === 'turbo') {
        playerTurboTimer = 3.2;
        sfxGold();
        setBanner('¡Turbo Estelar activado!');
        onScoreRef.current(25);
      } else if (power === 'shield') {
        playerShield = true;
        sfxOk();
        setBanner('¡Escudo Magnético activo!');
      } else if (power === 'hazard') {
        droppedHazards.push({
          lane: playerLane,
          z: 0.86,
          type: Math.random() > 0.4 ? 'banana' : 'rock',
        });
        sfxJump();
        setBanner('¡Trampa lanzada atrás!');
        onScoreRef.current(15);
      }
      power = null;
      setHeldPower(null);
      setShieldActive(playerShield);
      setTurboActive(playerTurboTimer > 0);
    };
    usePowerRef.current = triggerPower;

    activateMegaTurboRef.current = () => {
      playerTurboTimer = 4.2;
      playerSpinTimer = 0;
      playerSpinAngle = 0;
      setTurboActive(true);
      sfxGold();
      setBanner('¡MEGA-TURBO Relámpago!');
      onScoreRef.current(80);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') inputRef.current.left = true;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') inputRef.current.right = true;
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        triggerPower();
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') inputRef.current.left = false;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') inputRef.current.right = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    let last = performance.now();
    let raf = 0;

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (!pausedRef.current) {
        // Steering
        const steerInput = (inputRef.current.right ? 1 : 0) - (inputRef.current.left ? 1 : 0);
        if (playerSpinTimer <= 0) {
          playerLane = Math.max(-0.84, Math.min(0.84, playerLane + steerInput * 1.95 * dt));
          playerTilt += (steerInput - playerTilt) * Math.min(1, 10 * dt);
        } else {
          playerSpinTimer -= dt;
          playerSpinAngle += 11 * dt;
          if (playerSpinTimer <= 0) playerSpinAngle = 0;
        }

        // Speed model
        let targetSpeed = baseSpeed;
        if (playerTurboTimer > 0) {
          playerTurboTimer -= dt;
          targetSpeed = baseSpeed * 1.85;
        } else if (playerSpinTimer > 0) {
          targetSpeed = baseSpeed * 0.36;
        }
        currentSpeed += (targetSpeed - currentSpeed) * Math.min(1, 5 * dt);
        distance += currentSpeed * 68 * dt;

        // Points for racing forward
        scoreTick += dt;
        if (scoreTick >= 0.45) {
          scoreTick = 0;
          onScoreRef.current(playerTurboTimer > 0 ? 6 : 2);
        }

        // Spawn power crates (more frequent with raceBonus!)
        crateTimer -= dt;
        if (crateTimer <= 0) {
          crates.push({ lane: (Math.floor(Math.random() * 3) - 1) * 0.56, z: 0.02 });
          crateTimer = raceBonus ? 2.1 + Math.random() * 1.2 : 3.2 + Math.random() * 1.6;
        }

        // Spawn lunar rocks
        rockTimer -= dt;
        if (rockTimer <= 0) {
          rocks.push({ lane: (Math.random() * 1.5 - 0.75), z: 0.02 });
          rockTimer = 1.6 + Math.random() * 1.3;
        }

        // Advance crates & check player pickup
        for (let i = crates.length - 1; i >= 0; i--) {
          const c = crates[i];
          c.z += currentSpeed * 0.85 * dt;
          if (c.z > 0.78 && c.z < 0.94 && Math.abs(c.lane - playerLane) < 0.3) {
            const roll = Math.random();
            const picked: Exclude<RacePower, null> =
              roll < 0.42 ? 'turbo' : roll < 0.74 ? 'shield' : 'hazard';
            power = picked;
            setHeldPower(picked);
            sfxOk();
            setBanner(`¡${POWER_META[picked].label}!`);
            onScoreRef.current(15);
            crates.splice(i, 1);
            continue;
          }
          if (c.z > 1.15) crates.splice(i, 1);
        }

        // Advance lunar rocks & check collision
        for (let i = rocks.length - 1; i >= 0; i--) {
          const r = rocks[i];
          r.z += currentSpeed * 0.9 * dt;
          if (r.z > 0.8 && r.z < 0.93 && Math.abs(r.lane - playerLane) < 0.25) {
            rocks.splice(i, 1);
            if (playerTurboTimer > 0) {
              sfxTap();
              onScoreRef.current(10);
            } else if (playerShield) {
              playerShield = false;
              setShieldActive(false);
              sfxTap();
              setBanner('¡El escudo detuvo la roca!');
            } else {
              playerSpinTimer = 0.9;
              sfxBad();
              setBanner('¡Roca lunar! Esquiva para acelerar');
            }
            continue;
          }
          if (r.z > 1.15) rocks.splice(i, 1);
        }

        // Update rivals AI & collisions with dropped bananas/rocks
        for (const rv of rivals) {
          if (rv.spin > 0) {
            rv.spin -= dt;
            rv.progress += rv.baseSpd * 18 * dt;
          } else {
            rv.progress += rv.baseSpd * 64 * dt;
          }
          rv.laneTimer -= dt;
          if (rv.laneTimer <= 0) {
            rv.targetLane = (Math.floor(Math.random() * 3) - 1) * 0.56;
            rv.laneTimer = 1.6 + Math.random() * 1.8;
          }
          rv.lane += (rv.targetLane - rv.lane) * Math.min(1, 2.2 * dt);

          // Check hit by player's dropped hazard
          const relZ = 0.86 - (rv.progress - distance) * 0.011;
          for (let h = droppedHazards.length - 1; h >= 0; h--) {
            const hz = droppedHazards[h];
            if (Math.abs(hz.lane - rv.lane) < 0.34 && Math.abs(hz.z - relZ) < 0.14) {
              rv.spin = 1.6;
              droppedHazards.splice(h, 1);
              sfxOk();
              setBanner(`¡${rv.name} resbaló!`);
              onScoreRef.current(35);
            }
          }
        }

        // Move dropped hazards back slightly relative to road
        for (let h = droppedHazards.length - 1; h >= 0; h--) {
          droppedHazards[h].z -= currentSpeed * 0.52 * dt;
          if (droppedHazards[h].z < 0.04) droppedHazards.splice(h, 1);
        }

        // Update compact HUD every ~180ms
        hudTick += dt;
        if (hudTick >= 0.18) {
          hudTick = 0;
          const ahead = rivals.filter((r) => r.progress > distance).length;
          setPosition(ahead + 1);
          setSpeedKmh(Math.round(currentSpeed * 240));
          setShieldActive(playerShield);
          setTurboActive(playerTurboTimer > 0);
        }
      }

      /* ===================== RENDER ===================== */
      // Sky
      const sky = ctx.createLinearGradient(0, 0, 0, horizonY + 12);
      sky.addColorStop(0, '#040917');
      sky.addColorStop(1, '#13224d');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, horizonY + 12);

      // Stars
      ctx.fillStyle = '#e2e8f0';
      for (const s of starDots) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Giant glowing moon on horizon
      ctx.fillStyle = 'rgba(250,204,21,0.12)';
      ctx.beginPath();
      ctx.arc(W / 2, horizonY - 2, 54, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fde68a';
      ctx.beginPath();
      ctx.arc(W / 2, horizonY - 2, 28, 0, Math.PI * 2);
      ctx.fill();

      // Lunar ground sides
      ctx.fillStyle = '#091026';
      ctx.fillRect(0, horizonY, W, H - horizonY);

      // Perspective highway polygon
      ctx.fillStyle = '#111b3b';
      ctx.beginPath();
      ctx.moveTo(W / 2 - roadTopHalf, horizonY);
      ctx.lineTo(W / 2 + roadTopHalf, horizonY);
      ctx.lineTo(W / 2 + roadBottomHalf, bottomY);
      ctx.lineTo(W / 2 - roadBottomHalf, bottomY);
      ctx.closePath();
      ctx.fill();

      // Neon edge rails
      ctx.strokeStyle = playerTurboTimer > 0 ? '#facc15' : '#22d3ee';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(W / 2 - roadTopHalf, horizonY);
      ctx.lineTo(W / 2 - roadBottomHalf, bottomY);
      ctx.moveTo(W / 2 + roadTopHalf, horizonY);
      ctx.lineTo(W / 2 + roadBottomHalf, bottomY);
      ctx.stroke();

      // Scrolling depth lane dividers
      const stripeOffset = (distance * 0.08) % 1;
      for (let i = 0; i < 8; i++) {
        const z0 = (i + stripeOffset) / 8;
        const z1 = Math.min(1, z0 + 0.06);
        const l0 = project(-0.33, z0);
        const l1 = project(-0.33, z1);
        const r0 = project(0.33, z0);
        const r1 = project(0.33, z1);
        ctx.strokeStyle = 'rgba(226,232,240,0.35)';
        ctx.lineWidth = 1.5 + z0 * 2.5;
        ctx.beginPath();
        ctx.moveTo(l0.x, l0.y);
        ctx.lineTo(l1.x, l1.y);
        ctx.moveTo(r0.x, r0.y);
        ctx.lineTo(r1.x, r1.y);
        ctx.stroke();
      }

      // Draw dropped bananas / hazards
      for (const hz of droppedHazards) {
        const pt = project(hz.lane, hz.z);
        ctx.save();
        ctx.translate(pt.x, pt.y);
        ctx.scale(pt.scale, pt.scale);
        if (hz.type === 'banana') {
          ctx.fillStyle = '#facc15';
          ctx.beginPath();
          ctx.arc(0, 0, 14, 0.25, Math.PI * 1.15);
          ctx.lineWidth = 7;
          ctx.strokeStyle = '#facc15';
          ctx.stroke();
        } else {
          ctx.fillStyle = '#94a3b8';
          ctx.beginPath();
          ctx.arc(0, 0, 14, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Draw track lunar rocks
      for (const r of rocks) {
        const pt = project(r.lane, r.z);
        ctx.save();
        ctx.translate(pt.x, pt.y);
        ctx.scale(pt.scale, pt.scale);
        ctx.fillStyle = '#64748b';
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-16, 8);
        ctx.lineTo(-10, -12);
        ctx.lineTo(6, -15);
        ctx.lineTo(18, -2);
        ctx.lineTo(12, 12);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // Draw glowing power crates
      for (const c of crates) {
        const pt = project(c.lane, c.z);
        ctx.save();
        ctx.translate(pt.x, pt.y - 6 * pt.scale);
        ctx.scale(pt.scale, pt.scale);
        ctx.fillStyle = 'rgba(250,204,21,0.92)';
        ctx.strokeStyle = '#fffbeb';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(-15, -15, 30, 30, 7);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#081128';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('?', 0, 1);
        ctx.restore();
      }

      // Draw rivals sorted by depth
      const visibleRivals = rivals
        .map((rv) => ({
          rv,
          z: 0.86 - (rv.progress - distance) * 0.011,
        }))
        .filter((item) => item.z > 0.06 && item.z < 1.05)
        .sort((a, b) => a.z - b.z);

      for (const { rv, z } of visibleRivals) {
        const pt = project(rv.lane, z);
        drawShipOnCanvas(
          ctx,
          { hullColor: rv.color, engineLevel: 2, wingStyle: 'classic' },
          pt.x,
          pt.y - 10 * pt.scale,
          pt.scale * 0.9,
          {
            spin: rv.spin > 0 ? now * 0.012 : 0,
            hullOverride: rv.color,
          }
        );
      }

      // Draw player's customized ship & trail!
      const pPt = project(playerLane, 0.86);
      drawShipOnCanvas(ctx, profile.ship, pPt.x, pPt.y - 8, 1.05, {
        tilt: playerTilt,
        spin: playerSpinAngle,
        turbo: playerTurboTimer > 0,
        shield: playerShield,
        trail: profile.avatar.trail,
      });

      // Small live pilot avatar badge in top-left corner of the track
      ctx.save();
      ctx.fillStyle = 'rgba(8, 17, 40, 0.78)';
      ctx.strokeStyle = profile.avatar.color || '#22d3ee';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(32, 32, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawAvatarOnCanvas(ctx, profile.avatar, 17, 17, 30, 0);
      ctx.restore();

      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [profile.ship, profile.avatar, raceBonus]);

  const openQuickBoost = () => {
    if (boostCooldown > 0 || quiz) return;
    sfxTap();
    setQuiz(makeQuickBoostQuiz(profile.skills.math.level));
  };

  const answerQuickBoost = (choice: number) => {
    if (!quiz) return;
    if (choice === quiz.answer) {
      activateMegaTurboRef.current();
    } else {
      sfxBad();
      setBanner('¡Casi! Sigue volando');
    }
    setBoostCooldown(8);
    setQuiz(null);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      {/* Compact live race bar */}
      <div className="w-full max-w-[440px] holo-pill rounded-2xl px-3.5 py-2 flex items-center justify-between gap-2 text-xs">
        <span className="font-display text-sm font-bold text-white tabular-nums">
          Posición: {position}.º / 4
        </span>
        <span className="font-mono text-cyan-300 font-bold tabular-nums">{speedKmh} km/h</span>
        <button
          type="button"
          onClick={openQuickBoost}
          disabled={boostCooldown > 0}
          className={`min-h-[34px] px-3 rounded-xl border text-[11px] font-bold inline-flex items-center gap-1 transition ${
            boostCooldown > 0
              ? 'border-slate-700 text-slate-400 bg-slate-900/50'
              : 'holo-btn-gold'
          }`}
        >
          <Zap className="w-3.5 h-3.5" />
          {boostCooldown > 0 ? `${boostCooldown}s` : 'Impulso Relámpago'}
        </button>
      </div>

      {/* Canvas wrapper */}
      <div className="relative w-full max-w-[440px] rounded-2xl overflow-hidden holo-panel holo-brackets-gold bg-[#060c1f] p-1">
        <canvas ref={canvasRef} className="w-full h-auto block touch-none rounded-xl" />

        {banner && (
          <div className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-xl bg-slate-950/85 border border-amber-300/60 text-xs font-semibold text-amber-200 whitespace-nowrap anim-pop-in">
            {banner}
          </div>
        )}

        {(turboActive || shieldActive) && (
          <div className="pointer-events-none absolute top-3 right-3 flex flex-col gap-1">
            {turboActive && (
              <span className="px-2 py-0.5 rounded-lg bg-amber-400 text-slate-950 text-[10px] font-bold">
                TURBO
              </span>
            )}
            {shieldActive && (
              <span className="px-2 py-0.5 rounded-lg bg-cyan-400 text-slate-950 text-[10px] font-bold inline-flex items-center gap-0.5">
                <Shield className="w-2.5 h-2.5" /> ESCUDO
              </span>
            )}
          </div>
        )}

        {/* Optional Impulso Relámpago math overlay */}
        {quiz && (
          <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm flex flex-col items-center justify-center p-5 text-center anim-pop-in">
            <div className="text-xs font-semibold text-amber-300 mb-1">
              Impulso Relámpago
            </div>
            <div className="text-sm text-slate-300 mb-2">
              Resuelve rápido para activar Mega-Turbo
            </div>
            <div className="font-display text-4xl font-bold text-white tabular-nums my-3">
              {quiz.prompt}
            </div>
            <div className="grid grid-cols-3 gap-2.5 w-full max-w-xs mt-2">
              {quiz.options.map((op) => (
                <button
                  key={op}
                  onClick={() => answerQuickBoost(op)}
                  className="min-h-[54px] rounded-xl bg-cyan-400 text-slate-950 font-display text-xl font-bold tabular-nums hover:bg-cyan-300 active:scale-95 transition"
                >
                  {op}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Big ergonomic touch controls */}
      <div className="grid grid-cols-3 gap-2.5 w-full max-w-[440px]">
        <button
          type="button"
          onPointerDown={(e) => { e.preventDefault(); inputRef.current.left = true; }}
          onPointerUp={() => { inputRef.current.left = false; }}
          onPointerLeave={() => { inputRef.current.left = false; }}
          onPointerCancel={() => { inputRef.current.left = false; }}
          aria-label="Girar izquierda"
          className="min-h-[62px] rounded-2xl holo-pill text-cyan-100 flex items-center justify-center active:scale-95 touch-none select-none"
        >
          <ArrowLeft className="w-7 h-7" />
        </button>

        <button
          type="button"
          onPointerDown={(e) => { e.preventDefault(); usePowerRef.current(); }}
          disabled={!heldPower}
          aria-label="Usar poder"
          className="min-h-[62px] rounded-2xl border font-semibold text-xs flex flex-col items-center justify-center gap-0.5 active:scale-95 touch-none select-none transition disabled:opacity-55"
          style={
            heldPower
              ? {
                  backgroundColor: `${POWER_META[heldPower].color}28`,
                  borderColor: POWER_META[heldPower].color,
                  color: '#ffffff',
                }
              : {
                  backgroundColor: 'rgba(10, 20, 44, 0.78)',
                  borderColor: 'rgba(148, 163, 184, 0.3)',
                  color: '#cbd5e1',
                }
          }
        >
          <span>{heldPower ? POWER_META[heldPower].short : 'Sin poder'}</span>
          <span className="text-[10px] opacity-80">
            {heldPower ? 'Usar' : 'Toma caja ?'}
          </span>
        </button>

        <button
          type="button"
          onPointerDown={(e) => { e.preventDefault(); inputRef.current.right = true; }}
          onPointerUp={() => { inputRef.current.right = false; }}
          onPointerLeave={() => { inputRef.current.right = false; }}
          onPointerCancel={() => { inputRef.current.right = false; }}
          aria-label="Girar derecha"
          className="min-h-[62px] rounded-2xl holo-pill text-cyan-100 flex items-center justify-center active:scale-95 touch-none select-none"
        >
          <ArrowRight className="w-7 h-7" />
        </button>
      </div>
    </div>
  );
};
