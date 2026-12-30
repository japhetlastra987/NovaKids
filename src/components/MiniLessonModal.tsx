import React, { useEffect, useState } from 'react';
import { Check, Lightbulb, Play, Star, Volume2 } from 'lucide-react';
import { AvatarConfig, GalaxyType } from '../types';
import { AvatarSVG } from './VectorArt';
import { CompanionGuide } from './CompanionGuide';
import { FreeBellPiano } from './MusicalBells';
import { sfxPop, sfxTap } from '../lib/audio';
import { cancelSpeech, speakText, speakTextAsync } from '../lib/speech';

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

export const AnticipationBar: React.FC<{
  activeStep: 1 | 2 | 3 | 4;
}> = ({ activeStep }) => {
  const steps: Array<{ id: 1 | 2 | 3 | 4; label: string }> = [
    { id: 1, label: 'Escuchar' },
    { id: 2, label: 'Ejemplo' },
    { id: 3, label: 'Listo' },
    { id: 4, label: 'Tu turno' },
  ];
  return (
    <nav aria-label="Pasos de la lección" className="flex items-center justify-between gap-1.5">
      {steps.map((st, idx) => {
        const done = st.id < activeStep;
        const current = st.id === activeStep;
        return (
          <React.Fragment key={st.id}>
            <div
              className={`flex items-center gap-1.5 text-[11px] font-semibold whitespace-nowrap ${
                current ? 'text-cyan-200' : done ? 'text-emerald-300' : 'text-slate-500'
              }`}
            >
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold border ${
                  current
                    ? 'border-cyan-300 bg-cyan-500/25 text-white'
                    : done
                      ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                      : 'border-slate-700 bg-slate-900 text-slate-500'
                }`}
              >
                {done ? <Check className="w-3.5 h-3.5" /> : st.id}
              </span>
              <span className="hidden sm:inline">{st.label}</span>
            </div>
            {idx < steps.length - 1 && (
              <div
                className={`flex-1 h-0.5 rounded-full ${
                  done ? 'bg-emerald-400/60' : 'bg-slate-800'
                }`}
              />
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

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
  demoNarration: string;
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
    title: 'Sumar es juntar',
    intro: (n) => `Hola ${n}. Hoy vamos a juntar asteroides y estrellas para saber cuántos hay en total.`,
    demoNarration: 'Mira el ejemplo: dos estrellas más una estrella hacen tres estrellas en total.',
    visualKind: 'add',
  },
  math_sub: {
    title: 'Restar es quitar',
    intro: (n) => `Hola ${n}. Hoy vamos a quitar meteoritos con tu láser y contar cuántos quedan.`,
    demoNarration: 'Mira el ejemplo: había cuatro meteoritos, quitamos uno, y quedan tres.',
    visualKind: 'sub',
  },
  math_mul: {
    title: 'Grupos iguales',
    intro: (n) => `Hola ${n}. Hoy vamos a llenar cápsulas iguales para contar mucho más rápido.`,
    demoNarration: 'Mira el ejemplo: tres cápsulas con dos estrellas cada una dan seis estrellas.',
    visualKind: 'mul',
  },
  math_div: {
    title: 'Reparto justo',
    intro: (n) => `Hola ${n}. Hoy vamos a repartir baterías en partes iguales para dos amigos.`,
    demoNarration: 'Mira el ejemplo: cuatro baterías entre dos amigos. Cada uno recibe dos.',
    visualKind: 'div',
  },
  math_frac: {
    title: 'Partes iguales',
    intro: (n) => `Hola ${n}. Hoy vamos a encender rebanadas de un cristal dividido en partes iguales.`,
    demoNarration: 'Mira el ejemplo: una rebanada encendida de cuatro se escribe uno sobre cuatro.',
    visualKind: 'frac',
  },
  math_frac_ops: {
    title: 'Fusión de escudos',
    intro: (n) => `Hola ${n}. Hoy vamos a unir rebanadas del mismo tamaño en el escudo espacial.`,
    demoNarration: 'Mira el ejemplo: un cuarto más un cuarto son dos cuartos juntos.',
    visualKind: 'frac_ops',
  },
  time_past: {
    title: 'Ayer: Pasado',
    intro: (n) => `Hola ${n}. Hoy practicaremos palabras de ayer, cosas que ya ocurrieron.`,
    demoNarration: 'Mira el ejemplo: ayer yo estuve, ayer tú estuviste, ayer nosotros estuvimos.',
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
    title: 'Hoy: Presente',
    intro: (n) => `Hola ${n}. Hoy practicaremos acciones que ocurren hoy, ahora mismo.`,
    demoNarration: 'Mira el ejemplo: hoy yo juego, hoy tú juegas, hoy nosotros jugamos.',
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
    title: 'Mañana: Futuro',
    intro: (n) => `Hola ${n}. Hoy practicaremos acciones que pasarán mañana o después.`,
    demoNarration: 'Mira el ejemplo: mañana yo viajaré, mañana tú viajarás, mañana viajaremos.',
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
    title: 'Eco de Campanitas',
    intro: (n) => `Hola ${n}. Hoy escucharemos sonidos de colores con las siete campanitas.`,
    demoNarration: 'Primero escucha el orden de las campanitas. Después tú las tocas igual.',
    visualKind: 'music_bells',
  },
  music_glue: {
    title: 'El Glue Celestial',
    intro: (n) => `Hola ${n}. Hoy uniremos tres notas amigas con líneas de luz.`,
    demoNarration: 'Cuando tres campanitas amigas suenan juntas forman un acorde feliz.',
    visualKind: 'music_bells',
  },
  music_tension: {
    title: 'Tensión y Casa DO',
    intro: (n) => `Hola ${n}. Hoy llevaremos notas emocionantes a descansar a casa en DO.`,
    demoNarration: 'SOL y SI sienten emoción en el aire. La campanita roja DO da calma.',
    visualKind: 'music_bells',
  },
  music_modes: {
    title: 'Tren de Sabores',
    intro: (n) => `Hola ${n}. Hoy escucharemos cómo cambia el sentimiento de una melodía.`,
    demoNarration: 'Cada vagón cambia el sabor: alegre, celestial, épico o misterioso.',
    visualKind: 'music_bells',
  },
};

/**
 * Strict 4-phase neuro-inclusive state machine (Autism / ADHD friendly):
 * Phase 1 ('framing'): Voice greets and explains literally. ZERO action/answer buttons shown.
 * Phase 2 ('demo'): Visual step-by-step demonstration runs calmly with narration.
 * Phase 3 ('ready'): Single large button "Ahora te toca a ti" appears when child is ready.
 * Phase 4 ('challenge'): Handed over to MissionScreen.
 */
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
    intro: (n) => `Hola ${n}. Hoy vamos a practicar ${titleFallback} paso a paso.`,
    demoNarration: 'Observa con calma el ejemplo. Cuando termine, será tu turno.',
    visualKind: 'generic',
  };

  const [seqPhase, setSeqPhase] = useState<'framing' | 'demo' | 'ready'>('framing');
  const [demoStep, setDemoStep] = useState(0);
  const [activePronoun, setActivePronoun] = useState<PronounKey>('yo');

  useEffect(() => {
    let alive = true;
    let stepTimer: number | null = null;

    const runSequence = async () => {
      // PHASE 1: Voice First — hide all controls while speaking
      setSeqPhase('framing');
      setDemoStep(0);
      await speakTextAsync(info.intro(profileName), 0.9);
      if (!alive) return;

      // PHASE 2: Visual Step-by-Step Demonstration
      setSeqPhase('demo');
      setDemoStep(1);
      stepTimer = window.setInterval(() => {
        setDemoStep((s) => Math.min(3, s + 1));
      }, 950);

      await speakTextAsync(info.demoNarration, 0.9);
      if (stepTimer) window.clearInterval(stepTimer);
      if (!alive) return;

      setDemoStep(3);
      // PHASE 3: Ready button appears ONLY after demonstration completes
      setSeqPhase('ready');
    };

    runSequence();

    return () => {
      alive = false;
      if (stepTimer) window.clearInterval(stepTimer);
      cancelSpeech();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const activeNum: 1 | 2 | 3 = seqPhase === 'framing' ? 1 : seqPhase === 'demo' ? 2 : 3;

  return (
    <main className="relative z-10 min-h-dvh mx-auto max-w-2xl px-4 py-6 flex flex-col justify-center space-y-5">
      {/* Persistent Visual Anticipation Bar */}
      <AnticipationBar activeStep={activeNum} />

      <section className="rounded-3xl holo-panel holo-brackets p-6 sm:p-7 space-y-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-amber-300 inline-flex items-center gap-1.5">
              <Lightbulb className="w-3.5 h-3.5" />
              {seqPhase === 'framing'
                ? 'Paso 1: Escucha'
                : seqPhase === 'demo'
                  ? 'Paso 2: Mira el ejemplo'
                  : 'Paso 3: Cuando estés listo'}
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mt-0.5">
              {info.title}
            </h1>
          </div>
          {seqPhase === 'ready' && (
            <button
              type="button"
              onClick={() => speakText(`${info.intro(profileName)} ${info.demoNarration}`, 0.9)}
              aria-label="Volver a escuchar"
              className="min-h-[44px] min-w-[44px] rounded-xl border border-slate-700 bg-slate-900/80 text-cyan-300 flex items-center justify-center shrink-0"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* PHASE 1: VOICE ONLY — NO BUTTONS OR VISUAL DISTRACTIONS */}
        {seqPhase === 'framing' && (
          <div className="py-4 space-y-4">
            <CompanionGuide mood="welcome" message={info.intro(profileName)} size={72} />
            <p className="text-center text-xs text-slate-400">
              Escuchando explicación... luego verás el ejemplo.
            </p>
          </div>
        )}

        {/* PHASE 2 & 3: CALM VISUAL DEMO */}
        {(seqPhase === 'demo' || seqPhase === 'ready') && (
          <div className="space-y-4">
            <p className="text-sm text-cyan-100 leading-relaxed text-center">
              {info.demoNarration}
            </p>

            {info.conjugations ? (
              <div className="rounded-2xl bg-[#081128] border border-slate-800 p-4 space-y-3">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {PRONOUN_CARDS.map((pc) => {
                    const active = activePronoun === pc.key;
                    const phrase = info.conjugations![pc.key];
                    return (
                      <button
                        key={pc.key}
                        type="button"
                        disabled={seqPhase === 'demo'}
                        onClick={() => {
                          sfxPop();
                          setActivePronoun(pc.key);
                          speakText(phrase, 0.9);
                        }}
                        className={`p-3 rounded-2xl border flex flex-col items-center gap-1.5 transition ${
                          active ? 'border-white bg-slate-800' : 'border-slate-700 bg-slate-900/70'
                        }`}
                      >
                        <PronounAvatarSVG pronoun={pc.key} avatar={avatar} size={48} />
                        <span className="text-xs font-semibold text-white">{pc.label}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="rounded-xl bg-slate-900/90 border border-slate-700 py-3 px-4 text-center font-display text-2xl font-bold text-amber-300">
                  {info.conjugations[activePronoun]}
                </div>
              </div>
            ) : info.visualKind === 'add' ? (
              <div className="rounded-2xl bg-[#081128] border border-slate-800 p-5 flex items-center justify-center gap-4">
                <div className="flex gap-1.5">
                  <Star className="w-8 h-8 fill-cyan-300 text-cyan-200" />
                  <Star className="w-8 h-8 fill-cyan-300 text-cyan-200" />
                </div>
                {demoStep >= 1 && <span className="font-display text-3xl font-bold text-white">+</span>}
                {demoStep >= 2 && (
                  <div className="flex gap-1.5">
                    <Star className="w-8 h-8 fill-amber-300 text-amber-200" />
                  </div>
                )}
                {demoStep >= 3 && (
                  <span className="font-display text-3xl font-bold text-emerald-300">= 3</span>
                )}
              </div>
            ) : info.visualKind === 'sub' ? (
              <div className="rounded-2xl bg-[#081128] border border-slate-800 p-5 flex items-center justify-center gap-3 text-2xl font-display font-bold text-white">
                <span>☄️☄️☄️☄️</span>
                {demoStep >= 2 && <span className="text-rose-300">− 1</span>}
                {demoStep >= 3 && <span className="text-emerald-300">= 3</span>}
              </div>
            ) : info.visualKind === 'mul' ? (
              <div className="rounded-2xl bg-[#081128] border border-slate-800 p-5 flex items-center justify-center gap-3 flex-wrap">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className={`px-3 py-2 rounded-xl border text-amber-300 font-bold text-sm transition-opacity ${
                      demoStep >= i + 1 ? 'opacity-100 border-indigo-400 bg-indigo-500/20' : 'opacity-20 border-slate-700'
                    }`}
                  >
                    ★★
                  </div>
                ))}
                {demoStep >= 3 && <span className="font-display text-2xl font-bold text-white">= 6</span>}
              </div>
            ) : info.visualKind === 'div' ? (
              <div className="rounded-2xl bg-[#081128] border border-slate-800 p-5 flex items-center justify-center gap-5">
                <div className="text-center">
                  <div className="text-xl text-cyan-200">●●</div>
                  <div className="text-[11px] font-semibold text-emerald-300">Amigo 1</div>
                </div>
                <div className="text-center">
                  <div className="text-xl text-cyan-200">●●</div>
                  <div className="text-[11px] font-semibold text-emerald-300">Amigo 2</div>
                </div>
                {demoStep >= 2 && (
                  <span className="font-display text-xl font-bold text-white">4 ÷ 2 = 2</span>
                )}
              </div>
            ) : info.visualKind === 'frac' || info.visualKind === 'frac_ops' ? (
              <div className="rounded-2xl bg-[#081128] border border-slate-800 p-5 flex items-center justify-center gap-4">
                <svg viewBox="0 0 80 80" className="w-20 h-20">
                  <circle cx="40" cy="40" r="34" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
                  <path d="M40,40 L40,6 A34,34 0 0,1 74,40 Z" fill="#facc15" />
                  {info.visualKind === 'frac_ops' && demoStep >= 2 && (
                    <path d="M40,40 L74,40 A34,34 0 0,1 40,74 Z" fill="#fb7185" />
                  )}
                </svg>
                <span className="font-display text-2xl sm:text-3xl font-bold text-amber-300">
                  {info.visualKind === 'frac_ops' ? '1/4 + 1/4 = 2/4' : '1 / 4'}
                </span>
              </div>
            ) : info.visualKind === 'music_bells' ? (
              <FreeBellPiano compact />
            ) : (
              <div className="rounded-2xl bg-[#081128] border border-slate-800 p-5 text-center text-sm text-cyan-200 font-medium">
                {galaxy === 'reading'
                  ? 'Mira el dibujo, escucha la pista y usa tu voz.'
                  : galaxy === 'moral'
                    ? 'Piensa en qué acción cuida el corazón de los demás.'
                    : galaxy === 'music'
                      ? 'Escucha los colores de cada campanita.'
                      : 'Observa paso a paso y responde con calma.'}
              </div>
            )}
          </div>
        )}

        {/* PHASE 3: SINGLE CLEAR START BUTTON */}
        {seqPhase === 'ready' && (
          <button
            type="button"
            onClick={() => {
              sfxTap();
              onStart();
            }}
            className="w-full min-h-[60px] rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-display font-bold text-lg inline-flex items-center justify-center gap-2 transition active:scale-[0.98]"
          >
            <Play className="w-5 h-5 fill-slate-950" />
            Ahora te toca a ti
          </button>
        )}
      </section>
    </main>
  );
};
