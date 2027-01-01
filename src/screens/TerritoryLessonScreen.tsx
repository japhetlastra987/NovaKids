import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Home,
  Lightbulb,
  Sparkles,
  Square,
  Star,
  Target,
  Volume2,
} from 'lucide-react';
import { AppScreen, GalaxyType, Profile } from '../types';
import {
  findTerritoryById,
  isTerritoryCompleted,
  isTerritoryEarthDone,
} from '../lib/starMapCatalog';
import { getAgeTier, TERRITORY_LESSONS } from '../lib/curriculumContent';
import { IllustratedPlanetSVG } from '../components/StarMapArt';
import { cancelSpeech, speakText } from '../lib/speech';
import { sfxGold, sfxOk, sfxSoftHint, sfxTap } from '../lib/audio';
import {
  appendDiscovery,
  appendTodayActivity,
  incrementDailyMission,
} from '../lib/storage';

interface TerritoryLessonScreenProps {
  profile: Profile;
  territoryId: string;
  onUpdateProfile: (updater: (p: Profile) => Profile) => void;
  onOpenScreen: (screen: AppScreen) => void;
  onLaunchMission: (area: GalaxyType, level: number, planetId?: string) => void;
  onBack: () => void;
  onNotify?: (text: string, tone?: 'ok' | 'warn') => void;
}

type LessonStep = 'learn' | 'mission' | 'earth';

