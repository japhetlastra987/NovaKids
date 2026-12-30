import React, { useEffect, useState } from 'react';
import { ArrowLeft, BookOpen, CheckCircle2, Lock, Play, Star, Volume2 } from 'lucide-react';
import { BibleReadLog, Profile } from '../types';
import { BIBLE_STORIES, BibleStoryDef } from '../lib/bibleContent';
import { BibleSceneSVG } from '../components/BibleScenes';
import { AnticipationBar } from '../components/MiniLessonModal';
import { CompanionGuide } from '../components/CompanionGuide';
import { HoldToTalk } from '../components/HoldToTalk';
import { sfxGold, sfxOk, sfxSoftHint, sfxTap } from '../lib/audio';
import { cancelSpeech, speakText, speakTextAsync } from '../lib/speech';
import { appendDiscovery, appendTodayActivity, todayKey } from '../lib/storage';

interface BibleStoriesScreenProps {
  profile: Profile;
  onUpdateProfile: (updater: (p: Profile) => Profile) => void;
  onBack: () => void;
}

const LEVEL_NAMES: Record<1 | 2 | 3 | 4, string> = {
  1: 'Palabras clave y voz',
  2: 'Oraciones con emoción',
  3: 'Capítulo y comprensión',
  4: 'Relato y tiempos verbales',
};

