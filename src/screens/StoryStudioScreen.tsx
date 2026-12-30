import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Film, Mic, Play, Plus, Trash2, Volume2 } from 'lucide-react';
import { EMOTION_DEFS, EmotionKey, Profile } from '../types';
import { AvatarSVG, EmotionMonsterSVG } from '../components/VectorArt';
import { sfxOk, sfxPop, sfxTap } from '../lib/audio';
import { speakText } from '../lib/speech';
import { appendDiscovery, appendTodayActivity } from '../lib/storage';

interface StoryStudioScreenProps {
  profile: Profile;
  onUpdateProfile: (updater: (p: Profile) => Profile) => void;
  onBack: () => void;
}

type SceneId = 'space' | 'moon' | 'forest' | 'rainbow';

const SCENES: Array<{ id: SceneId; label: string; bg: string; accent: string }> = [
  { id: 'space', label: 'Espacio', bg: 'linear-gradient(180deg, #090f2e 0%, #1e1b4b 100%)', accent: '#38bdf8' },
  { id: 'moon', label: 'Luna', bg: 'linear-gradient(180deg, #0f172a 0%, #334155 68%, #94a3b8 100%)', accent: '#e2e8f0' },
  { id: 'forest', label: 'Bosque', bg: 'linear-gradient(180deg, #064e3b 0%, #047857 62%, #14532d 100%)', accent: '#34d399' },
  { id: 'rainbow', label: 'Nubes', bg: 'linear-gradient(180deg, #1d4ed8 0%, #7c3aed 55%, #ec4899 100%)', accent: '#f9a8d4' },
];

interface StageActor {
  uid: string;
  kind: 'avatar' | 'emotion';
  emotion?: EmotionKey;
  x: number; // %
  y: number; // %
}

