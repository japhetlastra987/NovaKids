import React, { useEffect } from 'react';
import { EMOTION_DEFS, EmotionDef, Profile } from '../types';
import { EmotionMonsterSVG } from './VectorArt';
import { cancelSpeech, speakText } from '../lib/speech';
import { sfxTap } from '../lib/audio';

interface DailyMoodCheckModalProps {
  profile: Profile;
  onSelectEmotion: (emotion: EmotionDef) => void;
}

/**
 * Shown strictly ONCE per calendar day (controlled by `lastMoodCheckDate` in localStorage).
 * After the child picks their mood, it never interrupts games or missions again that day.
 */
export const DailyMoodCheckModal: React.FC<DailyMoodCheckModalProps> = ({
  profile,
  onSelectEmotion,
}) => {
  useEffect(() => {
    speakText(`Hola ${profile.name}. ¿Cómo te sientes hoy? Elige el amiguito que más se parece a tu corazón.`);
    return () => cancelSpeech();
  }, [profile.name]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#030712]/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="daily-mood-title"
    >
      <div className="w-full max-w-xl rounded-3xl holo-panel holo-brackets p-5 sm:p-7 space-y-5 anim-pop-in">
        <div className="text-center space-y-1">
          <div className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
            Registro diario · Solo una vez hoy
          </div>
          <h2
            id="daily-mood-title"
            className="font-display text-2xl sm:text-3xl font-bold text-white"
          >
            ¿Cómo te sientes hoy, {profile.name}?
          </h2>
          <p className="text-sm text-slate-300">
            Toca tu amiguito. Luego podrás cambiarlo desde el ícono discreto de arriba.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {EMOTION_DEFS.map((em) => (
            <button
              key={em.id}
              type="button"
              onClick={() => {
                sfxTap();
                onSelectEmotion(em);
              }}
              className="min-h-[124px] rounded-2xl border border-sky-300/25 hover:border-white/80 p-3 flex flex-col items-center justify-center gap-1.5 transition active:scale-[0.96]"
              style={{ backgroundColor: em.bgTint }}
            >
              <EmotionMonsterSVG emotion={em.id} size={68} />
              <span className="font-display text-sm sm:text-base font-bold text-white text-center leading-tight">
                {em.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
