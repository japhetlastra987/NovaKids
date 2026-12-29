import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Flame,
  Heart,
  Moon,
  RotateCcw,
  Shield,
  ShieldAlert,
  Sparkles,
  Star,
  Sun,
  Volume2,
  Zap,
} from 'lucide-react';
import {
  EMOTION_DEFS,
  EmotionDef,
  GALAXY_META,
  GalaxyType,
  MissionMode,
  Profile,
  getPlanetById,
} from '../types';
import { Challenge, MoralOption, generatePlanetChallenge } from '../lib/content';
import { AvatarSVG, SolarPanelFractionSVG } from '../components/VectorArt';
import { NebulaBreath } from '../components/NebulaBreath';
import { CompanionGuide, CompanionMood } from '../components/CompanionGuide';
import { MiniComprehensionGame } from '../components/MiniComprehensionGame';
import { WordIllustration } from '../components/WordIllustration';
import { HoldToTalk } from '../components/HoldToTalk';
import { sfxGold, sfxOk, sfxRescue, sfxSoftHint, sfxSynergy, sfxTap } from '../lib/audio';
import { cancelSpeech, speakText } from '../lib/speech';
import {
  captainRescueCall,
  estrellitaCorrect,
  estrellitaEmotionAck,
  estrellitaGolden,
  estrellitaHesitation,
  estrellitaSocialPraise,
  estrellitaSocraticHint,
} from '../lib/dialogues';
import { SOCIAL_MICRO_SCENES, WONDER_BY_GALAXY } from '../lib/humanistContent';
import { appendDiscovery, appendTodayActivity, recordEmotion } from '../lib/storage';
import {
  ScaffoldLayer,
  appendSessionTelemetry,
  applyZdpAttempt,
  getScaffoldLayer,
} from '../lib/pedagogyEngine';

export interface MissionOutcome {
  won: boolean;
  fromRescue: boolean;
  secondsSaved: number;
  starsEarned: number;
  goldenAchieved: boolean;
  raceBonus: boolean;
  avgSeconds: number;
  accuracy: number;
}

interface MissionScreenProps {
  profile: Profile;
  type: GalaxyType;
  planetId?: string;
  missionMode?: MissionMode;
  levelOverride?: number;
  onUpdateProfile: (updater: (p: Profile) => Profile) => void;
  onTopicMastered?: (area: GalaxyType, level: number, labelOverride?: string) => void;
  onFinish: (outcome: MissionOutcome) => void;
  onExit: () => void;
}

const TOTAL_STEPS = 6;

