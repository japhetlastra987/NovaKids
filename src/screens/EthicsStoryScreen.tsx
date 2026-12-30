import React, { useState } from 'react';
import { ArrowLeft, Compass, Heart, Sparkles, Volume2 } from 'lucide-react';
import { Profile } from '../types';
import { ETHICS_STORIES, EthicsBranchChoice, EthicsStory } from '../lib/humanistContent';
import { CompanionGuide } from '../components/CompanionGuide';
import { sfxOk, sfxSynergy, sfxTap } from '../lib/audio';
import { speakText } from '../lib/speech';
import { appendDiscovery, appendTodayActivity } from '../lib/storage';

interface EthicsStoryScreenProps {
  profile: Profile;
  onUpdateProfile: (updater: (p: Profile) => Profile) => void;
  onBack: () => void;
}

export const EthicsStoryScreen: React.FC<EthicsStoryScreenProps> = ({
  profile,
  onUpdateProfile,
  onBack,
}) => {
  const [activeStory, setActiveStory] = useState<EthicsStory | null>(null);
  const [branch, setBranch] = useState<EthicsBranchChoice | null>(null);
  const [socraticPicked, setSocraticPicked] = useState<string | null>(null);

  const openStory = (story: EthicsStory) => {
    sfxTap();
    setActiveStory(story);
    setBranch(null);
    setSocraticPicked(null);
    speakText(`${story.title}. ${story.scene} ${story.question}`);
  };

  const pickBranch = (choice: EthicsBranchChoice) => {
    sfxOk();
    setBranch(choice);
    speakText(`${choice.endingTitle}. ${choice.endingText} ${choice.socraticQuestion}`);
  };

  const pickSocratic = (ans: string) => {
    if (!activeStory || !branch) return;
    sfxSynergy();
    setSocraticPicked(ans);
    speakText(`¡Qué buena reflexión, ${profile.name}! Tu brújula interior brilla aún más.`);

    onUpdateProfile((p) => {
      const act = appendTodayActivity(p, `Brújula Ética: ${activeStory.title}`);
      return {
        ...p,
        ...act,
        stars: p.stars + 4,
        synergyPoints: (p.synergyPoints || 0) + branch.synergyBonus,
        perseveranceCount: (p.perseveranceCount || 0) + 1,
        planetProgress: {
          ...p.planetProgress,
          [activeStory.id]: 100,
        },
        discoveryNodes: appendDiscovery(p, `Reflexionó sobre ${activeStory.virtue}`, 'discovery'),
      };
    });
  };

  if (activeStory) {
    return (
      <main className="relative z-10 mx-auto max-w-3xl px-4 pt-4 pb-24 space-y-5">
        <button
          type="button"
          onClick={() => {
            sfxTap();
            setActiveStory(null);
            setBranch(null);
          }}
          className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
          Mi Brújula Ética
        </button>

        <section className="rounded-3xl holo-panel-gold holo-brackets-gold p-5 sm:p-6 space-y-5">
          <div>
            <span
              className="text-xs font-semibold uppercase tracking-wide"
              style={{ color: activeStory.color }}
            >
              {activeStory.virtue}
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mt-0.5">
              {activeStory.title}
            </h1>
            {activeStory.principleVerse && (
              <button
                type="button"
                onClick={() => speakText(`${activeStory.principleVerse} ${activeStory.principleRef || ''}`, 0.9)}
                className="mt-2 inline-flex items-center gap-2 text-left text-xs sm:text-sm text-amber-200/90 hover:text-amber-100"
              >
                <Volume2 className="w-4 h-4 shrink-0 text-amber-300" />
                <span>
                  “{activeStory.principleVerse}”{' '}
                  <span className="text-slate-400">({activeStory.principleRef})</span>
                </span>
              </button>
            )}
          </div>

          {!branch ? (
            <>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                {activeStory.scene}
              </p>

              <CompanionGuide
                mood="welcome"
                message={`${activeStory.question} No hay respuestas malas, solo caminos para descubrir qué se siente más justo.`}
                size={54}
                compact
              />

              <div className="space-y-3">
                {activeStory.choices.map((ch) => (
                  <button
                    key={ch.label}
                    type="button"
                    onClick={() => pickBranch(ch)}
                    className="w-full min-h-[60px] rounded-2xl holo-card-btn hover:border-amber-300/70 p-4 text-left text-sm sm:text-base font-medium text-white transition active:scale-[0.99]"
                  >
                    {ch.label}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="rounded-2xl border border-amber-400/35 bg-amber-400/10 p-4 space-y-2">
                <div className="font-display text-lg font-bold text-amber-200 flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  {branch.endingTitle}
                </div>
                <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                  {branch.endingText}
                </p>
                {activeStory.principleVerse && (
                  <p className="text-xs sm:text-sm text-amber-200 pt-1 border-t border-amber-400/20">
                    Principio bíblico: “{activeStory.principleVerse}” ({activeStory.principleRef})
                  </p>
                )}
              </div>

              <div className="space-y-3">
                <h2 className="font-display text-base sm:text-lg font-bold text-cyan-200">
                  Pregunta para pensar juntos:
                </h2>
                <p className="text-sm sm:text-base text-slate-200">{branch.socraticQuestion}</p>

                <div className="space-y-2.5">
                  {branch.socraticOptions.map((opt) => {
                    const active = socraticPicked === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={!!socraticPicked && !active}
                        onClick={() => pickSocratic(opt)}
                        className={`w-full min-h-[52px] rounded-2xl border p-3.5 text-left text-sm font-medium transition ${
                          active
                            ? 'border-emerald-400 bg-emerald-500/20 text-emerald-100'
                            : 'border-slate-700 bg-[#081128] text-slate-100 hover:border-cyan-400/60 disabled:opacity-45'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              {socraticPicked && (
                <div className="pt-2 flex flex-col sm:flex-row gap-3 items-center justify-between">
                  <span className="text-sm font-semibold text-emerald-300 inline-flex items-center gap-1.5">
                    <Heart className="w-4 h-4 fill-emerald-300" />
                    +{branch.synergyBonus} Sinergia · +4 estrellas
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      sfxTap();
                      setActiveStory(null);
                      setBranch(null);
                    }}
                    className="w-full sm:w-auto min-h-[48px] px-5 rounded-2xl bg-cyan-400 text-slate-950 font-semibold text-sm hover:bg-cyan-300"
                  >
                    Elegir otra historia
                  </button>
                </div>
              )}
            </>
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
          <ArrowLeft className="w-4 h-4" />
          Galaxias
        </button>
        <span className="text-xs font-semibold text-amber-300">Mi Brújula Ética</span>
      </div>

      <header>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
          Cuentos de la Brújula Ética
        </h1>
        <p className="text-sm text-slate-400 mt-0.5">
          Elige tu propio camino en cada historia y conversa sobre justicia, honestidad y valentía.
        </p>
      </header>

      <CompanionGuide
        mood="welcome"
        message={`¿Listo para usar tu brújula del corazón, ${profile.name}? Cada decisión abre un final distinto.`}
        size={56}
        compact
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        {ETHICS_STORIES.map((story) => {
          const done = (profile.planetProgress[story.id] || 0) >= 100;
          return (
            <button
              key={story.id}
              type="button"
              onClick={() => openStory(story)}
              className={`rounded-3xl border p-5 text-left flex flex-col justify-between gap-4 transition hover:scale-[1.01] active:scale-[0.98] ${
                done
                  ? 'border-amber-400/45 bg-amber-400/10'
                  : 'holo-panel-gold hover:border-amber-300/70'
              }`}
            >
              <div>
                <div
                  className="w-11 h-11 rounded-2xl flex items-center justify-center mb-3"
                  style={{ backgroundColor: `${story.color}22`, color: story.color }}
                >
                  <Compass className="w-6 h-6" />
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: story.color }}>
                  {story.virtue}
                </div>
                <h2 className="font-display text-lg font-bold text-white mt-1">
                  {story.title}
                </h2>
                {story.principleRef && (
                  <p className="text-xs text-slate-400 mt-1">
                    {story.principleRef}
                  </p>
                )}
              </div>
              <div className="text-xs font-semibold text-slate-300">
                {done ? 'Explorada · Volver a leer' : 'Tocar para decidir'}
              </div>
            </button>
          );
        })}
      </div>
    </main>
  );
};
