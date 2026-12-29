import React, { useState } from 'react';
import { ArrowLeft, Check, Sparkles } from 'lucide-react';
import { EMOTION_DEFS, EmotionDef, Profile } from '../types';
import { CompanionGuide } from '../components/CompanionGuide';
import { AvatarSVG } from '../components/VectorArt';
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
  const [intensity, setIntensity] = useState(3); // 1..5 thermometer level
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
          className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
          Mi Mundo Interior
        </button>
        <span className="text-xs font-semibold text-emerald-300">Planeta Emociones</span>
      </div>

      <header>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
          Termómetro de Colores
        </h1>
        <p className="text-sm text-slate-400 mt-0.5">
          Todas las emociones son mensajeras útiles. ¿De qué color late tu corazón hoy?
        </p>
      </header>

      <CompanionGuide
        mood={selected.needsCalm ? 'empathy' : 'celebrate'}
        message={
          saved
            ? selected.needsCalm
              ? `Gracias por decírmelo, ${profile.name}. Si quieres, vamos al Planeta Calma a respirar juntos.`
              : `¡Qué bonito ponerle color a lo que sientes, ${profile.name}! Sumaste +3 estrellas.`
            : selected.bodyCue
        }
        size={58}
        compact
      />

      <section className="rounded-3xl border border-slate-800 bg-[#0d1735]/90 p-5 sm:p-6 space-y-5">
        {/* Emotion monster color grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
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
                className={`min-h-[84px] rounded-2xl border p-3.5 text-left flex flex-col justify-between transition active:scale-[0.98] ${
                  active ? 'border-white shadow-lg' : 'border-slate-800 hover:border-slate-600'
                }`}
                style={{
                  backgroundColor: active ? em.bgTint : 'rgba(8, 17, 40, 0.75)',
                }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="w-7 h-7 rounded-full border-2 border-white/60 inline-block"
                    style={{ backgroundColor: em.color }}
                  />
                  {active && <Check className="w-4 h-4 text-white" />}
                </div>
                <span className="font-display text-sm sm:text-base font-bold text-white mt-2">
                  {em.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Thermometer */}
        <div className="rounded-2xl bg-[#081128] border border-slate-800 p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-5">
          <div className="shrink-0">
            <AvatarSVG
              avatar={profile.avatar}
              size={96}
              mood={selected.needsCalm ? 'think' : 'happy'}
            />
          </div>

          <div className="flex-1 w-full space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-300 font-medium">
                ¿Qué tan grande se siente hoy?
              </span>
              <span className="font-mono font-bold tabular-nums" style={{ color: selected.color }}>
                Nivel {intensity} / 5
              </span>
            </div>

            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((lv) => (
                <button
                  key={lv}
                  type="button"
                  onClick={() => {
                    sfxTap();
                    setIntensity(lv);
                    setSaved(false);
                  }}
                  aria-label={`Intensidad ${lv} de 5`}
                  className="flex-1 min-h-[44px] rounded-xl border transition"
                  style={{
                    backgroundColor: lv <= intensity ? selected.color : '#0f172a',
                    borderColor: lv <= intensity ? '#ffffff88' : '#334155',
                  }}
                />
              ))}
            </div>
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>Un poquito</span>
              <span>Muy grande</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={handleSave}
            className="flex-1 min-h-[52px] rounded-2xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-semibold text-base inline-flex items-center justify-center gap-2 transition active:scale-[0.98]"
          >
            <Sparkles className="w-5 h-5" />
            {saved ? '¡Emoción guardada!' : 'Guardar mi emoción de hoy'}
          </button>

          {selected.needsCalm && (
            <button
              type="button"
              onClick={() => {
                sfxTap();
                onGoCalm();
              }}
              className="min-h-[52px] px-5 rounded-2xl border border-emerald-400/50 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-200 font-semibold text-sm transition"
            >
              Ir a Planeta Calma
            </button>
          )}
        </div>
      </section>
    </main>
  );
};
