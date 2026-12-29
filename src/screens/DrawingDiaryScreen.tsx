import React, { useState } from 'react';
import { ArrowLeft, Palette, Sparkles } from 'lucide-react';
import { EMOTION_DEFS, EmotionKey, Profile } from '../types';
import { DrawingPad } from '../components/DrawingPad';
import { EmotionMonsterSVG } from '../components/VectorArt';
import { CompanionGuide } from '../components/CompanionGuide';
import { sfxOk, sfxTap } from '../lib/audio';
import { speakText } from '../lib/speech';
import { appendDiscovery, appendTodayActivity, recordEmotion, todayKey } from '../lib/storage';

interface DrawingDiaryScreenProps {
  profile: Profile;
  onUpdateProfile: (updater: (p: Profile) => Profile) => void;
  onBack: () => void;
}

export const DrawingDiaryScreen: React.FC<DrawingDiaryScreenProps> = ({
  profile,
  onUpdateProfile,
  onBack,
}) => {
  const [mood, setMood] = useState<EmotionKey>(profile.dailyEmotion?.emotion || 'alegria');
  const [title, setTitle] = useState('');
  const [savedBanner, setSavedBanner] = useState(false);

  const moodDef = EMOTION_DEFS.find((e) => e.id === mood) || EMOTION_DEFS[0];

  const handleSave = (dataUrl: string) => {
    const cleanTitle = title.trim() || `Mi dibujo de ${moodDef.label}`;
    sfxOk();
    setSavedBanner(true);
    speakText(`¡Qué obra tan linda, ${profile.name}! La guardé en tu Galería Espacial.`);

    onUpdateProfile((p) => {
      const withEmotion = recordEmotion(p, mood, 'planet');
      const act = appendTodayActivity(withEmotion, `Galería Espacial: ${cleanTitle}`);
      return {
        ...withEmotion,
        ...act,
        stars: withEmotion.stars + 4,
        ideasCreated: (withEmotion.ideasCreated || 0) + 1,
        savedDrawings: [
          ...(withEmotion.savedDrawings || []).slice(-7),
          {
            id: `draw_${Date.now()}`,
            date: todayKey(),
            title: cleanTitle,
            mood,
            dataUrl,
          },
        ],
        discoveryNodes: appendDiscovery(withEmotion, `Dibujó: ${cleanTitle}`, 'idea'),
      };
    });
    setTitle('');
    window.setTimeout(() => setSavedBanner(false), 3200);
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
        <span className="text-xs font-semibold text-pink-300 inline-flex items-center gap-1">
          <Palette className="w-3.5 h-3.5" /> Galería Espacial
        </span>
      </div>

      <header>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
          Diario de Dibujo
        </h1>
        <p className="text-sm text-slate-400 mt-0.5">
          Dibuja cómo te sientes o tu mejor idea.
        </p>
      </header>

      <CompanionGuide
        mood={savedBanner ? 'celebrate' : 'encourage'}
        message={
          savedBanner
            ? `¡Guardado en tu Galería Espacial, ${profile.name}! +4 estrellas.`
            : `Pinta tu ${moodDef.label.toLowerCase()} con colores y estampas.`
        }
        size={56}
        compact
      />

      {/* Emotion Monster picker */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {EMOTION_DEFS.map((em) => {
          const active = mood === em.id;
          return (
            <button
              key={em.id}
              type="button"
              onClick={() => {
                sfxTap();
                setMood(em.id);
              }}
              className={`shrink-0 min-w-[82px] p-2 rounded-2xl border-2 flex flex-col items-center gap-1 transition active:scale-95 ${
                active ? 'border-white scale-105' : 'border-slate-800 bg-[#0d1735]/80'
              }`}
              style={{ backgroundColor: active ? em.bgTint : undefined }}
            >
              <EmotionMonsterSVG emotion={em.id} size={46} />
              <span className="text-[11px] font-bold text-white leading-tight text-center">
                {em.id === 'frustracion' ? 'Cansancio' : em.label}
              </span>
            </button>
          );
        })}
      </div>

      <section className="rounded-3xl border border-slate-800 bg-[#0d1735]/90 p-4 sm:p-5 space-y-3">
        <input
          type="text"
          value={title}
          maxLength={32}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nombre de tu dibujo (opcional)"
          className="w-full min-h-[48px] rounded-2xl border border-slate-700 bg-[#081128] px-4 text-sm text-white focus:border-cyan-400 focus:outline-none"
        />
        <DrawingPad saveLabel="Guardar en mi Galería (+4 estrellas)" onSave={handleSave} />
      </section>

      {profile.savedDrawings && profile.savedDrawings.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-display text-lg font-bold text-white flex items-center gap-2 px-1">
            <Sparkles className="w-5 h-5 text-amber-300" />
            Mi Galería Espacial
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[...profile.savedDrawings].reverse().map((art) => {
              const em = EMOTION_DEFS.find((e) => e.id === art.mood);
              return (
                <div
                  key={art.id}
                  className="rounded-2xl border border-slate-800 bg-[#0d1735]/90 p-2.5 space-y-2"
                >
                  <img
                    src={art.dataUrl}
                    alt={art.title}
                    className="w-full aspect-video object-cover rounded-xl bg-[#070f23]"
                  />
                  <div className="flex items-center justify-between gap-2 px-0.5">
                    <span className="text-xs font-bold text-white truncate">{art.title}</span>
                    {em && <EmotionMonsterSVG emotion={em.id} size={26} className="shrink-0" />}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </main>
  );
};
