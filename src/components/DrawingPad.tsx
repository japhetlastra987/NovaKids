import React, { useEffect, useRef, useState } from 'react';
import { Eraser, Save, Trash2 } from 'lucide-react';
import { sfxPop, sfxTap } from '../lib/audio';

export interface DrawingPadProps {
  saveLabel?: string;
  initialPrompt?: string;
  onSave: (dataUrl: string) => void;
}

const NEON_COLORS = [
  '#22d3ee', // Cian neón
  '#facc15', // Amarillo sol
  '#34d399', // Verde menta
  '#fb7185', // Coral alegría
  '#c084fc', // Violeta cósmico
  '#fb923c', // Naranja chispa
  '#f8fafc', // Blanco estrella
];

type StampKey = 'sun' | 'cloud' | 'rocket' | 'heart' | 'star' | 'planet';

const STAMPS: Array<{ id: StampKey; label: string; color: string }> = [
  { id: 'sun', label: 'Sol', color: '#facc15' },
  { id: 'cloud', label: 'Nube', color: '#bae6fd' },
  { id: 'rocket', label: 'Cohete', color: '#fb7185' },
  { id: 'heart', label: 'Corazón', color: '#f472b6' },
  { id: 'star', label: 'Estrella', color: '#fde047' },
  { id: 'planet', label: 'Planeta', color: '#a78bfa' },
];

