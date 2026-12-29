import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Eraser, Lightbulb, Save, Sparkles, Trash2 } from 'lucide-react';
import { Profile } from '../types';
import { CompanionGuide } from '../components/CompanionGuide';
import { sfxOk, sfxTap } from '../lib/audio';
import { speakText } from '../lib/speech';
import { appendDiscovery, appendTodayActivity } from '../lib/storage';

interface IdeaCanvasScreenProps {
  profile: Profile;
  onUpdateProfile: (updater: (p: Profile) => Profile) => void;
  onBack: () => void;
}

const BRUSH_COLORS = ['#22d3ee', '#facc15', '#34d399', '#fb7185', '#a78bfa', '#f8fafc', '#fb923c'];
const IDEA_PROMPTS = [
  'Inventa una nave que funcione con risas o música.',
  'Dibuja un planeta donde vivan animales que nunca existen.',
  'Crea una máquina que ayude a las familias a sentirse felices.',
  'Dibuja tu lugar favorito para descansar cuando estás cansado.',
];
const STICKERS = ['★', '♥', '☾', '☀', '✦', '♪'];

export const IdeaCanvasScreen: React.FC<IdeaCanvasScreenProps> = ({
  profile,
  onUpdateProfile,
  onBack,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const [color, setColor] = useState('#22d3ee');
  const [brushSize, setBrushSize] = useState(6);
  const [eraser, setEraser] = useState(false);
  const [promptIdx, setPromptIdx] = useState(0);
  const [ideaTitle, setIdeaTitle] = useState('');
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#081128';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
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
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const { x, y } = getPos(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = eraser ? '#081128' : color;
    ctx.lineWidth = eraser ? 24 : brushSize;
    ctx.lineTo(x + 0.5, y + 0.5);
    ctx.stroke();
  };

  const handleMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handleUp = () => {
    drawingRef.current = false;
  };

  const clearCanvas = () => {
    sfxTap();
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    ctx.fillStyle = '#081128';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    setSavedMsg('');
  };

  const stampSticker = (glyph: string) => {
    sfxTap();
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    ctx.font = 'bold 34px system-ui, sans-serif';
    ctx.fillStyle = color;
    const x = 60 + Math.random() * (canvas.width - 120);
    const y = 60 + Math.random() * (canvas.height - 120);
    ctx.fillText(glyph, x, y);
  };

  const handleSaveIdea = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const title = ideaTitle.trim() || `Idea de ${profile.name}`;
    let dataUrl: string | undefined;
    try {
      dataUrl = canvas.toDataURL('image/jpeg', 0.45);
    } catch {
      dataUrl = undefined;
    }

    sfxOk();
    speakText(`¡Qué gran idea, ${profile.name}! Guardé "${title}" en tu Árbol de Descubrimientos.`);
    setSavedMsg('¡Guardada en tu Árbol de Descubrimientos! +4 estrellas');

    onUpdateProfile((p) => {
      const act = appendTodayActivity(p, `Laboratorio de Ideas: ${title}`);
      return {
        ...p,
        ...act,
        stars: p.stars + 4,
        ideasCreated: (p.ideasCreated || 0) + 1,
        perseveranceCount: (p.perseveranceCount || 0) + 1,
        savedIdeas: [
          ...(p.savedIdeas || []).slice(-5),
          {
            id: `idea_${Date.now()}`,
            date: new Date().toLocaleDateString('en-CA'),
            title,
            dataUrl,
          },
        ],
        discoveryNodes: appendDiscovery(p, `Creó idea: ${title}`, 'idea'),
      };
    });
    setIdeaTitle('');
  };

  return (
    <main className="relative z-10 mx-auto max-w-4xl px-4 pt-4 pb-24 space-y-4">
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
          Mi Mente Exploradora
        </button>
        <span className="text-xs font-semibold text-amber-300">¡Tengo una Idea!</span>
      </div>

      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Laboratorio de Ideas
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Sin reglas ni calificaciones: imagina, dibuja y guarda tu creación.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            sfxTap();
            setPromptIdx((i) => (i + 1) % IDEA_PROMPTS.length);
          }}
          className="min-h-[44px] px-3.5 rounded-xl border border-amber-400/40 bg-amber-400/10 text-amber-200 text-xs font-semibold inline-flex items-center gap-1.5 shrink-0"
        >
          <Lightbulb className="w-4 h-4" />
          Otra chispa
        </button>
      </header>

      <CompanionGuide
        mood={savedMsg ? 'celebrate' : 'encourage'}
        message={savedMsg || `Chispa de hoy: "${IDEA_PROMPTS[promptIdx]}"`}
        size={52}
        compact
      />

      <section className="rounded-3xl border border-slate-800 bg-[#0d1735]/90 p-3.5 sm:p-4 space-y-3">
        {/* Colors & tools */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {BRUSH_COLORS.map((c) => (
              <button
                key={c}
                type="button"
                aria-label={`Color ${c}`}
                onClick={() => {
                  sfxTap();
                  setColor(c);
                  setEraser(false);
                }}
                className={`w-9 h-9 rounded-full border-2 transition ${
                  !eraser && color === c ? 'border-white scale-110' : 'border-slate-700'
                }`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                sfxTap();
                setEraser((e) => !e);
              }}
              className={`min-h-[40px] px-3 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 ${
                eraser ? 'border-cyan-300 bg-cyan-400/20 text-white' : 'border-slate-700 text-slate-300'
              }`}
            >
              <Eraser className="w-4 h-4" />
              Borrar
            </button>
            <button
              type="button"
              onClick={clearCanvas}
              aria-label="Limpiar lienzo"
              className="min-h-[40px] px-3 rounded-xl border border-slate-700 text-slate-300 hover:text-white inline-flex items-center gap-1.5 text-xs"
            >
              <Trash2 className="w-4 h-4" />
              Limpiar
            </button>
          </div>
        </div>

        {/* Drawing canvas */}
        <div className="rounded-2xl overflow-hidden border border-slate-700/80 bg-[#081128] touch-none">
          <canvas
            ref={canvasRef}
            width={640}
            height={360}
            onPointerDown={handleDown}
            onPointerMove={handleMove}
            onPointerUp={handleUp}
            onPointerCancel={handleUp}
            className="w-full h-auto block cursor-crosshair"
          />
        </div>

        {/* Brush size + Stickers */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <span>Grosor:</span>
            {[4, 8, 14].map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => {
                  setBrushSize(sz);
                  setEraser(false);
                }}
                className={`min-h-[36px] min-w-[36px] rounded-lg border flex items-center justify-center ${
                  brushSize === sz && !eraser ? 'border-cyan-400 bg-cyan-400/20' : 'border-slate-700'
                }`}
              >
                <span className="rounded-full bg-white block" style={{ width: sz, height: sz }} />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            {STICKERS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => stampSticker(s)}
                className="min-h-[38px] min-w-[38px] rounded-xl border border-slate-700 bg-slate-900/80 text-base text-amber-200 hover:border-amber-300 transition"
                title="Estampar forma"
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Save row */}
        <div className="pt-2 border-t border-slate-800 flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={ideaTitle}
            onChange={(e) => setIdeaTitle(e.target.value)}
            maxLength={32}
            placeholder="Ponle un nombre a tu idea (opcional)"
            className="flex-1 min-h-[48px] rounded-2xl border border-slate-700 bg-[#081128] px-4 text-sm text-white focus:border-cyan-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={handleSaveIdea}
            className="min-h-[48px] px-5 rounded-2xl bg-amber-300 hover:bg-amber-200 text-slate-950 font-semibold text-sm inline-flex items-center justify-center gap-2 shrink-0 active:scale-[0.98] transition"
          >
            <Save className="w-4 h-4" />
            Guardar idea
          </button>
        </div>
      </section>

      {profile.savedIdeas && profile.savedIdeas.length > 0 && (
        <section className="space-y-2.5">
          <h2 className="font-display text-base font-bold text-white flex items-center gap-1.5 px-1">
            <Sparkles className="w-4 h-4 text-amber-300" />
            Tus creaciones guardadas
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[...profile.savedIdeas].reverse().map((idea) => (
              <div
                key={idea.id}
                className="rounded-2xl border border-slate-800 bg-[#0d1735]/85 p-2 space-y-1.5"
              >
                {idea.dataUrl && (
                  <img
                    src={idea.dataUrl}
                    alt={idea.title}
                    className="w-full aspect-video object-cover rounded-xl bg-[#081128]"
                  />
                )}
                <div className="text-xs font-medium text-white truncate px-1">{idea.title}</div>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
};
