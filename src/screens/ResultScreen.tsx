import React, { useEffect, useState } from 'react';
import { CheckCircle2, Fuel, Gamepad2, Home, Lock, RotateCcw, ShieldCheck, Sparkles, Star, Trophy } from 'lucide-react';
import { GROWTH_MINDSET_FAIL_MESSAGE, GalaxyType, Profile } from '../types';
import { MissionOutcome } from './MissionScreen';
import { AvatarSVG } from '../components/VectorArt';
import { CompanionGuide } from '../components/CompanionGuide';
import { speakText } from '../lib/speech';
import { captainVictory } from '../lib/dialogues';
import { pickOfflineMission } from '../lib/humanistContent';
import { sfxOk } from '../lib/audio';
import { formatMmSs } from '../lib/storage';

interface ResultScreenProps {
  profile: Profile;
  missionType: GalaxyType;
  outcome: MissionOutcome;
  arcadeUnlocked: boolean;
  arcadeDailyDone: number;
  arcadeDailyGoal: number;
  arcadeSecondsRemaining: number;
  onCompleteOfflineMission?: (title: string) => void;
  onGoArcade: (seconds: number, raceBonus: boolean) => void;
  onRetry: () => void;
  onGoHub: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  profile,
  outcome,
  arcadeUnlocked,
  arcadeDailyDone,
  arcadeDailyGoal,
  arcadeSecondsRemaining,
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
      speakText(GROWTH_MINDSET_FAIL_MESSAGE);
    }
  }, [outcome.won, outcome.raceBonus, profile.name]);

  return (
    <main className="relative z-10 min-h-dvh flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md rounded-3xl holo-panel-gold holo-brackets-gold p-6 sm:p-7 text-center anim-pop-in space-y-4">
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
          {outcome.won ? `¡Gran trabajo, ${profile.name}!` : 'Hoy no lo logramos'}
        </h1>

        <div className="text-left">
          <CompanionGuide
            mood={outcome.won ? 'celebrate' : 'empathy'}
            message={
              outcome.won
                ? outcome.raceBonus
                  ? '¡Completaste toda la misión y ganaste 1 estrella de esfuerzo!'
                  : 'Superaste todos los retos con constancia. ¡1 estrella ganada para tu Hangar!'
                : GROWTH_MINDSET_FAIL_MESSAGE
            }
            size={52}
            compact
          />
        </div>

        <div className="grid grid-cols-2 gap-3 rounded-2xl bg-slate-950/70 border border-slate-800 p-4">
          <div>
            <div className="text-xs text-slate-400">Estrellas ganadas</div>
            <div
              className={`mt-0.5 font-display text-2xl font-bold inline-flex items-center gap-1 tabular-nums ${
                outcome.won ? 'text-amber-300' : 'text-slate-400'
              }`}
            >
              <Star className={`w-5 h-5 ${outcome.won ? 'fill-amber-300' : ''}`} />{' '}
              {outcome.won ? '+1' : '0'}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-400">Combustible hoy</div>
            <div className="mt-0.5 font-display text-2xl font-bold text-emerald-300 inline-flex items-center gap-1 tabular-nums">
              <Fuel className="w-5 h-5" /> {arcadeDailyDone}/{arcadeDailyGoal}
            </div>
          </div>
        </div>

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
                speakText(`¡Súper misión en el mundo real, ${profile.name}! Sumaste +1 estrella.`);
                onCompleteOfflineMission?.(offlineMission.title);
              }}
              className={`w-full min-h-[44px] rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition ${
                offlineDone
                  ? 'bg-emerald-400/20 text-emerald-200 border border-emerald-400/40'
                  : 'bg-emerald-400 text-slate-950 hover:bg-emerald-300'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {offlineDone ? '¡Misión real completada!' : '¡Acepto y ya lo hice! (+1 estrella)'}
            </button>
          </div>
        )}

        <div className="flex flex-col gap-2.5 pt-1">
          {outcome.won ? (
            <button
              onClick={() => onGoArcade(outcome.secondsSaved, outcome.raceBonus)}
              className={`w-full min-h-[54px] rounded-2xl font-semibold text-base inline-flex items-center justify-center gap-2 active:scale-[0.98] transition ${
                arcadeUnlocked && arcadeSecondsRemaining > 0
                  ? 'bg-cyan-400 text-slate-950 hover:bg-cyan-300'
                  : 'bg-amber-300 text-slate-950 hover:bg-amber-200'
              }`}
            >
              {arcadeUnlocked && arcadeSecondsRemaining > 0 ? (
                <>
                  <Gamepad2 className="w-5 h-5" />
                  Ir al Arcade ({formatMmSs(arcadeSecondsRemaining)} min)
                </>
              ) : (
                <>
                  <Lock className="w-5 h-5" />
                  {arcadeUnlocked && arcadeSecondsRemaining <= 0
                    ? 'Tiempo de premio completado hoy'
                    : `Ver Cabina de Combustible (${arcadeDailyDone}/${arcadeDailyGoal})`}
                </>
              )}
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
