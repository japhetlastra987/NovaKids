import React, { useState } from 'react';
import { ArrowLeft, Check, Sparkles } from 'lucide-react';
import { EMOTION_DEFS, EmotionDef, Profile } from '../types';
import { CompanionGuide } from '../components/CompanionGuide';
import { AvatarSVG, EmotionIntensityPicker, EmotionMonsterSVG } from '../components/VectorArt';
import { sfxOk, sfxTap } from '../lib/audio';
import { speakText } from '../lib/speech';
import { estrellitaEmotionAck } from '../lib/dialogues';
import { appendTodayActivity, recordEmotion } from '../lib/storage';

interface EmotionLabScreenProps {
  profile: Profile;
  onUpdateProfile: (updater: (p: Profile) => Profile) => void;
  onGoCalm: () => void;
  onBack: () => void;
}

export const EmotionLabScreen: React.FC<EmotionLabScreenProps> = ({
  profile,
  onUpdateProfile,
  onGoCalm,
  onBack,
}) => {
  const initialId = profile.dailyEmotion?.emotion || 'alegria';
  const [selected, setSelected] = useState<EmotionDef>(
    EMOTION_DEFS.find((e) => e.id === initialId) || EMOTION_DEFS[0]
  );
  const [intensity, setIntensity] = useState(3);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    sfxOk();
    const ack = estrellitaEmotionAck(profile.name, selected.label, selected.needsCalm);
    speakText(ack);
    setSaved(true);
    onUpdateProfile((p) => {
      const withEm = recordEmotion(p, selected.id, 'planet');
      const act = appendTodayActivity(withEm, `Planeta Emociones (${selected.label})`);
      return {
        ...withEm,
        ...act,
        stars: withEm.stars + 3,
        planetProgress: {
          ...withEm.planetProgress,
          int_emotions: Math.min(100, Math.max(withEm.planetProgress.int_emotions || 0, 50) + 50),
        },
      };
    });
  };

  return (
    <main className="relative z-10 mx-auto max-w-4xl px-4 pt-4 pb-24 space-y-5">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => {
            sfxTap();
            onBack();
          }}
          className="min-h-[48px] inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white"
        >
          <ArrowLeft className="w-5 h-5" />
          Volver
        </button>
        <span className="text-xs font-semibold text-emerald-300">Emociones</span>
      </div>

      <header>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
          ¿Cómo te sientes hoy?
        </h1>
        <p className="text-sm text-slate-400 mt-0.5">
          Toca tu amiguito de emoción.
        </p>
      </header>

      <CompanionGuide
        mood={selected.needsCalm ? 'empathy' : 'celebrate'}
        message={
          saved
            ? selected.needsCalm
              ? `Vamos a respirar juntos, ${profile.name}.`
              : `¡Qué bien contármelo, ${profile.name}! +3 estrellas.`
            : selected.bodyCue
        }
        size={58}
        compact
      />

      <section className="rounded-3xl border border-slate-800 bg-[#0d1735]/90 p-5 sm:p-6 space-y-5">
        {/* Illustrated emotion monster characters */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
          {EMOTION_DEFS.map((em) => {
            const active = selected.id === em.id;
            return (
              <button
                key={em.id}
                type="button"
                onClick={() => {
                  sfxTap();
                  setSelected(em);
                  setSaved(false);
                  speakText(`${em.label}. ${em.bodyCue}`);
                }}
                className={`relative min-h-[136px] rounded-3xl border-2 p-3 flex flex-col items-center justify-center gap-1.5 transition active:scale-[0.96] ${
                  active ? 'border-white shadow-xl scale-[1.02]' : 'border-slate-800 hover:border-slate-600'
                }`}
                style={{
                  backgroundColor: active ? em.bgTint : 'rgba(8, 17, 40, 0.82)',
                }}
              >
                {active && (
                  <span className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </span>
                )}
                <EmotionMonsterSVG emotion={em.id} size={76} />
                <span className="font-display text-base font-bold text-white text-center leading-tight">
                  {em.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Growing glowing heart intensity picker */}
        <div className="rounded-2xl bg-[#081128] border border-slate-800 p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-5">
          <div className="shrink-0">
            <AvatarSVG
              avatar={profile.avatar}
              size={92}
              mood={selected.needsCalm ? 'think' : 'happy'}
            />
          </div>

          <div className="flex-1 w-full space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-200 font-semibold">
                ¿Qué tan grande es?
              </span>
              <span className="font-mono font-bold tabular-nums" style={{ color: selected.color }}>
                {intensity} / 5
              </span>
            </div>

            <EmotionIntensityPicker
              value={intensity}
              color={selected.color}
              onChange={(lv) => {
                sfxTap();
                setIntensity(lv);
                setSaved(false);
              }}
            />

            <div className="flex justify-between text-[11px] text-slate-400">
              <span>Chiquito</span>
              <span>Gigante</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={handleSave}
            className="flex-1 min-h-[58px] rounded-2xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-lg inline-flex items-center justify-center gap-2 transition active:scale-[0.98]"
          >
            <Sparkles className="w-5 h-5" />
            {saved ? '¡Listo!' : 'Guardar emoción'}
          </button>

          {selected.needsCalm && (
            <button
              type="button"
              onClick={() => {
                sfxTap();
                onGoCalm();
              }}
              className="min-h-[58px] px-6 rounded-2xl border-2 border-emerald-400/60 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-200 font-bold text-base transition"
            >
              Respirar en Calma
            </button>
          )}
        </div>
      </section>
    </main>
  );
};
