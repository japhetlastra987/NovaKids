import React, { useEffect, useState } from 'react';
import { Lightbulb, Play, Star, Volume2 } from 'lucide-react';
import { AvatarConfig, GalaxyType } from '../types';
import { AvatarSVG } from './VectorArt';
import { CompanionGuide } from './CompanionGuide';
import { FreeBellPiano } from './MusicalBells';
import { sfxPop, sfxTap } from '../lib/audio';
import { speakText } from '../lib/speech';

export type PronounKey = 'yo' | 'tu' | 'el' | 'nosotros';

export interface PronounCardDef {
  key: PronounKey;
  label: string;
  color: string;
}

export const PRONOUN_CARDS: PronounCardDef[] = [
  { key: 'yo', label: 'Yo', color: '#22d3ee' },
  { key: 'tu', label: 'Tú', color: '#34d399' },
  { key: 'el', label: 'Él / Ella', color: '#facc15' },
  { key: 'nosotros', label: 'Nosotros', color: '#a78bfa' },
];

export const PronounAvatarSVG: React.FC<{
  pronoun: PronounKey;
  avatar: AvatarConfig;
  size?: number;
}> = ({ pronoun, avatar, size = 56 }) => {
  if (pronoun === 'yo') {
    return <AvatarSVG avatar={avatar} size={size} mood="happy" />;
  }
  if (pronoun === 'tu') {
    return <CompanionGuide mood="welcome" size={size} />;
  }
  if (pronoun === 'el') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="28" r="19" fill="#fde047" stroke="#fef9c3" strokeWidth="2.5" />
        <rect x="19" y="21" width="26" height="14" rx="7" fill="#0f172a" />
        <circle cx="26" cy="28" r="3" fill="#38bdf8" />
        <circle cx="38" cy="28" r="3" fill="#38bdf8" />
        <path d="M18,56 Q32,42 46,56" fill="#fb7185" stroke="#fecdd3" strokeWidth="2" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 72 64" aria-hidden="true">
      <circle cx="20" cy="30" r="11" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="2" />
      <circle cx="52" cy="30" r="11" fill="#34d399" stroke="#d1fae5" strokeWidth="2" />
      <circle cx="36" cy="24" r="13" fill="#a78bfa" stroke="#ede9fe" strokeWidth="2.5" />
      <path d="M12,56 Q36,38 60,56" fill="#6366f1" stroke="#c7d2fe" strokeWidth="2" />
    </svg>
  );
};

interface LessonInfo {
  title: string;
  intro: (name: string) => string;
  visualKind:
    | 'add'
    | 'sub'
    | 'mul'
    | 'div'
    | 'frac'
    | 'frac_ops'
    | 'past'
    | 'present'
    | 'future'
    | 'music_bells'
    | 'generic';
  conjVerb?: string;
  conjugations?: Record<PronounKey, string>;
}

