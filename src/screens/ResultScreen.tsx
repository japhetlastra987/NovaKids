import React, { useEffect, useState } from 'react';
import { CheckCircle2, Gamepad2, Home, RotateCcw, ShieldCheck, Sparkles, Star, Trophy, Zap } from 'lucide-react';
import { GalaxyType, Profile } from '../types';
import { MissionOutcome } from './MissionScreen';
import { AvatarSVG } from '../components/VectorArt';
import { CompanionGuide } from '../components/CompanionGuide';
import { speakText } from '../lib/speech';
import { captainRetry, captainVictory } from '../lib/dialogues';
import { pickOfflineMission } from '../lib/humanistContent';
import { sfxOk } from '../lib/audio';

interface ResultScreenProps {
  profile: Profile;
  missionType: GalaxyType;
  outcome: MissionOutcome;
  onCompleteOfflineMission?: (title: string) => void;
  onGoArcade: (seconds: number, raceBonus: boolean) => void;
  onRetry: () => void;
  onGoHub: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  profile,
  outcome,
  onCompleteOfflineMission,
  onGoArcade,
  onRetry,
  onGoHub,
}) => {
  const usageMin = Math.floor((profile.daily.usageSeconds || 0) / 60);
  const suggestOffline = outcome.won && (usageMin >= 10 || (profile.missionsCompleted || 0) % 2 === 0);
  const offlineMission = pickOfflineMission((profile.offlineMissionsDone || 0) + (profile.missionsCompleted || 0));
  const [offlineDone, setOfflineDone] = useState(false);

  useEffect(() => {
    if (outcome.won) {
      speakText(captainVictory(profile.name, outcome.raceBonus));
    } else {
      speakText(captainRetry(profile.name));
    }
  }, [outcome.won, outcome.raceBonus, profile.name]);

  return (
    <main className="relative z-10 min-h-dvh flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md rounded-3xl border border-slate-700/80 bg-[#0d1735]/95 p-6 sm:p-7 text-center anim-pop-in space-y-4">
        <div className="flex justify-center">
          <div className="anim-float">
            <AvatarSVG
              avatar={profile.avatar}
              size={104}
              mood={outcome.won ? (outcome.goldenAchieved ? 'gold' : 'happy') : 'think'}
            />
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 text-xs font-semibold">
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
            <span className="text-cyan-300">Gran esfuerzo de práctica</span>
          )}
        </div>

        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
          {outcome.won ? `¡Gran trabajo, ${profile.name}!` : '¡Sigue intentándolo!'}
        </h1>

        <div className="text-left">
          <CompanionGuide
            mood={outcome.won ? 'celebrate' : 'empathy'}
            message={
              outcome.won
                ? outcome.raceBonus
                  ? '¡Tu ritmo desbloqueó Turbo Inicial y más poderes en Carreras Lunares!'
                  : 'Conservaste energía de la nave. Antes o después del Arcade, tienes un reto en el mundo real.'
                : 'Cada intento hace florecer tu árbol de descubrimientos.'
            }
            size={52}
            compact
          />
        </div>

        {outcome.won && (
          <div className="grid grid-cols-2 gap-3 rounded-2xl bg-slate-950/70 border border-slate-800 p-4">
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
          </div>
        )}

        {/* Misión Fuera de Pantalla */}
        {suggestOffline && (
          <div className="rounded-2xl border border-emerald-400/45 bg-emerald-500/10 p-4 text-left space-y-2.5">
            <div className="flex items-center justify-between text-xs font-semibold text-emerald-300">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                Misión Fuera de Pantalla
              </span>
              <span>{offlineMission.duration}</span>
            </div>
            <h2 className="font-display text-base font-bold text-white">{offlineMission.title}</h2>
            <p className="text-xs sm:text-sm text-emerald-50/90 leading-relaxed">
              {offlineMission.task}
            </p>
            <button
              type="button"
              disabled={offlineDone}
              onClick={() => {
                sfxOk();
                setOfflineDone(true);
                speakText(`¡Súper misión en el mundo real, ${profile.name}! Sumaste +3 estrellas.`);
                onCompleteOfflineMission?.(offlineMission.title);
              }}
              className={`w-full min-h-[44px] rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition ${
                offlineDone
                  ? 'bg-emerald-400/20 text-emerald-200 border border-emerald-400/40'
                  : 'bg-emerald-400 text-slate-950 hover:bg-emerald-300'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {offlineDone ? '¡Misión real completada!' : '¡Acepto y ya lo hice! (+3 estrellas)'}
            </button>
          </div>
        )}

        <div className="flex flex-col gap-2.5 pt-1">
          {outcome.won ? (
            <button
              onClick={() => onGoArcade(outcome.secondsSaved, outcome.raceBonus)}
              className="w-full min-h-[54px] rounded-2xl bg-cyan-400 text-slate-950 font-semibold text-base inline-flex items-center justify-center gap-2 hover:bg-cyan-300 active:scale-[0.98] transition"
            >
              <Gamepad2 className="w-5 h-5" />
              Ir a la Zona Arcade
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
            Volver al mapa
          </button>
        </div>
      </div>
    </main>
  );
};
