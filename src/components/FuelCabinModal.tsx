import React, { useEffect } from 'react';
import {
  BookOpen,
  Clock,
  Fuel,
  Heart,
  Lock,
  Music,
  Sigma,
  Sparkles,
  X,
} from 'lucide-react';
import { GalaxyType, Profile } from '../types';
import { CompanionGuide } from './CompanionGuide';
import { ARCADE_TIME_UP_MESSAGE, formatMmSs } from '../lib/storage';
import { sfxTap } from '../lib/audio';
import { cancelSpeech, speakText } from '../lib/speech';

interface FuelCabinModalProps {
  profile: Profile;
  mode: 'locked' | 'exhausted';
  completed: number;
  goal: number;
  secondsRemaining: number;
  onGoGalaxy: (galaxy: GalaxyType) => void;
  onGoBible: () => void;
  onClose: () => void;
}

export const FuelCabinModal: React.FC<FuelCabinModalProps> = ({
  profile,
  mode,
  completed,
  goal,
  secondsRemaining,
  onGoGalaxy,
  onGoBible,
  onClose,
}) => {
  const safeGoal = Math.max(1, goal);
  const clampedDone = Math.max(0, Math.min(safeGoal, completed));
  const pct = Math.round((clampedDone / safeGoal) * 100);
  const remainingToGo = Math.max(0, safeGoal - completed);

  useEffect(() => {
    if (mode === 'exhausted') {
      speakText(ARCADE_TIME_UP_MESSAGE, 0.92);
    } else {
      speakText(
        `¡Hola ${profile.name}! Primero entrenamos la mente y el corazón para cargar combustible. Te ${
          remainingToGo === 1 ? 'falta una misión' : `faltan ${remainingToGo} misiones`
        } para desbloquear el Arcade hoy.`,
        0.92
      );
    }
    return () => {
      cancelSpeech();
    };
  }, [mode, profile.name, remainingToGo]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#030712]/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="fuel-cabin-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          sfxTap();
          onClose();
        }
      }}
    >
      <div
        className={`relative w-full max-w-lg rounded-3xl p-5 sm:p-6 space-y-5 anim-pop-in ${
          mode === 'exhausted'
            ? 'holo-panel-gold holo-brackets-gold'
            : 'holo-panel holo-brackets'
        }`}
      >
        <button
          type="button"
          onClick={() => {
            sfxTap();
            onClose();
          }}
          aria-label="Cerrar panel"
          className="holo-circle-btn w-10 h-10 text-slate-200 absolute top-4 right-4"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 pr-11">
          <div
            className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${
              mode === 'exhausted'
                ? 'bg-amber-500/20 border-amber-300/60 text-amber-200'
                : 'bg-cyan-500/18 border-cyan-300/50 text-cyan-200'
            }`}
          >
            {mode === 'exhausted' ? (
              <Clock className="w-6 h-6" />
            ) : (
              <Fuel className="w-6 h-6" />
            )}
          </div>
          <div className="min-w-0">
            <h2
              id="fuel-cabin-title"
              className="font-display text-2xl font-bold text-white leading-tight"
            >
              {mode === 'exhausted'
                ? '¡Tiempo de premio terminado!'
                : 'Cabina de Combustible'}
            </h2>
            <p className="text-xs text-cyan-200/85 mt-0.5 flex items-center gap-1.5">
              {mode === 'exhausted' ? (
                <>
                  <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  Modo Arcade en descanso hasta mañana
                </>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  Zona Arcade bloqueada hasta completar la meta diaria
                </>
              )}
            </p>
          </div>
        </div>

        <CompanionGuide
          mood={mode === 'exhausted' ? 'celebrate' : 'encourage'}
          message={
            mode === 'exhausted'
              ? ARCADE_TIME_UP_MESSAGE
              : `Primero entrenamos nuestra mente y corazón para ganar tiempo de juego. ¡Ya llevas ${completed} de ${safeGoal} misiones hoy!`
          }
          size={58}
          compact
        />

        {mode === 'locked' ? (
          <>
            {/* Fuel Progress Meter */}
            <div className="holo-well rounded-2xl p-4 space-y-2.5 border border-cyan-300/25">
              <div className="flex items-center justify-between gap-2 text-xs sm:text-sm font-semibold">
                <span className="text-white inline-flex items-center gap-1.5">
                  <Fuel className="w-4 h-4 text-amber-300" />
                  {completed} de {safeGoal} misiones completadas hoy
                </span>
                <span className="font-mono text-emerald-300 tabular-nums">
                  {pct}%
                </span>
              </div>
              <div className="h-4 rounded-full bg-slate-950/90 border border-cyan-300/25 overflow-hidden p-0.5">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${pct > 0 ? Math.max(8, pct) : 0}%`,
                    background:
                      'linear-gradient(90deg, #f59e0b 0%, #facc15 45%, #34d399 100%)',
                  }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-300 tabular-nums">
                <span>
                  {remainingToGo === 1
                    ? 'Falta 1 misión para despegar'
                    : `Faltan ${remainingToGo} misiones para despegar`}
                </span>
                <span className="text-amber-200 font-semibold">
                  Premio: {formatMmSs(secondsRemaining)} min
                </span>
              </div>
            </div>

            {/* Direct mission shortcuts */}
            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-cyan-200">
                Elige una misión para cargar combustible ahora:
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    sfxTap();
                    cancelSpeech();
                    onGoGalaxy('math');
                  }}
                  className="min-h-[54px] rounded-2xl holo-panel-emerald border border-emerald-300/40 px-3.5 py-2.5 flex items-center gap-2.5 text-left hover:border-emerald-200/80 active:scale-[0.98] transition"
                >
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/25 flex items-center justify-center shrink-0">
                    <Sigma className="w-5 h-5 text-emerald-200" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display text-sm font-bold text-white truncate">
                      Matemáticas
                    </div>
                    <div className="text-[10px] text-emerald-200/85">
                      +1 combustible
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    sfxTap();
                    cancelSpeech();
                    onGoGalaxy('reading');
                  }}
                  className="min-h-[54px] rounded-2xl holo-panel-violet border border-violet-300/40 px-3.5 py-2.5 flex items-center gap-2.5 text-left hover:border-violet-200/80 active:scale-[0.98] transition"
                >
                  <div className="w-9 h-9 rounded-xl bg-violet-500/25 flex items-center justify-center shrink-0">
                    <BookOpen className="w-5 h-5 text-violet-200" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display text-sm font-bold text-white truncate">
                      Lectura
                    </div>
                    <div className="text-[10px] text-violet-200/85">
                      +1 combustible
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    sfxTap();
                    cancelSpeech();
                    onGoBible();
                  }}
                  className="min-h-[54px] rounded-2xl holo-panel-gold border border-amber-300/40 px-3.5 py-2.5 flex items-center gap-2.5 text-left hover:border-amber-200/80 active:scale-[0.98] transition"
                >
                  <div className="w-9 h-9 rounded-xl bg-amber-500/25 flex items-center justify-center shrink-0">
                    <Heart className="w-5 h-5 text-amber-200" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display text-sm font-bold text-white truncate">
                      Fe
                    </div>
                    <div className="text-[10px] text-amber-200/85">
                      +1 combustible
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    sfxTap();
                    cancelSpeech();
                    onGoGalaxy('music');
                  }}
                  className="min-h-[54px] rounded-2xl holo-panel-music border border-cyan-300/40 px-3.5 py-2.5 flex items-center gap-2.5 text-left hover:border-cyan-200/80 active:scale-[0.98] transition"
                >
                  <div className="w-9 h-9 rounded-xl bg-cyan-500/25 flex items-center justify-center shrink-0">
                    <Music className="w-5 h-5 text-cyan-200" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display text-sm font-bold text-white truncate">
                      Música
                    </div>
                    <div className="text-[10px] text-cyan-200/85">
                      +1 combustible
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="space-y-3">
            <div className="holo-well rounded-2xl p-4 border border-amber-300/30 text-center space-y-1">
              <div className="font-mono text-2xl font-bold text-amber-300 tabular-nums">
                00:00 min
              </div>
              <div className="text-xs text-slate-300">
                Completaste {completed} de {safeGoal} misiones hoy. ¡Sigue explorando o descansa hasta mañana!
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                sfxTap();
                onClose();
              }}
              className="w-full min-h-[52px] rounded-2xl holo-btn-cyan font-display font-bold text-base"
            >
              Volver a la cabina
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
