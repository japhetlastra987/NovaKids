import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  HeartHandshake,
  HelpCircle,
  ScrollText,
  Star,
  Volume2,
} from 'lucide-react';
import { BibleReadLog, Profile } from '../types';
import { BIBLE_STORIES, BibleStoryDef } from '../lib/bibleContent';
import { BibleSceneSVG } from '../components/BibleScenes';
import { MASTER_BIBLE_LESSONS_META, MasterLessonId } from '../lib/creationLessonsData';
import { MasterBibleLessonPlayer } from '../components/MasterBibleLessonPlayer';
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
  const [selectedStory, setSelectedStory] = useState<BibleStoryDef | null>(null);
  const [activeMaster, setActiveMaster] = useState<MasterLessonId | null>(null);
  const [stage, setStage] = useState<ReaderStage>('scene1');
  const [qIdx, setQIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [awarded, setAwarded] = useState(false);

  const progressMap = profile.bibleProgress || {};
  // Exclude lessons already covered by multi-level master lessons so zero duplicates appear
  const DUPLICATED_MASTER_IDS = new Set(['creation', 'eden', 'noah']);
  const orderedStories = BIBLE_STORIES.filter((s) => !DUPLICATED_MASTER_IDS.has(s.id));
  const totalLessonsCount = MASTER_BIBLE_LESSONS_META.length + orderedStories.length;

  const openStory = (story: BibleStoryDef) => {
    cancelSpeech();
    sfxTap();
    setSelectedStory(story);
    setStage('scene1');
    setQIdx(0);
    setSelectedOpt(null);
    setFeedback(null);
    setAwarded(false);
  };

  // Optional warm narration — NEVER blocks navigation or answering!
  useEffect(() => {
    if (!selectedStory) return;
    if (stage === 'scene1') {
      speakText(`${selectedStory.title}. ${selectedStory.scenes[0].title}. ${selectedStory.scenes[0].text}`);
    } else if (stage === 'scene2') {
      speakText(`${selectedStory.scenes[1].title}. ${selectedStory.scenes[1].text}`);
    } else if (stage === 'scene3') {
      speakText(`${selectedStory.scenes[2].title}. ${selectedStory.scenes[2].text}`);
    } else if (stage === 'verse') {
      speakText(`Versículo para memorizar, en ${selectedStory.verseRef}: ${selectedStory.shortVerse}`);
    } else if (stage === 'quiz') {
      const q = selectedStory.discernmentQuestions[qIdx];
      if (q) speakText(q.question);
    }
    return () => {
      cancelSpeech();
    };
  }, [selectedStory, stage, qIdx]);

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
        // Strictly 1 single star per completed story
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
      `¡Excelente, ${profile.name}! Completaste ${selectedStory.title} y ganaste una estrella de esfuerzo. Ahora lleva el reto práctico a tu familia.`
    );
  };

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

  if (selectedStory) {
    const sceneIdx: 0 | 1 | 2 | -1 =
      stage === 'scene1' ? 0 : stage === 'scene2' ? 1 : stage === 'scene3' ? 2 : -1;
    const currentScene = sceneIdx === -1 ? null : selectedStory.scenes[sceneIdx];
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
            <ArrowLeft className="w-4 h-4" /> Palabra Viva
          </button>
          <span className="text-xs font-semibold text-amber-300 tabular-nums">
            Paso {Math.min(stepNumber, 5)} de 5
          </span>
        </div>

        {/* Clean visual progress bar */}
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
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {selectedStory.title} — {selectedStory.verseRef}
              </h1>
            </div>
            {stage !== 'done' && (
              <button
                type="button"
                onClick={() => {
                  const text = currentScene
                    ? `${currentScene.title}. ${currentScene.text}`
                    : stage === 'verse'
                      ? `${selectedStory.shortVerse}. ${selectedStory.verseRef}`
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

          {/* SCENES 1, 2, 3 */}
          {currentScene && (
            <div className="space-y-4">
              <div className="holo-well rounded-2xl border border-amber-300/25 p-5 space-y-2">
                <div className="text-xs font-bold text-amber-300">
                  {currentScene.stage}
                </div>
                <h2 className="font-display text-xl font-bold text-white">
                  {currentScene.title}
                </h2>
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

          {/* MEMORY VERSE */}
          {stage === 'verse' && (
            <div className="space-y-4">
              <div className="holo-well rounded-2xl border border-cyan-300/35 p-6 text-center space-y-3">
                <ScrollText className="w-8 h-8 text-amber-300 mx-auto" />
                <div className="text-xs font-bold text-cyan-200 uppercase tracking-wide">
                  Versículo para memorizar
                </div>
                <blockquote className="font-display text-lg sm:text-2xl font-bold text-white leading-snug">
                  “{selectedStory.shortVerse}”
                </blockquote>
                <div className="text-sm font-semibold text-amber-300">
                  {selectedStory.verseRef}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={goPrevScene}
                  className="min-h-[48px] px-4 rounded-2xl holo-card-btn text-slate-200 text-sm font-semibold inline-flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" /> Volver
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

          {/* 3 DISCERNMENT QUESTIONS */}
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
                    : 'Ver Reto Práctico del Día'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          )}

          {/* DONE + DAILY CHALLENGE */}
          {stage === 'done' && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-emerald-400/50 bg-emerald-500/10 p-5 text-center space-y-2.5">
                <CheckCircle2 className="w-9 h-9 text-emerald-300 mx-auto" />
                <div className="font-display text-xl font-bold text-white">
                  ¡Historia completada!
                </div>
                <div className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-300">
                  <Star className="w-4 h-4 fill-amber-300" />
                  +1 estrella de esfuerzo
                </div>
                <p className="text-xs text-slate-200 max-w-md mx-auto">
                  “{selectedStory.shortVerse}” — {selectedStory.verseRef}
                </p>
              </div>

              <div className="holo-well rounded-2xl border border-amber-300/35 p-5 space-y-2">
                <div className="flex items-center gap-2 text-sm font-bold text-amber-300">
                  <HeartHandshake className="w-5 h-5" />
                  Reto Práctico del Día (para vivir en familia)
                </div>
                <p className="text-sm text-white leading-relaxed">
                  {selectedStory.dailyChallenge}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  cancelSpeech();
                  setSelectedStory(null);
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
  }

  return (
    <main className="relative z-10 mx-auto max-w-5xl px-4 pt-4 pb-24 space-y-5">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => {
            cancelSpeech();
            sfxTap();
            onBack();
          }}
          className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" /> Galaxias
        </button>
        <span className="text-xs font-semibold text-amber-300 inline-flex items-center gap-1.5">
          <BookOpen className="w-4 h-4" /> Palabra Viva ({totalLessonsCount} lecciones en orden bíblico)
        </span>
      </div>

      <header>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
          Historias Bíblicas Ilustradas
        </h1>
        <p className="text-sm text-slate-300 mt-1">
          Recorrido cronológico sin duplicados con 5 etapas de edad (0–2, 3–5, 6–8, 9–12 y 13+ años), versículo para memorizar, retos interactivos y aplicación diaria.
        </p>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {MASTER_BIBLE_LESSONS_META.map((lesson) => {
          const doneLvl = progressMap[lesson.id] || 0;
          const cardUnlocked = profile.unlockedKnowledgeIds?.includes(lesson.knowledgeCardId);
          return (
            <button
              key={lesson.id}
              type="button"
              onClick={() => {
                cancelSpeech();
                sfxTap();
                setActiveMaster(lesson.id);
              }}
              className="group rounded-3xl holo-panel-gold holo-brackets-gold p-4 text-left flex flex-col justify-between gap-3 transition hover:-translate-y-0.5 hover:border-amber-300"
            >
              <div className="space-y-3">
                <BibleSceneSVG scene={lesson.scene} />
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-bold text-cyan-300 tracking-wide">
                      Lección {lesson.order} · Multinivel (0–13+ años)
                    </div>
                    <h2 className="font-display text-base sm:text-lg font-bold text-white leading-snug mt-0.5">
                      {lesson.title}
                    </h2>
                  </div>
                  {doneLvl > 0 && (
                    <Star className="w-4 h-4 fill-amber-300 text-amber-300 shrink-0 mt-1" />
                  )}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                  “{lesson.teachVerseText}” · {lesson.scriptureRange}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-amber-300/20 text-xs font-semibold">
                <span className={cardUnlocked ? 'text-emerald-300' : 'text-amber-200'}>
                  {cardUnlocked
                    ? '✓ Tarjeta desbloqueada'
                    : doneLvl > 0
                      ? 'Completada · Repasar'
                      : 'Explorar lección (+1 ★)'}
                </span>
                <ArrowRight className="w-4 h-4 text-amber-300 group-hover:translate-x-0.5 transition" />
              </div>
            </button>
          );
        })}

        {orderedStories.map((story, idx) => {
          const completed = (progressMap[story.id] || 0) > 0;
          const chronoNumber = MASTER_BIBLE_LESSONS_META.length + idx + 1;
          return (
            <button
              key={story.id}
              type="button"
              onClick={() => openStory(story)}
              className="group rounded-3xl holo-panel-gold p-4 text-left space-y-3 flex flex-col justify-between transition hover:-translate-y-0.5 hover:border-amber-300/80"
            >
              <div className="space-y-3">
                <BibleSceneSVG scene={story.scene} />
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-bold text-amber-200/85 tracking-wide">
                      Lección {chronoNumber}
                    </div>
                    <h2 className="font-display text-base sm:text-lg font-bold text-white leading-snug mt-0.5">
                      {story.title} — {story.verseRef}
                    </h2>
                  </div>
                  {completed && (
                    <Star className="w-4 h-4 fill-amber-300 text-amber-300 shrink-0 mt-1" />
                  )}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                  “{story.shortVerse}”
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-amber-300/15 text-xs font-semibold">
                <span className={completed ? 'text-emerald-300' : 'text-amber-200'}>
                  {completed ? 'Completada · Repasar' : 'Leer (3 escenas · +1 ★)'}
                </span>
                <ArrowRight className="w-4 h-4 text-amber-300 group-hover:translate-x-0.5 transition" />
              </div>
            </button>
          );
        })}
      </section>
    </main>
  );
};