export const MissionScreen: React.FC<MissionScreenProps> = ({
  profile,
  type,
  planetId,
  missionMode = 'planet',
  levelOverride,
  onUpdateProfile,
  onTopicMastered,
  onFinish,
  onExit,
}) => {
  const meta = GALAXY_META[type];
  const planetDef = planetId ? getPlanetById(planetId) : undefined;
  const trackKey =
    missionMode === 'sun'
      ? meta.sunId
      : missionMode === 'comet'
      ? meta.cometId
      : planetId || meta.sunId;

  const displayTitle =
    missionMode === 'sun'
      ? meta.sunName
      : missionMode === 'comet'
      ? meta.cometName
      : planetDef?.name || meta.title;

  const initialLevel = planetDef?.level ?? levelOverride ?? profile.skills[type].level;
  const maxBat = missionMode === 'comet' ? 110 : 80 + initialLevel * 10;

  const [step, setStep] = useState(1);
  const [shields, setShields] = useState(3);
  const [battery, setBattery] = useState(maxBat);
  const [challenge, setChallenge] = useState<Challenge>(() =>
    generatePlanetChallenge(
      type,
      planetId,
      missionMode,
      profile.name,
      profile.readHistory,
      profile.moralHistory,
      profile.planetProgress
    )
  );
  const [mode, setMode] = useState<'warmup' | 'golden' | 'tutor'>('warmup');
  const [showMiniGame, setShowMiniGame] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [fastStreak, setFastStreak] = useState(0);
  const [goldenAchieved, setGoldenAchieved] = useState(false);
  const [starsEarned, setStarsEarned] = useState(0);
  const [tutorMessage, setTutorMessage] = useState('');
  const [rescue, setRescue] = useState(false);
  const [rescueUsed, setRescueUsed] = useState(false);
  const [captainMsg, setCaptainMsg] = useState('');
  const [feedback, setFeedback] = useState<{ text: string; good: boolean } | null>(null);
  const [moralResult, setMoralResult] = useState<MoralOption | null>(null);

  // Interactive math states
  const [crystalCount, setCrystalCount] = useState(0);
  const [filledCells, setFilledCells] = useState<number[]>([]);

  // Interactive literacy states
  const [pickedLetters, setPickedLetters] = useState<number[]>([]);
  const [letterWordSolved, setLetterWordSolved] = useState(false);
  const [syllableSolved, setSyllableSolved] = useState(false);

  // Chronology ordering state
  const [seqPicked, setSeqPicked] = useState<string[]>([]);

  // Karaoke state
  const [karaokeIdx, setKaraokeIdx] = useState(-1);
  const [karaokeDone, setKaraokeDone] = useState(false);

  const startedAtRef = useRef(Date.now());
  const doubtFiredRef = useRef(false);
  const pausedRef = useRef(false);
  const finishedRef = useRef(false);
  const responseTimesRef = useRef<number[]>([]);
  const sessionCorrectRef = useRef(0);
  const sessionAttemptsRef = useRef(0);
  const fastCorrectRef = useRef(0);
  const topicMissesRef = useRef(0);
  const activeLevelRef = useRef(initialLevel);
  const [raceBonusReady, setRaceBonusReady] = useState(false);

  const [loopPhase, setLoopPhase] = useState<'checkin' | 'wonder' | 'challenge' | 'social'>('checkin');
  const [checkinEmotion, setCheckinEmotion] = useState<EmotionDef | null>(null);
  const [softMode, setSoftMode] = useState(false);
  const [wonderRevealed, setWonderRevealed] = useState(false);
  const [wonderTaps, setWonderTaps] = useState<number[]>([]);
  const [pendingOutcome, setPendingOutcome] = useState<MissionOutcome | null>(null);
  const [socialReply, setSocialReply] = useState<{ text: string; synergy: boolean } | null>(null);
  const [showVoiceDilemma, setShowVoiceDilemma] = useState(false);
  const [usedVoiceDilemma, setUsedVoiceDilemma] = useState(false);
  const [scaffoldLayer, setScaffoldLayer] = useState<ScaffoldLayer>(0);
  const [unlockedHintSteps, setUnlockedHintSteps] = useState<number[]>([0]);
  const [gritFlowerBanner, setGritFlowerBanner] = useState(false);
  const sessionStartRef = useRef(Date.now());
  const sessionMissesRef = useRef(0);
  const maxScaffoldRef = useRef<ScaffoldLayer>(0);
  const hadMissOnCurrentRef = useRef(false);
  const [wonderItem] = useState(() => {
    const arr = WONDER_BY_GALAXY[type] || WONDER_BY_GALAXY.math;
    return arr[Math.floor(Math.random() * arr.length)];
  });
  const [socialScene] = useState(() => {
    const arr = SOCIAL_MICRO_SCENES[type] || SOCIAL_MICRO_SCENES.math;
    return arr[Math.floor(Math.random() * arr.length)];
  });

  pausedRef.current =
    loopPhase !== 'challenge' || mode === 'tutor' || showMiniGame || !!feedback || !!moralResult;

  const speakPrompt = useCallback((ch: Challenge) => {
    if (ch.kind === 'voice-karaoke' && ch.readText) {
      speakText('Sigue la luz amarilla mientras lees esta historia.');
    } else if (ch.kind === 'read-story-tf' && ch.readText) {
      speakText(`${ch.readText} Dime si es verdadero o falso: ${ch.statementTF}`);
    } else if (ch.kind === 'read-missing-letters' && ch.fullWord) {
      speakText(`Completa la palabra: ${ch.fullWord}`);
    } else if (ch.kind === 'read-syllable' && ch.syllableWord) {
      speakText(`¿Con qué sílaba empieza ${ch.syllableWord}?`);
    } else if (ch.targetPhrase) {
      speakText(`${ch.prompt}. ${ch.targetPhrase}`);
    } else if (ch.moralScene) {
      speakText(ch.moralScene);
    } else {
      speakText(ch.prompt);
    }
  }, []);

  const spawnChallenge = useCallback(() => {
    const next = generatePlanetChallenge(
      type,
      planetId,
      missionMode,
      profile.name,
      profile.readHistory,
      profile.moralHistory,
      profile.planetProgress
    );
    setChallenge(next);
    setCrystalCount(0);
    setFilledCells([]);
    setPickedLetters([]);
    setLetterWordSolved(false);
    setSyllableSolved(false);
    setSeqPicked([]);
    setKaraokeIdx(-1);
    setKaraokeDone(false);
    setMoralResult(null);
    setFeedback(null);
    startedAtRef.current = Date.now();
    doubtFiredRef.current = false;
    speakPrompt(next);
  }, [missionMode, planetId, profile.moralHistory, profile.name, profile.planetProgress, profile.readHistory, speakPrompt, type]);

  // Initial voice greeting for Step 1 (Check-in Emocional)
  useEffect(() => {
    speakText(`Hola ${profile.name}, antes de despegar dime: ¿de qué color se siente tu corazón hoy?`);
    return () => cancelSpeech();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Karaoke word highlighter
  useEffect(() => {
    if (challenge.kind !== 'voice-karaoke' || !challenge.readText || mode === 'tutor' || showMiniGame) return;
    const words = challenge.readText.split(' ');
    let i = 0;
    setKaraokeIdx(0);
    setKaraokeDone(false);
    const speed = 460;
    const id = window.setInterval(() => {
      if (pausedRef.current) return;
      i++;
      if (i < words.length) {
        setKaraokeIdx(i);
      } else {
        window.clearInterval(id);
        setKaraokeIdx(words.length);
        setKaraokeDone(true);
        startedAtRef.current = Date.now();
      }
    }, speed);
    return () => window.clearInterval(id);
  }, [challenge, mode, showMiniGame]);

  const triggerLossOrRescue = useCallback(
    (reason: string) => {
      if (finishedRef.current) return;
      // Non-punitive humanist flow: never Game Over! Always gently recharge shields & battery.
      setRescueUsed(true);
      setRescue(true);
      setShields(2);
      setBattery(Math.max(45, Math.round(maxBat * 0.55)));
      setMode('tutor');
      const msg = !rescueUsed
        ? captainRescueCall(profile.name, reason)
        : `¡Recargué tus escudos y tu batería, ${profile.name}! Tómate un respiro y sigamos explorando juntos.`;
      setCaptainMsg(msg);
      setTutorMessage(msg);
      sfxRescue();
      speakText(msg);
    },
    [maxBat, profile.name, rescueUsed]
  );

  // Battery timer & hesitation tutor trigger
  useEffect(() => {
    const id = window.setInterval(() => {
      if (pausedRef.current || finishedRef.current) return;
      const isVoice =
        challenge.kind === 'voice-word' ||
        challenge.kind === 'voice-drama' ||
        challenge.kind === 'voice-dubbing' ||
        letterWordSolved ||
        syllableSolved;

      if (!isVoice && Date.now() - startedAtRef.current > 28000 && !doubtFiredRef.current) {
        doubtFiredRef.current = true;
        setMode('tutor');
        const msg = estrellitaHesitation(profile.name);
        setTutorMessage(msg);
        speakText(msg);
        onUpdateProfile((p) => ({
          ...p,
          skills: {
            ...p.skills,
            [type]: {
              ...p.skills[type],
              tutorCount: (p.skills[type].tutorCount || 0) + 1,
            },
          },
        }));
        return;
      }

      setBattery((prev) => {
        const drain = isVoice ? 0.06 : softMode ? 0.14 : 0.22;
        const next = Math.max(0, prev - drain);
        if (next <= 0) {
          window.setTimeout(() => triggerLossOrRescue('¡Necesitamos recargar un poco la batería de la nave!'), 0);
        }
        return next;
      });
    }, 250);
    return () => window.clearInterval(id);
  }, [challenge.kind, letterWordSolved, onUpdateProfile, profile.name, softMode, syllableSolved, triggerLossOrRescue, type]);

  const recordAttempt = (correct: boolean, elapsed: number, neededTutor = false) => {
    const prevPct = profile.planetProgress[trackKey] || 0;
    const prevMastered = new Set(profile.masteredTopics[type] || []);
    let nextPct = prevPct;
    let masteredNow = false;

    if (correct) {
      const gain = missionMode === 'sun' ? 28 : elapsed <= 11 || challenge.kind.startsWith('voice-') ? 38 : 34;
      nextPct = Math.min(100, prevPct + gain);
      if (prevPct < 100 && nextPct >= 100) {
        masteredNow = true;
        prevMastered.add(activeLevelRef.current);
      }
    } else {
      nextPct = Math.max(0, prevPct - 16);
    }

    const updatedMasteredArr = Array.from(prevMastered).sort((a, b) => a - b);

    let gritNow = false;
    onUpdateProfile((p) => {
      const sk = { ...p.skills[type] };
      sk.attempts += 1;
      if (correct) {
        sk.correct += 1;
        sk.streak += 1;
      } else {
        sk.streak = 0;
        sk.tutorCount = (sk.tutorCount || 0) + 1;
      }
      if (masteredNow && sk.level < meta.maxLevel) {
        sk.level = Math.min(meta.maxLevel, Math.max(sk.level, activeLevelRef.current + 1));
      }
      sk.mastery = Math.min(100, Math.round((sk.correct / Math.max(1, sk.attempts)) * 100));

      const readHistory =
        correct && challenge.readId !== undefined && !p.readHistory.includes(challenge.readId)
          ? [...p.readHistory, challenge.readId]
          : p.readHistory;
      const moralHistory =
        correct && challenge.moralId !== undefined && !p.moralHistory.includes(challenge.moralId)
          ? [...p.moralHistory, challenge.moralId]
          : p.moralHistory;

      const zdpRes = applyZdpAttempt(
        {
          ...p,
          skills: { ...p.skills, [type]: sk },
          planetProgress: { ...p.planetProgress, [trackKey]: nextPct },
          masteredTopics: { ...p.masteredTopics, [type]: updatedMasteredArr },
          topicMastery: { ...p.topicMastery, [type]: nextPct },
          readHistory,
          moralHistory,
          skillHistory: [
            ...p.skillHistory.slice(-220),
            {
              date: new Date().toLocaleDateString('en-CA'),
              area: type,
              level: activeLevelRef.current,
              planetId: challenge.planetId,
              correct,
              seconds: Math.round(elapsed),
              neededTutor,
            },
          ],
        },
        {
          skillKey: trackKey,
          label: displayTitle,
          area: type,
          correct,
          scaffoldLayerUsed: maxScaffoldRef.current,
          wasRetryAfterMiss: correct && hadMissOnCurrentRef.current,
        }
      );

      if (zdpRes.gritAwarded) gritNow = true;
      return zdpRes.nextProfile;
    });

    if (gritNow) {
      hadMissOnCurrentRef.current = false;
      setGritFlowerBanner(true);
      window.setTimeout(() => setGritFlowerBanner(false), 3200);
    }

    if (masteredNow && onTopicMastered) {
      window.setTimeout(() => onTopicMastered(type, activeLevelRef.current, displayTitle), 450);
    }
  };

  const handleCorrect = (msg?: string) => {
    const elapsed = (Date.now() - startedAtRef.current) / 1000;
    responseTimesRef.current.push(elapsed);
    sessionAttemptsRef.current += 1;
    sessionCorrectRef.current += 1;

    const isFast = elapsed <= 11 || challenge.kind.startsWith('voice-');
    if (isFast) fastCorrectRef.current += 1;
    topicMissesRef.current = 0;
    setBurstKey((k) => k + 1);
    const nextFast = isFast ? fastStreak + 1 : 0;
    setFastStreak(nextFast);

    const unlockedRaceBonus =
      raceBonusReady ||
      fastCorrectRef.current >= 3 ||
      (sessionCorrectRef.current >= 4 && elapsed <= 10);
    if (unlockedRaceBonus && !raceBonusReady) {
      setRaceBonusReady(true);
    }

    let isGoldenNow = mode === 'golden';
    let bonusStars = missionMode === 'sun' ? 4 : isGoldenNow ? 4 : 2;
    let batBonus = missionMode === 'comet' ? 8 : isGoldenNow ? 6 : 2;
    const warmPraise = msg || estrellitaCorrect(profile.name, isFast);

    if (nextFast >= 3 && !isGoldenNow) {
      isGoldenNow = true;
      setMode('golden');
      setGoldenAchieved(true);
      bonusStars = 6;
      batBonus = missionMode === 'comet' ? 18 : 12;
      sfxGold();
      speakText(estrellitaGolden(profile.name));
    } else {
      sfxOk();
      speakText(warmPraise);
    }

    setStarsEarned((s) => s + bonusStars);
    setBattery((b) => Math.min(maxBat + 35, b + batBonus));
    recordAttempt(true, elapsed, false);
    setFeedback({
      text: isGoldenNow
        ? `¡Racha dorada! +${bonusStars} estrellas`
        : `${warmPraise} +${bonusStars} estrellas`,
      good: true,
    });

    window.setTimeout(() => {
      const avg = responseTimesRef.current.length
        ? Math.round(
            (responseTimesRef.current.reduce((a, b) => a + b, 0) /
              responseTimesRef.current.length) *
              10
          ) / 10
        : 0;
      const acc = Math.round(
        (sessionCorrectRef.current / Math.max(1, sessionAttemptsRef.current)) * 100
      );

      if (rescue && step >= TOTAL_STEPS) {
        finishedRef.current = true;
        setPendingOutcome({
          won: true,
          fromRescue: true,
          secondsSaved: Math.max(25, Math.round(battery)),
          starsEarned: starsEarned + bonusStars + 4,
          goldenAchieved: goldenAchieved || isGoldenNow,
          raceBonus: unlockedRaceBonus,
          avgSeconds: avg,
          accuracy: acc,
        });
        setLoopPhase('social');
        speakText(`¡Lo lograste! Ahora tenemos una pequeña misión social con ${socialScene.character}.`);
        return;
      }
      if (step >= TOTAL_STEPS) {
        finishedRef.current = true;
        const winBonus = missionMode === 'sun' ? 14 : isGoldenNow ? 12 : 6;
        const baseSecs = Math.max(25, Math.round(battery + batBonus + (isGoldenNow ? 15 : 0)));
        const secondsSaved = missionMode === 'comet' ? Math.min(180, baseSecs * 2) : baseSecs;
        setPendingOutcome({
          won: true,
          fromRescue: false,
          secondsSaved,
          starsEarned: starsEarned + bonusStars + winBonus,
          goldenAchieved: goldenAchieved || isGoldenNow,
          raceBonus: unlockedRaceBonus || isGoldenNow || (acc >= 80 && avg <= 11),
          avgSeconds: avg,
          accuracy: acc,
        });
        setLoopPhase('social');
        speakText(`¡Gran trabajo! Antes de celebrar, ayudemos a ${socialScene.character}.`);
        return;
      }
      setStep((s) => s + 1);
      spawnChallenge();
    }, 950);
  };

  const handleWrong = (customMsg?: string) => {
    const elapsed = (Date.now() - startedAtRef.current) / 1000;
    responseTimesRef.current.push(elapsed);
    sessionAttemptsRef.current += 1;
    sessionMissesRef.current += 1;
    hadMissOnCurrentRef.current = true;
    topicMissesRef.current += 1;
    const layer = getScaffoldLayer(topicMissesRef.current);
    setScaffoldLayer(layer);
    setUnlockedHintSteps(layer >= 2 ? [0] : []);
    if (layer > maxScaffoldRef.current) maxScaffoldRef.current = layer;

    sfxSoftHint();
    setFastStreak(0);
    recordAttempt(false, elapsed, true);
    onUpdateProfile((p) => ({
      ...p,
      perseveranceCount: (p.perseveranceCount || 0) + 1,
      discoveryNodes: appendDiscovery(p, `Perseveró en ${displayTitle}`, 'effort'),
    }));

    const socraticBase = estrellitaSocraticHint(profile.name);
    const msg = customMsg ? `${socraticBase} ${customMsg}` : socraticBase;
    setTutorMessage(msg);

    // 3-Layer Socratic Scaffolding:
    // Error 1 -> Socratic question
    // Error 2 -> Step-by-step interactive visual hints
    // Error 3 -> Soft transition to planet's Didactic Moon
    if (layer >= 3) {
      topicMissesRef.current = 0;
      setScaffoldLayer(0);
      setShowMiniGame(true);
      speakText(`Vamos a la Luna Didáctica sin reloj para descubrir la base jugando juntos, ${profile.name}.`);
    } else if (layer === 2) {
      setMode('tutor');
      speakText(`Activé pistas visuales paso a paso para ti, ${profile.name}. Toca cada pista para iluminarla.`);
    } else {
      setMode('tutor');
      speakText(msg);
    }
  };

  const resumeFromTutor = () => {
    sfxTap();
    setShowMiniGame(false);
    setMode('warmup');
    if (scaffoldLayer === 1 || scaffoldLayer === 2) {
      // Retry the same concept gently so the child can autocorrect and earn gritScore!
      startedAtRef.current = Date.now();
      return;
    }
    spawnChallenge();
  };

  const toggleCell = (idx: number) => {
    sfxTap();
    setFilledCells((prev) =>
      prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]
    );
  };

  const isGolden = mode === 'golden';
  const batPct = Math.max(0, Math.min(100, (battery / maxBat) * 100));
  const thermoPct = isGolden ? 100 : mode === 'tutor' ? 30 : Math.min(90, 28 + fastStreak * 22);
  const planetPct = profile.planetProgress[trackKey] || 0;
  const currentMoon = getPlanetById(challenge.planetId || planetId || '');

  const companionMood: CompanionMood = showMiniGame
    ? 'empathy'
    : feedback
    ? feedback.good
      ? 'celebrate'
      : 'empathy'
    : mode === 'tutor'
    ? 'empathy'
    : isGolden
    ? 'celebrate'
    : step === 1
    ? 'welcome'
    : 'encourage';

  const selectCheckinEmotion = (em: EmotionDef) => {
    sfxTap();
    setCheckinEmotion(em);
    setSoftMode(em.needsCalm);
    speakText(estrellitaEmotionAck(profile.name, em.label, em.needsCalm));
    onUpdateProfile((p) => {
      const updated = recordEmotion(p, em.id, 'checkin');
      const act = appendTodayActivity(updated, displayTitle);
      return { ...updated, ...act };
    });
    if (!em.needsCalm) {
      setLoopPhase('wonder');
      speakText(`${wonderItem.question}`);
    }
  };

  const enterChallengeFromWonder = () => {
    sfxTap();
    setLoopPhase('challenge');
    startedAtRef.current = Date.now();
    speakPrompt(challenge);
  };

  const finishSocialStep = () => {
    if (!pendingOutcome) return;
    onUpdateProfile((p) =>
      appendSessionTelemetry(p, {
        skillKey: trackKey,
        label: displayTitle,
        area: type,
        durationSec: Math.max(10, Math.round((Date.now() - sessionStartRef.current) / 1000)),
        misses: sessionMissesRef.current,
        recovered: sessionMissesRef.current > 0,
        maxScaffoldLayer: maxScaffoldRef.current,
        usedVoiceDilemma,
        emotion: checkinEmotion?.id,
      })
    );
    onFinish(pendingOutcome);
  };

  if (loopPhase === 'checkin') {
    return (
      <main className="relative z-10 min-h-dvh mx-auto max-w-2xl px-4 py-6 flex flex-col justify-center space-y-5">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              cancelSpeech();
              onExit();
            }}
            className="min-h-[44px] inline-flex items-center gap-1.5 text-sm text-slate-300 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver
          </button>
          <span className="text-xs font-semibold text-cyan-300">Momento 1 de 4 · Check-in</span>
        </div>

        <section className="rounded-3xl border border-slate-800 bg-[#0d1735]/95 p-5 sm:p-7 space-y-5 anim-pop-in">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
              ¿Cómo se siente tu corazón hoy?
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Antes de empezar <strong className="text-white">{displayTitle}</strong>, elige tu color del día.
            </p>
          </div>

          {!checkinEmotion ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {EMOTION_DEFS.map((em) => (
                <button
                  key={em.id}
                  type="button"
                  onClick={() => selectCheckinEmotion(em)}
                  className="min-h-[78px] rounded-2xl border border-slate-700/80 hover:border-white p-3.5 text-left flex flex-col justify-between transition active:scale-[0.98]"
                  style={{ backgroundColor: em.bgTint }}
                >
                  <span
                    className="w-6 h-6 rounded-full border-2 border-white/70"
                    style={{ backgroundColor: em.color }}
                  />
                  <span className="font-display text-sm font-bold text-white mt-2">{em.label}</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              <CompanionGuide
                mood="empathy"
                message={`Gracias por contarme que sientes ${checkinEmotion.label.toLowerCase()}, ${profile.name}. Respiremos como una nebulosa antes de jugar.`}
                size={54}
                compact
              />
              <div className="rounded-2xl bg-[#081128] border border-slate-800 p-4">
                <NebulaBreath
                  childName={profile.name}
                  targetCycles={2}
                  onComplete={() => {
                    onUpdateProfile((p) => ({
                      ...p,
                      calmSessions: (p.calmSessions || 0) + 1,
                    }));
                    setLoopPhase('wonder');
                    speakText(wonderItem.question);
                  }}
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  sfxTap();
                  setLoopPhase('wonder');
                  speakText(wonderItem.question);
                }}
                className="w-full min-h-[46px] rounded-2xl border border-slate-700 bg-slate-900/80 text-slate-200 font-medium text-sm hover:text-white"
              >
                Continuar al detonador de asombro
              </button>
            </div>
          )}
        </section>
      </main>
    );
  }

  if (loopPhase === 'wonder') {
    const miniNodes = [0, 1, 2];
    const allTapped = wonderTaps.length >= 3 || wonderRevealed;
    return (
      <main className="relative z-10 min-h-dvh mx-auto max-w-2xl px-4 py-6 flex flex-col justify-center space-y-5">
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-400">{displayTitle}</span>
          <span className="text-xs font-semibold text-amber-300">Momento 2 de 4 · Asombro</span>
        </div>

        <section className="rounded-3xl border border-amber-400/35 bg-[#0d1735]/95 p-6 sm:p-8 text-center space-y-5 anim-pop-in">
          <div className="text-5xl select-none" aria-hidden="true">
            {wonderItem.emoji}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug">
            {wonderItem.question}
          </h1>

          {/* Interactive mini-experiment: tap the 3 glowing curiosity nodes */}
          <div className="space-y-2">
            <p className="text-xs text-slate-400">
              Toca las 3 chispas de curiosidad para descubrir la pista:
            </p>
            <div className="flex items-center justify-center gap-4">
              {miniNodes.map((n) => {
                const lit = wonderTaps.includes(n) || wonderRevealed;
                return (
                  <button
                    key={n}
                    type="button"
                    onClick={() => {
                      sfxOk();
                      setWonderTaps((prev) => {
                        const next = prev.includes(n) ? prev : [...prev, n];
                        if (next.length >= 3 && !wonderRevealed) {
                          setWonderRevealed(true);
                          speakText(wonderItem.reveal);
                          onUpdateProfile((p) => ({
                            ...p,
                            curiosityCount: (p.curiosityCount || 0) + 1,
                            discoveryNodes: appendDiscovery(p, `Curiosidad encendida en ${displayTitle}`, 'discovery'),
                          }));
                        }
                        return next;
                      });
                    }}
                    className={`w-14 h-14 rounded-2xl border-2 flex items-center justify-center transition active:scale-90 ${
                      lit
                        ? 'border-amber-300 bg-amber-400/25 text-amber-200 scale-105'
                        : 'border-slate-700 bg-[#081128] text-slate-500 hover:border-cyan-400'
                    }`}
                    aria-label={`Chispa de curiosidad ${n + 1}`}
                  >
                    <Sparkles className="w-6 h-6" />
                  </button>
                );
              })}
            </div>
          </div>

          {allTapped && (
            <div className="rounded-2xl border border-emerald-400/40 bg-emerald-500/10 p-4 text-sm sm:text-base text-emerald-100 leading-relaxed anim-pop-in">
              {wonderItem.reveal}
              <div className="text-[11px] text-emerald-300 mt-1 font-semibold">
                +1 hoja de curiosidad en tu Árbol Cósmico
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={enterChallengeFromWonder}
            className="w-full min-h-[54px] rounded-2xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-semibold text-base transition active:scale-[0.98]"
          >
            ¡Explorar el reto ahora!
          </button>
        </section>
      </main>
    );
  }

  if (loopPhase === 'social') {
    return (
      <main className="relative z-10 min-h-dvh mx-auto max-w-2xl px-4 py-6 flex flex-col justify-center space-y-5">
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-400">{displayTitle}</span>
          <span className="text-xs font-semibold text-rose-300">Momento 4 de 4 · Dilema con Voz</span>
        </div>

        <section className="rounded-3xl border border-rose-400/35 bg-[#0d1735]/95 p-6 sm:p-7 space-y-5 anim-pop-in">
          <div className="flex items-center gap-3">
            <AvatarSVG avatar={profile.avatar} size={64} mood="happy" />
            <div>
              <h1 className="font-display text-xl sm:text-2xl font-bold text-white">
                ¡Ayuda a {socialScene.character}!
              </h1>
              <p className="text-xs text-rose-200">Elige una opción o cuenta con tu voz qué harías</p>
            </div>
          </div>

          <p className="text-base text-slate-200 leading-relaxed">{socialScene.situation}</p>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                sfxTap();
                setShowVoiceDilemma(false);
              }}
              className={`flex-1 min-h-[42px] rounded-xl border text-xs font-semibold transition ${
                !showVoiceDilemma
                  ? 'border-rose-300 bg-rose-500/20 text-white'
                  : 'border-slate-700 bg-[#081128] text-slate-300'
              }`}
            >
              Elegir opción
            </button>
            <button
              type="button"
              onClick={() => {
                sfxTap();
                setShowVoiceDilemma(true);
              }}
              className={`flex-1 min-h-[42px] rounded-xl border text-xs font-semibold transition ${
                showVoiceDilemma
                  ? 'border-emerald-300 bg-emerald-500/20 text-white'
                  : 'border-slate-700 bg-[#081128] text-slate-300'
              }`}
            >
              Explicar con mi voz
            </button>
          </div>

          {!showVoiceDilemma ? (
            <div className="space-y-2.5">
              {socialScene.options.map((opt) => (
                <button
                  key={opt.text}
                  type="button"
                  onClick={() => {
                    setSocialReply({ text: opt.reply, synergy: opt.synergy });
                    if (opt.synergy) {
                      sfxSynergy();
                      speakText(estrellitaSocialPraise(profile.name));
                      onUpdateProfile((p) => ({
                        ...p,
                        synergyPoints: (p.synergyPoints || 0) + 5,
                        discoveryNodes: appendDiscovery(p, `Ayudó a ${socialScene.character}`, 'synergy'),
                      }));
                    } else {
                      sfxSoftHint();
                      speakText(opt.reply);
                    }
                  }}
                  className="w-full min-h-[54px] rounded-2xl border border-slate-700 bg-[#081128] hover:border-rose-300/70 p-4 text-left text-sm sm:text-base font-medium text-white transition"
                >
                  {opt.text}
                </button>
              ))}
            </div>
          ) : (
            <HoldToTalk
              onListenExample={() => speakText(`${socialScene.situation} ¿Tú qué le dirías o cómo le ayudarías?`)}
              onComplete={() => {
                setUsedVoiceDilemma(true);
                sfxSynergy();
                const praise = estrellitaSocialPraise(profile.name);
                setSocialReply({ text: praise, synergy: true });
                speakText(praise);
                onUpdateProfile((p) => ({
                  ...p,
                  synergyPoints: (p.synergyPoints || 0) + 6,
                  curiosityCount: (p.curiosityCount || 0) + 1,
                  discoveryNodes: appendDiscovery(p, `Explicó con su voz cómo ayudar a ${socialScene.character}`, 'synergy'),
                }));
              }}
            />
          )}

          {socialReply && (
            <div className="space-y-4">
              <CompanionGuide
                mood={socialReply.synergy ? 'celebrate' : 'empathy'}
                message={socialReply.text}
                size={52}
                compact
              />
              {socialReply.synergy && (
                <button
                  type="button"
                  onClick={finishSocialStep}
                  className="w-full min-h-[52px] rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-semibold text-base transition"
                >
                  Ver mis estrellas y misión final (+{usedVoiceDilemma ? 6 : 5} Sinergia)
                </button>
              )}
            </div>
          )}
        </section>
      </main>
    );
  }

  return (
    <main className="relative z-10 min-h-dvh mx-auto max-w-3xl px-4 py-4 pb-10">
      {/* Compact Mission HUD */}
      <header className="flex items-center justify-between gap-2 mb-3">
        <button
          onClick={() => {
            cancelSpeech();
            onExit();
          }}
          aria-label="Volver al mapa"
          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-slate-800 bg-[#0d1735]/90 text-slate-300 hover:text-white"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        {/* Learning Support Shields (never punitive Game Over) */}
        <div className="flex items-center gap-1" aria-label="Apoyo activo de Estrellita">
          {[0, 1, 2].map((i) => (
            <Shield
              key={i}
              className={`w-6 h-6 transition-transform ${
                i < Math.max(1, shields) ? 'text-cyan-300 fill-cyan-400/30' : 'text-slate-700 scale-90'
              }`}
            />
          ))}
        </div>
        {gritFlowerBanner && (
          <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-2xl border border-emerald-400/60 bg-emerald-950/95 text-emerald-100 text-xs font-semibold shadow-lg anim-pop-in whitespace-nowrap">
            ¡Nueva flor de perseverancia en tu Árbol Cósmico!
          </div>
        )}

        {/* Battery bar */}
        <div className="flex-1 max-w-[200px] h-8 rounded-xl bg-slate-950 border border-emerald-400/50 relative overflow-hidden">
          <div
            className="h-full transition-all duration-200"
            style={{
              width: `${batPct}%`,
              background:
                missionMode === 'comet'
                  ? 'linear-gradient(90deg, #d946ef, #facc15)'
                  : isGolden
                  ? 'linear-gradient(90deg, #facc15, #fde047)'
                  : 'linear-gradient(90deg, #22d3ee, #34d399)',
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center gap-1 text-xs font-mono font-semibold text-white drop-shadow tabular-nums">
            <Zap className="w-3.5 h-3.5" />
            <span>{Math.ceil(battery)}s{missionMode === 'comet' ? ' ×2' : ''}</span>
          </div>
        </div>

        <div className="text-xs font-semibold text-slate-300 tabular-nums whitespace-nowrap">
          {rescue ? 'Rescate' : `${step}/${TOTAL_STEPS}`}
        </div>
      </header>

      {/* Brain Thermometer + Real Planet Mastery Bar */}
      <div className="mb-4 px-1">
        <div className="flex items-center justify-between text-xs mb-1">
          <span
            className={`font-semibold inline-flex items-center gap-1.5 ${
              missionMode === 'sun'
                ? 'text-amber-300'
                : missionMode === 'comet'
                ? 'text-fuchsia-300'
                : isGolden
                ? 'text-amber-300'
                : mode === 'tutor'
                ? 'text-cyan-300'
                : 'text-slate-300'
            }`}
          >
            {missionMode === 'sun' ? (
              <><Sun className="w-3.5 h-3.5" /> {displayTitle}</>
            ) : missionMode === 'comet' ? (
              <><Sparkles className="w-3.5 h-3.5" /> {displayTitle} · 2× batería</>
            ) : isGolden ? (
              <><Flame className="w-3.5 h-3.5" /> Racha Dorada · Turbo listo</>
            ) : mode === 'tutor' ? (
              <><Sparkles className="w-3.5 h-3.5" /> Modo Tutoría (reloj en pausa)</>
            ) : (
              <>{displayTitle}</>
            )}
          </span>
          <span className="text-amber-300 font-semibold tabular-nums inline-flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-amber-300" /> +{starsEarned}
          </span>
        </div>

        <div className="h-2 rounded-full bg-slate-900 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${thermoPct}%`,
              background: isGolden
                ? 'linear-gradient(90deg, #f59e0b, #fde047)'
                : mode === 'tutor'
                ? '#38bdf8'
                : 'linear-gradient(90deg, #22d3ee, #34d399)',
            }}
          />
        </div>

        <div className="mt-2 flex items-center gap-2.5 text-[11px]">
          <span className="text-slate-400 font-medium whitespace-nowrap">Dominio real</span>
          <div className="flex-1 h-2 rounded-full bg-slate-900 overflow-hidden border border-slate-800">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${Math.max(planetPct > 0 ? 5 : 0, planetPct)}%`,
                background: planetPct >= 100 ? '#facc15' : 'linear-gradient(90deg, #38bdf8, #facc15)',
              }}
            />
          </div>
          <span className="font-mono font-semibold text-amber-300 tabular-nums w-9 text-right">
            {planetPct}%
          </span>
        </div>
      </div>

      {/* Captain Rescue Alert */}
      {rescue && captainMsg && (
        <div className="mb-4 rounded-2xl border border-amber-400/70 bg-amber-500/15 p-4 flex items-start gap-3 anim-pop-in">
          <ShieldAlert className="w-6 h-6 text-amber-300 shrink-0 mt-0.5" />
          <div>
            <h2 className="font-display text-base font-semibold text-amber-200">
              Llamada de rescate del Capitán
            </h2>
            <p className="text-sm text-amber-50/90 mt-0.5 leading-snug">{captainMsg}</p>
          </div>
        </div>
      )}

      {/* Main Arena Surface */}
      <section
        className={`rounded-3xl border bg-[#0d1735]/92 p-5 sm:p-7 transition-colors ${
          isGolden
            ? 'border-amber-400/70 anim-gold-arena'
            : mode === 'tutor'
            ? 'border-cyan-400/50'
            : 'border-slate-800'
        }`}
      >
        {/* Estrellita Companion Bar */}
        <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-800/80">
          <div className="flex items-center gap-3 min-w-0">
            <CompanionGuide mood={companionMood} size={56} burstKey={burstKey} />
            <p className="text-sm text-slate-200 leading-snug">
              {showMiniGame
                ? `¡Nos vamos a la Luna Didáctica sin reloj, ${profile.name}!`
                : mode === 'tutor'
                ? 'Estrellita congeló el tiempo para ayudarte.'
                : feedback
                ? feedback.text
                : challenge.prompt}
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {!showMiniGame && currentMoon && (
              <button
                type="button"
                onClick={() => {
                  sfxTap();
                  setShowMiniGame(true);
                }}
                aria-label="Ir a la Luna Didáctica"
                title={currentMoon.moonName}
                className="min-h-[44px] px-2.5 rounded-xl border border-indigo-400/40 bg-indigo-500/15 text-indigo-200 flex items-center gap-1 text-xs font-semibold"
              >
                <Moon className="w-4 h-4" />
                <span className="hidden sm:inline">Luna</span>
              </button>
            )}
            <button
              onClick={() => speakPrompt(challenge)}
              aria-label="Repetir instrucción en voz alta"
              className="min-h-[44px] min-w-[44px] rounded-xl border border-slate-700 bg-slate-900/70 flex items-center justify-center text-cyan-300 hover:bg-slate-800"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* DIDACTIC MOON MINI-GAME */}
        {showMiniGame ? (
          <MiniComprehensionGame
            area={type}
            level={activeLevelRef.current}
            moonKind={currentMoon?.moonKind}
            moonName={currentMoon?.moonName}
            childName={profile.name}
            onComplete={resumeFromTutor}
          />
        ) : mode === 'tutor' ? (
          <div className="anim-pop-in space-y-5">
            <div className="text-center">
              <div className="inline-block anim-float">
                <AvatarSVG avatar={profile.avatar} size={92} mood="think" />
              </div>
              <div className="text-xs font-semibold text-cyan-300 mt-2">
                {scaffoldLayer >= 2
                  ? 'Capa 2 de 3 · Pistas visuales interactivas'
                  : 'Capa 1 de 3 · Pregunta socrática'}
              </div>
              <h2 className="font-display text-2xl font-semibold text-white mt-0.5">
                {scaffoldLayer >= 2 ? '¡Ilumina cada pista paso a paso!' : 'Pensemos juntos'}
              </h2>
              <p className="text-sm text-slate-300 mt-1 max-w-md mx-auto leading-relaxed">
                {tutorMessage}
              </p>
            </div>

            {scaffoldLayer >= 2 && (
              <ol className="space-y-2.5 max-w-md mx-auto text-sm text-slate-200">
                {challenge.tutorSteps.map((s, idx) => {
                  const revealed = unlockedHintSteps.includes(idx);
                  return (
                    <li key={idx}>
                      <button
                        type="button"
                        onClick={() => {
                          sfxTap();
                          setUnlockedHintSteps((prev) =>
                            prev.includes(idx) ? prev : [...prev, idx]
                          );
                          speakText(s);
                        }}
                        className={`w-full flex items-start gap-3 rounded-2xl border px-4 py-3 text-left transition ${
                          revealed
                            ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-100'
                            : 'bg-slate-900/75 border-slate-700 text-slate-400 hover:border-cyan-400/60'
                        }`}
                      >
                        <span className="font-mono text-xs font-semibold text-cyan-300 mt-0.5 tabular-nums">
                          {idx + 1}.
                        </span>
                        <span>{revealed ? s : 'Toca para iluminar esta pista'}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            )}

            <div className="flex flex-col sm:flex-row gap-2.5 justify-center">
              <button
                onClick={resumeFromTutor}
                className="min-h-[50px] px-7 rounded-2xl bg-emerald-400 text-slate-950 font-semibold text-base hover:bg-emerald-300 transition active:scale-[0.98]"
              >
                ¡Volver a intentarlo!
              </button>
              <button
                onClick={() => {
                  sfxTap();
                  setMode('warmup');
                  setShowMiniGame(true);
                }}
                className="min-h-[50px] px-6 rounded-2xl border border-indigo-400/50 bg-indigo-500/15 text-indigo-200 font-semibold text-sm inline-flex items-center justify-center gap-2"
              >
                <Moon className="w-4 h-4" />
                Ir a Luna Didáctica
              </button>
            </div>
          </div>
        ) : (
          <div className="anim-pop-in">
            {/* MATH 1: COUNT CRYSTALS */}
            {challenge.kind === 'math-count-crystals' && (
              <div className="flex flex-col items-center gap-5">
                <div className="font-display text-4xl font-bold text-cyan-300 tabular-nums">
                  {crystalCount} / {challenge.targetCount}
                </div>
                <div className="w-full min-h-[96px] rounded-2xl border-2 border-dashed border-cyan-400/50 bg-[#081026] p-4 flex flex-wrap items-center justify-center gap-3">
                  {crystalCount === 0 ? (
                    <span className="text-sm text-slate-500">Caja vacía</span>
                  ) : (
                    Array.from({ length: crystalCount }).map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          sfxTap();
                          setCrystalCount((c) => Math.max(0, c - 1));
                        }}
                        className="w-12 h-12 rounded-xl bg-cyan-400/20 border border-cyan-300 flex items-center justify-center text-cyan-200 active:scale-90"
                      >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                          <polygon points="12,2 20,9 12,22 4,9" />
                        </svg>
                      </button>
                    ))
                  )}
                </div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      sfxTap();
                      setCrystalCount((c) => Math.min(10, c + 1));
                    }}
                    className="min-h-[52px] px-6 rounded-2xl bg-cyan-500/20 border border-cyan-400/70 text-cyan-100 font-semibold"
                  >
                    + Agregar cristal
                  </button>
                  <button
                    type="button"
                    disabled={!!feedback}
                    onClick={() =>
                      crystalCount === challenge.targetCount
                        ? handleCorrect(`¡Exacto! Hay ${crystalCount} cristales.`)
                        : handleWrong(`Pusiste ${crystalCount}, pero necesitábamos ${challenge.targetCount}.`)
                    }
                    className="min-h-[52px] px-6 rounded-2xl bg-emerald-400 text-slate-950 font-semibold"
                  >
                    Confirmar
                  </button>
                </div>
              </div>
            )}

            {/* MATH: VISUAL SUBTRACT (Quita-Pon) */}
            {challenge.kind === 'math-subtract' && (
              <div className="space-y-5">
                <div className="flex flex-wrap justify-center gap-2 p-4 rounded-2xl bg-[#081026] border border-slate-800">
                  {Array.from({ length: challenge.subTotal || 0 }).map((_, i) => {
                    const taken = i >= (challenge.subTotal || 0) - (challenge.subTake || 0);
                    return (
                      <div
                        key={i}
                        className={`w-10 h-10 rounded-xl border flex items-center justify-center text-lg ${
                          taken
                            ? 'border-rose-500/40 bg-rose-500/10 text-rose-400/60 line-through'
                            : 'border-amber-300/70 bg-amber-400/20 text-amber-300'
                        }`}
                      >
                        ★
                      </div>
                    );
                  })}
                </div>
                <div className="text-center font-display text-3xl font-bold text-white tabular-nums">
                  {challenge.subTotal} − {challenge.subTake} = ?
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {challenge.options?.map((op) => (
                    <button
                      key={op}
                      disabled={!!feedback}
                      onClick={() =>
                        op === challenge.answer
                          ? handleCorrect(`¡Correcto! Quedan ${op} estrellas.`)
                          : handleWrong(`Si quitas ${challenge.subTake} a ${challenge.subTotal}, quedan ${challenge.answer}.`)
                      }
                      className="min-h-[58px] rounded-2xl border border-slate-700 bg-slate-900/80 text-xl font-display font-semibold text-white tabular-nums hover:border-cyan-400 active:scale-95 transition"
                    >
                      {op}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* MATH 2: MENTAL MATH */}
            {challenge.kind === 'math-mental' && (
              <div className="space-y-6">
                <div className="text-center font-display text-4xl sm:text-5xl font-bold text-white tabular-nums py-4">
                  {challenge.prompt}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {challenge.options?.map((op) => (
                    <button
                      key={op}
                      disabled={!!feedback}
                      onClick={() =>
                        op === challenge.answer
                          ? handleCorrect(`¡Muy bien! La respuesta es ${op}.`)
                          : handleWrong(`La respuesta correcta era ${challenge.answer}.`)
                      }
                      className="min-h-[60px] rounded-2xl border border-slate-700 bg-slate-900/80 text-xl font-display font-semibold text-white tabular-nums hover:border-cyan-400 active:scale-95 transition"
                    >
                      {op}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* MATH 3: MULTIPLY IN GROUPS */}
            {challenge.kind === 'math-groups' && (
              <div className="space-y-5">
                <div className="flex flex-wrap justify-center gap-3 py-2">
                  {Array.from({ length: challenge.groupsCount || 2 }).map((_, gIdx) => (
                    <div
                      key={gIdx}
                      className="rounded-2xl border border-cyan-400/40 bg-[#081026] p-3 flex flex-wrap gap-1.5 max-w-[120px] justify-center"
                    >
                      {Array.from({ length: challenge.perGroup || 2 }).map((__, sIdx) => (
                        <Star key={sIdx} className="w-5 h-5 text-amber-300 fill-amber-300" />
                      ))}
                    </div>
                  ))}
                </div>
                <p className="text-center text-sm text-slate-300 tabular-nums">
                  {challenge.groupsCount} × {challenge.perGroup} = ¿cuántas estrellas en total?
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {challenge.options?.map((op) => (
                    <button
                      key={op}
                      disabled={!!feedback}
                      onClick={() =>
                        op === challenge.answer
                          ? handleCorrect(`¡Genial! Son ${op} estrellas.`)
                          : handleWrong(`${challenge.groupsCount} grupos de ${challenge.perGroup} suman ${challenge.answer}.`)
                      }
                      className="min-h-[58px] rounded-2xl border border-slate-700 bg-slate-900/80 text-xl font-display font-semibold text-white tabular-nums hover:border-cyan-400 active:scale-95 transition"
                    >
                      {op}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* MATH 4: FAIR SHARE DIVISION */}
            {challenge.kind === 'math-divide' && (
              <div className="space-y-5">
                <div className="flex flex-wrap justify-center gap-2 max-w-md mx-auto py-1">
                  {Array.from({ length: challenge.totalItems || 6 }).map((_, i) => (
                    <div
                      key={i}
                      className="w-7 h-7 rounded-lg bg-cyan-400/20 border border-cyan-300/70 flex items-center justify-center text-cyan-200"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="12,2 20,9 12,22 4,9" />
                      </svg>
                    </div>
                  ))}
                </div>
                <div className="flex justify-center gap-3">
                  {Array.from({ length: challenge.bucketsCount || 2 }).map((_, i) => (
                    <div
                      key={i}
                      className="flex-1 max-w-[100px] h-14 rounded-xl border border-dashed border-emerald-400/60 bg-emerald-500/5 flex items-center justify-center text-xs text-emerald-200 font-medium"
                    >
                      Cofre {i + 1}
                    </div>
                  ))}
                </div>
                <p className="text-center text-sm text-slate-300 tabular-nums">
                  {challenge.totalItems} ÷ {challenge.bucketsCount} = ¿cuántos tocan a cada cofre?
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {challenge.options?.map((op) => (
                    <button
                      key={op}
                      disabled={!!feedback}
                      onClick={() =>
                        op === challenge.answer
                          ? handleCorrect(`¡Reparto justo! ${op} en cada cofre.`)
                          : handleWrong(`Si repartes ${challenge.totalItems} entre ${challenge.bucketsCount}, tocan ${challenge.answer}.`)
                      }
                      className="min-h-[58px] rounded-2xl border border-slate-700 bg-slate-900/80 text-xl font-display font-semibold text-white tabular-nums hover:border-cyan-400 active:scale-95 transition"
                    >
                      {op}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* MATH 5: VISUAL FRACTION CELLS */}
            {challenge.kind === 'math-fraction-cells' && (
              <div className="flex flex-col items-center gap-6 py-2">
                <div className="flex items-center gap-6">
                  <div className="text-center font-display text-4xl font-bold text-cyan-300 leading-tight tabular-nums">
                    <div>{challenge.numerator}</div>
                    <div className="h-0.5 w-10 bg-white my-1 mx-auto" />
                    <div>{challenge.denominator}</div>
                  </div>
                  <div className="flex-1 min-w-[220px] max-w-[380px]">
                    <SolarPanelFractionSVG
                      denominator={challenge.denominator || 4}
                      filledCells={filledCells}
                      onToggleCell={toggleCell}
                    />
                  </div>
                </div>
                <p className="text-sm text-slate-300 tabular-nums">
                  Celdas encendidas: {filledCells.length} de {challenge.denominator}
                </p>
                <button
                  disabled={!!feedback}
                  onClick={() =>
                    filledCells.length === challenge.numerator
                      ? handleCorrect(`¡Carga exacta de ${challenge.numerator}/${challenge.denominator}!`)
                      : handleWrong(
                          `Encendiste ${filledCells.length}/${challenge.denominator}, necesitabas ${challenge.numerator}/${challenge.denominator}.`
                        )
                  }
                  className="min-h-[52px] px-8 rounded-2xl bg-emerald-400 text-slate-950 font-semibold"
                >
                  Confirmar carga
                </button>
              </div>
            )}

            {/* MATH 6: FRACTION OPERATIONS */}
            {challenge.kind === 'math-fraction-ops' && (
              <div className="space-y-6">
                <div className="text-center font-display text-4xl sm:text-5xl font-bold text-white tabular-nums py-4">
                  {challenge.prompt}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {challenge.options?.map((op) => (
                    <button
                      key={op}
                      disabled={!!feedback}
                      onClick={() =>
                        op === challenge.answer
                          ? handleCorrect(`¡Brillante! Es ${op}.`)
                          : handleWrong(`La respuesta correcta es ${challenge.answer}.`)
                      }
                      className="min-h-[60px] rounded-2xl border border-slate-700 bg-slate-900/80 text-xl font-display font-semibold text-white tabular-nums hover:border-cyan-400 active:scale-95 transition"
                    >
                      {op}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* LITERACY 1A: MISSING LETTERS (e.g. a_a_a -> araña) + MIC */}
            {challenge.kind === 'read-missing-letters' && challenge.wordTemplate && (
              <div className="space-y-5 text-center">
                {challenge.illustration && (
                  <div className="flex justify-center">
                    <WordIllustration id={challenge.illustration} size={96} />
                  </div>
                )}

                {/* Word template with live filled blanks */}
                <div className="flex justify-center flex-wrap gap-2">
                  {(() => {
                    let blankIdx = 0;
                    return challenge.wordTemplate.split('').map((ch, idx) => {
                      if (ch === '_') {
                        const bankIdx = pickedLetters[blankIdx];
                        const filled =
                          bankIdx !== undefined ? challenge.letterBank?.[bankIdx] || '' : '';
                        blankIdx++;
                        return (
                          <span
                            key={idx}
                            className={`w-12 h-14 rounded-xl border-2 flex items-center justify-center font-display text-2xl font-bold uppercase ${
                              filled
                                ? 'border-emerald-400 bg-emerald-400/20 text-emerald-200'
                                : 'border-dashed border-cyan-400 bg-[#081026] text-slate-500'
                            }`}
                          >
                            {filled || '_'}
                          </span>
                        );
                      }
                      return (
                        <span
                          key={idx}
                          className="w-12 h-14 rounded-xl border border-slate-700 bg-slate-900 flex items-center justify-center font-display text-2xl font-bold uppercase text-white"
                        >
                          {ch}
                        </span>
                      );
                    });
                  })()}
                </div>

                {!letterWordSolved ? (
                  <>
                    <div className="flex flex-wrap justify-center gap-2.5">
                      {challenge.letterBank?.map((letter, idx) => {
                        const used = pickedLetters.includes(idx);
                        return (
                          <button
                            key={`${letter}-${idx}`}
                            type="button"
                            disabled={used || !!feedback}
                            onClick={() => {
                              sfxTap();
                              const nextPicked = [...pickedLetters, idx];
                              setPickedLetters(nextPicked);
                              const need = challenge.missingLetters?.length || 0;
                              if (nextPicked.length === need) {
                                const typed = nextPicked.map((i) => challenge.letterBank?.[i] || '');
                                const ok = challenge.missingLetters?.every((m, k) => m === typed[k]);
                                if (ok) {
                                  sfxOk();
                                  setLetterWordSolved(true);
                                  speakText(`¡Muy bien! Ahora di "${challenge.fullWord}" con tu voz.`);
                                } else {
                                  handleWrong(`Revisa las letras de "${challenge.fullWord}".`);
                                  setPickedLetters([]);
                                }
                              }
                            }}
                            className={`w-12 h-12 rounded-xl border font-display text-xl font-bold uppercase transition active:scale-90 ${
                              used
                                ? 'opacity-30 border-slate-800 bg-slate-900 text-slate-600'
                                : 'border-cyan-400/60 bg-cyan-400/15 text-white hover:bg-cyan-400/25'
                            }`}
                          >
                            {letter}
                          </button>
                        );
                      })}
                    </div>
                    {pickedLetters.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setPickedLetters([])}
                        className="min-h-[40px] px-4 rounded-xl border border-slate-700 text-xs text-slate-300 inline-flex items-center gap-1.5"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> Limpiar letras
                      </button>
                    )}
                  </>
                ) : (
                  <div className="anim-pop-in pt-2">
                    <p className="text-sm text-emerald-300 font-semibold mb-3">
                      ¡Excelente! Pronuncia "{challenge.fullWord}" para completar el reto:
                    </p>
                    <HoldToTalk
                      onListenExample={() => speakText(challenge.fullWord || '', 0.88)}
                      onComplete={() => handleCorrect(`¡Pronunciaste "${challenge.fullWord}" perfecto!`)}
                    />
                  </div>
                )}
              </div>
            )}

            {/* LITERACY 1B: STARTING SYLLABLE (ma/me/mi, ce/ci) + MIC */}
            {challenge.kind === 'read-syllable' && (
              <div className="space-y-5 text-center">
                {challenge.illustration && (
                  <div className="flex justify-center">
                    <WordIllustration id={challenge.illustration} size={96} />
                  </div>
                )}
                <div className="font-display text-3xl font-bold text-white tracking-wide">
                  {syllableSolved ? challenge.syllableWord : challenge.syllableMask}
                </div>
                {!syllableSolved ? (
                  <div className="grid grid-cols-3 gap-3 max-w-sm mx-auto">
                    {challenge.options?.map((syl) => (
                      <button
                        key={syl}
                        disabled={!!feedback}
                        onClick={() => {
                          if (syl === challenge.answer) {
                            sfxOk();
                            setSyllableSolved(true);
                            speakText(`¡Exacto! ${syl} como ${challenge.syllableWord}. Ahora dila con tu voz.`);
                          } else {
                            handleWrong(`${challenge.syllableWord} empieza con "${challenge.answer}".`);
                          }
                        }}
                        className="min-h-[60px] rounded-2xl border border-emerald-400/50 bg-emerald-500/10 font-display text-2xl font-bold text-white hover:bg-emerald-500/20 active:scale-95 transition"
                      >
                        {syl}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="anim-pop-in">
                    <p className="text-sm text-emerald-300 font-semibold mb-3">
                      ¡Muy bien! Ahora di "{challenge.syllableWord}" con tu micrófono:
                    </p>
                    <HoldToTalk
                      onListenExample={() => speakText(challenge.syllableWord || '', 0.88)}
                      onComplete={() => handleCorrect(`¡Súper lectura, ${profile.name}!`)}
                    />
                  </div>
                )}
              </div>
            )}

            {/* LITERACY 2: CONNECT IDEAS (Sentence -> Illustration) */}
            {challenge.kind === 'read-connect-idea' && (
              <div className="space-y-5">
                <div className="rounded-2xl border border-emerald-400/35 bg-[#081026] px-5 py-5 text-center">
                  <p className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                    "{challenge.targetPhrase}"
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {challenge.connectChoices?.map((ch) => (
                    <button
                      key={ch.label}
                      disabled={!!feedback}
                      onClick={() =>
                        ch.correct
                          ? handleCorrect(`¡Exacto! ${ch.label}.`)
                          : handleWrong(`El dibujo correcto es: ${challenge.answer}.`)
                      }
                      className="rounded-2xl border-2 border-slate-700 bg-[#081026] p-3 flex flex-col items-center gap-2 hover:border-emerald-400 active:scale-95 transition"
                    >
                      <WordIllustration id={ch.illustration} size={82} />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* LITERACY 4B: SHORT STORY TRUE / FALSE */}
            {challenge.kind === 'read-story-tf' && (
              <div className="space-y-5">
                <div className="rounded-2xl border border-pink-400/35 bg-[#081026] p-5 text-base sm:text-lg text-slate-100 leading-relaxed">
                  {challenge.readText}
                </div>
                <div className="text-center">
                  <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                    ¿Es verdadero o falso?
                  </span>
                  <p className="font-display text-lg sm:text-xl font-bold text-white mt-1">
                    {challenge.statementTF}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {['Verdadero', 'Falso'].map((opt) => (
                    <button
                      key={opt}
                      disabled={!!feedback}
                      onClick={() =>
                        opt === challenge.answer
                          ? handleCorrect(`¡Así es! Es ${opt}.`)
                          : handleWrong(`Según el cuento, la respuesta correcta es ${challenge.answer}.`)
                      }
                      className={`min-h-[60px] rounded-2xl border-2 font-display text-lg font-bold transition active:scale-95 ${
                        opt === 'Verdadero'
                          ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25'
                          : 'border-rose-400/60 bg-rose-500/15 text-rose-200 hover:bg-rose-500/25'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* TIME 4: CHRONOLOGY SEQUENCING */}
            {challenge.kind === 'time-sequence' && challenge.sequenceShuffled && (
              <div className="space-y-4">
                <div className="space-y-2">
                  {[0, 1, 2].map((slot) => (
                    <div
                      key={slot}
                      className={`min-h-[48px] px-4 py-2 rounded-xl border flex items-center gap-3 text-sm ${
                        seqPicked[slot]
                          ? 'border-violet-400 bg-violet-500/15 text-white'
                          : 'border-dashed border-slate-700 bg-[#081026] text-slate-500'
                      }`}
                    >
                      <span className="font-mono text-xs font-bold text-violet-300 w-20 shrink-0">
                        {slot === 0 ? 'Primero:' : slot === 1 ? 'Después:' : 'Al final:'}
                      </span>
                      <span>{seqPicked[slot] || 'Toca una tarjeta abajo'}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 pt-2">
                  {challenge.sequenceShuffled.map((text) => {
                    const used = seqPicked.includes(text);
                    return (
                      <button
                        key={text}
                        type="button"
                        disabled={used || !!feedback}
                        onClick={() => {
                          sfxTap();
                          const next = [...seqPicked, text];
                          setSeqPicked(next);
                          if (next.length === 3) {
                            const ok = challenge.sequenceSteps?.every((st, i) => st === next[i]);
                            if (ok) {
                              handleCorrect('¡Excelente orden cronológico!');
                            } else {
                              handleWrong('Revisa qué ocurrió primero, después y al final.');
                              setSeqPicked([]);
                            }
                          }
                        }}
                        className={`w-full min-h-[50px] px-4 rounded-xl border text-left text-sm font-medium transition active:scale-[0.99] ${
                          used
                            ? 'opacity-30 border-slate-800 bg-slate-900 text-slate-600'
                            : 'border-slate-700 bg-slate-900/85 text-white hover:border-violet-400'
                        }`}
                      >
                        {text}
                      </button>
                    );
                  })}
                </div>
                {seqPicked.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSeqPicked([])}
                    className="min-h-[40px] px-4 rounded-xl border border-slate-700 text-xs text-slate-300 inline-flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reordenar
                  </button>
                )}
              </div>
            )}

            {/* VOICE 1, 2, 5: HOLD-TO-TALK */}
            {(challenge.kind === 'voice-word' ||
              challenge.kind === 'voice-drama' ||
              challenge.kind === 'voice-dubbing') && (
              <div className="text-center py-2 space-y-4">
                {challenge.emotionTag && (
                  <div className="text-xs font-semibold text-amber-300">
                    Emoción: {challenge.emotionTag}
                  </div>
                )}
                <div className="rounded-2xl border border-emerald-400/35 bg-[#081026] px-5 py-7">
                  <p className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug">
                    {challenge.targetPhrase}
                  </p>
                  {challenge.emotionCue && (
                    <p className="mt-3 text-sm text-slate-300 max-w-md mx-auto">
                      {challenge.emotionCue}
                    </p>
                  )}
                </div>
                <HoldToTalk
                  onListenExample={() => speakText(challenge.targetPhrase || challenge.prompt, 0.88)}
                  onComplete={() => handleCorrect(`¡Gran actuación, ${profile.name}!`)}
                />
              </div>
            )}

            {/* TIME MACHINE (Ayer / Hoy / Mañana) */}
            {challenge.kind === 'voice-tense' && (
              <div className="space-y-6 text-center py-2">
                <div className="rounded-2xl border border-violet-400/35 bg-[#081026] px-5 py-7">
                  <p className="font-display text-2xl sm:text-3xl font-semibold text-white leading-snug">
                    {challenge.prompt}
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {(['Ayer', 'Hoy', 'Mañana'] as const).map((opt) => (
                    <button
                      key={opt}
                      disabled={!!feedback}
                      onClick={() =>
                        opt === challenge.answer
                          ? handleCorrect(`¡Exacto! "${opt}" encaja perfecto.`)
                          : handleWrong(challenge.tutorHint)
                      }
                      className="min-h-[68px] rounded-2xl border border-slate-700 bg-slate-900/80 flex flex-col items-center justify-center gap-0.5 hover:border-violet-400 active:scale-95 transition"
                    >
                      <span className="font-display text-lg font-semibold text-white">{opt}</span>
                      <span className="text-[11px] text-slate-400">
                        {opt === 'Ayer' ? 'Pasado' : opt === 'Hoy' ? 'Presente' : 'Futuro'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* KARAOKE COMPREHENSION */}
            {challenge.kind === 'voice-karaoke' && challenge.readText && (
              <div className="space-y-5">
                <div className="rounded-2xl border border-emerald-400/35 bg-[#081026] p-5 sm:p-6 text-center text-lg sm:text-xl leading-relaxed">
                  {challenge.readText.split(' ').map((word, idx) => (
                    <span
                      key={idx}
                      className={`inline-block px-1 py-0.5 rounded-md transition-colors ${
                        idx === karaokeIdx
                          ? 'bg-amber-300 text-slate-950 font-semibold'
                          : idx < karaokeIdx
                          ? 'text-white'
                          : 'text-slate-400'
                      }`}
                    >
                      {word}
                    </span>
                  ))}
                </div>
                {!karaokeDone ? (
                  <div className="text-center">
                    <button
                      type="button"
                      onClick={() => setKaraokeDone(true)}
                      className="min-h-[44px] px-4 rounded-xl text-xs font-medium text-slate-300 border border-slate-700 hover:text-white"
                    >
                      Ya terminé de leer
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3 anim-pop-in">
                    <h3 className="font-display text-lg font-semibold text-center text-cyan-200">
                      {challenge.question}
                    </h3>
                    <div className="grid grid-cols-1 gap-2.5">
                      {challenge.options?.map((op) => (
                        <button
                          key={op}
                          disabled={!!feedback}
                          onClick={() =>
                            op === challenge.answer
                              ? handleCorrect(`¡Excelente comprensión, ${profile.name}!`)
                              : handleWrong(`La respuesta correcta era: ${challenge.answer}.`)
                          }
                          className="min-h-[54px] px-4 rounded-2xl border border-slate-700 bg-slate-900/80 text-sm sm:text-base font-medium text-white text-left hover:border-emerald-400 active:scale-[0.99] transition"
                        >
                          {op}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* MORAL COMIC CARDS */}
            {challenge.kind === 'moral-comic' && challenge.moralScene && (
              <div className="space-y-5">
                <div className="rounded-2xl border border-amber-300/35 bg-[#081026] p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4">
                  <div className="shrink-0">
                    <AvatarSVG
                      avatar={profile.avatar}
                      size={92}
                      mood={moralResult ? (moralResult.good ? 'happy' : 'think') : 'normal'}
                    />
                  </div>
                  <div className="text-center sm:text-left">
                    <div className="text-xs font-semibold text-amber-300 mb-1">
                      {displayTitle} · {challenge.moralValue}
                    </div>
                    <p className="text-base sm:text-lg text-white leading-snug">
                      {challenge.moralScene}
                    </p>
                  </div>
                </div>

                {!moralResult ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {challenge.moralOptions?.map((opt, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setMoralResult(opt);
                          if (opt.good) sfxOk();
                          else sfxSoftHint();
                          speakText(`${opt.emotionLabel}. ${opt.consequence}`);
                        }}
                        className="min-h-[84px] p-4 rounded-2xl border border-slate-700 bg-slate-900/85 text-left flex flex-col justify-center gap-1.5 hover:border-amber-300/80 active:scale-[0.99] transition"
                      >
                        <span className="text-xs font-semibold text-slate-400">Opción {idx + 1}</span>
                        <span className="text-sm sm:text-base font-medium text-white leading-snug">
                          {opt.text}
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div
                    className={`rounded-2xl border p-5 space-y-3 anim-pop-in ${
                      moralResult.good
                        ? 'border-emerald-400/60 bg-emerald-500/10'
                        : 'border-rose-400/50 bg-rose-500/10'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      <Heart
                        className={`w-4 h-4 ${
                          moralResult.good ? 'text-emerald-300 fill-emerald-300' : 'text-rose-300'
                        }`}
                      />
                      <span className={moralResult.good ? 'text-emerald-200' : 'text-rose-200'}>
                        Consecuencia: {moralResult.emotionLabel}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-white leading-relaxed">
                      {moralResult.consequence}
                    </p>
                    <button
                      onClick={() =>
                        moralResult.good
                          ? handleCorrect(moralResult.feedback)
                          : handleWrong(moralResult.feedback)
                      }
                      className="min-h-[48px] px-6 rounded-xl bg-white text-slate-950 font-semibold text-sm"
                    >
                      {moralResult.good ? 'Continuar misión' : 'Aprender con Estrellita'}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </section>
    </main>
  );
};
