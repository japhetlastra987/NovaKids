import React, { useEffect, useState } from 'react';
import { Sparkles, Volume2, X } from 'lucide-react';
import { AgeStage, AppScreen, Profile } from '../types';
import { VISUAL_ASSETS } from '../lib/visualAssets';
import { EstrellitaAccessoryOverlay } from './CompanionGuide';
import { speakText } from '../lib/speech';
import { sfxTap } from '../lib/audio';

interface EstrellitaFloatingBuddyProps {
  profile: Profile;
  screen: AppScreen;
  voiceEnabled: boolean;
  onOpenCustomize: () => void;
}

function getScreenLine(screen: AppScreen, name: string, ageStage: AgeStage): string {
  const isLittle = ageStage === 'bebes' || ageStage === 'inicial';
  if (screen === 'hub') {
    return isLittle
      ? `¡Hola, ${name}! Toca una tarjeta grande para jugar.`
      : `¡Qué alegría verte, ${name}! ¿Exploramos un planeta hoy?`;
  }
  if (screen === 'constellations') {
    return `Tus estrellas son combustible real, ${name}. ¡Toca un planeta para empezar!`;
  }
  if (screen === 'hangar') {
    return `¡Aquí puedes elegir mis accesorios y los colores de tu cabina!`;
  }
  if (screen === 'bible') {
    return isLittle
      ? `Escuchemos una historia muy bonita sobre el amor de Dios.`
      : `La Palabra de Dios nos guía cada día, ${name}.`;
  }
  if (screen === 'music_tiles') {
    return `Escucha cada campanita y disfruta el ritmo sin prisa.`;
  }
  if (screen === 'science') {
    return `Observar con calma nos ayuda a descubrir cómo funciona el universo.`;
  }
  return `Estoy aquí contigo, ${name}. ¡Tócame si quieres un consejo!`;
}

export const EstrellitaFloatingBuddy: React.FC<EstrellitaFloatingBuddyProps> = ({
  profile,
  screen,
  voiceEnabled,
  onOpenCustomize,
}) => {
  const ageStage: AgeStage = profile.ageStage || 'primaria_baja';
  const [bubbleOpen, setBubbleOpen] = useState(false);
  const [bubbleText, setBubbleText] = useState('');
  const [pulseCount, setPulseCount] = useState(0);

  // Never show duplicate floating mascot on constellations (which pins its own Estrellita card), teens, or during mission/arcade/profiles
  const hidden =
    ageStage === 'adolescentes' ||
    screen === 'profiles' ||
    screen === 'constellations' ||
    screen === 'arcade' ||
    screen === 'mission' ||
    screen === 'result';

  // Greet gently on entering key screens
  useEffect(() => {
    if (hidden) {
      setBubbleOpen(false);
      return;
    }
    const line = getScreenLine(screen, profile.name, ageStage);
    setBubbleText(line);
    if (screen === 'hub') {
      setBubbleOpen(true);
      const timer = window.setTimeout(() => setBubbleOpen(false), 6200);
      return () => window.clearTimeout(timer);
    }
    setBubbleOpen(false);
  }, [screen, profile.name, ageStage, hidden]);

  if (hidden) return null;

  const handleTap = () => {
    sfxTap();
    const line = getScreenLine(screen, profile.name, ageStage);
    setBubbleText(line);
    setBubbleOpen((prev) => !prev);
    setPulseCount((c) => c + 1);
    if (voiceEnabled) {
      speakText(line);
    }
  };

  return (
    <div className="fixed bottom-20 right-3 sm:right-5 z-30 flex items-end gap-2.5 pointer-events-none">
      {bubbleOpen && bubbleText && (
        <div
          role="status"
          className="pointer-events-auto max-w-[235px] sm:max-w-[265px] rounded-2xl border border-amber-300/45 bg-[#081533]/95 backdrop-blur-md p-3 text-slate-100 shadow-xl anim-pop-in"
        >
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
              Estrellita
            </span>
            <div className="flex items-center gap-1">
              {voiceEnabled && (
                <button
                  type="button"
                  onClick={() => speakText(bubbleText)}
                  aria-label="Repetir voz de Estrellita"
                  className="w-6 h-6 rounded-lg border border-sky-300/30 bg-[#0d1f47] text-cyan-200 flex items-center justify-center hover:border-cyan-300"
                >
                  <Volume2 className="w-3 h-3" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setBubbleOpen(false)}
                aria-label="Cerrar mensaje"
                className="w-6 h-6 rounded-lg text-slate-400 hover:text-white flex items-center justify-center"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          <p className="text-xs leading-snug text-slate-100">{bubbleText}</p>
          {ageStage !== 'bebes' && ageStage !== 'inicial' && (
            <button
              type="button"
              onClick={() => {
                sfxTap();
                setBubbleOpen(false);
                onOpenCustomize();
              }}
              className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-cyan-200 hover:text-cyan-100"
            >
              <Sparkles className="w-3 h-3" /> Personalizar guía
            </button>
          )}
        </div>
      )}

      <button
        type="button"
        onClick={handleTap}
        aria-label="Hablar con Estrellita"
        className={`pointer-events-auto relative shrink-0 rounded-full focus:outline-none active:scale-95 transition-transform anim-float ${
          ageStage === 'bebes' || ageStage === 'inicial' ? 'w-16 h-16' : 'w-14 h-14'
        }`}
      >
        <div
          key={pulseCount}
          className="w-full h-full rounded-full overflow-hidden border-2 border-amber-300 bg-[#060d21]"
          style={{ boxShadow: '0 0 18px rgba(253, 224, 71, 0.4)' }}
        >
          <img
            src={VISUAL_ASSETS.estrellitaMascot}
            alt="Estrellita"
            className="w-full h-full object-cover scale-[1.18]"
            draggable={false}
          />
        </div>
        <EstrellitaAccessoryOverlay
          acc={profile.equippedGuideAcc}
          size={ageStage === 'bebes' || ageStage === 'inicial' ? 64 : 56}
        />
      </button>
    </div>
  );
};
