import React, { useEffect, useState } from 'react';
import { Droplets, Eye, Heart, Sparkles, StretchHorizontal } from 'lucide-react';
import { sfxOk, sfxTap } from '../lib/audio';
import { speakText } from '../lib/speech';

const BREAK_STEPS = [
  {
    id: 'stretch',
    title: 'Estira tus brazos al cielo',
    desc: 'Estira los brazos hacia arriba como si tocaras las estrellas por 5 segundos.',
    icon: StretchHorizontal,
    color: '#38bdf8',
  },
  {
    id: 'blink',
    title: 'Parpadea suave',
    desc: 'Abre y cierra los ojos despacio 5 veces para hidratarlos y descansar.',
    icon: Eye,
    color: '#a78bfa',
  },
  {
    id: 'water',
    title: 'Toma un sorbo de agua',
    desc: 'El agua ayuda a que tu cerebro y tu cuerpo tengan buena energía.',
    icon: Droplets,
    color: '#34d399',
  },
  {
    id: 'far',
    title: 'Mira lejos por 20 segundos',
    desc: 'Busca una ventana o un objeto lejano para relajar tu vista.',
    icon: Heart,
    color: '#facc15',
  },
];

export const ActiveBreakModal: React.FC<{
  childName: string;
  onContinue: () => void;
}> = ({ childName, onContinue }) => {
  const [done, setDone] = useState<string[]>([]);
  const [seconds, setSeconds] = useState(20);

  useEffect(() => {
    speakText(
      `¡Excelente esfuerzo, ${childName}! Llevas quince minutos concentrado. Hagamos una breve pausa en la Estación de Recarga Física.`
    );
  }, [childName]);

  useEffect(() => {
    if (seconds <= 0) return;
    const t = window.setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(t);
  }, [seconds]);

  const toggle = (id: string) => {
    sfxTap();
    setDone((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Estación de Recarga Física"
    >
      <div className="w-full max-w-lg rounded-3xl holo-panel-emerald holo-brackets-emerald p-5 sm:p-6 space-y-4 anim-pop-in max-h-[92dvh] overflow-y-auto">
        <div className="text-center space-y-1.5">
          <div className="w-12 h-12 rounded-2xl bg-emerald-400/20 border border-emerald-300/50 flex items-center justify-center mx-auto">
            <Sparkles className="w-6 h-6 text-emerald-300" />
          </div>
          <h2 className="font-display text-2xl font-extrabold text-white">
            Estación de Recarga Física
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100/90">
            Llevas 15 minutos aprendiendo con mucho enfoque. ¡Cuida tu cuerpo antes de seguir!
          </p>
        </div>

        <div className="space-y-2">
          {BREAK_STEPS.map((st) => {
            const Icon = st.icon;
            const checked = done.includes(st.id);
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => toggle(st.id)}
                className={`w-full rounded-2xl border p-3 text-left flex items-start gap-3 transition active:scale-[0.99] ${
                  checked
                    ? 'border-emerald-300 bg-emerald-500/20'
                    : 'border-sky-300/20 bg-[#08132d]/80 hover:border-emerald-300/50'
                }`}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${st.color}22`, border: `1px solid ${st.color}66` }}
                >
                  <Icon className="w-5 h-5" style={{ color: st.color }} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-display text-sm font-bold text-white flex items-center justify-between gap-2">
                    <span>{st.title}</span>
                    {checked && <span className="text-xs text-emerald-300">¡Listo!</span>}
                  </div>
                  <p className="text-xs text-slate-300 mt-0.5 leading-snug">{st.desc}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="rounded-xl bg-[#071026]/80 border border-cyan-300/20 px-3.5 py-2.5 flex items-center justify-between text-xs">
          <span className="text-slate-300">Pausa visual recomendada (mirar lejos):</span>
          <span className="font-mono font-bold text-amber-300 tabular-nums">
            {seconds > 0 ? `${seconds}s` : 'Completado'}
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            sfxOk();
            onContinue();
          }}
          className="w-full min-h-[54px] rounded-2xl holo-btn-emerald font-display font-extrabold text-base"
        >
          Ya descansé, ¡continuar!
        </button>
      </div>
    </div>
  );
};
