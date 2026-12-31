import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { AgeStage } from '../types';
import { BibleSceneId, BibleSceneSVG } from './BibleScenes';
import {
  AmbientTheme,
  playLightBurstChime,
  sfxTap,
  startAmbientSound,
  stopAmbientSound,
} from '../lib/audio';
import { speakNarrativeSequence } from '../lib/speech';

export interface ImmersiveSlide {
  badge: string;
  title: string;
  text: string;
}

interface ImmersiveStoryOverlayProps {
  title: string;
  reference: string;
  scene: BibleSceneId;
  ambientTheme: AmbientTheme;
  lightFlashOnIndex?: number;
  ageStage: AgeStage;
  slides: ImmersiveSlide[];
  onFinishToLesson: () => void;
  onClose: () => void;
}

const PARTICLES = [
  { left: '12%', top: '24%', size: 4, delay: '0s' },
  { left: '26%', top: '62%', size: 3, delay: '1.1s' },
  { left: '44%', top: '18%', size: 5, delay: '0.4s' },
  { left: '68%', top: '28%', size: 3.5, delay: '1.9s' },
  { left: '84%', top: '56%', size: 4, delay: '0.8s' },
  { left: '58%', top: '72%', size: 3, delay: '2.3s' },
];

export const ImmersiveStoryOverlay: React.FC<ImmersiveStoryOverlayProps> = ({
  title,
  reference,
  scene,
  ambientTheme,
  lightFlashOnIndex,
  ageStage,
  slides,
  onFinishToLesson,
  onClose,
}) => {
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [ambientOn, setAmbientOn] = useState(true);
  const [finished, setFinished] = useState(false);
  const cancelRef = useRef<(() => void) | null>(null);

  const paragraphs = useMemo(
    () => slides.map((s) => `${s.title}. ${s.text}`),
    [slides]
  );

  const isPreLight =
    scene === 'creation' &&
    typeof lightFlashOnIndex === 'number' &&
    idx < lightFlashOnIndex;
  const isLightBurst =
    scene === 'creation' &&
    typeof lightFlashOnIndex === 'number' &&
    idx === lightFlashOnIndex;

  // Ambient Web Audio soundscape (auto-disabled under calm-sensory inside startAmbientSound)
  useEffect(() => {
    if (playing && ambientOn) {
      startAmbientSound(isLightBurst ? 'light' : ambientTheme);
    } else {
      stopAmbientSound();
    }
    return () => {
      stopAmbientSound();
    };
  }, [playing, ambientOn, ambientTheme, isLightBurst]);

  // Chime on "¡Hágase la luz!" moment
  useEffect(() => {
    if (isLightBurst && playing && ambientOn) {
      playLightBurstChime();
    }
  }, [isLightBurst, playing, ambientOn]);

  // Expressive sequential narration
  useEffect(() => {
    cancelRef.current?.();
    if (!playing || finished) return;
    const slice = paragraphs.slice(idx);
    if (slice.length === 0) {
      setFinished(true);
      return;
    }
    const baseIdx = idx;
    const cancel = speakNarrativeSequence(
      slice,
      ageStage,
      (offset) => setIdx(baseIdx + offset),
      () => {
        setFinished(true);
        setPlaying(false);
      }
    );
    cancelRef.current = cancel;
    return () => {
      cancel();
      cancelRef.current = null;
    };
    // Intentionally restart sequence only on play/restart/finished toggle
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, finished, ageStage]);

  const current = slides[Math.min(idx, slides.length - 1)];

  const handleRestart = () => {
    sfxTap();
    cancelRef.current?.();
    setIdx(0);
    setFinished(false);
    setPlaying(true);
  };

  const handleStep = (nextIdx: number) => {
    sfxTap();
    cancelRef.current?.();
    const clamped = Math.max(0, Math.min(slides.length - 1, nextIdx));
    setIdx(clamped);
    setFinished(false);
    setPlaying(true);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col justify-between p-4 sm:p-6 overflow-y-auto transition-colors duration-700 ${
        isPreLight
          ? 'bg-gradient-to-b from-[#02040b] via-[#030712] to-[#02040a]'
          : isLightBurst
            ? 'bg-gradient-to-b from-[#1a1606] via-[#0f172a] to-[#050a18]'
            : 'bg-gradient-to-b from-[#050c1f] via-[#07122b] to-[#040814]'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label={`Narración inmersiva: ${title}`}
    >
      {/* Dynamic golden flash overlay for "¡Hágase la luz!" */}
      {isLightBurst && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 immersive-light-burst"
        />
      )}

      {/* Soft ambient particles */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="immersive-particle absolute rounded-full bg-amber-200/70"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      {/* Top minimal chrome */}
      <div className="relative z-10 mx-auto w-full max-w-4xl flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-amber-300">
            Modo Narración · {reference}
          </div>
          <h1 className="font-display text-lg sm:text-xl font-bold text-white truncate">
            {title}
          </h1>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              sfxTap();
              setAmbientOn((v) => !v);
            }}
            aria-label={ambientOn ? 'Silenciar sonido ambiental' : 'Activar sonido ambiental'}
            className="min-h-[42px] min-w-[42px] rounded-xl border border-slate-600/70 bg-slate-900/75 text-cyan-200 flex items-center justify-center hover:border-cyan-300 transition"
          >
            {ambientOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
          </button>
          <button
            type="button"
            onClick={() => {
              cancelRef.current?.();
              stopAmbientSound();
              onClose();
            }}
            aria-label="Cerrar narración"
            className="min-h-[42px] min-w-[42px] rounded-xl border border-slate-600/70 bg-slate-900/75 text-slate-200 flex items-center justify-center hover:border-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Center Stage: Animated Scene + Large Synchronized Subtitles */}
      <div className="relative z-10 mx-auto w-full max-w-4xl flex-1 flex flex-col items-center justify-center gap-5 py-4">
        <div
          className={`w-full max-w-2xl rounded-3xl overflow-hidden border transition-all duration-700 ${
            isPreLight
              ? 'brightness-[0.38] contrast-125 border-slate-700'
              : isLightBurst
                ? 'brightness-110 border-amber-300/80 shadow-[0_0_60px_rgba(251,191,36,0.35)]'
                : 'border-sky-300/35 shadow-2xl'
          }`}
        >
          <BibleSceneSVG scene={scene} />
        </div>

        {/* Synchronized Subtitle Card */}
        <div className="w-full max-w-3xl text-center space-y-2 px-2">
          <div className="text-xs font-bold uppercase tracking-wider text-cyan-300">
            {current.badge}
          </div>
          <h2 className="font-display text-xl sm:text-3xl font-bold text-white leading-tight">
            {current.title}
          </h2>
          <p className="text-base sm:text-xl text-slate-100 leading-relaxed max-w-2xl mx-auto">
            {current.text}
          </p>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="relative z-10 mx-auto w-full max-w-3xl space-y-3">
        {/* Progress Dots */}
        <div className="flex items-center justify-center gap-2">
          {slides.map((s, i) => (
            <button
              key={`${s.title}-${i}`}
              type="button"
              aria-label={`Ir a escena ${i + 1}`}
              onClick={() => handleStep(i)}
              className={`h-2.5 rounded-full transition-all ${
                i === idx
                  ? 'w-9 bg-amber-300'
                  : i < idx
                    ? 'w-2.5 bg-emerald-400/80'
                    : 'w-2.5 bg-slate-600'
              }`}
            />
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                sfxTap();
                if (finished) handleRestart();
                else setPlaying((p) => !p);
              }}
              className="min-h-[46px] px-4 rounded-2xl border border-cyan-300/45 bg-cyan-500/15 text-cyan-100 text-sm font-semibold inline-flex items-center gap-2"
            >
              {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {finished ? 'Repetir' : playing ? 'Pausar' : 'Continuar'}
            </button>
            <button
              type="button"
              onClick={handleRestart}
              aria-label="Reiniciar narración"
              className="min-h-[46px] min-w-[46px] rounded-2xl border border-slate-700 bg-slate-900/75 text-slate-200 flex items-center justify-center hover:border-cyan-300"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              sfxTap();
              cancelRef.current?.();
              stopAmbientSound();
              onFinishToLesson();
            }}
            className="min-h-[48px] px-5 rounded-2xl holo-btn-gold font-display font-bold text-sm inline-flex items-center gap-2"
          >
            {finished ? 'Ir a versículo y misiones' : 'Ir a los juegos y misiones'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