function drawStamp(ctx: CanvasRenderingContext2D, kind: StampKey, x: number, y: number, color: string) {
  ctx.save();
  ctx.translate(x, y);
  ctx.shadowColor = color;
  ctx.shadowBlur = 14;

  if (kind === 'sun') {
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 3;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 18, Math.sin(a) * 18);
      ctx.lineTo(Math.cos(a) * 28, Math.sin(a) * 28);
      ctx.stroke();
    }
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(0, 0, 14, 0, Math.PI * 2);
    ctx.fill();
  } else if (kind === 'cloud') {
    ctx.fillStyle = '#dbeafe';
    ctx.beginPath();
    ctx.arc(-12, 4, 12, 0, Math.PI * 2);
    ctx.arc(0, -6, 15, 0, Math.PI * 2);
    ctx.arc(14, 4, 11, 0, Math.PI * 2);
    ctx.fillRect(-12, 2, 26, 14);
    ctx.fill();
  } else if (kind === 'rocket') {
    ctx.fillStyle = '#fb7185';
    ctx.beginPath();
    ctx.moveTo(0, -24);
    ctx.quadraticCurveTo(14, -8, 11, 14);
    ctx.lineTo(-11, 14);
    ctx.quadraticCurveTo(-14, -8, 0, -24);
    ctx.fill();
    ctx.fillStyle = '#22d3ee';
    ctx.beginPath();
    ctx.arc(0, -3, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.moveTo(-6, 14);
    ctx.lineTo(0, 26);
    ctx.lineTo(6, 14);
    ctx.fill();
  } else if (kind === 'heart') {
    ctx.fillStyle = '#f472b6';
    ctx.beginPath();
    ctx.moveTo(0, 18);
    ctx.bezierCurveTo(-24, 2, -22, -18, 0, -6);
    ctx.bezierCurveTo(22, -18, 24, 2, 0, 18);
    ctx.fill();
  } else if (kind === 'star') {
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 22 : 9;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fill();
  } else if (kind === 'planet') {
    ctx.strokeStyle = '#67e8f9';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(0, 0, 28, 8, -0.35, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#a78bfa';
    ctx.beginPath();
    ctx.arc(0, 0, 15, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export const DrawingPad: React.FC<DrawingPadProps> = ({
  saveLabel = 'Guardar dibujo',
  initialPrompt,
  onSave,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const [color, setColor] = useState(NEON_COLORS[0]);
  const [size, setSize] = useState(7);
  const [eraser, setEraser] = useState(false);
  const [activeStamp, setActiveStamp] = useState<StampKey | null>(null);
  const [hasStrokes, setHasStrokes] = useState(false);

  const paintBackground = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    ctx.fillStyle = '#070f23';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    // Subtle decorative starfield dots
    ctx.fillStyle = 'rgba(226,232,240,0.22)';
    for (let i = 0; i < 28; i++) {
      const sx = (i * 97 + 23) % canvas.width;
      const sy = (i * 61 + 17) % canvas.height;
      ctx.beginPath();
      ctx.arc(sx, sy, i % 3 === 0 ? 1.8 : 1.1, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  useEffect(() => {
    paintBackground();
  }, []);

  const getPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handleDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const { x, y } = getPos(e);

    if (activeStamp) {
      sfxPop();
      const def = STAMPS.find((s) => s.id === activeStamp)!;
      drawStamp(ctx, activeStamp, x, y, def.color);
      setHasStrokes(true);
      return;
    }

    canvas.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = eraser ? '#070f23' : color;
    ctx.lineWidth = eraser ? 28 : size;
    ctx.shadowColor = eraser ? 'transparent' : color;
    ctx.shadowBlur = eraser ? 0 : 10;
    ctx.lineTo(x + 0.5, y + 0.5);
    ctx.stroke();
    ctx.restore();
    setHasStrokes(true);
  };

  const handleMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || activeStamp) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPos(e);
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = eraser ? '#070f23' : color;
    ctx.lineWidth = eraser ? 28 : size;
    ctx.shadowColor = eraser ? 'transparent' : color;
    ctx.shadowBlur = eraser ? 0 : 10;
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.restore();
  };

  const handleUp = () => {
    drawingRef.current = false;
  };

  const handleClear = () => {
    sfxTap();
    paintBackground();
    setHasStrokes(false);
  };

  const handleSave = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      const dataUrl = canvas.toDataURL('image/jpeg', 0.55);
      onSave(dataUrl);
    } catch {
      // ignore export errors
    }
  };

  return (
    <div className="space-y-3">
      {initialPrompt && (
        <div className="text-center text-sm font-semibold text-cyan-200">{initialPrompt}</div>
      )}

      {/* Neon Colors + Eraser + Clear */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {NEON_COLORS.map((c) => {
            const active = !eraser && !activeStamp && color === c;
            return (
              <button
                key={c}
                type="button"
                aria-label={`Color ${c}`}
                onClick={() => {
                  sfxTap();
                  setColor(c);
                  setEraser(false);
                  setActiveStamp(null);
                }}
                className={`w-10 h-10 rounded-full border-2 transition ${
                  active ? 'border-white scale-110' : 'border-slate-700'
                }`}
                style={{
                  backgroundColor: c,
                  boxShadow: active ? `0 0 12px ${c}` : undefined,
                }}
              />
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              sfxTap();
              setEraser((v) => !v);
              setActiveStamp(null);
            }}
            className={`min-h-[42px] px-3 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 transition ${
              eraser ? 'border-cyan-300 bg-cyan-400/20 text-white' : 'border-slate-700 text-slate-300'
            }`}
          >
            <Eraser className="w-4 h-4" />
            Goma
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="min-h-[42px] px-3 rounded-xl border border-slate-700 text-slate-300 hover:text-white inline-flex items-center gap-1.5 text-xs font-bold"
          >
            <Trash2 className="w-4 h-4" />
            Limpiar
          </button>
        </div>
      </div>

      {/* Canvas */}
      <div className="rounded-3xl overflow-hidden border-2 border-slate-700/80 bg-[#070f23] touch-none shadow-inner">
        <canvas
          ref={canvasRef}
          width={640}
          height={380}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerUp={handleUp}
          onPointerCancel={handleUp}
          className="w-full h-auto block cursor-crosshair"
        />
      </div>

      {/* Brush thickness + Spatial Stamps */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-slate-300 font-semibold">
          <span>Pincel</span>
          {[4, 8, 15].map((sz) => (
            <button
              key={sz}
              type="button"
              aria-label={`Grosor ${sz}`}
              onClick={() => {
                sfxTap();
                setSize(sz);
                setEraser(false);
                setActiveStamp(null);
              }}
              className={`min-h-[40px] min-w-[40px] rounded-xl border flex items-center justify-center transition ${
                size === sz && !eraser && !activeStamp
                  ? 'border-cyan-400 bg-cyan-400/20'
                  : 'border-slate-700'
              }`}
            >
              <span className="rounded-full bg-white block" style={{ width: sz, height: sz }} />
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {STAMPS.map((st) => {
            const active = activeStamp === st.id;
            return (
              <button
                key={st.id}
                type="button"
                title={`Estampa: ${st.label}`}
                onClick={() => {
                  sfxTap();
                  setActiveStamp(active ? null : st.id);
                  setEraser(false);
                }}
                className={`min-h-[40px] px-2.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1 transition ${
                  active
                    ? 'border-amber-300 bg-amber-400/20 text-amber-100 scale-105'
                    : 'border-slate-700 bg-slate-900/80 text-slate-200 hover:border-slate-500'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: st.color }}
                />
                {st.label}
              </button>
            );
          })}
        </div>
      </div>

      {activeStamp && (
        <p className="text-center text-xs text-amber-200 font-semibold">
          Toca el lienzo para estampar un {STAMPS.find((s) => s.id === activeStamp)?.label.toLowerCase()}.
        </p>
      )}

      <button
        type="button"
        disabled={!hasStrokes}
        onClick={handleSave}
        className="w-full min-h-[54px] rounded-2xl bg-cyan-400 hover:bg-cyan-300 disabled:opacity-45 text-slate-950 font-bold text-base inline-flex items-center justify-center gap-2 transition active:scale-[0.98]"
      >
        <Save className="w-5 h-5" />
        {saveLabel}
      </button>
    </div>
  );
};