const LESSONS: Record<string, LessonInfo> = {
  math_add: {
    title: '¡Aprende a Sumar!',
    intro: (n) => `¡Hola ${n}! Sumar es juntar grupos para saber cuántos hay en total. Toca cada objeto para llevarlo al reactor.`,
    visualKind: 'add',
  },
  math_sub: {
    title: '¡Aprende a Restar!',
    intro: (n) => `¡Hola ${n}! Restar es quitar elementos de un grupo. Lanza tu láser a los meteoritos y cuenta cuántos quedan.`,
    visualKind: 'sub',
  },
  math_mul: {
    title: '¡Multiplicar en Grupos!',
    intro: (n) => `¡Hola ${n}! Multiplicar es sumar cápsulas iguales. Llena cada cápsula y verás qué rápido crece el total.`,
    visualKind: 'mul',
  },
  math_div: {
    title: '¡Reparto Justo!',
    intro: (n) => `¡Hola ${n}! Dividir es repartir en partes iguales para que todos tengan lo mismo.`,
    visualKind: 'div',
  },
  math_frac: {
    title: '¡Cortador de Fracciones!',
    intro: (n) => `¡Hola ${n}! Una fracción muestra cuántas rebanadas encendemos de una pizza dividida en partes iguales.`,
    visualKind: 'frac',
  },
  math_frac_ops: {
    title: '¡Fusión de Escudos!',
    intro: (n) => `¡Hola ${n}! Cuando el número de abajo es igual, juntamos o quitamos solo las partes de arriba en el anillo.`,
    visualKind: 'frac_ops',
  },
  time_past: {
    title: 'Tiempo Pasado (Ayer)',
    intro: (n) => `¡Hola ${n}! El pasado son acciones que ya ocurrieron ayer. Toca cada personaje para escuchar cómo cambia el verbo.`,
    visualKind: 'past',
    conjVerb: 'estar',
    conjugations: {
      yo: 'Yo estuve',
      tu: 'Tú estuviste',
      el: 'Él estuvo',
      nosotros: 'Nosotros estuvimos',
    },
  },
  time_present: {
    title: 'Tiempo Presente (Hoy)',
    intro: (n) => `¡Hola ${n}! El presente son acciones que hacemos hoy, ahora mismo. Toca cada personaje para escucharlo.`,
    visualKind: 'present',
    conjVerb: 'jugar',
    conjugations: {
      yo: 'Yo juego',
      tu: 'Tú juegas',
      el: 'Él juega',
      nosotros: 'Nosotros jugamos',
    },
  },
  time_future: {
    title: 'Tiempo Futuro (Mañana)',
    intro: (n) => `¡Hola ${n}! El futuro son acciones que ocurrirán mañana o después. Toca cada personaje para escucharlo.`,
    visualKind: 'future',
    conjVerb: 'viajar',
    conjugations: {
      yo: 'Yo viajaré',
      tu: 'Tú viajarás',
      el: 'Él viajará',
      nosotros: 'Nosotros viajaremos',
    },
  },
  music_echo: {
    title: '¡Eco de Campanitas!',
    intro: (n) => `¡Hola ${n}! Estas son las 7 campanitas de colores: DO, RE, MI, FA, SOL, LA y SI. Tócalas libremente antes de escuchar el eco.`,
    visualKind: 'music_bells',
  },
  music_glue: {
    title: '¡El Glue Mágico!',
    intro: (n) => `¡Hola ${n}! Cuando varias notas amigas suenan juntas con líneas de luz, forman un acorde feliz. ¡Pruébalas aquí!`,
    visualKind: 'music_bells',
  },
  music_tension: {
    title: '¡Tensión y Casa DO!',
    intro: (n) => `¡Hola ${n}! SOL y SI nos dan emoción en el aire, y la campanita Roja DO nos abraza con calma como llegar a casa.`,
    visualKind: 'music_bells',
  },
  music_modes: {
    title: '¡El Tren de los Sabores!',
    intro: (n) => `¡Hola ${n}! Una misma melodía puede ser Alegre, Mágica, Épica o Misteriosa según las campanitas que suban al tren.`,
    visualKind: 'music_bells',
  },
};