export const StoryStudioScreen: React.FC<StoryStudioScreenProps> = ({
  profile,
  onUpdateProfile,
  onBack,
}) => {
  const [scene, setScene] = useState<SceneId>('space');
  const [actors, setActors] = useState<StageActor[]>([
    { uid: 'me', kind: 'avatar', x: 30, y: 62 },
    { uid: 'joy', kind: 'emotion', emotion: 'alegria', x: 70, y: 64 },
  ]);
  const [recording, setRecording] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [playingStory, setPlayingStory] = useState(false);
  const [rewarded, setRewarded] = useState(false);

  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const startRef = useRef(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      if (streamRef.current) streamRef.current.getTracks().forEach((t) => t.stop());
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  const addActor = (emotion: EmotionKey) => {
    sfxPop();
    setActors((prev) => [
      ...prev.slice(-4),
      {
        uid: `a_${Date.now()}_${Math.random()}`,
        kind: 'emotion',
        emotion,
        x: 20 + Math.random() * 60,
        y: 52 + Math.random() * 24,
      },
    ]);
  };

  const startHold = async (e: React.PointerEvent) => {
    e.preventDefault();
    if (recording) return;
    sfxTap();
    setPlayingStory(false);
    setRecording(true);
    setElapsed(0);
    startRef.current = Date.now();
    timerRef.current = window.setInterval(() => {
      setElapsed(Math.round((Date.now() - startRef.current) / 100) / 10);
    }, 100);

    try {
      if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
        return;
      }
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      chunksRef.current = [];
      const mr = new MediaRecorder(stream);
      recorderRef.current = mr;
      mr.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      mr.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: mr.mimeType || 'audio/webm' });
        if (blob.size > 200) {
          setAudioUrl((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return URL.createObjectURL(blob);
          });
        }
        stream.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      };
      mr.start();
    } catch {
      // graceful fallback
    }
  };

  const stopHold = () => {
    if (!recording) return;
    setRecording(false);
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    try {
      if (recorderRef.current && recorderRef.current.state === 'recording') {
        recorderRef.current.stop();
      }
    } catch {
      // ignore
    }
    if (!rewarded) {
      setRewarded(true);
      sfxOk();
      onUpdateProfile((p) => {
        const act = appendTodayActivity(p, 'Estudio de Cuentos con su voz');
        return {
          ...p,
          ...act,
          stars: p.stars + 1,
          curiosityCount: (p.curiosityCount || 0) + 1,
          discoveryNodes: appendDiscovery(p, 'Grabó un cuento con su voz', 'idea'),
        };
      });
    }
  };

  const watchMyStory = () => {
    sfxOk();
    setPlayingStory(true);
    if (audioUrl) {
      const a = audioRef.current || new Audio(audioUrl);
      audioRef.current = a;
      a.src = audioUrl;
      a.onended = () => setPlayingStory(false);
      a.play().catch(() => {
        window.setTimeout(() => setPlayingStory(false), 3800);
      });
    } else {
      speakText(`¡Bravo ${profile.name}! Qué gran cuento imaginaste.`);
      window.setTimeout(() => setPlayingStory(false), 3800);
    }
  };

  const currentScene = SCENES.find((s) => s.id === scene) || SCENES[0];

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
        <span className="text-xs font-semibold text-emerald-300 inline-flex items-center gap-1">
          <Film className="w-3.5 h-3.5" /> Cuentos con Voz
        </span>
      </div>

      <header>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
          Estudio de Cuentos
        </h1>
        <p className="text-sm text-slate-400 mt-0.5">
          Elige un escenario, pon personajes y graba tu historia.
        </p>
      </header>

      {/* Illustrated Interactive Stage */}
      <section
        className="relative h-[260px] sm:h-[300px] rounded-3xl border-2 border-slate-700 overflow-hidden select-none shadow-2xl"
        style={{ background: currentScene.bg }}
      >
        {/* Background scene SVG decorations */}
        <svg viewBox="0 0 640 300" className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
          {scene === 'space' && (
            <>
              <circle cx="90" cy="70" r="24" fill="#fbbf24" opacity="0.85" />
              <circle cx="530" cy="80" r="34" fill="#a78bfa" opacity="0.7" />
              <ellipse cx="530" cy="80" rx="58" ry="12" fill="none" stroke="#67e8f9" strokeWidth="4" />
              {[40, 140, 230, 320, 410, 590, 280].map((sx, i) => (
                <circle key={i} cx={sx} cy={30 + (i * 29) % 100} r="2.5" fill="#fef08a" />
              ))}
            </>
          )}
          {scene === 'moon' && (
            <>
              <circle cx="510" cy="70" r="38" fill="#38bdf8" opacity="0.8" />
              <ellipse cx="140" cy="245" rx="46" ry="12" fill="#475569" opacity="0.55" />
              <ellipse cx="440" cy="255" rx="64" ry="16" fill="#475569" opacity="0.55" />
            </>
          )}
          {scene === 'forest' && (
            <>
              <circle cx="540" cy="64" r="30" fill="#fde047" opacity="0.9" />
              <polygon points="80,240 120,130 160,240" fill="#065f46" />
              <polygon points="520,240 565,120 610,240" fill="#065f46" />
              <rect x="0" y="220" width="640" height="80" fill="#14532d" />
            </>
          )}
          {scene === 'rainbow' && (
            <>
              <path d="M80,240 A240,180 0 0,1 560,240" fill="none" stroke="#fde047" strokeWidth="14" opacity="0.55" />
              <path d="M104,240 A216,158 0 0,1 536,240" fill="none" stroke="#34d399" strokeWidth="14" opacity="0.55" />
              <circle cx="140" cy="235" r="42" fill="#f8fafc" opacity="0.85" />
              <circle cx="200" cy="225" r="46" fill="#f8fafc" opacity="0.85" />
              <circle cx="490" cy="235" r="48" fill="#f8fafc" opacity="0.85" />
            </>
          )}
        </svg>

        {/* Playing indicator banner */}
        {playingStory && (
          <div className="absolute top-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-amber-300 text-slate-950 font-bold text-xs inline-flex items-center gap-1.5 shadow-lg z-20">
            <Volume2 className="w-4 h-4" /> ¡Tu cuento está sonando!
          </div>
        )}

        {/* Placed characters */}
        {actors.map((actor, idx) => (
          <div
            key={actor.uid}
            style={{
              left: `${actor.x}%`,
              top: `${actor.y}%`,
              animationDelay: `${idx * 140}ms`,
            }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 transition-transform ${
              playingStory ? 'anim-jump' : 'anim-float'
            }`}
          >
            {actor.kind === 'avatar' ? (
              <AvatarSVG avatar={profile.avatar} size={86} mood={playingStory ? 'happy' : 'normal'} />
            ) : (
              <EmotionMonsterSVG emotion={actor.emotion || 'alegria'} size={74} />
            )}
          </div>
        ))}
      </section>

      {/* Scene Picker */}
      <div className="grid grid-cols-4 gap-2">
        {SCENES.map((sc) => (
          <button
            key={sc.id}
            type="button"
            onClick={() => {
              sfxTap();
              setScene(sc.id);
            }}
            className={`min-h-[48px] rounded-2xl border-2 text-xs sm:text-sm font-bold transition ${
              scene === sc.id ? 'border-white text-white scale-[1.03]' : 'border-slate-800 text-slate-300'
            }`}
            style={{ background: sc.bg }}
          >
            {sc.label}
          </button>
        ))}
      </div>

      {/* Add Character Emotions */}
      <section className="rounded-3xl holo-panel-emerald holo-brackets-emerald p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-200 inline-flex items-center gap-1.5">
            <Plus className="w-4 h-4 text-cyan-300" /> Agrega personajes al escenario
          </span>
          {actors.length > 1 && (
            <button
              type="button"
              onClick={() => {
                sfxTap();
                setActors([{ uid: 'me', kind: 'avatar', x: 35, y: 62 }]);
              }}
              className="text-xs text-slate-400 hover:text-white inline-flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" /> Vaciar
            </button>
          )}
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          {EMOTION_DEFS.map((em) => (
            <button
              key={em.id}
              type="button"
              onClick={() => addActor(em.id)}
              className="shrink-0 min-w-[74px] p-2 rounded-2xl border border-slate-700 bg-[#081128] hover:border-cyan-400 flex flex-col items-center gap-1 active:scale-95 transition"
            >
              <EmotionMonsterSVG emotion={em.id} size={44} />
              <span className="text-[10px] font-bold text-white">{em.id === 'frustracion' ? 'Sueño' : em.label}</span>
            </button>
          ))}
        </div>

        {/* Hold-to-Talk Record & Watch My Story */}
        <div className="pt-3 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onPointerDown={startHold}
            onPointerUp={stopHold}
            onPointerLeave={stopHold}
            onPointerCancel={stopHold}
            onContextMenu={(e) => e.preventDefault()}
            className={`w-full sm:flex-1 select-none touch-none min-h-[64px] px-6 rounded-full font-display font-bold text-base flex items-center justify-center gap-2 transition active:scale-95 ${
              recording
                ? 'bg-emerald-400 text-slate-950 scale-[1.02] shadow-[0_0_24px_rgba(52,211,153,0.45)]'
                : 'bg-emerald-500/20 border-2 border-emerald-400 text-emerald-100'
            }`}
          >
            <Mic className="w-5 h-5" />
            {recording ? `Grabando... ${elapsed.toFixed(1)}s` : 'Mantén para contar tu cuento'}
          </button>

          <button
            type="button"
            onClick={watchMyStory}
            disabled={!audioUrl && !rewarded}
            className="w-full sm:w-auto min-h-[64px] px-7 rounded-full bg-amber-300 hover:bg-amber-200 disabled:opacity-40 text-slate-950 font-display font-bold text-base inline-flex items-center justify-center gap-2 transition active:scale-95"
          >
            <Play className="w-5 h-5 fill-current" />
            Ver mi Cuento
          </button>
        </div>
      </section>
    </main>
  );
};
