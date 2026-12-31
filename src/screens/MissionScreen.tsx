import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Flame,
  Heart,
  Lightbulb,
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
import { Challenge, MoralOption, generatePlanetChallenge, resetSessionExerciseHistory } from '../lib/content';
import { AvatarSVG, EmotionMonsterSVG } from '../components/VectorArt';
import { VisualDemoCue } from '../components/VisualDemoCue';
import {
  AsteroidMagnetAdd,
  FairShareDivide,
  LaserMeteorSubtract,
  LaserPieFraction,
  ShieldFusionFractions,
  TwinCapsulesMultiply,
} from '../components/MontessoriMath';
import { AnticipationBar, MiniLessonModal, PronounAvatarSVG } from '../components/MiniLessonModal';
import { EchoBellsGame, MagicGlueGame, ModeTrainGame, TensionHomeGame } from '../components/MusicChallenges';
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
import { appendDiscovery, appendTodayActivity, recordEmotion, recordTopicResult } from '../lib/storage';
import { getCadetStatus } from '../lib/cadetAndMissions';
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
  calmMode?: boolean;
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
  calmMode = false,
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
  const [challenge, setChallenge] = useState<Challenge>(() => {
    resetSessionExerciseHistory();
    return generatePlanetChallenge(
      type,
      planetId,
      missionMode,
      profile.name,
      profile.readHistory,
      profile.moralHistory,
      profile.planetProgress,
      [],
      profile.ageStage || 'primaria_baja'
    );
  });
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

  const [loopPhase, setLoopPhase] = useState<'lesson' | 'checkin' | 'wonder' | 'challenge' | 'social'>('lesson');
  const [returnToChallengeAfterLesson, setReturnToChallengeAfterLesson] = useState(false);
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
  const [impulseLocked, setImpulseLocked] = useState(false);
  const [pendingVariant, setPendingVariant] = useState(false);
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
      profile.planetProgress,
      [],
      profile.ageStage || 'primaria_baja'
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
  }, [missionMode, planetId, profile.ageStage, profile.moralHistory, profile.name, profile.planetProgress, profile.readHistory, speakPrompt, type]);

  // Clean up speech on unmount (no repeated daily emotion check-in here)
  useEffect(() => {
    return () => cancelSpeech();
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
      finishedRef.current = true;
      cancelSpeech();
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
      setCaptainMsg(reason);
      onFinish({
        won: false,
        fromRescue: false,
        secondsSaved: 0,
        starsEarned: 0,
        goldenAchieved: false,
        raceBonus: false,
        avgSeconds: avg,
        accuracy: acc,
      });
    },
    [onFinish]
  );

  // Battery timer & hesitation tutor trigger (disabled in Modo Sensorial Calmo!)
  useEffect(() => {
    if (calmMode) return;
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
  }, [calmMode, challenge.kind, letterWordSolved, onUpdateProfile, profile.name, softMode, syllableSolved, triggerLossOrRescue, type]);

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
      const topicKey = challenge.planetId || planetId || `${type}_lv${activeLevelRef.current}`;
      return recordTopicResult(
        zdpRes.nextProfile,
        topicKey,
        displayTitle,
        type,
        challenge.planetId || planetId,
        correct
      );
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
    // Effort economy: strictly 0 stars per question; 1 single star ONLY for completing the full mission!
    const batBonus = missionMode === 'comet' ? 8 : isGoldenNow ? 6 : 2;
    const warmPraise = msg || estrellitaCorrect(profile.name, isFast);

    if (nextFast >= 3 && !isGoldenNow) {
      isGoldenNow = true;
      setMode('golden');
      setGoldenAchieved(true);
      sfxGold();
      speakText(estrellitaGolden(profile.name));
    } else {
      sfxOk();
      speakText(warmPraise);
    }

    setBattery((b) => Math.min(maxBat + 35, b + batBonus));
    recordAttempt(true, elapsed, false);
    setFeedback({
      text: isGoldenNow ? '¡Excelente racha! Sigue así para ganar tu estrella' : warmPraise,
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

      if (pendingVariant) {
        setPendingVariant(false);
        spawnChallenge();
        return;
      }

      if (step >= TOTAL_STEPS) {
        finishedRef.current = true;
        setStarsEarned(1);
        const baseSecs = Math.max(25, Math.round(battery + batBonus + (isGoldenNow ? 15 : 0)));
        const secondsSaved = missionMode === 'comet' ? Math.min(180, baseSecs * 2) : baseSecs;
        setPendingOutcome({
          won: true,
          fromRescue: false,
          secondsSaved,
          starsEarned: 1, // Strictly 1 single star per completed mission
          goldenAchieved: goldenAchieved || isGoldenNow,
          raceBonus: unlockedRaceBonus || isGoldenNow || (acc >= 80 && avg <= 11),
          avgSeconds: avg,
          accuracy: acc,
        });
        setLoopPhase('social');
        speakText(`¡Misión superada! Antes de reclamar tu estrella, ayudemos a ${socialScene.character}.`);
        return;
      }
      setStep((s) => s + 1);
      spawnChallenge();
    }, 850);
  };

  const handleWrong = (customMsg?: string) => {
    const elapsed = (Date.now() - startedAtRef.current) / 1000;
    const isImpulsive = elapsed < 1.5;

    if (isImpulsive) {
      setImpulseLocked(true);
      const calmWarn = 'Respira profundo, comandante. Lee con atención antes de responder';
      setFeedback({ text: calmWarn, good: false });
      sfxSoftHint();
      speakText(calmWarn);
      window.setTimeout(() => {
        setImpulseLocked(false);
        setFeedback((prev) => (prev?.text === calmWarn ? null : prev));
        startedAtRef.current = Date.now();
      }, 3000);
      return;
    }

    responseTimesRef.current.push(elapsed);
    sessionAttemptsRef.current += 1;
    sessionMissesRef.current += 1;
    hadMissOnCurrentRef.current = true;
    setPendingVariant(true);
    topicMissesRef.current += 1;
    const layer = getScaffoldLayer(topicMissesRef.current);
    setScaffoldLayer(layer);
    setUnlockedHintSteps(layer >= 2 ? [0] : []);
    if (layer > maxScaffoldRef.current) maxScaffoldRef.current = layer;

    const nextShields = Math.max(0, shields - 1);
    setShields(nextShields);

    sfxSoftHint();
    setFastStreak(0);
    recordAttempt(false, elapsed, true);
    onUpdateProfile((p) => ({
      ...p,
      perseveranceCount: (p.perseveranceCount || 0) + 1,
      discoveryNodes: appendDiscovery(p, `Perseveró en ${displayTitle}`, 'effort'),
    }));

    // Strict effort & frustration-tolerance economy: losing all 3 shields ends the attempt with 0 stars
    if (nextShields <= 0) {
      triggerLossOrRescue('Se agotaron tus 3 escudos.');
      return;
    }

    const socraticBase = estrellitaSocraticHint(profile.name);
    const hintText = customMsg
      ? `${socraticBase} ${customMsg} Luego resolverás una variante parecida.`
      : `${socraticBase} Luego resolverás una variante parecida para asegurar tu aprendizaje.`;
    setTutorMessage(hintText);

    setMode('tutor');
    speakText(
      layer >= 2
        ? `Tómate un respiro, ${profile.name}. Revisa la pista y vuelve a intentarlo.`
        : hintText
    );
  };

  const resumeFromTutor = () => {
    sfxTap();
    setShowMiniGame(false);
    setMode('warmup');
    startedAtRef.current = Date.now();
    // Always spawn a fresh variant of the same concept after reviewing the explanation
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

  if (loopPhase === 'lesson') {
    return (
      <MiniLessonModal
        galaxy={type}
        planetId={planetId || challenge.planetId}
        titleFallback={displayTitle}
        profileName={profile.name}
        avatar={profile.avatar}
        onStart={() => {
          if (returnToChallengeAfterLesson) {
            setReturnToChallengeAfterLesson(false);
            setLoopPhase('challenge');
            startedAtRef.current = Date.now();
          } else {
            // Skip repeated mood check-in (done strictly once per day at app open!)
            setLoopPhase('wonder');
            speakText(`${wonderItem.question}`);
          }
        }}
      />
    );
  }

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
          <span className="text-xs font-semibold text-cyan-300">Paso 1 de 4</span>
        </div>

        <section className="rounded-3xl border border-slate-800 bg-[#0d1735]/95 p-5 sm:p-7 space-y-5 anim-pop-in">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
              ¿Cómo te sientes hoy?
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Elige tu amiguito antes de jugar.
            </p>
          </div>

          {!checkinEmotion ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
              {EMOTION_DEFS.map((em) => (
                <button
                  key={em.id}
                  type="button"
                  onClick={() => selectCheckinEmotion(em)}
                  className="min-h-[132px] rounded-3xl border-2 border-slate-700/80 hover:border-white p-3 flex flex-col items-center justify-center gap-1.5 transition active:scale-[0.96]"
                  style={{ backgroundColor: em.bgTint }}
                >
                  <EmotionMonsterSVG emotion={em.id} size={74} />
                  <span className="font-display text-base font-bold text-white text-center leading-tight">
                    {em.label}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              <CompanionGuide
                mood="empathy"
                equippedAcc={profile.equippedGuideAcc}
                message={`Respiremos juntos un ratito, ${profile.name}.`}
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
                className="w-full min-h-[54px] rounded-2xl border border-slate-700 bg-slate-900/80 text-slate-100 font-semibold text-base hover:text-white"
              >
                ¡Seguir jugando!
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
          <span className="text-xs font-semibold text-amber-300">Paso 2 de 4</span>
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
            <p className="text-xs text-slate-300">
              Toca las 3 estrellitas.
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
                    className={`w-16 h-16 rounded-2xl border-2 flex items-center justify-center transition active:scale-90 ${
                      lit
                        ? 'border-amber-300 bg-amber-400/25 text-amber-200 scale-105'
                        : 'border-slate-700 bg-[#081128] text-slate-500 hover:border-cyan-400'
                    }`}
                    aria-label={`Chispa de curiosidad ${n + 1}`}
                  >
                    <Sparkles className="w-7 h-7" />
                  </button>
                );
              })}
            </div>
          </div>

          {allTapped && (
            <div className="rounded-2xl border border-emerald-400/40 bg-emerald-500/10 p-4 text-sm sm:text-base text-emerald-100 leading-relaxed anim-pop-in">
              {wonderItem.reveal}
              <div className="text-[11px] text-emerald-300 mt-1 font-semibold">
                +1 hoja en tu Árbol
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={enterChallengeFromWonder}
            className="w-full min-h-[58px] rounded-2xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-lg transition active:scale-[0.98]"
          >
            ¡A jugar!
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
          <span className="text-xs font-semibold text-rose-300">Paso 4 de 4</span>
        </div>

        <section className="rounded-3xl border border-rose-400/35 bg-[#0d1735]/95 p-6 sm:p-7 space-y-5 anim-pop-in">
          <div className="flex items-center gap-3">
            <AvatarSVG avatar={profile.avatar} size={64} mood="happy" />
            <div>
              <h1 className="font-display text-xl sm:text-2xl font-bold text-white">
                ¡Ayuda a {socialScene.character}!
              </h1>
              <p className="text-xs text-rose-200">Elige o cuéntame con tu voz</p>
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
                equippedAcc={profile.equippedGuideAcc}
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
          className="holo-circle-btn w-11 h-11 text-cyan-200"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        {/* Mission Shields (3 real attempts — losing all ends attempt with 0 stars) */}
        <div className="flex items-center gap-1" aria-label={`Escudos restantes: ${shields}`}>
          {[0, 1, 2].map((i) => (
            <Shield
              key={i}
              className={`w-6 h-6 transition-transform ${
                i < shields ? 'text-cyan-300 fill-cyan-400/30' : 'text-slate-700 scale-90'
              }`}
            />
          ))}
        </div>
        {gritFlowerBanner && (
          <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-2xl border border-emerald-400/60 bg-emerald-950/95 text-emerald-100 text-xs font-semibold shadow-lg anim-pop-in whitespace-nowrap">
            ¡Nueva flor de perseverancia en tu Árbol Cósmico!
          </div>
        )}

        {/* Battery bar (hidden in Calm Mode to prevent clock stress) */}
        {calmMode ? (
          <div className="flex-1 max-w-[220px] h-9 rounded-full holo-pill border-emerald-300/45 flex items-center justify-center text-xs font-semibold text-emerald-200">
            Sin reloj · A tu ritmo
          </div>
        ) : (
          <div className="flex-1 max-w-[220px] h-9 rounded-full bg-slate-950/90 border border-cyan-300/55 shadow-[0_0_18px_-6px_rgba(34,211,238,0.6)] relative overflow-hidden">
            <div
              className="h-full transition-all duration-200"
              style={{
                width: `${batPct}%`,
                background:
                  missionMode === 'comet'
                    ? 'linear-gradient(90deg, #d946ef, #facc15)'
                    : isGolden
                    ? 'linear-gradient(90deg, #facc15, #fde047)'
                    : 'linear-gradient(90deg, #0ea5e9, #34d399)',
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center gap-1 text-xs font-mono font-bold text-white drop-shadow tabular-nums">
              <Zap className="w-3.5 h-3.5" />
              <span>{Math.ceil(battery)}s{missionMode === 'comet' ? ' ×2' : ''}</span>
            </div>
          </div>
        )}

        <div className="holo-pill px-3 py-1 rounded-full text-xs font-bold text-cyan-100 tabular-nums whitespace-nowrap">
          {rescue ? 'Rescate' : `${step}/${TOTAL_STEPS}`}
        </div>
      </header>

      <div className="mb-3 px-1">
        <AnticipationBar activeStep={4} />
      </div>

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
            <Star className="w-3.5 h-3.5 fill-amber-300" /> {starsEarned > 0 ? '+1' : '0/1'}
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

      {/* Friendly Cadet Energy Mirror Notice */}
      {getCadetStatus(profile).isDusty && (
        <div className="rounded-2xl border border-amber-300/45 bg-amber-950/50 px-4 py-2.5 text-xs sm:text-sm text-amber-100 flex items-center justify-between gap-3 mb-3">
          <span>
            ¡Achís! Tu explorador tiene polvo espacial (60% de energía). Marca un hábito real en <strong>Mi Día de Cadete</strong> para recargar su brillo.
          </span>
        </div>
      )}

      {/* Main Arena Surface */}
      <section
        className={`rounded-3xl p-5 sm:p-7 transition-colors ${
          isGolden
            ? 'holo-panel-gold holo-brackets-gold anim-gold-arena'
            : mode === 'tutor'
            ? 'holo-panel holo-brackets border-cyan-300/60'
            : 'holo-panel holo-brackets'
        }`}
      >
        {/* Estrellita Companion Bar */}
        <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-cyan-300/20">
          <div className="flex items-center gap-3 min-w-0">
            <CompanionGuide mood={companionMood} equippedAcc={profile.equippedGuideAcc} size={56} burstKey={burstKey} />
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
              type="button"
              onClick={() => {
                sfxTap();
                cancelSpeech();
                setReturnToChallengeAfterLesson(true);
                setLoopPhase('lesson');
              }}
              aria-label="Repasar explicación"
              title="Repasar explicación"
              className="min-h-[44px] px-2.5 rounded-xl border border-amber-400/45 bg-amber-400/15 text-amber-200 flex items-center gap-1 text-xs font-semibold"
            >
              <Lightbulb className="w-4 h-4" />
              <span className="hidden sm:inline">Explicación</span>
            </button>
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
          <div className="relative anim-pop-in space-y-3">
            {impulseLocked && (
              <div
                role="alert"
                className="rounded-2xl border-2 border-cyan-300/70 bg-cyan-950/90 px-4 py-3 text-center text-sm font-bold text-cyan-100 shadow-lg"
              >
                Respira profundo, comandante. Lee con atención antes de responder
              </div>
            )}
            <div className={impulseLocked ? 'pointer-events-none opacity-45 select-none space-y-3' : 'space-y-3'}>
            <VisualDemoCue kind={challenge.kind} />
            {/* MATH 1: IMÁN DE ASTEROIDES Y ESTRELLAS */}
            {challenge.kind === 'math-count-crystals' && (
              <AsteroidMagnetAdd
                addA={challenge.addA ?? Math.max(1, Math.floor((challenge.targetCount || 4) / 2))}
                addB={challenge.addB ?? Math.max(1, Math.ceil((challenge.targetCount || 4) / 2))}
                disabled={!!feedback}
                demoMode={scaffoldLayer >= 1}
                onCorrect={handleCorrect}
                onWrong={handleWrong}
              />
            )}

            {/* MATH 2: RAYO LÁSER DE METEORITOS */}
            {challenge.kind === 'math-subtract' && (
              <LaserMeteorSubtract
                subTotal={challenge.subTotal || 6}
                subTake={challenge.subTake || 2}
                options={challenge.options || []}
                answer={challenge.answer || '4'}
                disabled={!!feedback}
                demoMode={scaffoldLayer >= 1}
                onCorrect={handleCorrect}
                onWrong={handleWrong}
              />
            )}

            {/* MATH 2B: MENTAL MATH (fallback) */}
            {challenge.kind === 'math-mental' && (
              <div className="space-y-6">
                <div
                  className={`text-center font-display font-bold text-white tabular-nums py-3 leading-snug ${
                    challenge.prompt.length > 22
                      ? 'text-xl sm:text-2xl max-w-xl mx-auto'
                      : 'text-4xl sm:text-5xl'
                  }`}
                >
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

            {/* MATH 2C: PATRONES NUMÉRICOS ESPACIALES */}
            {challenge.kind === 'math-pattern' && challenge.patternSeq && (
              <div className="space-y-6">
                <div className="holo-well rounded-2xl border border-cyan-400/35 px-3 py-5 flex items-center justify-center gap-2 sm:gap-3 flex-wrap">
                  {challenge.patternSeq.map((val, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div
                        className={`min-w-[54px] h-[54px] px-2 rounded-xl border-2 flex items-center justify-center font-display text-2xl font-bold tabular-nums ${
                          val === '?'
                            ? 'border-amber-300 bg-amber-500/20 text-amber-200 animate-pulse'
                            : 'border-cyan-400/50 bg-slate-900/85 text-white'
                        }`}
                      >
                        {val}
                      </div>
                      {idx < challenge.patternSeq!.length - 1 && (
                        <span className="text-cyan-400/70 font-bold text-sm" aria-hidden="true">
                          →
                        </span>
                      )}
                    </div>
                  ))}
                </div>
                {scaffoldLayer >= 1 && challenge.patternRule && (
                  <p className="text-center text-sm font-semibold text-amber-200">
                    Pista: {challenge.patternRule}
                  </p>
                )}
                <div className="grid grid-cols-2 gap-3">
                  {challenge.options?.map((op) => (
                    <button
                      key={op}
                      disabled={!!feedback}
                      onClick={() =>
                        op === challenge.answer
                          ? handleCorrect(`¡Excelente! La serie sigue con ${op}.`)
                          : handleWrong(`El número correcto era ${challenge.answer}.`)
                      }
                      className="min-h-[60px] rounded-2xl border border-cyan-400/30 holo-well text-xl font-display font-semibold text-white tabular-nums hover:border-cyan-300 active:scale-95 transition"
                    >
                      {op}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* MATH 3: CÁPSULAS GEMELAS (MULTIPLICACIÓN) */}
            {challenge.kind === 'math-groups' && (
              <TwinCapsulesMultiply
                groupsCount={challenge.groupsCount || 2}
                perGroup={challenge.perGroup || 3}
                options={challenge.options || []}
                answer={challenge.answer || '6'}
                disabled={!!feedback}
                demoMode={scaffoldLayer >= 1}
                onCorrect={handleCorrect}
                onWrong={handleWrong}
              />
            )}

            {/* MATH 4: REPARTO JUSTO (DIVISIÓN) */}
            {challenge.kind === 'math-divide' && (
              <FairShareDivide
                totalItems={challenge.totalItems || 6}
                bucketsCount={challenge.bucketsCount || 2}
                disabled={!!feedback}
                demoMode={scaffoldLayer >= 1}
                onCorrect={handleCorrect}
                onWrong={handleWrong}
              />
            )}

            {/* MATH 5: CORTADOR LÁSER DE FRACCIONES */}
            {challenge.kind === 'math-fraction-cells' && (
              <LaserPieFraction
                numerator={challenge.numerator || 1}
                denominator={challenge.denominator || 4}
                filledSlices={filledCells}
                onToggleSlice={toggleCell}
                disabled={!!feedback}
                onConfirm={() =>
                  filledCells.length === challenge.numerator
                    ? handleCorrect(`¡Corte exacto de ${challenge.numerator}/${challenge.denominator}!`)
                    : handleWrong(
                        `Encendiste ${filledCells.length}/${challenge.denominator}, necesitabas ${challenge.numerator}/${challenge.denominator}.`
                      )
                }
              />
            )}

            {/* MATH 6: FUSIÓN DE ESCUDOS (FRACCIONES OPERATIVAS) */}
            {challenge.kind === 'math-fraction-ops' && (
              <ShieldFusionFractions
                n1={challenge.fracN1 ?? 1}
                n2={challenge.fracN2 ?? 1}
                denominator={challenge.denominator || 4}
                isAdd={challenge.fracIsAdd ?? true}
                options={challenge.options || []}
                answer={challenge.answer || '2/4'}
                disabled={!!feedback}
                onCorrect={handleCorrect}
                onWrong={handleWrong}
              />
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

            {/* TIME MACHINE: PRONOUN + TENSE VERB CONJUGATION */}
            {challenge.kind === 'voice-tense' && (
              <div className="space-y-5 text-center py-2">
                <div className="rounded-3xl border-2 border-violet-400/40 bg-[#081026] px-5 py-6 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-violet-500/20 border border-violet-400/40 text-xs font-extrabold text-violet-200 uppercase tracking-wide">
                    {challenge.tenseWord === 'Ayer'
                      ? 'Ayer · Pasado'
                      : challenge.tenseWord === 'Hoy'
                      ? 'Hoy · Presente'
                      : 'Mañana · Futuro'}
                  </div>

                  <div className="flex items-center justify-center gap-4">
                    <div className="flex flex-col items-center gap-1">
                      <PronounAvatarSVG
                        pronoun={challenge.pronounKey || 'yo'}
                        avatar={profile.avatar}
                        size={74}
                      />
                      <span className="font-display text-sm font-extrabold text-cyan-300">
                        {challenge.pronounLabel || 'Yo'}
                      </span>
                    </div>
                    <div className="text-left">
                      <div className="text-xs text-slate-400">Verbo: <strong className="text-amber-300">{challenge.verbBase}</strong></div>
                      <p className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
                        {challenge.pronounLabel || 'Yo'} <span className="text-amber-300">___</span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {(challenge.options || []).map((opt) => (
                    <button
                      key={opt}
                      disabled={!!feedback}
                      onClick={() => {
                        speakText(`${challenge.pronounLabel || ''} ${opt}`, 0.92);
                        if (opt === challenge.answer) {
                          handleCorrect(`¡Perfecto! ${challenge.pronounLabel} ${opt}.`);
                        } else {
                          handleWrong(challenge.tutorHint);
                        }
                      }}
                      className="min-h-[64px] rounded-2xl border-2 border-slate-700 bg-slate-900/90 hover:border-violet-400 flex items-center justify-center font-display text-xl font-extrabold text-white active:scale-95 transition"
                    >
                      {opt}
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

            {/* GALAXIA SONORA: 4 MUSICAL PLANET GAMES */}
            {challenge.kind === 'music-echo' && challenge.bellSeq && (
              <EchoBellsGame
                sequence={challenge.bellSeq}
                onSuccess={() => handleCorrect(`¡Gran oído musical, ${profile.name}!`)}
                onMistake={(tip) => handleWrong(tip)}
              />
            )}

            {challenge.kind === 'music-glue' && challenge.glueChord && (
              <MagicGlueGame
                targetChord={challenge.glueChord}
                chordLabel={challenge.glueLabel || 'Acorde celestial'}
                onSuccess={() => handleCorrect(`¡Uniste el acorde ${challenge.glueChord?.join(' + ')}!`)}
                onMistake={(tip) => handleWrong(tip)}
              />
            )}

            {challenge.kind === 'music-tension' && challenge.tensionNote && (
              <TensionHomeGame
                tensionNote={challenge.tensionNote}
                onSuccess={() => handleCorrect('¡Qué paz volver a Casa en DO!')}
                onMistake={(tip) => handleWrong(tip)}
              />
            )}

            {challenge.kind === 'music-modes' && challenge.modeTarget && (
              <ModeTrainGame
                targetMode={challenge.modeTarget}
                onSuccess={() => handleCorrect('¡Descubriste el sabor musical exacto!')}
                onMistake={(tip) => handleWrong(tip)}
              />
            )}
            </div>
          </div>
        )}
      </section>
    </main>
  );
};
