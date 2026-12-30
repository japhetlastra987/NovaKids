import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Sparkles, Volume2 } from 'lucide-react';
import { Profile } from '../types';
import { SCIENCE_CATEGORIES, SCIENCE_FACTS, ScienceCategoryId } from '../lib/scienceContent';
import { VISUAL_ASSETS } from '../lib/visualAssets';
import { speakText } from '../lib/speech';
import { sfxBad, sfxOk, sfxTap } from '../lib/audio';

export const ScienceScreen: React.FC<{
  profile: Profile;
  onBack: () => void;
  onRewardStars: (stars: number, factTitle: string) => void;
}> = ({ profile, onBack, onRewardStars }) => {
  const [cat, setCat] = useState<ScienceCategoryId>('solar');
  const [cardIdx, setCardIdx] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [solvedIds, setSolvedIds] = useState<string[]>([]);

  const cards = SCIENCE_FACTS.filter((f) => f.category === cat);
  const active = cards[cardIdx % cards.length] || SCIENCE_FACTS[0];
  const isSolved = solvedIds.includes(active.id);

  const handleCatChange = (nextCat: ScienceCategoryId) => {
    sfxTap();
    setCat(nextCat);
    setCardIdx(0);
    setShowQuiz(false);
    setSelected(null);
  };

  const handleAnswer = (opt: string) => {
    setSelected(opt);
    if (opt === active.answer) {
      sfxOk();
      speakText(`¡Muy bien, ${profile.name}! ${active.explanation}`);
      if (!isSolved) {
        setSolvedIds((prev) => [...prev, active.id]);
        onRewardStars(2, active.title);
      }
    } else {
      sfxBad();
      speakText('Buen intento. Escucha el dato otra vez e inténtalo de nuevo.');
    }
  };

  const handleNext = () => {
    sfxTap();
    setCardIdx((prev) => (prev + 1) % cards.length);
    setShowQuiz(false);
    setSelected(null);
  };

  return (
    <main className="mx-auto max-w-4xl px-4 pb-28 pt-3 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            sfxTap();
            onBack();
          }}
          className="min-h-[44px] px-3.5 rounded-full holo-circle-btn inline-flex items-center gap-1.5 text-sm font-bold text-cyan-100"
        >
          <ArrowLeft className="w-4 h-4" /> Volver
        </button>
        <div className="text-right">
          <h1 className="font-display font-bold text-lg sm:text-xl text-white">
            Datos Reales del Universo y la Creación
          </h1>
          <p className="text-xs text-cyan-200/80">
            Ciencia real adaptada · {solvedIds.length} / {SCIENCE_FACTS.length} descubiertos
          </p>
        </div>
      </div>

      {/* Hero Banner with Generated Solar System Artwork */}
      <div className="relative overflow-hidden rounded-3xl holo-panel border border-cyan-300/35">
        <img
          src={VISUAL_ASSETS.scienceCosmos}
          alt="Sistema Solar real"
          className="w-full h-36 sm:h-48 object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060d21] via-[#060d21]/30 to-transparent flex items-end justify-between p-4">
          <div>
            <p className="text-xs font-bold text-cyan-200">Observatorio de {profile.name}</p>
            <p className="font-display text-lg sm:text-2xl font-bold text-white">
              Explora, escucha y descubre cómo funciona nuestro mundo
            </p>
          </div>
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-300/40 text-amber-200 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" /> +2 estrellas por reto
          </span>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {SCIENCE_CATEGORIES.map((c) => {
          const activeTab = c.id === cat;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => handleCatChange(c.id)}
              className={`min-h-[44px] px-4 rounded-xl border text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition inline-flex items-center gap-1.5 ${
                activeTab
                  ? 'bg-cyan-500/25 border-cyan-300 text-white shadow-[0_0_14px_rgba(56,189,248,0.3)]'
                  : 'holo-well border-slate-700 text-slate-200 hover:border-cyan-400/50'
              }`}
            >
              <span>{c.emoji}</span>
              <span>{c.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Science Card */}
      <section className="rounded-3xl holo-panel border border-cyan-300/30 p-5 sm:p-6 space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl border shrink-0"
              style={{
                backgroundColor: `${active.color}22`,
                borderColor: `${active.color}66`,
              }}
            >
              {active.emoji}
            </div>
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                {active.title}
              </h2>
              <p className="text-xs font-semibold text-cyan-200/80">
                Dato {cardIdx + 1} de {cards.length} {isSolved ? '· Descubierto' : ''}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => speakText(`${active.title}. ${active.fact} ${active.wonderNote}`)}
            className="min-h-[44px] px-3.5 rounded-xl bg-cyan-500/20 border border-cyan-300/50 text-cyan-100 font-bold text-xs inline-flex items-center gap-1.5 shrink-0"
          >
            <Volume2 className="w-4 h-4" /> Escuchar
          </button>
        </div>

        <div className="holo-well rounded-2xl border border-slate-700/80 p-4 space-y-2">
          <p className="text-base sm:text-lg text-white leading-relaxed font-medium">
            {active.fact}
          </p>
          <p className="text-sm text-cyan-200/90 italic">
            ¿Sabías que...? {active.wonderNote}
          </p>
        </div>

        {!showQuiz ? (
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <button
              type="button"
              onClick={() => {
                sfxTap();
                setShowQuiz(true);
                speakText(active.question);
              }}
              className="min-h-[48px] px-6 rounded-xl holo-btn-primary text-sm font-bold"
            >
              Responder pregunta
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="min-h-[48px] px-5 rounded-xl holo-well border border-slate-600 text-slate-100 text-sm font-bold hover:border-cyan-400"
            >
              Siguiente dato →
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="font-display text-lg font-bold text-amber-200">
              {active.question}
            </p>
            <div className="grid sm:grid-cols-3 gap-2.5">
              {active.options.map((opt) => {
                const picked = selected === opt;
                const correct = opt === active.answer;
                let style = 'holo-well border-slate-600 text-white hover:border-cyan-400';
                if (picked && correct) {
                  style = 'bg-emerald-500/25 border-emerald-400 text-emerald-100';
                } else if (picked && !correct) {
                  style = 'bg-rose-500/25 border-rose-400 text-rose-100';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleAnswer(opt)}
                    className={`min-h-[54px] px-4 rounded-xl border-2 text-sm font-bold transition active:scale-95 ${style}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {selected === active.answer && (
              <div className="rounded-2xl bg-emerald-500/15 border border-emerald-400/50 p-4 flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" />
                  <p className="text-sm text-emerald-100 font-medium">{active.explanation}</p>
                </div>
                <button
                  type="button"
                  onClick={handleNext}
                  className="min-h-[44px] px-5 rounded-xl bg-emerald-400 text-slate-950 text-sm font-bold shrink-0"
                >
                  Siguiente dato →
                </button>
              </div>
            )}
          </div>
        )}
      </section>
    </main>
  );
};
