import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookMarked,
  CheckCircle2,
  HeartHandshake,
  ScrollText,
  Star,
  Volume2,
  Wind,
} from 'lucide-react';
import { AGE_STAGE_META, AGE_STAGE_ORDER, AgeStage, BibleReadLog, Profile } from '../types';
import {
  ADAM_EVE_FELLOWSHIP_MATCHES,
  ADAM_EVE_MIND_MAP,
  ADAM_EVE_NARRATIVE,
  ADAM_EVE_TEEN_REFLECTION,
  BABY_SENSORY_ITEMS,
  CREATION_ATTRIBUTE_MATCHES,
  CREATION_MIND_MAP,
  CREATION_NARRATIVE,
  CREATION_REFLECTION_QUESTIONS,
  MASTER_BIBLE_LESSONS_META,
  MasterLessonId,
  NOAH_MIND_MAP,
  NOAH_NARRATIVE,
  NOAH_TEEN_REFLECTION,
  NOAH_WORD_SEARCH_GRID,
  NOAH_WORD_SEARCH_WORDS,
} from '../lib/creationLessonsData';
import { BibleSceneSVG } from './BibleScenes';
import {
  AdamNameAnimalsGame,
  AttributesVerseTableGame,
  BabySensoryExplorer,
  BodyPartsCountGame,
  CreationCountGame,
  CreationWordSearchGame,
  DidGodCreateGame,
  LightShadowMatchGame,
  MindMapFillGame,
  MixedAnimalCountGame,
  NoahCharacterTraitsGame,
  NoahFoodMatchGame,
  NoahHabitatSortGame,
  NoahSinVsGoodGame,
  NoahTrueFalseGame,
  ReflectionQuizGame,
  StewardshipFiveWaysGame,
  ThreePieceAnimalPuzzle,
  VerseOrderBuilderGame,
  WhichDayClassifierGame,
  WordSearchGame,
} from './CreationMasterGames';
import { sfxGold, sfxTap } from '../lib/audio';
import { cancelSpeech, speakText } from '../lib/speech';
import { appendDiscovery, appendTodayActivity, incrementDailyMission, todayKey } from '../lib/storage';

interface MasterBibleLessonPlayerProps {
  lessonId: MasterLessonId;
  profile: Profile;
  onUpdateProfile: (updater: (p: Profile) => Profile) => void;
  onExit: () => void;
}

type StageMode = 'story' | 'verse' | 'games' | 'done';

const GEN1_1_WORDS = ['En', 'el', 'principio', 'creó', 'Dios', 'los', 'cielos', 'y', 'la', 'tierra.'];
const GEN1_27_WORDS = [
  'Y',
  'creó',
  'Dios',
  'al',
  'hombre',
  'a',
  'su',
  'imagen,',
  'varón',
  'y',
  'hembra',
  'los',
  'creó.',
];
const GEN2_7_WORDS = [
  'Dios',
  'formó',
  'al',
  'hombre',
  'del',
  'polvo',
  'de',
  'la',
  'tierra,',
  'y',
  'sopló',
  'aliento',
  'de',
  'vida.',
];
const GEN6_8_WORDS = [
  'Pero',
  'Noé',
  'halló',
  'gracia',
  'ante',
  'los',
  'ojos',
  'de',
  'Jehová.',
];

function getLevelNumber(stage: AgeStage): 1 | 2 | 3 | 4 {
  switch (stage) {
    case 'bebes':
    case 'inicial':
      return 1;
    case 'primaria_baja':
      return 2;
    case 'primaria_alta':
      return 3;
    case 'adolescentes':
      return 4;
  }
}

