import React, { useEffect } from 'react';
import { Gamepad2, Home, RotateCcw, ShieldCheck, Star, Trophy, Zap } from 'lucide-react';
import { GalaxyType, Profile } from '../types';
import { MissionOutcome } from './MissionScreen';
import { AvatarSVG } from '../components/VectorArt';
import { CompanionGuide } from '../components/CompanionGuide';
import { speakText } from '../lib/speech';
import { captainRetry, captainVictory } from '../lib/dialogues';

interface ResultScreenProps {
  profile: Profile;
  missionType: GalaxyType;
  outcome: MissionOutcome;
  onGoArcade: (seconds: number, raceBonus: boolean) => void;
  onRetry: () => void;
  onGoHub: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  profile,
  outcome,
  onGoArcade,
  onRetry,
  onGoHub,
}) => {
  useEffect(() => {
    if (outcome.won) {
      speakText(captainVictory(profile.name, outcome.raceBonus));
    } else {
      speakText(captainRetry(profile.name));
    }
  }, [outcome.won, outcome.raceBonus, profile.name]);

  return (
    <main className="relative z-10 min-h-dvh flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md rounded-3xl border border-slate-700/80 bg-[#0d1735]/95 p-7 text-center anim-pop-in">
        <div className="flex justify-center mb-3">
          <div className="anim-float">
            <AvatarSVG
              avatar={profile.avatar}
              size={112}
              mood={outcome.won ? (outcome.goldenAchieved ? 'gold' : 'happy') : 'think'}
            />
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 text-xs font-semibold mb-2">
          {outcome.won ? (
            outcome.fromRescue ? (
              <span className="text-emerald-300 inline-flex items-center gap-1">
                <ShieldCheck className="w-4 h-4" /> Rescate exitoso
              </span>
            ) : (
              <span className="text-amber-300 inline-flex items-center gap-1">
                <Trophy className="w-4 h-4" /> Misión completada
              </span>
            )
          ) : (
            <span className="text-rose-300">Misión interrumpida</span>
          )}
        </div>

        <h1 className="font-display text-3xl font-bold text-white">
          {outcome.won ? `¡Gran trabajo, ${profile.name}!` : '¡Sigue intentándolo!'}
        </h1>

        <div className="mt-4 text-left">
          <CompanionGuide
            mood={outcome.won ? 'celebrate' : 'empathy'}
            message={
              outcome.won
                ? outcome.raceBonus
                  ? '¡Tu velocidad desbloqueó Turbo Inicial y más poderes en Carreras Lunares!'
                  : 'Conservaste energía de la nave. Gira la ruleta para elegir tu minijuego.'
                : 'Cada intento fortalece tu mente espacial. Recarga escudos cuando estés listo.'
            }
            size={56}
            compact
          />
        </div>

        {outcome.won && (
          <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-slate-950/70 border border-slate-800 p-4">
            <div>
              <div className="text-xs text-slate-400">Estrellas</div>
              <div className="mt-0.5 font-display text-2xl font-bold text-amber-300 inline-flex items-center gap-1 tabular-nums">
                <Star className="w-5 h-5 fill-amber-300" /> +{outcome.starsEarned}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-400">Batería arcade</div>
              <div className="mt-0.5 font-display text-2xl font-bold text-emerald-300 inline-flex items-center gap-1 tabular-nums">
                <Zap className="w-5 h-5" /> {outcome.secondsSaved}s
              </div>
            </div>
            <div className="col-span-2 pt-3 border-t border-slate-800/80 flex items-center justify-center gap-4 text-xs text-slate-300 tabular-nums">
              <span>Precisión: <strong className="text-white">{outcome.accuracy}%</strong></span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>Ritmo: <strong className="text-white">{outcome.avgSeconds}s</strong></span>
            </div>
          </div>
        )}

        <div className="mt-6 flex flex-col gap-2.5">
          {outcome.won ? (
            <button
              onClick={() => onGoArcade(outcome.secondsSaved, outcome.raceBonus)}
              className="w-full min-h-[54px] rounded-2xl bg-cyan-400 text-slate-950 font-semibold text-base inline-flex items-center justify-center gap-2 hover:bg-cyan-300 active:scale-[0.98] transition"
            >
              <Gamepad2 className="w-5 h-5" />
              Ir a la ruleta arcade
            </button>
          ) : (
            <button
              onClick={onRetry}
              className="w-full min-h-[54px] rounded-2xl bg-amber-300 text-slate-950 font-semibold text-base inline-flex items-center justify-center gap-2 hover:bg-amber-200 active:scale-[0.98] transition"
            >
              <RotateCcw className="w-5 h-5" />
              Intentar de nuevo
            </button>
          )}
          <button
            onClick={onGoHub}
            className="w-full min-h-[48px] rounded-2xl border border-slate-700 bg-slate-900/75 text-slate-200 font-medium text-sm inline-flex items-center justify-center gap-2 hover:text-white transition"
          >
            <Home className="w-4 h-4" />
            Volver a la estación
          </button>
        </div>
      </div>
    </main>
  );
};
