import React, { useState } from 'react';
import { ArrowLeft, Handshake, MessageCircle, Sparkles } from 'lucide-react';
import { Profile } from '../types';
import { SOCIAL_CONFLICTS, SocialConflict } from '../lib/humanistContent';
import { CompanionGuide } from '../components/CompanionGuide';
import { sfxSoftHint, sfxSynergy, sfxTap } from '../lib/audio';
import { speakText } from '../lib/speech';
import { appendDiscovery, appendTodayActivity } from '../lib/storage';

interface SocialSimScreenProps {
  profile: Profile;
  onUpdateProfile: (updater: (p: Profile) => Profile) => void;
  onBack: () => void;
}

export const SocialSimScreen: React.FC<SocialSimScreenProps> = ({
  profile,
  onUpdateProfile,
  onBack,
}) => {
  const [active, setActive] = useState<SocialConflict | null>(null);
  const [picked, setPicked] = useState<SocialConflict['options'][number] | null>(null);

  const openConflict = (item: SocialConflict) => {
    sfxTap();
    setActive(item);
    setPicked(null);
    speakText(`${item.title}. ${item.scenario} ¿Qué palabras elegirías?`);
  };

  const chooseOption = (opt: SocialConflict['options'][number]) => {
    if (!active) return;
    setPicked(opt);
    if (opt.assertive) {
      sfxSynergy();
      speakText(`${opt.outcome} ${opt.tip}`);
      onUpdateProfile((p) => {
        const act = appendTodayActivity(p, `Nosotros y el Mundo: ${active.title}`);
        return {
          ...p,
          ...act,
          stars: p.stars + 3,
          synergyPoints: (p.synergyPoints || 0) + opt.synergy,
          perseveranceCount: (p.perseveranceCount || 0) + 1,
          planetProgress: {
            ...p.planetProgress,
            [active.id]: 100,
          },
          discoveryNodes: appendDiscovery(p, `Practicó sinergia: ${active.habitTag}`, 'synergy'),
        };
      });
    } else {
      sfxSoftHint();
      speakText(`${opt.outcome} ${opt.tip} ¿Probamos otra frase juntos?`);
    }
  };

  if (active) {
    return (
      <main className="relative z-10 mx-auto max-w-3xl px-4 pt-4 pb-24 space-y-5">
        <button
          type="button"
          onClick={() => {
            sfxTap();
            setActive(null);
            setPicked(null);
          }}
          className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
          Nosotros y el Mundo
        </button>

        <section className="rounded-3xl border border-slate-800 bg-[#0d1735]/95 p-5 sm:p-6 space-y-5">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: active.color }}>
              Hábito: {active.habitTag}
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mt-0.5">
              {active.title}
            </h1>
          </div>

          <p className="text-base sm:text-lg text-slate-200 leading-relaxed">{active.scenario}</p>

          <div className="space-y-2.5">
            {active.options.map((opt) => {
              const selected = picked === opt;
              return (
                <button
                  key={opt.dialogue}
                  type="button"
                  onClick={() => chooseOption(opt)}
                  className={`w-full min-h-[58px] rounded-2xl border p-4 text-left text-sm sm:text-base font-medium transition active:scale-[0.99] flex items-start gap-3 ${
                    selected
                      ? opt.assertive
                        ? 'border-emerald-400 bg-emerald-500/20 text-emerald-100'
                        : 'border-amber-400/60 bg-amber-500/15 text-amber-100'
                      : 'border-slate-700 bg-[#081128] text-white hover:border-cyan-400/60'
                  }`}
                >
                  <MessageCircle className="w-5 h-5 shrink-0 mt-0.5 opacity-80" />
                  <span>{opt.dialogue}</span>
                </button>
              );
            })}
          </div>

          {picked && (
            <div className="space-y-4 pt-1">
              <CompanionGuide
                mood={picked.assertive ? 'celebrate' : 'empathy'}
                message={`${picked.outcome} ${picked.tip}`}
                size={54}
                compact
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                {picked.assertive ? (
                  <span className="text-sm font-semibold text-emerald-300 inline-flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" />
                    +{picked.synergy} puntos de Sinergia · +3 estrellas
                  </span>
                ) : (
                  <span className="text-xs text-amber-200">
                    Puedes tocar otra frase arriba para probar qué pasa.
                  </span>
                )}

                {picked.assertive && (
                  <button
                    type="button"
                    onClick={() => {
                      sfxTap();
                      setActive(null);
                      setPicked(null);
                    }}
                    className="min-h-[48px] px-5 rounded-2xl bg-cyan-400 text-slate-950 font-semibold text-sm hover:bg-cyan-300"
                  >
                    Otro simulador
                  </button>
                )}
              </div>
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
          <ArrowLeft className="w-4 h-4" />
          Galaxias
        </button>
        <div className="text-xs font-semibold text-rose-300 tabular-nums">
          Sinergia total: {profile.synergyPoints || 0} pts
        </div>
      </div>

      <header>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
          Nosotros y el Mundo
        </h1>
        <p className="text-sm text-slate-400 mt-0.5">
          Elige palabras asertivas para compartir, escuchar, pedir ayuda y reparar un error.
        </p>
      </header>

      <CompanionGuide
        mood="welcome"
        message={`Cada vez que escuchas y buscas acuerdos ganar-ganar, sumas Sinergia, ${profile.name}.`}
        size={56}
        compact
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {SOCIAL_CONFLICTS.map((item) => {
          const done = (profile.planetProgress[item.id] || 0) >= 100;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => openConflict(item)}
              className={`rounded-3xl border p-5 text-left flex flex-col justify-between gap-3 transition active:scale-[0.98] ${
                done
                  ? 'border-emerald-400/40 bg-emerald-500/10'
                  : 'border-slate-800 bg-[#0d1735]/90 hover:border-rose-300/50'
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className="w-11 h-11 rounded-2xl shrink-0 flex items-center justify-center"
                  style={{ backgroundColor: `${item.color}22`, color: item.color }}
                >
                  <Handshake className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: item.color }}>
                    {item.habitTag}
                  </div>
                  <h2 className="font-display text-lg font-bold text-white mt-0.5">
                    {item.title}
                  </h2>
                </div>
              </div>
              <div className="text-xs text-slate-300">
                {done ? 'Practicado · Volver a jugar' : 'Elegir diálogo asertivo'}
              </div>
            </button>
          );
        })}
      </div>
    </main>
  );
};
