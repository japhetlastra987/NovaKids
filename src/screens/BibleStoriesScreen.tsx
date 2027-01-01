import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  Play,
  ScrollText,
  Star,
  Volume2,
} from 'lucide-react';
import { AgeStage, BibleReadLog, Profile } from '../types';
import { BIBLE_STORIES, BibleStoryDef } from '../lib/bibleContent';
import { BibleSceneSVG } from '../components/BibleScenes';
import {
  ADAM_EVE_NARRATIVE,
  CREATION_NARRATIVE,
  MASTER_BIBLE_LESSONS_META,
  MasterLessonId,
  NOAH_NARRATIVE,
} from '../lib/creationLessonsData';
import { MasterBibleLessonPlayer } from '../components/MasterBibleLessonPlayer';
import { ImmersiveSlide, ImmersiveStoryOverlay } from '../components/ImmersiveStoryOverlay';
import { EarthMissionPanel } from '../components/EarthMissionPanel';
import {
  BIBLE_GALAXY_PLANETS,
  BiblePlanetDef,
  BibleTerritoryDef,
  TerritoryStoryRef,
} from '../lib/cadetAndMissions';
import { sfxGold, sfxOk, sfxSoftHint, sfxTap } from '../lib/audio';
import { cancelSpeech, speakText } from '../lib/speech';
import { appendDiscovery, appendTodayActivity, incrementDailyMission, todayKey } from '../lib/storage';

interface BibleStoriesScreenProps {
  profile: Profile;
  onUpdateProfile: (updater: (p: Profile) => Profile) => void;
  onBack: () => void;
}

type ReaderStage = 'scene1' | 'scene2' | 'scene3' | 'verse' | 'quiz' | 'done';