function buildShuffledIndices(length: number, seed: number): number[] {
  const arr = Array.from({ length }, (_, i) => i);
  let s = seed;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export const TerritoryLessonScreen: React.FC<TerritoryLessonScreenProps> = ({
  profile,
  territoryId,
  onUpdateProfile,
  onOpenScreen,
  onLaunchMission,
  onBack,
  onNotify,
}) => {
  const [step, setStep] = useState<LessonStep>('learn');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [wrongAttempt, setWrongAttempt] = useState(false);
  const [missionSolvedThisRun, setMissionSolvedThisRun] = useState(false);
  const [parentConfirmed, setParentConfirmed] = useState(false);

  const match = useMemo(() => findTerritoryById(territoryId), [territoryId]);
  const lesson = TERRITORY_LESSONS[territoryId];

  const ageStage = profile.ageStage || 'primaria_baja';
  const tier = getAgeTier(ageStage);
  const isTeen = ageStage === 'adolescentes';
  const isEarly = ageStage === 'bebes' || ageStage === 'inicial';

  const question = lesson?.questions[tier];
  const narrationText = lesson?.narration[tier] || '';
  const earthMissionText = lesson?.earthMission[ageStage] || '';

  const shuffleSeed = useMemo(() => {
    let sum = 17;
    for (let i = 0; i < territoryId.length; i++) {
      sum += territoryId.charCodeAt(i) * (i + 3);
    }
    return sum + tier.length * 13;
  }, [territoryId, tier]);

  const optionOrder = useMemo(() => {
    if (!question) return [];
    return buildShuffledIndices(question.options.length, shuffleSeed);
  }, [question, shuffleSeed]);

  useEffect(() => {
    return () => {
      cancelSpeech();
    };
  }, []);

  useEffect(() => {
    setSelectedIdx(null);
    setWrongAttempt(false);
    setMissionSolvedThisRun(false);
    setParentConfirmed(false);
    setStep('learn');
    cancelSpeech();
    setIsSpeaking(false);
  }, [territoryId]);

  if (!match || !lesson || !question) {
    return (
      <main className="mx-auto max-w-3xl px-4 pt-6 pb-24">
        <button
          type="button"
          onClick={() => {
            sfxTap();
            onBack();
          }}
          className="min-h-[44px] px-4 rounded-full holo-pill inline-flex items-center gap-2 text-sm font-medium text-cyan-100"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al Mapa
        </button>
        <div className="mt-6 holo-panel rounded-3xl p-6 text-center text-slate-200">
          No encontramos este territorio. Regresa al mapa estelar para elegir otra aventura.
        </div>
      </main>
    );
  }

  const { galaxy, planet, territory } = match;
  const alreadyCompleted = isTerritoryCompleted(territory, profile);
  const earthAlreadyDone = isTerritoryEarthDone(territory, profile);

  const handleToggleSpeak = (text: string) => {
    sfxTap();
    if (isSpeaking) {
      cancelSpeech();
      setIsSpeaking(false);
      return;
    }
    setIsSpeaking(true);
    speakText(text, undefined, () => setIsSpeaking(false));
  };

  const handleSelectOption = (originalIndex: number) => {
    if (missionSolvedThisRun) return;
    setSelectedIdx(originalIndex);

    if (originalIndex === question.correctIndex) {
      setWrongAttempt(false);
      setMissionSolvedThisRun(true);
      sfxGold();

      const wasDoneBefore = alreadyCompleted;
      onUpdateProfile((p) => {
        const fueled = incrementDailyMission(p);
        const nextProgress = {
          ...(fueled.territoryProgress || {}),
          [territoryId]: 100,
        };
        const activityPatch = appendTodayActivity(fueled, `Territorio: ${territory.title}`);
        return {
          ...fueled,
          stars: fueled.stars + 1,
          missionsCompleted: (fueled.missionsCompleted || 0) + 1,
          territoryProgress: nextProgress,
          discoveryNodes: appendDiscovery(
            fueled,
            `Completó ${territory.title} (${planet.shortName})`,
            'discovery'
          ),
          ...activityPatch,
        };
      });

      const praise = wasDoneBefore
        ? '¡Excelente repaso! Ganaste una estrella por tu constancia.'
        : '¡Misión completada! Ganaste una estrella para tu viaje.';
      speakText(praise);
      onNotify?.('¡Misión cumplida! +1 estrella ★', 'ok');
    } else {
      setWrongAttempt(true);
      sfxSoftHint();
      speakText(`¡Casi! Pista: ${question.hint}`);
    }
  };

  const handleCompleteEarthMission = () => {
    if (earthAlreadyDone) return;
    sfxGold();
    onUpdateProfile((p) => {
      const prevEarth = p.territoryEarthDone || [];
      if (prevEarth.includes(territoryId)) return p;
      const activityPatch = appendTodayActivity(p, `En la Tierra: ${territory.title}`);
      return {
        ...p,
        stars: p.stars + 1,
        offlineMissionsDone: (p.offlineMissionsDone || 0) + 1,
        perseveranceCount: (p.perseveranceCount || 0) + 1,
        territoryEarthDone: [...prevEarth, territoryId],
        discoveryNodes: appendDiscovery(
          p,
          `Misión en la Tierra: ${territory.title}`,
          'offline'
        ),
        ...activityPatch,
      };
    });
    speakText('¡Qué gran trabajo en casa! Ganaste una estrella por tu misión en la Tierra.');
    onNotify?.('¡Misión en la Tierra registrada! +1 estrella ★', 'ok');
  };

  const handleShortcut = () => {
    if (!lesson.shortcut) return;
    sfxTap();
    cancelSpeech();
    setIsSpeaking(false);
    if (lesson.shortcut.screen) {
      onOpenScreen(lesson.shortcut.screen);
    } else if (lesson.shortcut.galaxy) {
      onLaunchMission(
        lesson.shortcut.galaxy,
        lesson.shortcut.level || 1,
        lesson.shortcut.planetId
      );
    }
  };

  const stepTabs: Array<{ id: LessonStep; label: string; icon: React.ReactNode; done?: boolean }> = [
    {
      id: 'learn',
      label: '1. Aprender',
      icon: <BookOpen className="w-4 h-4" />,
    },
    {
      id: 'mission',
      label: '2. Misión (+1 ★)',
      icon: <Target className="w-4 h-4" />,
      done: alreadyCompleted || missionSolvedThisRun,
    },
    {
      id: 'earth',
      label: '3. En la Tierra (+1 ★)',
      icon: <Home className="w-4 h-4" />,
      done: earthAlreadyDone,
    },
  ];

  return (
    <main className="relative z-10 mx-auto max-w-4xl px-3 sm:px-5 pt-4 pb-24 space-y-4">
      {/* Top navigation & breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            sfxTap();
            cancelSpeech();
            onBack();
          }}
          className="min-h-[44px] px-4 rounded-full holo-pill inline-flex items-center gap-2 text-sm font-semibold text-cyan-100 hover:border-cyan-300 transition"
        >
          <ArrowLeft className="w-4 h-4 text-cyan-300" />
          Mapa Estelar
        </button>

        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-300/45 text-amber-200 text-xs font-bold tabular-nums">
          <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
          {profile.stars} ★
        </div>
      </div>

      {/* Hero Territory Header */}
      <section
        className={`${isTeen ? 'tactical-panel' : 'holo-panel'} rounded-[2rem] p-4 sm:p-6 border`}
        style={{ borderColor: `${galaxy.accent}55` }}
      >
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="relative shrink-0">
            <div
              className="absolute -inset-2 rounded-full blur-2xl opacity-35 pointer-events-none"
              style={{ backgroundColor: galaxy.accent }}
            />
            <IllustratedPlanetSVG
              theme={planet.theme}
              accent={planet.accent}
              secondary={planet.secondary}
              ringColor={planet.ringColor}
              size={isEarly ? 104 : 88}
            />
          </div>

          <div className="flex-1 text-center sm:text-left min-w-0">
            <div
              className="text-[11px] font-extrabold uppercase tracking-[0.14em]"
              style={{ color: galaxy.accent }}
            >
              {galaxy.numberLabel} · {planet.shortName}
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight mt-0.5">
              {territory.title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              {territory.subtitle}
            </p>
            <div className="mt-2.5 flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <span
                className="px-3 py-1 rounded-full text-[11px] font-bold border bg-slate-950/60"
                style={{ color: galaxy.accent, borderColor: `${galaxy.accent}55` }}
              >
                {lesson.highlightLabel}
              </span>
              {(alreadyCompleted || missionSolvedThisRun) && (
                <span className="px-3 py-1 rounded-full text-[11px] font-bold border border-emerald-400/50 bg-emerald-500/15 text-emerald-200 inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Misión explorada
                </span>
              )}
              {earthAlreadyDone && (
                <span className="px-3 py-1 rounded-full text-[11px] font-bold border border-amber-400/50 bg-amber-500/15 text-amber-200 inline-flex items-center gap-1">
                  <Home className="w-3.5 h-3.5" />
                  Cumplida en casa
                </span>
              )}
            </div>
          </div>
        </div>

        {/* 3 Step Tabs */}
        <div className="mt-5 grid grid-cols-3 gap-2">
          {stepTabs.map((tab) => {
            const active = step === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  sfxTap();
                  cancelSpeech();
                  setIsSpeaking(false);
                  setStep(tab.id);
                }}
                className={`min-h-[46px] px-2 sm:px-3 py-2 rounded-2xl border text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition ${
                  active
                    ? 'bg-cyan-400/20 border-cyan-300 text-white shadow-lg'
                    : 'bg-slate-950/50 border-white/10 text-slate-300 hover:border-white/30 hover:text-white'
                }`}
              >
                {tab.done ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
                ) : (
                  <span className="shrink-0" style={{ color: active ? galaxy.accent : undefined }}>
                    {tab.icon}
                  </span>
                )}
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ==================== STEP 1: APRENDER ==================== */}
      {step === 'learn' && (
        <section className="holo-panel rounded-[2rem] p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-sky-200">
              <Sparkles className="w-4 h-4" style={{ color: galaxy.accent }} />
              {isEarly ? 'Historia narrada para ti' : isTeen ? 'Síntesis y enfoque clave' : 'Explicación del territorio'}
            </div>

            <button
              type="button"
              onClick={() => handleToggleSpeak(narrationText)}
              className="min-h-[44px] px-4 rounded-full border text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition"
              style={{
                backgroundColor: isSpeaking ? `${galaxy.accent}30` : 'rgba(15, 23, 42, 0.8)',
                borderColor: galaxy.accent,
                color: '#ffffff',
              }}
            >
              {isSpeaking ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current" />
                  Detener voz
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4" style={{ color: galaxy.accent }} />
                  Escuchar explicación
                </>
              )}
            </button>
          </div>

          <p
            className={`leading-relaxed text-slate-100 ${
              isEarly ? 'text-xl sm:text-2xl font-medium' : 'text-base sm:text-lg'
            }`}
          >
            {narrationText}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 border-t border-white/10">
            {lesson.shortcut ? (
              <button
                type="button"
                onClick={handleShortcut}
                className="min-h-[48px] px-4 rounded-2xl border border-sky-300/40 bg-sky-500/15 hover:bg-sky-500/25 text-sky-100 text-sm font-bold inline-flex items-center justify-center gap-2 transition"
              >
                <ExternalLink className="w-4 h-4" />
                {lesson.shortcut.label}
              </button>
            ) : (
              <div />
            )}

            <button
              type="button"
              onClick={() => {
                sfxTap();
                cancelSpeech();
                setIsSpeaking(false);
                setStep('mission');
              }}
              className="min-h-[50px] px-6 rounded-2xl holo-btn-cyan font-display font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2"
            >
              Ir a la Misión (+1 ★)
            </button>
          </div>
        </section>
      )}

      {/* ==================== STEP 2: MISIÓN (+1 ★) ==================== */}
      {step === 'mission' && (
        <section className="holo-panel rounded-[2rem] p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-200">
              <Target className="w-4 h-4 text-amber-300" />
              Reto evaluable · Recompensa estricta: +1 ★
            </div>

            <button
              type="button"
              onClick={() => handleToggleSpeak(question.prompt)}
              className="min-h-[40px] px-3.5 rounded-full bg-slate-900/80 border border-sky-300/35 text-xs font-bold text-sky-100 inline-flex items-center gap-1.5 hover:border-cyan-300 transition"
            >
              <Volume2 className="w-3.5 h-3.5 text-cyan-300" />
              Leer pregunta
            </button>
          </div>

          <h2 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
            {question.prompt}
          </h2>

          <div className="grid grid-cols-1 gap-3">
            {optionOrder.map((originalIdx) => {
              const label = question.options[originalIdx];
              const isSelected = selectedIdx === originalIdx;
              const isCorrectChoice = originalIdx === question.correctIndex;

              let btnClasses =
                'border-sky-300/30 bg-[#07152e]/85 text-slate-100 hover:border-cyan-300 hover:bg-[#0d2147]';
              if (missionSolvedThisRun && isCorrectChoice) {
                btnClasses =
                  'border-emerald-400 bg-emerald-500/20 text-emerald-100 shadow-lg';
              } else if (isSelected && wrongAttempt) {
                btnClasses = 'border-amber-400/70 bg-amber-500/15 text-amber-100';
              }

              return (
                <button
                  key={`${territoryId}-opt-${originalIdx}`}
                  type="button"
                  onClick={() => handleSelectOption(originalIdx)}
                  disabled={missionSolvedThisRun}
                  className={`min-h-[56px] w-full rounded-2xl border p-4 text-left flex items-center justify-between gap-3 transition ${btnClasses}`}
                >
                  <span className={isEarly ? 'text-lg font-bold' : 'text-sm sm:text-base font-semibold'}>
                    {label}
                  </span>
                  {missionSolvedThisRun && isCorrectChoice && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Gentle pedagogical hint on wrong answer */}
          {wrongAttempt && !missionSolvedThisRun && (
            <div className="rounded-2xl border border-amber-300/45 bg-amber-500/12 p-4 flex items-start gap-3">
              <Lightbulb className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="text-xs font-extrabold uppercase tracking-wider text-amber-200">
                  Pista para volver a intentar
                </div>
                <p className="text-sm text-amber-50 leading-relaxed">{question.hint}</p>
              </div>
            </div>
          )}

          {/* Celebratory completion card */}
          {missionSolvedThisRun && (
            <div className="rounded-2xl border border-emerald-400/55 bg-emerald-500/15 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-center sm:text-left">
                <span className="w-12 h-12 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0 shadow-lg">
                  <Star className="w-6 h-6 fill-slate-950" />
                </span>
                <div>
                  <div className="font-display text-lg font-bold text-white">
                    ¡Misión completada! +1 estrella
                  </div>
                  <p className="text-xs sm:text-sm text-emerald-100">
                    Este territorio ya quedó registrado en tu mapa estelar.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  sfxOk();
                  setStep('earth');
                }}
                className="min-h-[48px] px-5 rounded-2xl holo-btn-gold font-display font-bold text-sm whitespace-nowrap"
              >
                Ir a Misión en la Tierra →
              </button>
            </div>
          )}
        </section>
      )}

      {/* ==================== STEP 3: EN LA TIERRA (+1 ★) ==================== */}
      {step === 'earth' && (
        <section className="holo-panel-gold rounded-[2rem] p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-200">
              <Home className="w-4 h-4 text-amber-300" />
              Misión en la Tierra · Vida real sin pantalla
            </div>

            <button
              type="button"
              onClick={() => handleToggleSpeak(earthMissionText)}
              className="min-h-[40px] px-3.5 rounded-full bg-slate-900/80 border border-amber-300/40 text-xs font-bold text-amber-100 inline-flex items-center gap-1.5 hover:border-amber-300 transition"
            >
              <Volume2 className="w-3.5 h-3.5 text-amber-300" />
              Escuchar reto
            </button>
          </div>

          <p className={`leading-relaxed text-amber-50 ${isEarly ? 'text-xl font-medium' : 'text-base sm:text-lg'}`}>
            {earthMissionText}
          </p>

          {earthAlreadyDone ? (
            <div className="rounded-2xl border border-emerald-400/50 bg-emerald-500/15 p-4 flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-300 shrink-0" />
              <div>
                <div className="font-display font-bold text-white">
                  ¡Misión en la Tierra ya completada!
                </div>
                <p className="text-xs sm:text-sm text-emerald-100">
                  Ya recibiste la estrella de este reto en casa. ¡Puedes volver a practicarlo cuando quieras!
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4 pt-2 border-t border-amber-300/20">
              <label className="flex items-start gap-3 cursor-pointer select-none text-sm text-slate-200">
                <input
                  type="checkbox"
                  checked={parentConfirmed}
                  onChange={(e) => setParentConfirmed(e.target.checked)}
                  className="mt-0.5 h-5 w-5 rounded border-amber-300/60 bg-slate-900 accent-amber-400"
                />
                <span>
                  Confirmo con sinceridad que ya realicé este reto en casa (con supervisión de un adulto si aplica).
                </span>
              </label>

              <button
                type="button"
                onClick={handleCompleteEarthMission}
                disabled={!parentConfirmed}
                className={`min-h-[52px] w-full sm:w-auto px-6 rounded-2xl font-display font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition ${
                  parentConfirmed
                    ? 'holo-btn-gold'
                    : 'bg-slate-800/70 border border-white/15 text-slate-400 cursor-not-allowed'
                }`}
              >
                <Star className="w-4 h-4" />
                ¡Misión cumplida en casa! (+1 ★)
              </button>
            </div>
          )}

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={() => {
                sfxTap();
                cancelSpeech();
                onBack();
              }}
              className="min-h-[44px] px-4 rounded-full holo-pill text-xs sm:text-sm font-semibold text-cyan-100 hover:border-cyan-300 inline-flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Seguir explorando el Mapa Estelar
            </button>
          </div>
        </section>
      )}
    </main>
  );
};