export const MiniLessonModal: React.FC<{
  galaxy: GalaxyType;
  planetId?: string;
  titleFallback: string;
  profileName: string;
  avatar: AvatarConfig;
  onStart: () => void;
}> = ({ galaxy, planetId, titleFallback, profileName, avatar, onStart }) => {
  const key = planetId || '';
  const info: LessonInfo = LESSONS[key] || {
    title: titleFallback,
    intro: (n) => `¡Hola ${n}! Hoy exploraremos ${titleFallback}. Mira el ejemplo y cuando estés listo, ¡empezamos!`,
    visualKind: 'generic',
  };

  const [activePronoun, setActivePronoun] = useState<PronounKey>('yo');

  useEffect(() => {
    speakText(info.intro(profileName));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return (
    <main className="relative z-10 min-h-dvh mx-auto max-w-2xl px-4 py-6 flex flex-col justify-center space-y-5">
      <div className="flex items-center justify-between text-xs font-bold">
        <span className="text-amber-300 inline-flex items-center gap-1.5">
          <Lightbulb className="w-4 h-4" /> Bienvenida y Mini-Clase
        </span>
        <span className="text-slate-400">Sin reloj</span>
      </div>

      <section className="rounded-3xl border-2 border-cyan-400/40 bg-[#0d1735]/95 p-6 sm:p-7 space-y-5 anim-pop-in">
        <div className="flex items-center justify-between gap-3">
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
            {info.title}
          </h1>
          <button
            type="button"
            onClick={() => speakText(info.intro(profileName))}
            aria-label="Escuchar explicación"
            className="min-h-[46px] min-w-[46px] rounded-xl border border-slate-700 bg-slate-900/80 text-cyan-300 flex items-center justify-center shrink-0"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>

        <CompanionGuide mood="welcome" message={info.intro(profileName)} size={62} compact />

        {/* Interactive Visual Demonstration */}
        {info.conjugations ? (
          <div className="rounded-2xl bg-[#081128] border border-slate-800 p-4 space-y-4">
            <div className="text-center text-xs font-bold text-violet-300">
              Toca cada personaje para escuchar cómo cambia el verbo "{info.conjVerb}":
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {PRONOUN_CARDS.map((pc) => {
                const active = activePronoun === pc.key;
                const phrase = info.conjugations![pc.key];
                return (
                  <button
                    key={pc.key}
                    type="button"
                    onClick={() => {
                      sfxPop();
                      setActivePronoun(pc.key);
                      speakText(phrase, 0.9);
                    }}
                    className={`p-3 rounded-2xl border-2 flex flex-col items-center gap-1.5 transition active:scale-95 ${
                      active ? 'border-white scale-[1.03]' : 'border-slate-700 bg-slate-900/70'
                    }`}
                    style={{
                      backgroundColor: active ? `${pc.color}22` : undefined,
                    }}
                  >
                    <PronounAvatarSVG pronoun={pc.key} avatar={avatar} size={50} />
                    <span className="text-xs font-extrabold text-white">{pc.label}</span>
                  </button>
                );
              })}
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-slate-700 py-3 px-4 text-center font-display text-2xl font-extrabold text-amber-300">
              {info.conjugations[activePronoun]}
            </div>
          </div>
        ) : info.visualKind === 'add' ? (
          <div className="rounded-2xl bg-[#081128] border border-slate-800 p-5 flex items-center justify-center gap-4">
            <div className="flex gap-1.5 animate-bounce">
              <Star className="w-8 h-8 fill-cyan-300 text-cyan-200" />
              <Star className="w-8 h-8 fill-cyan-300 text-cyan-200" />
            </div>
            <span className="font-display text-3xl font-extrabold text-white">+</span>
            <div className="flex gap-1.5 animate-bounce" style={{ animationDelay: '0.2s' }}>
              <Star className="w-8 h-8 fill-amber-300 text-amber-200" />
            </div>
            <span className="font-display text-3xl font-extrabold text-emerald-300">= 3</span>
          </div>
        ) : info.visualKind === 'sub' ? (
          <div className="rounded-2xl bg-[#081128] border border-slate-800 p-5 flex items-center justify-center gap-3 text-2xl font-display font-extrabold text-white">
            <span>☄️☄️☄️☄️</span>
            <span className="text-rose-400">− 1 =</span>
            <span className="text-emerald-300">3</span>
          </div>
        ) : info.visualKind === 'mul' ? (
          <div className="rounded-2xl bg-[#081128] border border-slate-800 p-5 flex items-center justify-center gap-3 flex-wrap">
            {[0, 1, 2].map((i) => (
              <div key={i} className="px-3 py-2 rounded-xl border border-indigo-400 bg-indigo-500/20 text-amber-300 font-bold text-sm">
                ★★
              </div>
            ))}
            <span className="font-display text-2xl font-extrabold text-white">= 6</span>
          </div>
        ) : info.visualKind === 'div' ? (
          <div className="rounded-2xl bg-[#081128] border border-slate-800 p-5 flex items-center justify-center gap-5">
            <div className="text-center">
              <div className="text-xl">●●</div>
              <div className="text-[11px] font-bold text-emerald-300">Amigo 1</div>
            </div>
            <div className="text-center">
              <div className="text-xl">●●</div>
              <div className="text-[11px] font-bold text-emerald-300">Amigo 2</div>
            </div>
            <span className="font-display text-xl font-extrabold text-white">4 ÷ 2 = 2</span>
          </div>
        ) : info.visualKind === 'frac' || info.visualKind === 'frac_ops' ? (
          <div className="rounded-2xl bg-[#081128] border border-slate-800 p-5 flex items-center justify-center gap-4">
            <svg viewBox="0 0 80 80" className="w-20 h-20">
              <circle cx="40" cy="40" r="34" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
              <path d="M40,40 L40,6 A34,34 0 0,1 74,40 Z" fill="#facc15" />
              <path d="M40,40 L74,40 A34,34 0 0,1 40,74 Z" fill={info.visualKind === 'frac_ops' ? '#fb7185' : '#1e293b'} />
            </svg>
            <span className="font-display text-3xl font-extrabold text-amber-300">
              {info.visualKind === 'frac_ops' ? '1/4 + 1/4 = 2/4' : '1 / 4'}
            </span>
          </div>
        ) : info.visualKind === 'music_bells' ? (
          <div className="space-y-2">
            <FreeBellPiano compact />
          </div>
        ) : (
          <div className="rounded-2xl bg-[#081128] border border-slate-800 p-5 text-center text-sm text-cyan-200 font-semibold">
            {galaxy === 'reading'
              ? 'Mira el dibujo, escucha la pista y usa tu voz.'
              : galaxy === 'moral'
              ? 'Ponte en los zapatos de los demás antes de elegir.'
              : galaxy === 'music'
              ? 'Escucha los colores de cada campanita y disfruta la música.'
              : 'Escucha con atención y diviértete aprendiendo.'}
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            sfxTap();
            onStart();
          }}
          className="w-full min-h-[60px] rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-display font-extrabold text-lg inline-flex items-center justify-center gap-2 transition active:scale-[0.98]"
        >
          <Play className="w-5 h-5 fill-slate-950" />
          ¡Listo, vamos a practicar!
        </button>
      </section>
    </main>
  );
};
