import React, { useEffect, useRef, useState } from 'react';
import { Check, Mic, Play, RotateCcw, Volume2 } from 'lucide-react';
import { sfxTap } from '../lib/audio';

interface HoldToTalkProps {
  onListenExample: () => void;
  onComplete: () => void;
}

export const HoldToTalk: React.FC<HoldToTalkProps> = ({ onListenExample, onComplete }) => {
  const [recording, setRecording] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [micFallback, setMicFallback] = useState(false);
  const [recordedOnce, setRecordedOnce] = useState(false);

  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const startedRef = useRef<number>(0);
  const audioElRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      if (streamRef.current) streamRef.current.getTracks().forEach((t) => t.stop());
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  const startHold = async (e: React.PointerEvent) => {
    e.preventDefault();
    if (recording) return;
    sfxTap();
    setRecording(true);
    setElapsed(0);
    startedRef.current = Date.now();
    timerRef.current = window.setInterval(() => {
      setElapsed(Math.round((Date.now() - startedRef.current) / 100) / 10);
    }, 100);

    try {
      if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
        setMicFallback(true);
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
      setMicFallback(true);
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
    if (Date.now() - startedRef.current >= 400) {
      setRecordedOnce(true);
    }
  };

  const playRecording = () => {
    if (!audioUrl) return;
    if (!audioElRef.current) {
      audioElRef.current = new Audio(audioUrl);
    } else {
      audioElRef.current.src = audioUrl;
    }
    audioElRef.current.play().catch(() => {});
  };

  return (
    <div className="flex flex-col items-center gap-4 mt-2">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onListenExample}
          className="min-h-[44px] px-4 rounded-xl border border-slate-700 bg-slate-900/80 text-slate-200 text-sm font-medium inline-flex items-center gap-2 hover:border-emerald-400/60 transition"
        >
          <Volume2 className="w-4 h-4 text-emerald-300" />
          Escuchar ejemplo
        </button>

        {audioUrl && (
          <button
            type="button"
            onClick={playRecording}
            className="min-h-[44px] px-4 rounded-xl border border-cyan-400/50 bg-cyan-500/15 text-cyan-200 text-sm font-medium inline-flex items-center gap-2 hover:bg-cyan-500/25 transition"
          >
            <Play className="w-4 h-4 fill-current" />
            Escuchar mi voz
          </button>
        )}
      </div>

      {/* WhatsApp-style Hold to Talk button */}
      <button
        type="button"
        onPointerDown={startHold}
        onPointerUp={stopHold}
        onPointerLeave={stopHold}
        onPointerCancel={stopHold}
        onContextMenu={(e) => e.preventDefault()}
        className={`select-none touch-none min-w-[240px] min-h-[76px] px-6 rounded-full font-display font-semibold text-base flex flex-col items-center justify-center gap-1 transition-transform active:scale-95 ${
          recording
            ? 'bg-emerald-400 text-slate-950 scale-105 shadow-[0_0_28px_rgba(52,211,153,0.45)]'
            : 'bg-emerald-500/20 text-emerald-200 border-2 border-emerald-400/70 hover:bg-emerald-500/30'
        }`}
      >
        {recording ? (
          <>
            <div className="flex items-center gap-1.5 h-6">
              {[0, 1, 2, 3, 4].map((i) => (
                <span
                  key={i}
                  className="w-1.5 h-5 rounded-full bg-slate-950"
                  style={{
                    animation: `waveBar 520ms ease-in-out ${i * 90}ms infinite`,
                  }}
                />
              ))}
              <span className="ml-2 font-mono text-sm tabular-nums">{elapsed.toFixed(1)}s</span>
            </div>
            <span className="text-xs font-medium">Suelta cuando termines</span>
          </>
        ) : (
          <>
            <span className="inline-flex items-center gap-2">
              <Mic className="w-5 h-5" />
              Mantén presionado para hablar
            </span>
            <span className="text-xs font-normal opacity-80">
              {recordedOnce ? '¡Grabado! Puedes repetir o continuar' : 'Como una nota de voz'}
            </span>
          </>
        )}
      </button>

      {micFallback && (
        <p className="text-xs text-slate-400 text-center max-w-xs">
          Léelo en voz alta con entusiasmo. El micrófono no está disponible aquí, pero puedes continuar cuando termines.
        </p>
      )}

      <div className="flex items-center gap-3 mt-1">
        {recordedOnce && (
          <button
            type="button"
            onClick={() => {
              setRecordedOnce(false);
              setAudioUrl(null);
            }}
            className="min-h-[44px] px-4 rounded-xl text-slate-300 text-sm inline-flex items-center gap-1.5 hover:text-white"
          >
            <RotateCcw className="w-4 h-4" />
            Repetir
          </button>
        )}
        <button
          type="button"
          onClick={onComplete}
          className={`min-h-[48px] px-6 rounded-2xl font-semibold text-sm inline-flex items-center gap-2 transition active:scale-[0.98] ${
            recordedOnce || micFallback
              ? 'bg-emerald-400 text-slate-950 hover:bg-emerald-300'
              : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
          }`}
        >
          <Check className="w-4 h-4" />
          ¡Ya lo dije! Continuar
        </button>
      </div>
    </div>
  );
};