export const BibleStoriesScreen: React.FC<BibleStoriesScreenProps> = ({
  profile,
  onUpdateProfile,
  onBack,
}) => {
  const [selectedStory, setSelectedStory] = useState<BibleStoryDef | null>(null);
  const [level, setLevel] = useState<1 | 2 | 3 | 4>(1);
  // Strict sequential reader phase: framing -> ready -> reading
  const [phase, setPhase] = useState<'framing' | 'ready' | 'reading' | 'done'>('framing');
  const [voiceChecks, setVoiceChecks] = useState(0);
  const [quizFeedback, setQuizFeedback] = useState<string | null>(null);
  const [tfDone, setTfDone] = useState(false);

  const progressMap = profile.bibleProgress || {};

  const openStory = (story: BibleStoryDef, chosenLevel: 1 | 2 | 3 | 4) => {
    sfxTap();
    setSelectedStory(story);
    setLevel(chosenLevel);
    setPhase('framing');
    setVoiceChecks(0);
    setQuizFeedback(null);
    setTfDone(false);
  };

  useEffect(() => {
    if (!selectedStory || phase !== 'framing') return;
    let alive = true;
    const run = async () => {
      await speakTextAsync(
        `Hoy leeremos: ${selectedStory.title}. Nivel ${level}: ${LEVEL_NAMES[level]}. Escucha con calma.`,
        0.9
      );
      if (!alive) return;
      setPhase('ready');
    };
    run();
    return () => {
      alive = false;
      cancelSpeech();
    };
  }, [selectedStory, level, phase]);

  const completeChapter = () => {
    if (!selectedStory) return;
    sfxGold();
    setPhase('done');
    const today = todayKey();
    const log: BibleReadLog = {
      date: today,
      storyId: selectedStory.id,
      title: selectedStory.title,
      level,
      verse: `${selectedStory.shortVerse} (${selectedStory.verseRef})`,
    };
    onUpdateProfile((p) => {
      const prevMax = p.bibleProgress?.[selectedStory.id] || 0;
      const act = appendTodayActivity(p, `Historia bíblica: ${selectedStory.title} (Nivel ${level})`);
      return {
        ...p,
        ...act,
        stars: p.stars + 4,
        bibleProgress: {
          ...(p.bibleProgress || {}),
          [selectedStory.id]: Math.max(prevMax, level),
        },
        bibleReadToday: log,
        bibleHistory: [...(p.bibleHistory || []).slice(-39), log],
        discoveryNodes: appendDiscovery(p, `Leyó ${selectedStory.title} (Nivel ${level})`, 'discovery'),
      };
    });
    speakText(`¡Qué hermoso, ${profile.name}! Desbloqueaste más de esta historia y ganaste cuatro estrellas.`, 0.92);
  };

  if (selectedStory) {
    const activeStep: 1 | 2 | 3 | 4 =
      phase === 'framing' ? 1 : phase === 'ready' ? 3 : 4;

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
            <ArrowLeft className="w-4 h-4" /> Historias
          </button>
          <span className="text-xs font-semibold text-amber-300">
            Nivel {level} de 4
          </span>
        </div>

        <AnticipationBar activeStep={activeStep} />

        <section className="rounded-3xl holo-panel-gold holo-brackets-gold p-5 sm:p-6 space-y-5">
          <BibleSceneSVG scene={selectedStory.scene} />

          <div className="flex items-start justify-between gap-3">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {selectedStory.title}
              </h1>
              <p className="text-xs text-amber-200/90 mt-1">
                "{selectedStory.shortVerse}" · {selectedStory.verseRef}
              </p>
            </div>
            {phase === 'reading' && (
              <button
                type="button"
                onClick={() => {
                  const text =
                    level === 1
                      ? selectedStory.level1Keywords.map((k) => `${k.word}: ${k.meaning}`).join('. ')
                      : level === 2
                        ? selectedStory.level2Sentences.join(' ')
                        : level === 3
                          ? selectedStory.level3Text
                          : selectedStory.level4Text;
                  speakText(text, 0.9);
                }}
                aria-label="Escuchar historia"
                className="min-h-[44px] min-w-[44px] rounded-xl border border-slate-700 bg-slate-900 text-cyan-300 flex items-center justify-center shrink-0"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            )}
          </div>

          {phase === 'framing' && (
            <CompanionGuide
              mood="welcome"
              message={`Hola ${profile.name}. Vamos a leer "${selectedStory.title}" en Nivel ${level}. Escucha primero.`}
              size={64}
            />
          )}

          {phase === 'ready' && (
            <button
              type="button"
              onClick={() => {
                sfxTap();
                setPhase('reading');
              }}
              className="w-full min-h-[60px] rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-display font-bold text-lg inline-flex items-center justify-center gap-2 transition active:scale-[0.98]"
            >
              <Play className="w-5 h-5 fill-slate-950" />
              Ahora te toca a ti
            </button>
          )}

          {phase === 'reading' && (
            <div className="space-y-5">
              {/* LEVEL 1: Illustrated Keywords + Microphone */}
              {level === 1 && (
                <>
                  <p className="text-sm font-semibold text-cyan-200">
                    Lee y pronuncia estas palabras clave:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {selectedStory.level1Keywords.map((kw) => (
                      <button
                        key={kw.word}
                        type="button"
                        onClick={() => {
                          sfxTap();
                          speakText(`${kw.word}. ${kw.meaning}`, 0.9);
                        }}
                        className="rounded-2xl border border-slate-700 bg-[#081128] p-4 text-center hover:border-cyan-400 transition"
                      >
                        <div className="font-display text-xl font-bold text-white">{kw.word}</div>
                        <div className="text-xs text-slate-300 mt-1">{kw.meaning}</div>
                      </button>
                    ))}
                  </div>
                  <HoldToTalk
                    onListenExample={() =>
                      speakText(selectedStory.level1Keywords.map((k) => k.word).join(', '), 0.88)
                    }
                    onComplete={() => {
                      const next = voiceChecks + 1;
                      setVoiceChecks(next);
                      sfxOk();
                      completeChapter();
                    }}
                  />
                </>
              )}

              {/* LEVEL 2: Short Dramatic Sentences */}
              {level === 2 && (
                <>
                  <p className="text-sm font-semibold text-cyan-200">
                    Lee estas frases con emoción (¡! y ¿?):
                  </p>
                  <div className="space-y-2.5">
                    {selectedStory.level2Sentences.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => speakText(s, 0.9)}
                        className="w-full text-left rounded-2xl border border-slate-700 bg-[#081128] px-4 py-3.5 text-base font-medium text-white hover:border-amber-300/60"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  <HoldToTalk
                    onListenExample={() => speakText(selectedStory.level2Sentences.join(' '), 0.9)}
                    onComplete={completeChapter}
                  />
                </>
              )}

              {/* LEVEL 3: Narrative Chapter + V/F & Comprehension */}
              {level === 3 && (
                <>
                  <div className="rounded-2xl holo-well border border-amber-300/25 p-5 text-base text-slate-100 leading-relaxed">
                    {selectedStory.level3Text}
                  </div>
                  {!tfDone ? (
                    <div className="space-y-3">
                      <p className="text-sm font-semibold text-amber-200">
                        ¿Verdadero o Falso?: {selectedStory.level3TF}
                      </p>
                      <div className="grid grid-cols-2 gap-3">
                        {(['Verdadero', 'Falso'] as const).map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              if (opt === selectedStory.level3TFAnswer) {
                                sfxOk();
                                setTfDone(true);
                                setQuizFeedback(null);
                              } else {
                                sfxSoftHint();
                                setQuizFeedback('Relee el texto con calma e intenta de nuevo.');
                              }
                            }}
                            className="min-h-[54px] rounded-2xl border border-slate-700 bg-slate-900 text-white font-semibold hover:border-emerald-400"
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <p className="text-sm font-semibold text-cyan-200">
                        {selectedStory.level3Question}
                      </p>
                      <div className="space-y-2">
                        {selectedStory.level3Options.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              if (opt === selectedStory.level3Answer) {
                                completeChapter();
                              } else {
                                sfxSoftHint();
                                setQuizFeedback('Intenta otra opción mirando la escena.');
                              }
                            }}
                            className="w-full min-h-[50px] px-4 rounded-2xl border border-slate-700 bg-slate-900 text-left text-sm text-white hover:border-cyan-400"
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  {quizFeedback && (
                    <p className="text-xs text-amber-300 font-medium">{quizFeedback}</p>
                  )}
                </>
              )}

              {/* LEVEL 4: Complete Story + Verb Tense */}
              {level === 4 && (
                <>
                  <div className="rounded-2xl holo-well border border-amber-300/25 p-5 text-base text-slate-100 leading-relaxed">
                    {selectedStory.level4Text}
                  </div>
                  <div className="space-y-3">
                    <p className="text-sm font-semibold text-violet-200">
                      Identifica el tiempo: {selectedStory.level4TensePrompt}
                    </p>
                    <div className="grid grid-cols-3 gap-2.5">
                      {(['Ayer', 'Hoy', 'Mañana'] as const).map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => {
                            if (t === selectedStory.level4TenseAnswer) {
                              completeChapter();
                            } else {
                              sfxSoftHint();
                              setQuizFeedback(selectedStory.level4TenseExplain);
                            }
                          }}
                          className="min-h-[54px] rounded-2xl border border-violet-400/40 bg-violet-500/15 text-white font-display font-bold hover:border-violet-300"
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                    {quizFeedback && (
                      <p className="text-xs text-amber-300 font-medium">{quizFeedback}</p>
                    )}
                  </div>
                </>
              )}
            </div>
          )}

          {phase === 'done' && (
            <div className="rounded-2xl border border-emerald-400/50 bg-emerald-500/10 p-5 text-center space-y-3">
              <CheckCircle2 className="w-9 h-9 text-emerald-300 mx-auto" />
              <div className="font-display text-xl font-bold text-white">
                ¡Capítulo completado!
              </div>
              <p className="text-sm text-emerald-100">
                Ganaste +4 estrellas. Para platicar en familia: {selectedStory.familyQuestion}
              </p>
              <button
                type="button"
                onClick={() => setSelectedStory(null)}
                className="min-h-[48px] px-6 rounded-2xl bg-emerald-400 text-slate-950 font-semibold text-sm"
              >
                Volver a las historias
              </button>
            </div>
          )}
        </section>
      </main>
    );
  }

  return (
    <main className="relative z-10 mx-auto max-w-4xl px-4 pt-4 pb-24 space-y-5">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => {
            sfxTap();
            onBack();
          }}
          className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" /> Galaxias
        </button>
        <span className="text-xs font-semibold text-amber-300 inline-flex items-center gap-1.5">
          <BookOpen className="w-4 h-4" /> Lectura Bíblica
        </span>
      </div>

      <header>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
          Historias Bíblicas Ilustradas
        </h1>
        <p className="text-sm text-slate-400 mt-0.5">
          Cada historia crece contigo: de palabras clave hasta relatos completos.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {BIBLE_STORIES.map((story) => {
          const doneLvl = progressMap[story.id] || 0;
          return (
            <div
              key={story.id}
              className="rounded-3xl holo-panel-gold p-4 space-y-3"
            >
              <BibleSceneSVG scene={story.scene} />
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-white">{story.title}</h2>
                <span className="text-xs text-amber-300 font-semibold tabular-nums">
                  {doneLvl}/4
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                "{story.shortVerse}" · {story.verseRef}
              </p>

              <div className="grid grid-cols-4 gap-1.5 pt-1">
                {([1, 2, 3, 4] as const).map((lvl) => {
                  const unlocked = lvl === 1 || doneLvl >= lvl - 1;
                  const completed = doneLvl >= lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      disabled={!unlocked}
                      onClick={() => openStory(story, lvl)}
                      className={`min-h-[44px] rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1 transition ${
                        completed
                          ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-200'
                          : unlocked
                            ? 'border-cyan-400/50 bg-cyan-500/15 text-white hover:bg-cyan-500/25'
                            : 'border-slate-800 bg-slate-900/60 text-slate-600 cursor-not-allowed'
                      }`}
                      title={LEVEL_NAMES[lvl]}
                    >
                      {completed ? (
                        <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                      ) : unlocked ? null : (
                        <Lock className="w-3 h-3" />
                      )}
                      N{lvl}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
};
