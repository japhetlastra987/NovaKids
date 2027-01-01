import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Compass,
  Ear,
  Home,
  RotateCcw,
  Sparkles,
  Star,
  Volume2,
} from 'lucide-react';
import { AgeStage, Profile } from '../types';
import {
  ENGLISH_TERRITORIES,
  EnglishTerritoryDef,
  EnglishWordDef,
} from '../lib/englishWorldData';
import { EnglishWordArt } from '../components/EnglishIllustrations';
import {
  cancelSpeech,
  speakBilingualIntro,
  speakEnglish,
  speakText,
} from '../lib/speech';
import { sfxGold, sfxOk, sfxSoftHint, sfxTap } from '../lib/audio';
import {
  appendDiscovery,
  appendTodayActivity,
  incrementDailyMission,
} from '../lib/storage';

interface EnglishWorldScreenProps {
  profile: Profile;
  onUpdateProfile: (updater: (p: Profile) => Profile) => void;
  onBack: () => void;
  onNotify?: (msg: string, tone?: 'ok' | 'warn') => void;
}

type TerritoryStage = 'explore' | 'mission' | 'earth';

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const EnglishWorldScreen: React.FC<EnglishWorldScreenProps> = ({
  profile,
  onUpdateProfile,
  onBack,
  onNotify,
}) => {
  const ageStage: AgeStage = profile.ageStage || 'primaria_baja';
  const isLittle = ageStage === 'bebes' || ageStage === 'inicial';
  const isTeen = ageStage === 'adolescentes';

  const [activeTerritoryId, setActiveTerritoryId] = useState<string | null>(null);
  const [stage, setStage] = useState<TerritoryStage>('explore');
  const [speed, setSpeed] = useState<0.65 | 0.9>(isLittle ? 0.65 : 0.9);
  const [selectedWord, setSelectedWord] = useState<EnglishWordDef | null>(null);
  const [speechPhase, setSpeechPhase] = useState<'idle' | 'es' | 'en'>('idle');
  const [parentConfirmed, setParentConfirmed] = useState(false);

  // Mission state
  const [missionStep, setMissionStep] = useState(0);
  const [missionFeedback, setMissionFeedback] = useState<{ text: string; ok: boolean } | null>(null);
  const [missionComplete, setMissionComplete] = useState(false);
  const [rewardedRun, setRewardedRun] = useState(false);
  const [pickedLetters, setPickedLetters] = useState<number[]>([]);
  const [runSeed, setRunSeed] = useState(1);

  const cancelVoiceRef = useRef<(() => void) | null>(null);

  const stopVoice = useCallback(() => {
    if (cancelVoiceRef.current) {
      cancelVoiceRef.current();
      cancelVoiceRef.current = null;
    } else {
      cancelSpeech();
    }
    setSpeechPhase('idle');
  }, []);

  useEffect(() => {
    return () => {
      stopVoice();
    };
  }, [stopVoice]);

  const activeTerritory: EnglishTerritoryDef | null = useMemo(
    () => ENGLISH_TERRITORIES.find((t) => t.id === activeTerritoryId) || null,
    [activeTerritoryId]
  );

  const englishProgress = profile.englishProgress || {};
  const englishMissionsDone = profile.englishMissionsDone || [];
  const totalTerritoriesDone = ENGLISH_TERRITORIES.filter(
    (t) => (englishProgress[t.id] || 0) >= 100
  ).length;

  const playBilingual = useCallback(
    (word: EnglishWordDef, rateOverride?: 0.65 | 0.9) => {
      stopVoice();
      const useRate = rateOverride ?? speed;
      setSelectedWord(word);
      cancelVoiceRef.current = speakBilingualIntro(
        `${word.es} en inglés se dice`,
        word.en,
        useRate,
        (phase) => {
          if (phase === 'es') setSpeechPhase('es');
          else if (phase === 'en') setSpeechPhase('en');
          else setSpeechPhase('idle');
        }
      );
    },
    [speed, stopVoice]
  );

  const playEnglishOnly = useCallback(
    (phrase: string, rateOverride?: 0.65 | 0.9) => {
      stopVoice();
      setSpeechPhase('en');
      cancelVoiceRef.current = speakEnglish(phrase, rateOverride ?? speed, () => {
        setSpeechPhase('idle');
      });
    },
    [speed, stopVoice]
  );

  // Build age-adapted mission steps for the selected territory
  const missionPlan = useMemo(() => {
    if (!activeTerritory) return null;
    const words = activeTerritory.words;
    const pickRandomWords = (count: number) => shuffleArray(words).slice(0, Math.min(count, words.length));
    const withSpell = words.filter((w) => w.spellWord && w.spellWord.length <= 6);

    if (isLittle) {
      // 3 rounds of "Toca lo que escuchas"
      const targets = pickRandomWords(3);
      const optionCount = ageStage === 'bebes' ? 3 : 4;
      const rounds = targets.map((target) => {
        const distractors = shuffleArray(words.filter((w) => w.id !== target.id)).slice(
          0,
          Math.max(1, optionCount - 1)
        );
        return {
          kind: 'touch' as const,
          target,
          options: shuffleArray([target, ...distractors]),
        };
      });
      return rounds;
    }

    if (isTeen) {
      const dialogueRounds = activeTerritory.teenDialogues.map((d) => ({
        kind: 'dialogue' as const,
        dialogue: d,
        options: shuffleArray(d.options),
      }));
      const phraseRounds = activeTerritory.phraseChallenges.slice(0, 1).map((p) => ({
        kind: 'phrase' as const,
        phrase: p,
        options: shuffleArray(p.options),
      }));
      return [...dialogueRounds, ...phraseRounds];
    }

    // Primaria Baja (6-8) & Primaria Alta (9-12):
    // 1) Match English word -> illustration
    // 2) Spell word (letter ordering)
    // 3) Complete polite phrase
    const matchTarget = pickRandomWords(1)[0];
    const matchDistractors = shuffleArray(words.filter((w) => w.id !== matchTarget.id)).slice(0, 3);

    const spellTarget =
      withSpell.length > 0
        ? withSpell[runSeed % withSpell.length]
        : words[0];
    const rawLetters = (spellTarget.spellWord || spellTarget.en.replace(/[^a-zA-Z]/g, '').toUpperCase()).split('');
    const letterTiles = shuffleArray(
      rawLetters.map((char, idx) => ({ char, idx }))
    );

    const phraseDef = activeTerritory.phraseChallenges[0];

    return [
      {
        kind: 'match' as const,
        target: matchTarget,
        options: shuffleArray([matchTarget, ...matchDistractors]),
      },
      {
        kind: 'spell' as const,
        target: spellTarget,
        rawLetters,
        letterTiles,
      },
      {
        kind: 'phrase' as const,
        phrase: phraseDef,
        options: shuffleArray(phraseDef.options),
      },
    ];
  }, [activeTerritory, ageStage, isLittle, isTeen, runSeed]);

  const currentStep = missionPlan && missionStep < missionPlan.length ? missionPlan[missionStep] : null;

  // Speak audio prompt automatically when entering a touch/match mission step
  useEffect(() => {
    if (stage !== 'mission' || missionComplete || !currentStep) return;
    const t = window.setTimeout(() => {
      if (currentStep.kind === 'touch') {
        playEnglishOnly(currentStep.target.touchPromptEn, speed);
      } else if (currentStep.kind === 'match') {
        playEnglishOnly(currentStep.target.en, speed);
      }
    }, 280);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, missionStep, missionComplete, runSeed]);

  const openTerritory = (t: EnglishTerritoryDef) => {
    sfxTap();
    stopVoice();
    setActiveTerritoryId(t.id);
    setStage('explore');
    setSelectedWord(t.words[0]);
    setMissionStep(0);
    setMissionFeedback(null);
    setMissionComplete(false);
    setRewardedRun(false);
    setPickedLetters([]);
    setParentConfirmed(false);
    setRunSeed((s) => s + 1);
    playBilingual(t.words[0], speed);
  };

  const resetMission = () => {
    sfxTap();
    stopVoice();
    setMissionStep(0);
    setMissionFeedback(null);
    setMissionComplete(false);
    setRewardedRun(false);
    setPickedLetters([]);
    setRunSeed((s) => s + 1);
  };

  const finishMission = () => {
    if (!activeTerritory || rewardedRun) return;
    setRewardedRun(true);
    setMissionComplete(true);
    sfxGold();
    speakText(`¡Excelente trabajo, ${profile.name}! Ganaste una estrella en ${activeTerritory.titleEs}.`);
    onUpdateProfile((p) => {
      const fueled = incrementDailyMission(p);
      return {
        ...fueled,
        stars: fueled.stars + 1,
        missionsCompleted: (fueled.missionsCompleted || 0) + 1,
        englishProgress: {
          ...(fueled.englishProgress || {}),
          [activeTerritory.id]: 100,
        },
        discoveryNodes: appendDiscovery(
          fueled,
          `Inglés: completó ${activeTerritory.titleEn} (${activeTerritory.titleEs})`,
          'discovery'
        ),
        ...appendTodayActivity(
          fueled,
          `English World: ${activeTerritory.titleEn}`
        ),
      };
    });
    onNotify?.('¡Misión completada! Ganaste +1 estrella.', 'ok');
  };

  const advanceMissionStep = () => {
    if (!missionPlan) return;
    setPickedLetters([]);
    setMissionFeedback(null);
    if (missionStep + 1 >= missionPlan.length) {
      finishMission();
    } else {
      setMissionStep((s) => s + 1);
    }
  };

  const handleCorrectAnswer = (enPhrase?: string) => {
    sfxOk();
    setMissionFeedback({
      text: enPhrase ? `¡Muy bien! "${enPhrase}"` : '¡Muy bien, excelente pronunciación!',
      ok: true,
    });
    if (enPhrase) playEnglishOnly(enPhrase, speed);
    window.setTimeout(() => {
      advanceMissionStep();
    }, 950);
  };

  const handleWrongAnswer = (hintEs: string) => {
    sfxSoftHint();
    setMissionFeedback({
      text: hintEs,
      ok: false,
    });
  };

  const handleCompleteEarthMission = () => {
    if (!activeTerritory) return;
    if (englishMissionsDone.includes(activeTerritory.id)) return;
    sfxGold();
    speakText(`¡Felicidades, ${profile.name}! Cumpliste tu misión en la Tierra y ganaste una estrella.`);
    onUpdateProfile((p) => ({
      ...p,
      stars: p.stars + 1,
      offlineMissionsDone: (p.offlineMissionsDone || 0) + 1,
      englishMissionsDone: Array.from(
        new Set([...(p.englishMissionsDone || []), activeTerritory.id])
      ),
      discoveryNodes: appendDiscovery(
        p,
        `Misión en casa (Inglés): ${activeTerritory.titleEn}`,
        'offline'
      ),
    }));
    onNotify?.('¡Misión en la Tierra cumplida! +1 estrella.', 'ok');
  };

  /* ==================== VISTA 1: PLANETA ENGLISH WORLD (4 TERRITORIOS) ==================== */
  if (!activeTerritory) {
    return (
      <main className="relative z-10 mx-auto max-w-5xl px-4 pt-4 pb-24 space-y-5">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              sfxTap();
              stopVoice();
              onBack();
            }}
            className="min-h-[44px] px-4 rounded-full holo-pill inline-flex items-center gap-2 text-sm font-medium text-cyan-100 hover:border-cyan-300 transition"
          >
            <ArrowLeft className="w-4 h-4 text-cyan-300" />
            Galaxia Mente Curiosa
          </button>

          <div className="holo-pill rounded-2xl px-4 py-1.5 text-right tabular-nums">
            <div className="text-[10px] text-cyan-200">Territorios dominados</div>
            <div className="font-display text-lg font-bold text-emerald-300">
              {totalTerritoriesDone}/{ENGLISH_TERRITORIES.length}
            </div>
          </div>
        </div>

        {/* Hero planet card */}
        <section className={`${isTeen ? 'tactical-panel' : 'holo-panel holo-brackets'} rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4`}>
          <img
            src="/assets/planets/planet_english_world.png"
            alt="Planeta English World"
            width={88}
            height={88}
            referrerPolicy="no-referrer"
            className="w-20 h-20 sm:w-[88px] sm:h-[88px] object-contain shrink-0 pointer-events-none"
            style={{ filter: 'drop-shadow(0 8px 18px rgba(56, 189, 248, 0.42))' }}
          />
          <div className="space-y-1 flex-1">
            <div className="text-xs font-semibold uppercase tracking-wider text-sky-300">
              Galaxia Mente Curiosa · Planeta Bilingüe
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Planeta English World
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Aprende inglés desde cero escuchando en español e inglés claro. Explora cada territorio, juega tu misión y lleva las palabras a casa.
            </p>
          </div>
          <button
            type="button"
            onClick={() => playEnglishOnly('Welcome to Planet English World!', speed)}
            className="min-h-[44px] px-4 rounded-xl border border-sky-300/45 bg-sky-500/20 hover:bg-sky-500/30 text-sky-100 text-xs sm:text-sm font-bold inline-flex items-center gap-2 shrink-0 transition"
          >
            <Volume2 className="w-4 h-4" />
            Saludar
          </button>
        </section>

        {/* Progressive Territories Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ENGLISH_TERRITORIES.map((t) => {
            const pct = englishProgress[t.id] || 0;
            const earthDone = englishMissionsDone.includes(t.id);
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => openTerritory(t)}
                style={{ background: t.gradient }}
                className="group rounded-3xl border border-sky-300/30 hover:border-cyan-300/70 p-5 text-left flex flex-col justify-between gap-4 transition active:scale-[0.985]"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-xs font-bold uppercase tracking-wider"
                      style={{ color: t.accent }}
                    >
                      Territorio {t.order}
                    </span>
                    <div className="flex items-center gap-2 text-xs font-semibold">
                      {pct >= 100 && (
                        <span className="inline-flex items-center gap-1 text-emerald-300">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Misión lista
                        </span>
                      )}
                      {earthDone && (
                        <span className="inline-flex items-center gap-1 text-amber-300">
                          <Home className="w-3.5 h-3.5" /> En casa
                        </span>
                      )}
                    </div>
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-white leading-tight">
                    {t.titleEn}
                  </h2>
                  <div className="text-sm font-semibold" style={{ color: t.accent }}>
                    {t.titleEs}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-snug">
                    {t.subtitle}
                  </p>
                </div>

                {/* Mini illustration previews */}
                <div className="flex items-center justify-between gap-2 pt-1">
                  <div className="flex -space-x-2">
                    {t.words.slice(0, 4).map((w) => (
                      <div
                        key={w.id}
                        className="rounded-xl overflow-hidden border-2 border-slate-900 bg-slate-900"
                      >
                        <EnglishWordArt id={w.id} size={42} />
                      </div>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-sm font-bold text-white group-hover:translate-x-0.5 transition-transform">
                    Entrar <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </button>
            );
          })}
        </section>
      </main>
    );
  }

  /* ==================== VISTA 2: TERRITORIO (EXPLORAR -> MISIONES -> CASA) ==================== */
  const earthDone = englishMissionsDone.includes(activeTerritory.id);
  const currentWord = selectedWord || activeTerritory.words[0];

  return (
    <main className="relative z-10 mx-auto max-w-5xl px-4 pt-4 pb-24 space-y-5">
      {/* Breadcrumb & Back */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            sfxTap();
            stopVoice();
            setActiveTerritoryId(null);
          }}
          className="min-h-[44px] px-4 rounded-full holo-pill inline-flex items-center gap-2 text-sm font-medium text-cyan-100 hover:border-cyan-300 transition"
        >
          <ArrowLeft className="w-4 h-4 text-cyan-300" />
          Territorios de English World
        </button>

        {/* Speed Selector */}
        <div className="flex items-center gap-1.5 rounded-full border border-sky-300/30 bg-slate-900/80 p-1">
          <button
            type="button"
            onClick={() => {
              sfxTap();
              setSpeed(0.65);
              if (stage === 'explore') playEnglishOnly(currentWord.en, 0.65);
            }}
            className={`min-h-[36px] px-3 rounded-full text-xs font-bold transition ${
              speed === 0.65
                ? 'bg-emerald-500/30 text-emerald-100 border border-emerald-300/60'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Lento 0.65×
          </button>
          <button
            type="button"
            onClick={() => {
              sfxTap();
              setSpeed(0.9);
              if (stage === 'explore') playEnglishOnly(currentWord.en, 0.9);
            }}
            className={`min-h-[36px] px-3 rounded-full text-xs font-bold transition ${
              speed === 0.9
                ? 'bg-sky-500/30 text-sky-100 border border-sky-300/60'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Normal 0.9×
          </button>
        </div>
      </div>

      {/* Territory Header + Stage Tabs */}
      <section className="space-y-3">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider" style={{ color: activeTerritory.accent }}>
            Territorio {activeTerritory.order} · {activeTerritory.titleEs}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            {activeTerritory.titleEn}
          </h1>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[
            { id: 'explore' as const, label: '1. Explorar', icon: Ear },
            { id: 'mission' as const, label: '2. Misiones', icon: Sparkles },
            { id: 'earth' as const, label: '3. En casa', icon: Home },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = stage === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  sfxTap();
                  stopVoice();
                  setStage(tab.id);
                }}
                className={`min-h-[46px] px-3 rounded-2xl border text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition ${
                  active
                    ? 'border-cyan-300 bg-cyan-500/20 text-white'
                    : 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-sky-300/40'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ==================== ETAPA 1: EXPLORAR (ESCENA BILINGÜE) ==================== */}
      {stage === 'explore' && (
        <div className="space-y-5">
          {/* Active Bilingual Subtitle Spotlight */}
          <section className={`${isTeen ? 'tactical-panel' : 'holo-panel'} rounded-3xl p-5 flex flex-col sm:flex-row items-center gap-5`}>
            <div className="shrink-0 rounded-3xl overflow-hidden border-2 border-white/20 shadow-xl">
              <EnglishWordArt id={currentWord.id} size={isLittle ? 140 : 120} />
            </div>

            <div className="flex-1 text-center sm:text-left space-y-2 min-w-0">
              <div className="text-xs font-semibold text-sky-300">
                {speechPhase === 'es'
                  ? 'Escuchando en español...'
                  : speechPhase === 'en'
                    ? 'Escuchando pronunciación en inglés...'
                    : 'Toca cualquier ilustración para escuchar'}
              </div>
              <div className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                {currentWord.en}
              </div>
              <div className="text-lg sm:text-xl font-bold" style={{ color: activeTerritory.accent }}>
                {currentWord.es}
              </div>
              <div className="text-xs sm:text-sm text-slate-300">
                Se pronuncia: <span className="font-semibold text-white">“{currentWord.phonetic}”</span>
              </div>
              <div className="rounded-xl bg-slate-950/60 border border-slate-700/80 px-3.5 py-2 text-xs sm:text-sm">
                <div className="font-semibold text-white">{currentWord.exampleEn}</div>
                <div className="text-slate-300">{currentWord.exampleEs}</div>
              </div>

              <div className="flex flex-wrap justify-center sm:justify-start gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => playBilingual(currentWord, 0.65)}
                  className="min-h-[42px] px-3.5 rounded-xl border border-emerald-300/50 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-100 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5"
                >
                  <Volume2 className="w-4 h-4" />
                  Escuchar lento
                </button>
                <button
                  type="button"
                  onClick={() => playBilingual(currentWord, 0.9)}
                  className="min-h-[42px] px-3.5 rounded-xl border border-sky-300/50 bg-sky-500/20 hover:bg-sky-500/30 text-sky-100 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5"
                >
                  <Volume2 className="w-4 h-4" />
                  Escuchar normal
                </button>
                <button
                  type="button"
                  onClick={() => playEnglishOnly(currentWord.exampleEn, speed)}
                  className="min-h-[42px] px-3.5 rounded-xl border border-slate-600 bg-slate-800/80 hover:border-cyan-300/50 text-slate-100 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5"
                >
                  <Ear className="w-4 h-4" />
                  Ejemplo
                </button>
              </div>
            </div>
          </section>

          {/* Interactive Word Grid */}
          <section
            className={`grid gap-3.5 ${
              isLittle ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4'
            }`}
          >
            {activeTerritory.words.map((w) => {
              const selected = currentWord.id === w.id;
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => {
                    sfxTap();
                    playBilingual(w, speed);
                  }}
                  className={`rounded-3xl border-2 p-3.5 flex flex-col items-center text-center gap-2 transition active:scale-[0.97] ${
                    selected
                      ? 'border-cyan-300 bg-cyan-500/15 shadow-lg'
                      : 'border-slate-700/80 bg-[#081533]/85 hover:border-sky-300/50'
                  }`}
                >
                  <EnglishWordArt id={w.id} size={isLittle ? 104 : 84} />
                  <div className="font-display text-lg font-bold text-white leading-tight">
                    {w.en}
                  </div>
                  <div className="text-xs font-semibold text-slate-300">
                    {w.es}
                  </div>
                </button>
              );
            })}
          </section>

          <div className="flex justify-center pt-1">
            <button
              type="button"
              onClick={() => {
                sfxTap();
                stopVoice();
                setStage('mission');
              }}
              className="min-h-[52px] px-7 rounded-2xl holo-btn-cyan text-base font-bold inline-flex items-center gap-2"
            >
              Ir a las Misiones
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* ==================== ETAPA 2: MISIONES ADAPTADAS POR EDAD ==================== */}
      {stage === 'mission' && (
        <section className={`${isTeen ? 'tactical-panel' : 'holo-panel'} rounded-3xl p-5 sm:p-6 space-y-5`}>
          {missionComplete ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-amber-400/20 border-2 border-amber-300 flex items-center justify-center">
                <Star className="w-9 h-9 text-amber-300 fill-amber-300" />
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                ¡Misión completada! +1 Estrella
              </h2>
              <p className="text-sm text-slate-200 max-w-md mx-auto">
                Excelente esfuerzo en <span className="font-bold text-sky-300">{activeTerritory.titleEn}</span>. Ahora lleva estas palabras a la vida real con tu Misión en la Tierra.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    sfxTap();
                    setStage('earth');
                  }}
                  className="min-h-[50px] px-6 rounded-2xl holo-btn-cyan font-bold inline-flex items-center gap-2"
                >
                  <Home className="w-5 h-5" />
                  Ver Misión en la Tierra
                </button>
                <button
                  type="button"
                  onClick={resetMission}
                  className="min-h-[50px] px-5 rounded-2xl border border-slate-600 bg-slate-900/80 text-slate-200 font-semibold inline-flex items-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  Practicar otra vez
                </button>
              </div>
            </div>
          ) : currentStep && missionPlan ? (
            <>
              {/* Step progress */}
              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-300">
                <span>
                  Reto {missionStep + 1} de {missionPlan.length}
                </span>
                <div className="flex items-center gap-1.5">
                  {missionPlan.map((_, i) => (
                    <span
                      key={i}
                      className={`h-2 rounded-full transition-all ${
                        i < missionStep
                          ? 'w-6 bg-emerald-400'
                          : i === missionStep
                            ? 'w-8 bg-cyan-300'
                            : 'w-4 bg-slate-700'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* A) Touch what you hear (Bebés / Inicial) */}
              {currentStep.kind === 'touch' && (
                <div className="space-y-5 text-center">
                  <div className="space-y-2">
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                      Toca lo que escuchas
                    </h2>
                    <div className="text-lg font-bold text-amber-300">
                      “{currentStep.target.touchPromptEn}”
                    </div>
                    <div className="flex flex-wrap justify-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => playEnglishOnly(currentStep.target.touchPromptEn, 0.65)}
                        className="min-h-[44px] px-4 rounded-xl border border-emerald-300/50 bg-emerald-500/20 text-emerald-100 text-sm font-bold inline-flex items-center gap-2"
                      >
                        <Volume2 className="w-4 h-4" />
                        Escuchar lento
                      </button>
                      <button
                        type="button"
                        onClick={() => playEnglishOnly(currentStep.target.touchPromptEn, 0.9)}
                        className="min-h-[44px] px-4 rounded-xl border border-sky-300/50 bg-sky-500/20 text-sky-100 text-sm font-bold inline-flex items-center gap-2"
                      >
                        <Volume2 className="w-4 h-4" />
                        Escuchar normal
                      </button>
                    </div>
                  </div>

                  <div className={`grid gap-4 max-w-2xl mx-auto ${currentStep.options.length === 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-2'}`}>
                    {currentStep.options.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          if (opt.id === currentStep.target.id) {
                            handleCorrectAnswer(opt.en);
                          } else {
                            handleWrongAnswer(`Ese es ${opt.es} (${opt.en}). Escucha otra vez y busca ${currentStep.target.en}.`);
                            playEnglishOnly(currentStep.target.touchPromptEn, 0.65);
                          }
                        }}
                        className="rounded-3xl border-2 border-slate-700 hover:border-cyan-300 bg-[#081533]/90 p-4 flex flex-col items-center gap-2 transition active:scale-95"
                      >
                        <EnglishWordArt id={opt.id} size={118} />
                        <span className="font-display text-lg font-bold text-white">
                          {opt.es}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* B) Match English word -> Image (Primaria) */}
              {currentStep.kind === 'match' && (
                <div className="space-y-5 text-center">
                  <div className="space-y-2">
                    <div className="text-xs uppercase tracking-wider font-bold text-sky-300">
                      Relaciona palabra e imagen
                    </div>
                    <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                      {currentStep.target.en}
                    </h2>
                    <div className="text-sm text-slate-300">
                      ¿Qué imagen corresponde a esta palabra?
                    </div>
                    <div className="flex justify-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => playEnglishOnly(currentStep.target.en, 0.65)}
                        className="min-h-[40px] px-3.5 rounded-xl border border-emerald-300/50 bg-emerald-500/20 text-emerald-100 text-xs font-bold inline-flex items-center gap-1.5"
                      >
                        <Volume2 className="w-4 h-4" /> Lento
                      </button>
                      <button
                        type="button"
                        onClick={() => playEnglishOnly(currentStep.target.en, 0.9)}
                        className="min-h-[40px] px-3.5 rounded-xl border border-sky-300/50 bg-sky-500/20 text-sky-100 text-xs font-bold inline-flex items-center gap-1.5"
                      >
                        <Volume2 className="w-4 h-4" /> Normal
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3.5 max-w-xl mx-auto">
                    {currentStep.options.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          if (opt.id === currentStep.target.id) {
                            handleCorrectAnswer(opt.en);
                          } else {
                            handleWrongAnswer(`Casi. "${currentStep.target.en}" significa "${currentStep.target.es}".`);
                          }
                        }}
                        className="rounded-3xl border-2 border-slate-700 hover:border-cyan-300 bg-[#081533]/90 p-3.5 flex flex-col items-center gap-1.5 transition active:scale-95"
                      >
                        <EnglishWordArt id={opt.id} size={96} />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* C) Letter ordering puzzle (Primaria) */}
              {currentStep.kind === 'spell' && (
                <div className="space-y-5 text-center">
                  <div className="flex flex-col items-center gap-2">
                    <div className="text-xs uppercase tracking-wider font-bold text-emerald-300">
                      Ordena las letras en inglés
                    </div>
                    <EnglishWordArt id={currentStep.target.id} size={108} />
                    <div className="text-lg font-bold text-white">
                      {currentStep.target.es}
                    </div>
                    <button
                      type="button"
                      onClick={() => playEnglishOnly(currentStep.target.en, speed)}
                      className="min-h-[40px] px-4 rounded-xl border border-sky-300/45 bg-sky-500/20 text-sky-100 text-xs font-bold inline-flex items-center gap-1.5"
                    >
                      <Volume2 className="w-4 h-4" /> Escuchar palabra
                    </button>
                  </div>

                  {/* Slots */}
                  <div className="flex justify-center flex-wrap gap-2">
                    {currentStep.rawLetters.map((_, slotIdx) => {
                      const tileIdx = pickedLetters[slotIdx];
                      const char = tileIdx !== undefined ? currentStep.letterTiles[tileIdx].char : '';
                      return (
                        <div
                          key={slotIdx}
                          className="w-12 h-14 sm:w-14 sm:h-16 rounded-2xl border-2 border-cyan-300/60 bg-slate-950/75 flex items-center justify-center font-display text-2xl font-extrabold text-amber-300"
                        >
                          {char}
                        </div>
                      );
                    })}
                  </div>

                  {/* Letter buttons */}
                  <div className="flex justify-center flex-wrap gap-2.5">
                    {currentStep.letterTiles.map((tile, idx) => {
                      const used = pickedLetters.includes(idx);
                      return (
                        <button
                          key={tile.idx}
                          type="button"
                          disabled={used}
                          onClick={() => {
                            sfxTap();
                            const next = [...pickedLetters, idx];
                            setPickedLetters(next);
                            if (next.length === currentStep.rawLetters.length) {
                              const built = next.map((i) => currentStep.letterTiles[i].char).join('');
                              const expected = currentStep.rawLetters.join('');
                              if (built === expected) {
                                handleCorrectAnswer(currentStep.target.en);
                              } else {
                                handleWrongAnswer(`Inténtalo de nuevo. Escucha cómo empieza "${currentStep.target.en}".`);
                                playEnglishOnly(currentStep.target.en, 0.65);
                                window.setTimeout(() => setPickedLetters([]), 650);
                              }
                            }
                          }}
                          className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border-2 font-display text-xl font-bold transition ${
                            used
                              ? 'border-slate-800 bg-slate-900/40 text-slate-600'
                              : 'border-sky-300/55 bg-sky-500/20 hover:bg-sky-500/35 text-white active:scale-95'
                          }`}
                        >
                          {tile.char}
                        </button>
                      );
                    })}
                  </div>

                  {pickedLetters.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        sfxTap();
                        setPickedLetters([]);
                      }}
                      className="text-xs font-semibold text-slate-300 hover:text-white underline"
                    >
                      Limpiar letras
                    </button>
                  )}
                </div>
              )}

              {/* D) Complete short polite phrase (Primaria & Adolescentes) */}
              {currentStep.kind === 'phrase' && (
                <div className="space-y-5 text-center max-w-xl mx-auto">
                  <div className="space-y-2">
                    <div className="text-xs uppercase tracking-wider font-bold text-amber-300">
                      Completa la frase
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug">
                      {currentStep.phrase.sentenceWithBlank}
                    </h2>
                    <p className="text-sm text-slate-300">
                      Significado: {currentStep.phrase.translationEs}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {currentStep.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          if (opt === currentStep.phrase.answer) {
                            const full = currentStep.phrase.sentenceWithBlank.replace('____', opt);
                            handleCorrectAnswer(full);
                          } else {
                            handleWrongAnswer(`Revisa el significado: "${currentStep.phrase.translationEs}".`);
                          }
                        }}
                        className="min-h-[54px] px-4 rounded-2xl border-2 border-slate-700 hover:border-cyan-300 bg-[#081533]/90 font-display text-base font-bold text-white transition active:scale-95"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* E) Teen everyday dialogue */}
              {currentStep.kind === 'dialogue' && (
                <div className="space-y-4 max-w-2xl mx-auto">
                  <div className="text-xs uppercase tracking-wider font-bold text-sky-300">
                    Diálogo real de respeto y gratitud
                  </div>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {currentStep.dialogue.situationEs}
                  </p>
                  <div className="rounded-2xl border border-slate-700 bg-slate-950/70 p-4 flex items-center justify-between gap-3">
                    <div className="font-display text-lg font-bold text-white">
                      {currentStep.dialogue.lineEn}
                    </div>
                    <button
                      type="button"
                      onClick={() => playEnglishOnly(currentStep.dialogue.lineEn, speed)}
                      className="min-h-[40px] px-3 rounded-xl border border-sky-300/45 bg-sky-500/20 text-sky-100 text-xs font-bold inline-flex items-center gap-1.5 shrink-0"
                    >
                      <Volume2 className="w-4 h-4" /> Oír
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {currentStep.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          if (opt === currentStep.dialogue.correctReplyEn) {
                            handleCorrectAnswer(opt);
                          } else {
                            handleWrongAnswer('Busca la respuesta que exprese respeto, cortesía o gratitud.');
                          }
                        }}
                        className="w-full min-h-[54px] px-4 py-3 rounded-2xl border border-slate-700 hover:border-sky-300 bg-slate-900/75 text-left text-sm font-medium text-white transition"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Feedback banner */}
              {missionFeedback && (
                <div
                  role="status"
                  className={`rounded-2xl border px-4 py-3 text-sm font-semibold text-center ${
                    missionFeedback.ok
                      ? 'border-emerald-400/60 bg-emerald-950/60 text-emerald-100'
                      : 'border-amber-400/60 bg-amber-950/60 text-amber-100'
                  }`}
                >
                  {missionFeedback.text}
                </div>
              )}
            </>
          ) : null}
        </section>
      )}

      {/* ==================== ETAPA 3: MISIÓN EN LA TIERRA (RETO EN CASA) ==================== */}
      {stage === 'earth' && (
        <section className={`${isTeen ? 'tactical-panel' : 'holo-panel-gold holo-brackets-gold'} rounded-3xl p-5 sm:p-6 space-y-5`}>
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-400/20 border border-amber-300/50 flex items-center justify-center shrink-0">
              <Compass className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
                Reto en la vida real · {activeTerritory.earthMission.badgeLabel}
              </div>
              <h2 className="font-display text-2xl font-bold text-white">
                {activeTerritory.earthMission.title}
              </h2>
            </div>
          </div>

          <div className="rounded-2xl border border-amber-300/35 bg-slate-950/60 p-5 text-base sm:text-lg text-white font-medium leading-relaxed">
            {activeTerritory.earthMission.tasks[ageStage]}
          </div>

          {/* Optional parent confirmation toggle */}
          {!earthDone && (
            <label className="flex items-center gap-3 cursor-pointer select-none rounded-2xl border border-slate-700/80 bg-slate-900/65 px-4 py-3 text-xs sm:text-sm text-slate-200">
              <input
                type="checkbox"
                checked={parentConfirmed}
                onChange={(e) => setParentConfirmed(e.target.checked)}
                className="w-5 h-5 rounded accent-emerald-400"
              />
              <span>Un adulto en casa escuchó y confirmó este reto (opcional).</span>
            </label>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            {earthDone ? (
              <div className="inline-flex items-center gap-2 text-emerald-300 font-bold text-sm sm:text-base">
                <Check className="w-5 h-5" />
                ¡Misión en la Tierra completada! Estrella guardada.
              </div>
            ) : (
              <button
                type="button"
                onClick={handleCompleteEarthMission}
                className="min-h-[52px] px-6 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-display font-extrabold text-sm sm:text-base inline-flex items-center gap-2 transition active:scale-[0.98]"
              >
                <Star className="w-5 h-5 fill-slate-950" />
                ¡Misión cumplida en casa! (+1 ★)
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                sfxTap();
                stopVoice();
                setActiveTerritoryId(null);
              }}
              className="min-h-[48px] px-5 rounded-2xl border border-sky-300/40 bg-slate-900/80 text-sky-100 text-sm font-bold inline-flex items-center gap-2"
            >
              Volver a territorios
            </button>
          </div>
        </section>
      )}
    </main>
  );
};