export const BibleStoriesScreen: React.FC<BibleStoriesScreenProps> = ({
  profile,
  onUpdateProfile,
  onBack,
}) => {
  const ageStage: AgeStage = profile.ageStage || 'primaria_baja';
  const [selectedPlanet, setSelectedPlanet] = useState<BiblePlanetDef | null>(null);
  const [selectedTerritory, setSelectedTerritory] = useState<BibleTerritoryDef | null>(null);
  const [immersiveRef, setImmersiveRef] = useState<TerritoryStoryRef | null>(null);
  const [selectedStory, setSelectedStory] = useState<BibleStoryDef | null>(null);
  const [activeMaster, setActiveMaster] = useState<MasterLessonId | null>(null);
  const [stage, setStage] = useState<ReaderStage>('scene1');
  const [qIdx, setQIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [awarded, setAwarded] = useState(false);

  const progressMap = profile.bibleProgress || {};

  const getImmersiveSlides = (ref: TerritoryStoryRef): {
    scene: BibleTerritoryDef['scene'];
    slides: ImmersiveSlide[];
  } => {
    if (ref.kind === 'master') {
      const mId = ref.id as MasterLessonId;
      const narr =
        mId === 'creation_master'
          ? CREATION_NARRATIVE[ageStage]
          : mId === 'adam_eve_master'
            ? ADAM_EVE_NARRATIVE[ageStage]
            : NOAH_NARRATIVE[ageStage];
      const meta = MASTER_BIBLE_LESSONS_META.find((m) => m.id === mId)!;
      const slides: ImmersiveSlide[] = narr.cards.map((c) => ({
        badge: c.badge,
        title: c.title,
        text: c.text,
      }));
      return { scene: meta.scene, slides };
    }
    const story = BIBLE_STORIES.find((s) => s.id === ref.id);
    if (!story) {
      return {
        scene: 'creation',
        slides: [{ badge: 'Historia', title: ref.title, text: ref.reference }],
      };
    }
    const activeScenes = story.ageScenes?.[ageStage] || story.scenes;
    return {
      scene: story.scene,
      slides: activeScenes.map((sc) => ({
        badge: sc.stage,
        title: sc.title,
        text: sc.text,
      })),
    };
  };

  const launchStoryWithNarration = (ref: TerritoryStoryRef) => {
    cancelSpeech();
    sfxTap();
    setImmersiveRef(ref);
  };

  const proceedFromNarration = (ref: TerritoryStoryRef) => {
    setImmersiveRef(null);
    if (ref.kind === 'master') {
      setActiveMaster(ref.id as MasterLessonId);
      return;
    }
    const story = BIBLE_STORIES.find((s) => s.id === ref.id);
    if (!story) return;
    setSelectedStory(story);
    setStage('verse');
    setQIdx(0);
    setSelectedOpt(null);
    setFeedback(null);
    setAwarded(false);
  };

  // Optional warm narration for regular story verse/quiz stages
  useEffect(() => {
    if (!selectedStory) return;
    const activeScenes = selectedStory.ageScenes?.[ageStage] || selectedStory.scenes;
    const activeVerse = selectedStory.ageVerses?.[ageStage] || {
      verse: selectedStory.shortVerse,
      ref: selectedStory.verseRef,
    };
    if (stage === 'scene1') {
      speakText(`${selectedStory.title}. ${activeScenes[0].title}. ${activeScenes[0].text}`);
    } else if (stage === 'scene2') {
      speakText(`${activeScenes[1].title}. ${activeScenes[1].text}`);
    } else if (stage === 'scene3') {
      speakText(`${activeScenes[2].title}. ${activeScenes[2].text}`);
    } else if (stage === 'verse') {
      speakText(`Versículo para memorizar, en ${activeVerse.ref}: ${activeVerse.verse}`);
    } else if (stage === 'quiz') {
      const q = selectedStory.discernmentQuestions[qIdx];
      if (q) speakText(q.question);
    }
    return () => {
      cancelSpeech();
    };
  }, [ageStage, selectedStory, stage, qIdx]);

  const finishStory = () => {
    if (!selectedStory || awarded) return;
    setAwarded(true);
    setStage('done');
    sfxGold();
    const today = todayKey();
    const log: BibleReadLog = {
      date: today,
      storyId: selectedStory.id,
      title: selectedStory.title,
      level: 3,
      verse: `${selectedStory.shortVerse} (${selectedStory.verseRef})`,
    };
    onUpdateProfile((p) => {
      const fueled = incrementDailyMission(p);
      const act = appendTodayActivity(fueled, `Historia bíblica: ${selectedStory.title}`);
      return {
        ...fueled,
        ...act,
        stars: fueled.stars + 1,
        bibleProgress: {
          ...(fueled.bibleProgress || {}),
          [selectedStory.id]: Math.max(fueled.bibleProgress?.[selectedStory.id] || 0, 1),
        },
        bibleReadToday: log,
        bibleHistory: [...(fueled.bibleHistory || []).slice(-39), log],
        discoveryNodes: appendDiscovery(fueled, `Leyó ${selectedStory.title}`, 'discovery'),
      };
    });
    speakText(
      `¡Excelente, ${profile.name}! Completaste ${selectedStory.title} y ganaste una estrella de esfuerzo. Ahora completa tu Misión en la Tierra en familia.`
    );
  };

  /* ==================== NIVEL 4A: NARRACIÓN INMERSIVA ==================== */
  if (immersiveRef) {
    const { scene, slides } = getImmersiveSlides(immersiveRef);
    return (
      <ImmersiveStoryOverlay
        title={immersiveRef.title}
        reference={immersiveRef.reference}
        scene={scene}
        ambientTheme={immersiveRef.ambientTheme}
        lightFlashOnIndex={immersiveRef.lightFlashOnIndex}
        ageStage={ageStage}
        slides={slides}
        onFinishToLesson={() => proceedFromNarration(immersiveRef)}
        onClose={() => setImmersiveRef(null)}
      />
    );
  }

  /* ==================== NIVEL 4B: LECCIÓN MAESTRA ==================== */
  if (activeMaster) {
    return (
      <MasterBibleLessonPlayer
        lessonId={activeMaster}
        profile={profile}
        onUpdateProfile={onUpdateProfile}
        onExit={() => setActiveMaster(null)}
      />
    );
  }

  /* ==================== NIVEL 4C: LECTURA Y MISIONES ==================== */
  if (selectedStory) {
    const activeScenes = selectedStory.ageScenes?.[ageStage] || selectedStory.scenes;
    const activeVerse = selectedStory.ageVerses?.[ageStage] || {
      verse: selectedStory.shortVerse,
      ref: selectedStory.verseRef,
    };
    const activePrayer = selectedStory.prayerByAge?.[ageStage];
    const sceneIdx: 0 | 1 | 2 | -1 =
      stage === 'scene1' ? 0 : stage === 'scene2' ? 1 : stage === 'scene3' ? 2 : -1;
    const currentScene = sceneIdx === -1 ? null : activeScenes[sceneIdx];
    const stepOrder: ReaderStage[] = ['scene1', 'scene2', 'scene3', 'verse', 'quiz', 'done'];
    const stepNumber = stepOrder.indexOf(stage) + 1;
    const currentQ = selectedStory.discernmentQuestions[qIdx];

    const goNextScene = () => {
      cancelSpeech();
      sfxTap();
      if (stage === 'scene1') setStage('scene2');
      else if (stage === 'scene2') setStage('scene3');
      else if (stage === 'scene3') setStage('verse');
      else if (stage === 'verse') {
        setQIdx(0);
        setSelectedOpt(null);
        setFeedback(null);
        setStage('quiz');
      }
    };

    const goPrevScene = () => {
      cancelSpeech();
      sfxTap();
      if (stage === 'scene2') setStage('scene1');
      else if (stage === 'scene3') setStage('scene2');
      else if (stage === 'verse') setStage('scene3');
      else if (stage === 'quiz') setStage('verse');
    };

    const handleAnswer = (opt: string) => {
      if (!currentQ) return;
      cancelSpeech();
      setSelectedOpt(opt);
      if (opt === currentQ.answer) {
        sfxOk();
        setFeedback({ ok: true, text: currentQ.explanation });
      } else {
        sfxSoftHint();
        setFeedback({
          ok: false,
          text: 'Piénsalo con calma y recuerda lo que enseñó la historia. Puedes intentarlo otra vez.',
        });
      }
    };

    const handleNextQuestion = () => {
      cancelSpeech();
      sfxTap();
      if (qIdx + 1 < selectedStory.discernmentQuestions.length) {
        setQIdx(qIdx + 1);
        setSelectedOpt(null);
        setFeedback(null);
      } else {
        finishStory();
      }
    };

    return (
      <main className="relative z-10 mx-auto max-w-3xl px-4 pt-4 pb-24 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              cancelSpeech();
              setSelectedStory(null);
            }}
            className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" /> Volver al territorio
          </button>
          <span className="text-xs font-semibold text-amber-300 tabular-nums">
            Paso {Math.min(stepNumber, 5)} de 5
          </span>
        </div>

        <div className="grid grid-cols-5 gap-1.5">
          {['Escena 1', 'Escena 2', 'Escena 3', 'Versículo', 'Discernir'].map((lbl, idx) => (
            <div key={lbl} className="space-y-1">
              <div
                className={`h-1.5 rounded-full transition-colors ${
                  idx < stepNumber ? 'bg-amber-300' : 'bg-slate-800'
                }`}
              />
              <div className="text-[10px] text-center text-slate-400 truncate">{lbl}</div>
            </div>
          ))}
        </div>

        <section className="rounded-3xl holo-panel-gold holo-brackets-gold p-5 sm:p-6 space-y-5">
          <BibleSceneSVG scene={selectedStory.scene} />

          <div className="flex items-start justify-between gap-3">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
              {selectedStory.title} — {selectedStory.verseRef}
            </h1>
            {stage !== 'done' && (
              <button
                type="button"
                onClick={() => {
                  const text = currentScene
                    ? `${currentScene.title}. ${currentScene.text}`
                    : stage === 'verse'
                      ? `${activeVerse.verse}. ${activeVerse.ref}${activePrayer ? `. Oración: ${activePrayer}` : ''}`
                      : currentQ?.question || '';
                  speakText(text);
                }}
                aria-label="Escuchar de nuevo"
                className="min-h-[44px] min-w-[44px] rounded-xl border border-amber-300/35 bg-[#07102a] text-cyan-300 flex items-center justify-center shrink-0 hover:border-cyan-300 transition"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            )}
          </div>

          {currentScene && (
            <div className="space-y-4">
              <div className="holo-well rounded-2xl border border-amber-300/25 p-5 space-y-2">
                <div className="text-xs font-bold text-amber-300">{currentScene.stage}</div>
                <h2 className="font-display text-xl font-bold text-white">{currentScene.title}</h2>
                <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                  {currentScene.text}
                </p>
              </div>
              <div className="flex items-center justify-between gap-3">
                {stage !== 'scene1' ? (
                  <button
                    type="button"
                    onClick={goPrevScene}
                    className="min-h-[48px] px-4 rounded-2xl holo-card-btn text-slate-200 text-sm font-semibold inline-flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-4 h-4" /> Anterior
                  </button>
                ) : (
                  <div />
                )}
                <button
                  type="button"
                  onClick={goNextScene}
                  className="min-h-[50px] px-6 rounded-2xl holo-btn-gold font-display font-bold text-sm sm:text-base inline-flex items-center gap-2"
                >
                  {stage === 'scene3' ? 'Ver versículo' : 'Siguiente escena'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {stage === 'verse' && (
            <div className="space-y-4">
              <div className="holo-well rounded-2xl border border-cyan-300/35 p-6 text-center space-y-3">
                <ScrollText className="w-8 h-8 text-amber-300 mx-auto" />
                <div className="text-xs font-bold text-cyan-200 uppercase tracking-wide">
                  Versículo para memorizar
                </div>
                <blockquote className="font-display text-lg sm:text-2xl font-bold text-white leading-snug">
                  “{activeVerse.verse}”
                </blockquote>
                <div className="text-sm font-semibold text-amber-300">
                  {activeVerse.ref}
                </div>
                {activePrayer && (
                  <div className="mt-3 pt-3 border-t border-white/10 text-xs sm:text-sm text-cyan-100 leading-relaxed max-w-lg mx-auto">
                    <span className="font-bold uppercase tracking-wider text-amber-200 block text-[10px] mb-1">
                      Oración guiada
                    </span>
                    {activePrayer}
                  </div>
                )}
              </div>
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={goPrevScene}
                  className="min-h-[48px] px-4 rounded-2xl holo-card-btn text-slate-200 text-sm font-semibold inline-flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" /> Ver escenas
                </button>
                <button
                  type="button"
                  onClick={goNextScene}
                  className="min-h-[50px] px-6 rounded-2xl holo-btn-emerald font-display font-bold text-sm sm:text-base inline-flex items-center gap-2"
                >
                  Ir a las 3 preguntas
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {stage === 'quiz' && currentQ && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-semibold text-cyan-200">
                <span className="inline-flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4 text-cyan-300" />
                  Comprensión y discernimiento
                </span>
                <span className="tabular-nums">
                  Pregunta {qIdx + 1} de {selectedStory.discernmentQuestions.length}
                </span>
              </div>
              <p className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
                {currentQ.question}
              </p>
              <div className="space-y-2.5">
                {currentQ.options.map((opt) => {
                  const isPicked = selectedOpt === opt;
                  const isRight = opt === currentQ.answer;
                  const showOk = feedback?.ok && isRight;
                  const showWrong = feedback && !feedback.ok && isPicked;
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={Boolean(feedback?.ok)}
                      onClick={() => handleAnswer(opt)}
                      className={`w-full min-h-[52px] px-4 py-3 rounded-2xl border text-left text-sm leading-snug transition ${
                        showOk
                          ? 'border-emerald-400 bg-emerald-500/20 text-emerald-100 font-semibold'
                          : showWrong
                            ? 'border-rose-400/70 bg-rose-500/15 text-rose-100'
                            : 'border-slate-700 bg-[#081128] text-slate-100 hover:border-cyan-300/70'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {feedback && (
                <div
                  className={`rounded-2xl border px-4 py-3 text-sm ${
                    feedback.ok
                      ? 'border-emerald-400/45 bg-emerald-500/12 text-emerald-100'
                      : 'border-amber-400/45 bg-amber-500/12 text-amber-100'
                  }`}
                >
                  {feedback.text}
                </div>
              )}
              {feedback?.ok && (
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="w-full min-h-[52px] rounded-2xl holo-btn-cyan font-display font-bold text-base inline-flex items-center justify-center gap-2"
                >
                  {qIdx + 1 < selectedStory.discernmentQuestions.length
                    ? 'Siguiente pregunta'
                    : 'Ver Misión en la Tierra'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          )}

          {stage === 'done' && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-emerald-400/50 bg-emerald-500/10 p-5 text-center space-y-2">
                <CheckCircle2 className="w-9 h-9 text-emerald-300 mx-auto" />
                <div className="font-display text-xl font-bold text-white">
                  ¡Historia completada!
                </div>
                <div className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-300">
                  <Star className="w-4 h-4 fill-amber-300" />
                  +1 estrella de esfuerzo
                </div>
                <p className="text-xs text-slate-200 max-w-md mx-auto">
                  “{activeVerse.verse}” — {activeVerse.ref}
                </p>
              </div>

              <EarthMissionPanel
                storyId={selectedStory.id}
                profile={profile}
                onUpdateProfile={onUpdateProfile}
              />

              <button
                type="button"
                onClick={() => {
                  cancelSpeech();
                  setSelectedStory(null);
                }}
                className="w-full min-h-[50px] rounded-2xl holo-btn-emerald font-display font-bold text-sm"
              >
                Volver al territorio
              </button>
            </div>
          )}
        </section>
      </main>
    );
  }

  /* ==================== NIVEL 3: TERRITORIO -> HISTORIAS ==================== */
  if (selectedPlanet && selectedTerritory) {
    return (
      <main className="relative z-10 mx-auto max-w-5xl px-4 pt-4 pb-24 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              sfxTap();
              setSelectedTerritory(null);
            }}
            className="min-h-[44px] px-3.5 rounded-full holo-pill inline-flex items-center gap-1.5 text-sm font-medium text-cyan-100 hover:border-cyan-300 transition"
          >
            <ArrowLeft className="w-4 h-4 text-cyan-300" /> {selectedPlanet.name}
          </button>

          <div className="text-xs text-slate-300 inline-flex items-center gap-1">
            <span>Galaxia Palabra Viva</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span>{selectedPlanet.name}</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-amber-300 font-semibold">{selectedTerritory.name}</span>
          </div>
        </div>

        <header className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            {selectedTerritory.name}
          </h1>
          <p className="text-sm text-slate-300">{selectedTerritory.subtitle}</p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {selectedTerritory.stories.map((st) => {
            const done = (progressMap[st.id] || 0) > 0;
            const scene = getImmersiveSlides(st).scene;
            return (
              <div
                key={st.id}
                className="rounded-3xl holo-panel-gold p-4 sm:p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <BibleSceneSVG scene={scene} />
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-[11px] font-bold text-amber-200 tracking-wide">
                        {st.reference}
                      </div>
                      <h2 className="font-display text-xl font-bold text-white leading-snug">
                        {st.title}
                      </h2>
                    </div>
                    {done && (
                      <Star className="w-5 h-5 fill-amber-300 text-amber-300 shrink-0 mt-1" />
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => launchStoryWithNarration(st)}
                    className="flex-1 min-h-[48px] px-4 rounded-2xl holo-btn-gold font-display font-bold text-sm inline-flex items-center justify-center gap-2"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    Escuchar Narración y Jugar
                  </button>
                </div>
              </div>
            );
          })}
        </section>
      </main>
    );
  }

  /* ==================== NIVEL 2B: PLANETA -> TERRITORIOS ==================== */
  if (selectedPlanet) {
    return (
      <main className="relative z-10 mx-auto max-w-5xl px-4 pt-4 pb-24 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              sfxTap();
              setSelectedPlanet(null);
            }}
            className="min-h-[44px] px-3.5 rounded-full holo-pill inline-flex items-center gap-1.5 text-sm font-medium text-cyan-100 hover:border-cyan-300 transition"
          >
            <ArrowLeft className="w-4 h-4 text-cyan-300" /> Planetas
          </button>

          <div className="text-xs text-slate-300 inline-flex items-center gap-1">
            <span>Galaxia Palabra Viva</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-amber-300 font-semibold">{selectedPlanet.name}</span>
          </div>
        </div>

        <header className="space-y-1">
          <div className="text-xs font-bold uppercase tracking-wider" style={{ color: selectedPlanet.accent }}>
            {selectedPlanet.verse}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            {selectedPlanet.name}
          </h1>
          <p className="text-sm text-slate-300">{selectedPlanet.subtitle}</p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {selectedPlanet.territories.map((t) => {
            const doneCount = t.stories.filter((s) => (progressMap[s.id] || 0) > 0).length;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  sfxTap();
                  setSelectedTerritory(t);
                  speakText(`Aterrizamos en ${t.name}. ${t.subtitle}`);
                }}
                className="group rounded-3xl holo-panel p-4 sm:p-5 text-left flex flex-col justify-between gap-4 hover:border-amber-300/60 transition"
              >
                <div className="space-y-3">
                  <BibleSceneSVG scene={t.scene} />
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: t.accent }}>
                      Territorio · {t.stories.length} {t.stories.length === 1 ? 'historia' : 'historias'}
                    </div>
                    <h2 className="font-display text-xl font-bold text-white mt-0.5">{t.name}</h2>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1">{t.subtitle}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs font-semibold">
                  <span className="text-amber-200 tabular-nums">
                    {doneCount}/{t.stories.length} completadas
                  </span>
                  <span className="inline-flex items-center gap-1 text-cyan-200 group-hover:translate-x-0.5 transition">
                    Entrar al territorio <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </button>
            );
          })}
        </section>
      </main>
    );
  }

  /* ==================== NIVEL 2A: GALAXIA PALABRA VIVA -> PLANETAS ORBITANDO ==================== */
  return (
    <main className="relative z-10 mx-auto max-w-5xl px-4 pt-4 pb-24 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            cancelSpeech();
            sfxTap();
            onBack();
          }}
          className="min-h-[44px] px-3.5 rounded-full holo-pill inline-flex items-center gap-1.5 text-sm font-medium text-cyan-100 hover:border-cyan-300 transition"
        >
          <ArrowLeft className="w-4 h-4 text-cyan-300" /> Galaxias
        </button>
        <span className="text-xs font-semibold text-amber-300 inline-flex items-center gap-1.5">
          <BookOpen className="w-4 h-4" /> Galaxia Palabra Viva
        </span>
      </div>

      <header className="space-y-1">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
          Elige un Planeta Bíblico
        </h1>
        <p className="text-sm text-slate-300">
          Aterriza en un planeta, explora sus territorios, vive la narración inmersiva y cumple tu Misión en la Tierra.
        </p>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {BIBLE_GALAXY_PLANETS.map((planet) => {
          const allStories = planet.territories.flatMap((t) => t.stories);
          const doneCount = allStories.filter((s) => (progressMap[s.id] || 0) > 0).length;
          return (
            <button
              key={planet.id}
              type="button"
              onClick={() => {
                sfxTap();
                setSelectedPlanet(planet);
                speakText(`${planet.name}. ${planet.subtitle}`);
              }}
              className="group rounded-3xl holo-panel-gold p-5 text-left flex items-center gap-4 hover:border-amber-300/75 transition hover:-translate-y-0.5"
            >
              {/* Orbiting Planet Graphic */}
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0 flex items-center justify-center">
                <img
                  src={
                    planet.id === 'genesis'
                      ? '/assets/planets/planet_creation.png'
                      : planet.id === 'patriarcas'
                      ? '/assets/planets/planet_patriarchs.png'
                      : planet.id === 'exodo'
                      ? '/assets/planets/planet_exodus.png'
                      : '/assets/planets/planet_wisdom.png'
                  }
                  alt={planet.name}
                  referrerPolicy="no-referrer"
                  className="w-24 h-24 sm:w-28 sm:h-28 object-contain drop-shadow-[0_8px_18px_rgba(2,6,23,0.55)] transition-transform group-hover:scale-105 anim-float select-none pointer-events-none"
                />
              </div>

              <div className="min-w-0 flex-1 space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: planet.accent }}>
                  {planet.verse} · {planet.territories.length}{' '}
                  {planet.territories.length === 1 ? 'territorio' : 'territorios'}
                </div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-white leading-tight">
                  {planet.name}
                </h2>
                <p className="text-xs text-slate-300 leading-snug">{planet.subtitle}</p>
                <div className="pt-1.5 flex items-center justify-between text-xs font-semibold">
                  <span className="text-emerald-300 tabular-nums">
                    {doneCount}/{allStories.length} historias
                  </span>
                  <span className="text-amber-200 inline-flex items-center gap-1">
                    Explorar <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </section>
    </main>
  );
};