export const MasterBibleLessonPlayer: React.FC<MasterBibleLessonPlayerProps> = ({
  lessonId,
  profile,
  onUpdateProfile,
  onExit,
}) => {
  const meta = MASTER_BIBLE_LESSONS_META.find((m) => m.id === lessonId)!;
  const [ageStage, setAgeStage] = useState<AgeStage>(profile.ageStage || 'primaria_baja');
  const [mode, setMode] = useState<StageMode>('story');
  const [cardIdx, setCardIdx] = useState(0);
  const [gameIdx, setGameIdx] = useState(0);
  const [impulsiveErrors, setImpulsiveErrors] = useState(0);
  const [calmBanner, setCalmBanner] = useState(false);
  const [awarded, setAwarded] = useState(false);

  const isBabyMode = ageStage === 'bebes';

  const narrative = useMemo(() => {
    if (lessonId === 'creation_master') return CREATION_NARRATIVE[ageStage];
    if (lessonId === 'adam_eve_master') return ADAM_EVE_NARRATIVE[ageStage];
    return NOAH_NARRATIVE[ageStage];
  }, [lessonId, ageStage]);

  const gameCount = useMemo(() => {
    if (ageStage === 'bebes') return 0;
    if (lessonId === 'creation_master') {
      if (ageStage === 'inicial') return 3;
      if (ageStage === 'primaria_baja') return 4;
      if (ageStage === 'primaria_alta') return 4;
      return 3; // adolescentes
    }
    if (lessonId === 'adam_eve_master') {
      if (ageStage === 'inicial') return 2;
      if (ageStage === 'primaria_baja') return 2;
      return 3; // primaria_alta & adolescentes
    }
    // noah_master
    if (ageStage === 'inicial') return 2;
    return 3; // primaria_baja, primaria_alta & adolescentes
  }, [lessonId, ageStage]);

  const switchAge = (nextAge: AgeStage) => {
    cancelSpeech();
    sfxTap();
    setAgeStage(nextAge);
    setMode('story');
    setCardIdx(0);
    setGameIdx(0);
    setImpulsiveErrors(0);
    setCalmBanner(false);
  };

  useEffect(() => {
    if (ageStage === 'bebes') {
      if (mode === 'story') {
        speakText(`${meta.title}. Toca los dibujos para escuchar.`);
      }
      return () => cancelSpeech();
    }

    if (mode === 'story') {
      const card = narrative.cards[cardIdx];
      if (card) {
        const bgPrefix = cardIdx === 0 && ageStage === 'adolescentes' && narrative.background
          ? `${narrative.background} `
          : '';
        speakText(`${bgPrefix}${card.badge}. ${card.title}. ${card.text}`);
      }
    } else if (mode === 'verse') {
      const extra = narrative.prayer ? ` Oración: ${narrative.prayer}` : '';
      speakText(`Versículo clave en ${narrative.verseRef}: ${narrative.verseText}.${extra}`);
    }
    return () => {
      cancelSpeech();
    };
  }, [mode, cardIdx, ageStage, narrative, meta.title]);

  const handleMistake = (isImpulsive: boolean) => {
    if (isImpulsive) {
      setImpulsiveErrors((n) => n + 1);
      setCalmBanner(true);
      window.setTimeout(() => setCalmBanner(false), 3200);
    }
  };

  const finishLesson = () => {
    if (awarded) return;
    setAwarded(true);
    setMode('done');
    sfxGold();

    const unlockedCard = impulsiveErrors === 0;
    const today = todayKey();
    const levelNum = getLevelNumber(ageStage);
    const log: BibleReadLog = {
      date: today,
      storyId: meta.id,
      title: meta.title,
      level: levelNum,
      verse: `${narrative.verseText} (${narrative.verseRef})`,
    };

    onUpdateProfile((p) => {
      const fueled = incrementDailyMission(p);
      const act = appendTodayActivity(fueled, `Lección bíblica: ${meta.title}`);
      const prevKnowledge = fueled.unlockedKnowledgeIds || [];
      const nextKnowledge = unlockedCard
        ? Array.from(new Set([...prevKnowledge, meta.knowledgeCardId]))
        : prevKnowledge;
      return {
        ...fueled,
        ...act,
        // Strictly 1 single star per completed mission
        stars: fueled.stars + 1,
        bibleProgress: {
          ...(fueled.bibleProgress || {}),
          [meta.id]: Math.max(fueled.bibleProgress?.[meta.id] || 0, levelNum),
        },
        unlockedKnowledgeIds: nextKnowledge,
        bibleReadToday: log,
        bibleHistory: [...(fueled.bibleHistory || []).slice(-39), log],
        discoveryNodes: appendDiscovery(fueled, `Completó ${meta.title}`, 'discovery'),
      };
    });

    speakText(
      unlockedCard
        ? `¡Felicidades, ${profile.name}! Completaste ${meta.title} con calma y atención. Ganaste una estrella y desbloqueaste la tarjeta ${meta.knowledgeCardTitle} en tu Bitácora Galáctica.`
        : `¡Buen trabajo, ${profile.name}! Completaste ${meta.title} y ganaste una estrella. La próxima vez responde con más calma para desbloquear la tarjeta de tu Bitácora.`
    );
  };

  const advanceGame = () => {
    cancelSpeech();
    if (gameIdx + 1 < gameCount) {
      setGameIdx(gameIdx + 1);
    } else {
      finishLesson();
    }
  };

  const renderActiveGame = () => {
    const key = `${lessonId}-${ageStage}-${gameIdx}`;

    if (lessonId === 'creation_master') {
      if (ageStage === 'inicial') {
        if (gameIdx === 0)
          return <LightShadowMatchGame key={key} onComplete={advanceGame} onMistake={handleMistake} />;
        if (gameIdx === 1)
          return <CreationCountGame key={key} onComplete={advanceGame} onMistake={handleMistake} />;
        return <ThreePieceAnimalPuzzle key={key} onComplete={advanceGame} onMistake={handleMistake} />;
      }
      if (ageStage === 'primaria_baja') {
        if (gameIdx === 0)
          return <WhichDayClassifierGame key={key} onComplete={advanceGame} onMistake={handleMistake} />;
        if (gameIdx === 1)
          return <CreationWordSearchGame key={key} onComplete={advanceGame} onMistake={handleMistake} />;
        if (gameIdx === 2)
          return <MixedAnimalCountGame key={key} onComplete={advanceGame} onMistake={handleMistake} />;
        return <StewardshipFiveWaysGame key={key} onComplete={advanceGame} onMistake={handleMistake} />;
      }
      if (ageStage === 'primaria_alta') {
        if (gameIdx === 0)
          return (
            <MindMapFillGame
              key={key}
              title="Mapa Mental de Génesis 1"
              slots={CREATION_MIND_MAP}
              onComplete={advanceGame}
              onMistake={handleMistake}
            />
          );
        if (gameIdx === 1)
          return (
            <AttributesVerseTableGame
              key={key}
              title="Tabla de Atributos y Versículos"
              items={CREATION_ATTRIBUTE_MATCHES}
              onComplete={advanceGame}
              onMistake={handleMistake}
            />
          );
        if (gameIdx === 2)
          return (
            <VerseOrderBuilderGame
              key={key}
              verseRef="Génesis 1:1"
              words={GEN1_1_WORDS}
              onComplete={advanceGame}
              onMistake={handleMistake}
            />
          );
        return (
          <ReflectionQuizGame
            key={key}
            title="Reflexión Teológica"
            questions={CREATION_REFLECTION_QUESTIONS}
            onComplete={advanceGame}
            onMistake={handleMistake}
          />
        );
      }
      // adolescentes
      if (gameIdx === 0)
        return (
          <MindMapFillGame
            key={key}
            title="Mapa Teológico de Génesis 1"
            slots={CREATION_MIND_MAP}
            onComplete={advanceGame}
            onMistake={handleMistake}
          />
        );
      if (gameIdx === 1)
        return (
          <AttributesVerseTableGame
            key={key}
            title="Atributos Divinos en la Escritura"
            items={CREATION_ATTRIBUTE_MATCHES}
            onComplete={advanceGame}
            onMistake={handleMistake}
          />
        );
      return (
        <ReflectionQuizGame
          key={key}
          title="Reflexión Crítica y Aplicación"
          questions={CREATION_REFLECTION_QUESTIONS}
          onComplete={advanceGame}
          onMistake={handleMistake}
        />
      );
    }

    if (lessonId === 'adam_eve_master') {
      if (ageStage === 'inicial') {
        if (gameIdx === 0)
          return <BodyPartsCountGame key={key} onComplete={advanceGame} onMistake={handleMistake} />;
        return <DidGodCreateGame key={key} onComplete={advanceGame} onMistake={handleMistake} />;
      }
      if (ageStage === 'primaria_baja') {
        if (gameIdx === 0)
          return <AdamNameAnimalsGame key={key} onComplete={advanceGame} onMistake={handleMistake} />;
        return (
          <VerseOrderBuilderGame
            key={key}
            verseRef="Génesis 1:27"
            words={GEN1_27_WORDS}
            onComplete={advanceGame}
            onMistake={handleMistake}
          />
        );
      }
      if (ageStage === 'primaria_alta') {
        if (gameIdx === 0)
          return (
            <MindMapFillGame
              key={key}
              title="Mapa Mental: Adán y Eva"
              slots={ADAM_EVE_MIND_MAP}
              onComplete={advanceGame}
              onMistake={handleMistake}
            />
          );
        if (gameIdx === 1)
          return (
            <AttributesVerseTableGame
              key={key}
              title="Tabla de Versículos sobre Compañerismo"
              items={ADAM_EVE_FELLOWSHIP_MATCHES}
              onComplete={advanceGame}
              onMistake={handleMistake}
            />
          );
        return (
          <VerseOrderBuilderGame
            key={key}
            verseRef="Génesis 2:7"
            words={GEN2_7_WORDS}
            onComplete={advanceGame}
            onMistake={handleMistake}
          />
        );
      }
      // adolescentes
      if (gameIdx === 0)
        return (
          <MindMapFillGame
            key={key}
            title="Mapa de Identidad y Propósito"
            slots={ADAM_EVE_MIND_MAP}
            onComplete={advanceGame}
            onMistake={handleMistake}
          />
        );
      if (gameIdx === 1)
        return (
          <AttributesVerseTableGame
            key={key}
            title="Sabiduría Bíblica en Relaciones"
            items={ADAM_EVE_FELLOWSHIP_MATCHES}
            onComplete={advanceGame}
            onMistake={handleMistake}
          />
        );
      return (
        <ReflectionQuizGame
          key={key}
          title="Reflexión Crítica y Aplicación"
          questions={ADAM_EVE_TEEN_REFLECTION}
          onComplete={advanceGame}
          onMistake={handleMistake}
        />
      );
    }

    // noah_master — El Arca de Noé (Génesis 6–7)
    if (ageStage === 'inicial') {
      if (gameIdx === 0)
        return <NoahHabitatSortGame key={key} onComplete={advanceGame} onMistake={handleMistake} />;
      return <NoahFoodMatchGame key={key} onComplete={advanceGame} onMistake={handleMistake} />;
    }
    if (ageStage === 'primaria_baja') {
      if (gameIdx === 0)
        return (
          <WordSearchGame
            key={key}
            title="Sopa de Letras del Arca de Noé"
            grid={NOAH_WORD_SEARCH_GRID}
            words={NOAH_WORD_SEARCH_WORDS}
            accentNote="Consejo: toca la primera letra y luego la última letra (NOÉ aparece sin tilde como NOE)."
            onComplete={advanceGame}
            onMistake={handleMistake}
          />
        );
      if (gameIdx === 1)
        return <NoahSinVsGoodGame key={key} onComplete={advanceGame} onMistake={handleMistake} />;
      return <NoahCharacterTraitsGame key={key} onComplete={advanceGame} onMistake={handleMistake} />;
    }
    if (ageStage === 'primaria_alta') {
      if (gameIdx === 0)
        return (
          <MindMapFillGame
            key={key}
            title="Mapa Mental: El Arca de Noé"
            slots={NOAH_MIND_MAP}
            onComplete={advanceGame}
            onMistake={handleMistake}
          />
        );
      if (gameIdx === 1)
        return <NoahTrueFalseGame key={key} onComplete={advanceGame} onMistake={handleMistake} />;
      return (
        <VerseOrderBuilderGame
          key={key}
          verseRef="Génesis 6:8"
          words={GEN6_8_WORDS}
          onComplete={advanceGame}
          onMistake={handleMistake}
        />
      );
    }
    // adolescentes
    if (gameIdx === 0)
      return (
        <MindMapFillGame
          key={key}
          title="Mapa Teológico: Justicia y Gracia"
          slots={NOAH_MIND_MAP}
          onComplete={advanceGame}
          onMistake={handleMistake}
        />
      );
    if (gameIdx === 1)
      return <NoahTrueFalseGame key={key} onComplete={advanceGame} onMistake={handleMistake} />;
    return (
      <ReflectionQuizGame
        key={key}
        title="Reflexión Crítica y Aplicación"
        questions={NOAH_TEEN_REFLECTION}
        onComplete={advanceGame}
        onMistake={handleMistake}
      />
    );
  };

  const currentCard = narrative.cards[cardIdx];

  return (
    <main className="relative z-10 mx-auto max-w-3xl px-4 pt-4 pb-24 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            cancelSpeech();
            onExit();
          }}
          className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" /> Palabra Viva
        </button>
        <span className="text-xs font-bold text-amber-300">{meta.scriptureRange}</span>
      </div>

      {/* 5-stage age selector */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-[#081430]/85 border border-sky-300/25 w-fit">
        {AGE_STAGE_ORDER.map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => switchAge(st)}
            className={`min-h-[40px] px-3 rounded-xl text-xs font-bold transition ${
              ageStage === st
                ? 'bg-amber-400/25 border border-amber-300 text-amber-100'
                : 'border border-transparent text-slate-300 hover:text-white'
            }`}
          >
            {AGE_STAGE_META[st].shortLabel}
          </button>
        ))}
      </div>

      {/* Section progress bar (hidden for Bebés sensory mode to stay 100% uncluttered) */}
      {!isBabyMode && (
        <div className="grid grid-cols-4 gap-1.5">
          {(['story', 'verse', 'games', 'done'] as const).map((step, i) => {
            const labels = ['Historia', 'Versículo', 'Retos', 'Logro'];
            const currentStepIdx = ['story', 'verse', 'games', 'done'].indexOf(mode);
            return (
              <div key={step} className="space-y-1">
                <div
                  className={`h-1.5 rounded-full transition-colors ${
                    i <= currentStepIdx ? 'bg-amber-300' : 'bg-slate-800'
                  }`}
                />
                <div className="text-[10px] text-center text-slate-300 truncate">{labels[i]}</div>
              </div>
            );
          })}
        </div>
      )}

      {calmBanner && (
        <div className="rounded-2xl border border-cyan-300/50 bg-cyan-500/15 px-4 py-3 text-sm text-cyan-100 flex items-center gap-2">
          <Wind className="w-5 h-5 text-cyan-300 shrink-0" />
          <span>Respira profundo, comandante. Lee con atención antes de responder.</span>
        </div>
      )}

      <section className="rounded-3xl holo-panel-gold holo-brackets-gold p-5 sm:p-6 space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-white">{meta.title}</h1>
            <p className="text-xs text-amber-200/90 mt-0.5">{narrative.subtitle}</p>
          </div>
          {mode !== 'done' && (
            <button
              type="button"
              onClick={() => {
                if (isBabyMode) {
                  speakText(`${meta.title}. ${narrative.verseText}`);
                } else if (mode === 'story' && currentCard) {
                  speakText(`${currentCard.badge}. ${currentCard.title}. ${currentCard.text}`);
                } else {
                  speakText(`${narrative.verseRef}. ${narrative.verseText}`);
                }
              }}
              aria-label="Escuchar"
              className="min-h-[44px] min-w-[44px] rounded-xl border border-amber-300/35 bg-[#07102a] text-cyan-300 flex items-center justify-center shrink-0 hover:border-cyan-300 transition"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* BEBÉS (0–2 años): 100% VISUAL & SENSORIAL */}
        {isBabyMode && mode !== 'done' && (
          <div className="space-y-5">
            <BibleSceneSVG scene={meta.scene} />
            <BabySensoryExplorer
              items={BABY_SENSORY_ITEMS[lessonId]}
              onFinish={finishLesson}
            />
          </div>
        )}

        {/* STORY MODE (3–5, 6–8, 9–12, 13+) */}
        {!isBabyMode && mode === 'story' && currentCard && (
          <div className="space-y-4">
            <BibleSceneSVG scene={meta.scene} />

            {/* Theological background card for Adolescents on first slide */}
            {ageStage === 'adolescentes' && cardIdx === 0 && narrative.background && (
              <div className="holo-well rounded-2xl border border-cyan-300/40 bg-cyan-500/8 p-4 space-y-1.5">
                <div className="text-xs font-bold text-cyan-300 inline-flex items-center gap-1.5 uppercase tracking-wide">
                  <BookMarked className="w-4 h-4" /> Contexto bíblico e histórico
                </div>
                <p className="text-sm text-slate-100 leading-relaxed">{narrative.background}</p>
              </div>
            )}

            <div
              className="holo-well rounded-2xl border p-5 space-y-2"
              style={{ borderColor: `${currentCard.accent}66` }}
            >
              <div className="text-xs font-bold" style={{ color: currentCard.accent }}>
                {currentCard.badge} · ({cardIdx + 1} de {narrative.cards.length})
              </div>
              <h2 className="font-display text-xl font-bold text-white">{currentCard.title}</h2>
              <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                {currentCard.text}
              </p>
            </div>
            <div className="flex items-center justify-between gap-3">
              {cardIdx > 0 ? (
                <button
                  type="button"
                  onClick={() => {
                    cancelSpeech();
                    sfxTap();
                    setCardIdx(cardIdx - 1);
                  }}
                  className="min-h-[48px] px-4 rounded-2xl holo-card-btn text-slate-200 text-sm font-semibold inline-flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" /> Anterior
                </button>
              ) : (
                <div />
              )}
              <button
                type="button"
                onClick={() => {
                  cancelSpeech();
                  sfxTap();
                  if (cardIdx + 1 < narrative.cards.length) setCardIdx(cardIdx + 1);
                  else setMode('verse');
                }}
                className="min-h-[50px] px-6 rounded-2xl holo-btn-gold font-display font-bold text-sm sm:text-base inline-flex items-center gap-2"
              >
                {cardIdx + 1 < narrative.cards.length ? 'Siguiente' : 'Ver versículo y oración'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* VERSE & PRAYER MODE */}
        {!isBabyMode && mode === 'verse' && (
          <div className="space-y-4">
            <div className="holo-well rounded-2xl border border-cyan-300/35 p-6 text-center space-y-3">
              <ScrollText className="w-8 h-8 text-amber-300 mx-auto" />
              <div className="text-xs font-bold text-cyan-200 uppercase tracking-wide">
                Versículo para memorizar
              </div>
              <blockquote className="font-display text-lg sm:text-2xl font-bold text-white leading-snug">
                “{narrative.verseText}”
              </blockquote>
              <div className="text-sm font-semibold text-amber-300">{narrative.verseRef}</div>
            </div>

            {narrative.prayer && (
              <div className="holo-well rounded-2xl border border-emerald-300/35 p-4 space-y-1.5">
                <div className="text-xs font-bold text-emerald-300 inline-flex items-center gap-1.5">
                  <HeartHandshake className="w-4 h-4" /> Oración guiada de gratitud
                </div>
                <p className="text-sm text-slate-100 leading-relaxed">“{narrative.prayer}”</p>
              </div>
            )}

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  cancelSpeech();
                  sfxTap();
                  setMode('story');
                }}
                className="min-h-[48px] px-4 rounded-2xl holo-card-btn text-slate-200 text-sm font-semibold inline-flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" /> Historia
              </button>
              <button
                type="button"
                onClick={() => {
                  cancelSpeech();
                  sfxTap();
                  setGameIdx(0);
                  setMode('games');
                }}
                className="min-h-[50px] px-6 rounded-2xl holo-btn-emerald font-display font-bold text-sm sm:text-base inline-flex items-center gap-2"
              >
                Ir a los retos ({gameCount})
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* INTERACTIVE GAMES MODE */}
        {!isBabyMode && mode === 'games' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-300 border-b border-white/10 pb-2">
              <span>Reto interactivo {gameIdx + 1} de {gameCount}</span>
              <span className={impulsiveErrors === 0 ? 'text-emerald-300' : 'text-amber-300'}>
                {impulsiveErrors === 0 ? 'Atención plena' : `Pausas de calma: ${impulsiveErrors}`}
              </span>
            </div>
            {renderActiveGame()}
          </div>
        )}

        {/* COMPLETION SCREEN */}
        {mode === 'done' && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-emerald-400/50 bg-emerald-500/12 p-5 text-center space-y-2.5">
              <CheckCircle2 className="w-10 h-10 text-emerald-300 mx-auto" />
              <div className="font-display text-xl font-bold text-white">
                {isBabyMode ? '¡Muy bien, explorador!' : '¡Lección completada!'}
              </div>
              <div className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-300">
                <Star className="w-4 h-4 fill-amber-300" /> +1 estrella de esfuerzo
              </div>
              <p className="text-xs text-slate-200 max-w-md mx-auto">
                “{narrative.verseText}” — {narrative.verseRef}
              </p>
            </div>

            {!isBabyMode && (
              <div className="holo-well rounded-2xl border border-cyan-300/35 p-4 flex items-start gap-3">
                <Award className="w-6 h-6 text-amber-300 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="text-sm font-bold text-white">
                    {impulsiveErrors === 0
                      ? `¡Tarjeta desbloqueada en Bitácora: ${meta.knowledgeCardTitle}!`
                      : 'Tarjeta de Bitácora pendiente'}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {impulsiveErrors === 0
                      ? `Respondiste con calma y atención. También ya puedes enseñarle ${meta.teachVerseRef} a tu mascota en el Santuario.`
                      : `Esta vez registraste ${impulsiveErrors} respuesta(s) rápida(s). Repásala con calma para desbloquear “${meta.knowledgeCardTitle}” en la Bitácora Galáctica.`}
                  </p>
                </div>
              </div>
            )}

            <div className="holo-well rounded-2xl border border-amber-300/35 p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-sm font-bold text-amber-300">
                <HeartHandshake className="w-5 h-5" /> Reto Práctico en Familia
              </div>
              <p className="text-sm text-white leading-relaxed">{meta.dailyChallenge}</p>
            </div>

            <button
              type="button"
              onClick={() => {
                cancelSpeech();
                onExit();
              }}
              className="w-full min-h-[50px] rounded-2xl holo-btn-emerald font-display font-bold text-sm"
            >
              Volver a Palabra Viva
            </button>
          </div>
        )}
      </section>
    </main>
  );
};
