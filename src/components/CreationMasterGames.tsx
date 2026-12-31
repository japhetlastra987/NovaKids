import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bird,
  Check,
  CheckCircle2,
  CloudRain,
  Heart,
  HelpCircle,
  PawPrint,
  Rainbow,
  RotateCcw,
  Ship,
  Sparkles,
  Star,
  Sun,
  TreePine,
  Volume2,
  Waves,
} from 'lucide-react';
import {
  ADAM_EVE_ANIMALS,
  ADAM_EVE_BODY_PART_QUIZ,
  ADAM_EVE_DID_GOD_CREATE,
  BabySensoryItem,
  CREATION_DAY_CLASSIFY_ITEMS,
  CREATION_MIXED_COUNTS,
  CREATION_REFLECTION_QUESTIONS,
  CREATION_STEWARDSHIP_OPTIONS,
  CREATION_WORD_SEARCH_GRID,
  CREATION_WORD_SEARCH_WORDS,
  CreationAnimalKey,
  MindMapSlot,
  MixedAnimalKey,
  NOAH_CHARACTER_TRAITS,
  NOAH_FOOD_MATCHES,
  NOAH_HABITAT_ITEMS,
  NOAH_SIN_VS_GOOD,
  NOAH_TRUE_FALSE,
  ReflectionQuestion,
  VerseMatchItem,
  WordSearchWord,
} from '../lib/creationLessonsData';
import { CreationAnimalSVG, DayIconBadge, SmallCountIconSVG } from './CreationSvgArt';
import { sfxOk, sfxPop, sfxSoftHint, sfxTap } from '../lib/audio';
import { speakText } from '../lib/speech';

export interface MiniGameProps {
  onComplete: () => void;
  onMistake: (isImpulsive: boolean) => void;
}

const ANIMAL_NAMES: Record<CreationAnimalKey, string> = {
  leon: 'León',
  elefante: 'Elefante',
  erizo: 'Erizo',
  cangrejo: 'Cangrejo',
  cocodrilo: 'Cocodrilo',
};

const ALL_FIVE_ANIMALS: CreationAnimalKey[] = [
  'leon',
  'elefante',
  'erizo',
  'cangrejo',
  'cocodrilo',
];

function usePromptTimestamp(dep: unknown) {
  const ref = useRef<number>(Date.now());
  useEffect(() => {
    ref.current = Date.now();
  }, [dep]);
  return () => Date.now() - ref.current < 1500;
}

/* =====================================================================
   MODO BEBÉS (0–2 años) · Explorador Sensorial Visual y Auditivo
   ===================================================================== */
function renderSensoryIcon(hint: BabySensoryItem['emojiHint'], color: string) {
  const cls = 'w-11 h-11 sm:w-12 sm:h-12';
  const style = { color };
  switch (hint) {
    case 'sun':
      return <Sun className={cls} style={style} />;
    case 'wave':
      return <Waves className={cls} style={style} />;
    case 'tree':
      return <TreePine className={cls} style={style} />;
    case 'star':
      return <Star className={cls} style={style} />;
    case 'bird':
      return <Bird className={cls} style={style} />;
    case 'lion':
      return <PawPrint className={cls} style={style} />;
    case 'heart':
      return <Heart className={cls} style={style} />;
    case 'rain':
      return <CloudRain className={cls} style={style} />;
    case 'ark':
      return <Ship className={cls} style={style} />;
    case 'rainbow':
      return <Rainbow className={cls} style={style} />;
  }
}

export const BabySensoryExplorer: React.FC<{
  items: BabySensoryItem[];
  onFinish: () => void;
}> = ({ items, onFinish }) => {
  const [tapped, setTapped] = useState<string[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);

  const handleTap = (item: BabySensoryItem) => {
    sfxPop();
    setActiveId(item.id);
    speakText(item.phrase);
    if (!tapped.includes(item.id)) {
      setTapped((prev) => [...prev, item.id]);
    }
    window.setTimeout(() => {
      setActiveId((cur) => (cur === item.id ? null : cur));
    }, 850);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-center gap-2 text-sm font-semibold text-cyan-100">
        <Volume2 className="w-5 h-5 text-amber-300" />
        <span>Toca cada dibujo para escuchar</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
        {items.map((item) => {
          const seen = tapped.includes(item.id);
          const active = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleTap(item)}
              className={`min-h-[126px] rounded-3xl border-2 p-4 flex flex-col items-center justify-center gap-2.5 transition-transform duration-200 ${
                active
                  ? 'scale-105 bg-white/15'
                  : seen
                    ? 'bg-emerald-500/12'
                    : 'bg-[#081533]/85 hover:scale-[1.02]'
              }`}
              style={{
                borderColor: active ? item.color : seen ? `${item.color}aa` : `${item.color}55`,
                boxShadow: active ? `0 0 24px ${item.color}55` : undefined,
              }}
            >
              {renderSensoryIcon(item.emojiHint, item.color)}
              <span className="font-display text-lg font-bold text-white">{item.label}</span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => {
          sfxOk();
          onFinish();
        }}
        className="w-full min-h-[58px] rounded-3xl holo-btn-gold font-display text-lg font-bold flex items-center justify-center gap-2"
      >
        <Sparkles className="w-5 h-5" />
        ¡Ya exploré! (+1 ★)
      </button>
    </div>
  );
};

/* =====================================================================
   LA CREACIÓN · 3–5 años · "Hágase la luz" (Siluetas)
   ===================================================================== */
export const LightShadowMatchGame: React.FC<MiniGameProps> = ({ onComplete, onMistake }) => {
  const [idx, setIdx] = useState(0);
  const [lit, setLit] = useState(false);
  const [hint, setHint] = useState('');
  const isImpulsive = usePromptTimestamp(idx);

  const target = ALL_FIVE_ANIMALS[idx];
  const options = useMemo(() => {
    const others = ALL_FIVE_ANIMALS.filter((a) => a !== target);
    const picked = [target, others[idx % others.length], others[(idx + 2) % others.length]];
    return [...picked].sort((a, b) => a.localeCompare(b));
  }, [target, idx]);

  const handlePick = (animal: CreationAnimalKey) => {
    if (lit) return;
    if (animal === target) {
      sfxOk();
      setLit(true);
      setHint(`¡Hágase la luz! Era el ${ANIMAL_NAMES[target]}.`);
      window.setTimeout(() => {
        if (idx + 1 >= ALL_FIVE_ANIMALS.length) {
          onComplete();
        } else {
          setIdx(idx + 1);
          setLit(false);
          setHint('');
        }
      }, 950);
    } else {
      sfxSoftHint();
      onMistake(isImpulsive());
      setHint('Observa con calma la forma de la sombra y vuelve a intentarlo.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-semibold text-amber-200">
        <span className="inline-flex items-center gap-1.5">
          <Sun className="w-4 h-4 text-amber-300" /> “Hágase la luz” · Siluetas
        </span>
        <span className="tabular-nums">
          {idx + 1} / {ALL_FIVE_ANIMALS.length}
        </span>
      </div>

      <div
        className={`rounded-2xl border p-6 flex flex-col items-center justify-center gap-3 transition-colors duration-300 ${
          lit
            ? 'border-amber-300/70 bg-amber-300/15'
            : 'border-indigo-300/25 bg-[#050b1c]'
        }`}
      >
        <div className="text-xs font-semibold text-slate-300">
          {lit ? '¡Luz encendida!' : '¿Qué animal se esconde en la oscuridad?'}
        </div>
        <CreationAnimalSVG animal={target} silhouette={!lit} size={200} />
        {lit && (
          <div className="font-display text-lg font-bold text-amber-200">
            {ANIMAL_NAMES[target]}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            disabled={lit}
            onClick={() => handlePick(opt)}
            className="min-h-[54px] px-4 rounded-2xl border border-cyan-300/35 bg-[#0a1836] hover:border-amber-300 text-white font-display font-bold text-base transition active:scale-95"
          >
            {ANIMAL_NAMES[opt]}
          </button>
        ))}
      </div>

      {hint && (
        <div
          className={`rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm ${
            lit
              ? 'border-emerald-300/50 bg-emerald-500/15 text-emerald-100'
              : 'border-amber-300/40 bg-amber-500/12 text-amber-100'
          }`}
        >
          {hint}
        </div>
      )}
    </div>
  );
};

/* =====================================================================
   LA CREACIÓN · 3–5 años · Conteo (Día 4 estrellas, Día 5 aves y peces)
   ===================================================================== */
const COUNT_ROUNDS: Array<{
  title: string;
  question: string;
  kind: MixedAnimalKey;
  count: number;
  options: number[];
}> = [
  { title: 'Día 4 · Cielo nocturno', question: '¿Cuántas estrellas creó Dios en este cielo?', kind: 'estrella', count: 6, options: [4, 6, 8] },
  { title: 'Día 5 · Aves del cielo', question: '¿Cuántos pájaros vuelan en el cielo?', kind: 'pajaro', count: 7, options: [5, 6, 7] },
  { title: 'Día 5 · Peces del mar', question: '¿Cuántos peces nadan en el océano?', kind: 'pez', count: 5, options: [3, 5, 7] },
];

export const CreationCountGame: React.FC<MiniGameProps> = ({ onComplete, onMistake }) => {
  const [roundIdx, setRoundIdx] = useState(0);
  const [done, setDone] = useState(false);
  const [msg, setMsg] = useState('');
  const isImpulsive = usePromptTimestamp(roundIdx);

  const round = COUNT_ROUNDS[roundIdx];

  const handlePick = (n: number) => {
    if (done) return;
    if (n === round.count) {
      sfxOk();
      setDone(true);
      setMsg(`¡Muy bien! Contaste ${round.count}.`);
      window.setTimeout(() => {
        if (roundIdx + 1 >= COUNT_ROUNDS.length) onComplete();
        else {
          setRoundIdx(roundIdx + 1);
          setDone(false);
          setMsg('');
        }
      }, 900);
    } else {
      sfxSoftHint();
      onMistake(isImpulsive());
      setMsg('Cuenta despacito uno por uno tocando cada dibujo en la pantalla.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-semibold text-cyan-200">
        <span>{round.title}</span>
        <span className="tabular-nums">
          {roundIdx + 1} / {COUNT_ROUNDS.length}
        </span>
      </div>

      <p className="font-display text-lg font-bold text-white">{round.question}</p>

      <div className="holo-well rounded-2xl border border-cyan-300/25 p-5 flex flex-wrap items-center justify-center gap-3.5 min-h-[120px]">
        {Array.from({ length: round.count }).map((_, i) => (
          <div
            key={`${roundIdx}-${i}`}
            className="p-2 rounded-xl bg-white/5 border border-white/10"
          >
            <SmallCountIconSVG kind={round.kind} size={44} />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-3">
        {round.options.map((opt) => (
          <button
            key={opt}
            type="button"
            disabled={done}
            onClick={() => handlePick(opt)}
            className="min-h-[60px] rounded-2xl border border-cyan-300/40 bg-[#0b1938] hover:border-amber-300 text-2xl font-display font-extrabold text-white transition active:scale-95"
          >
            {opt}
          </button>
        ))}
      </div>

      {msg && (
        <div
          className={`rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm ${
            done
              ? 'border-emerald-300/50 bg-emerald-500/15 text-emerald-100'
              : 'border-amber-300/40 bg-amber-500/12 text-amber-100'
          }`}
        >
          {msg}
        </div>
      )}
    </div>
  );
};

/* =====================================================================
   LA CREACIÓN · 3–5 años · Rompecabezas de 3 piezas (cabeza, cuerpo, cola)
   ===================================================================== */
const PUZZLE_ANIMALS: CreationAnimalKey[] = ['leon', 'cocodrilo', 'elefante'];
const SLICE_LABELS: Record<0 | 1 | 2, string> = { 0: 'Cabeza', 1: 'Cuerpo', 2: 'Cola' };

export const ThreePieceAnimalPuzzle: React.FC<MiniGameProps> = ({ onComplete, onMistake }) => {
  const [idx, setIdx] = useState(0);
  const [placed, setPlaced] = useState<Array<0 | 1 | 2>>([]);
  const [msg, setMsg] = useState('Toca las piezas en orden: primero cabeza, luego cuerpo y al final cola.');
  const isImpulsive = usePromptTimestamp(`${idx}-${placed.length}`);

  const animal = PUZZLE_ANIMALS[idx];
  const trayOrder: Array<0 | 1 | 2> = useMemo(
    () => (idx === 0 ? [2, 0, 1] : idx === 1 ? [1, 2, 0] : [2, 1, 0]),
    [idx]
  );

  const handlePiece = (slice: 0 | 1 | 2) => {
    const expected = placed.length as 0 | 1 | 2;
    if (placed.includes(slice)) return;
    if (slice === expected) {
      sfxPop();
      const next = [...placed, slice];
      setPlaced(next);
      if (next.length === 3) {
        sfxOk();
        setMsg(`¡Armaste al ${ANIMAL_NAMES[animal]}!`);
        window.setTimeout(() => {
          if (idx + 1 >= PUZZLE_ANIMALS.length) onComplete();
          else {
            setIdx(idx + 1);
            setPlaced([]);
            setMsg('Ahora toca en orden: cabeza, cuerpo y cola.');
          }
        }, 1000);
      } else {
        setMsg(`¡Bien! Ahora busca la pieza: ${SLICE_LABELS[next.length as 0 | 1 | 2]}.`);
      }
    } else {
      sfxSoftHint();
      onMistake(isImpulsive());
      setMsg(`Primero necesitamos la pieza: ${SLICE_LABELS[expected]}.`);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-semibold text-pink-200">
        <span>Día 6 · Rompecabezas de 3 piezas ({ANIMAL_NAMES[animal]})</span>
        <span className="tabular-nums">
          {idx + 1} / {PUZZLE_ANIMALS.length}
        </span>
      </div>

      <div className="holo-well rounded-2xl border border-pink-300/30 p-4 flex items-center justify-center gap-1 min-h-[126px]">
        {([0, 1, 2] as const).map((slot) => (
          <div
            key={slot}
            className={`w-[72px] h-[112px] rounded-xl border-2 border-dashed flex flex-col items-center justify-center overflow-hidden transition ${
              placed.includes(slot)
                ? 'border-emerald-300/80 bg-emerald-500/10'
                : 'border-slate-600 bg-slate-900/50'
            }`}
          >
            {placed.includes(slot) ? (
              <CreationAnimalSVG animal={animal} slice={slot} size={156} />
            ) : (
              <span className="text-[10px] font-bold text-slate-400">{SLICE_LABELS[slot]}</span>
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        {trayOrder.map((slice) => {
          const used = placed.includes(slice);
          return (
            <button
              key={slice}
              type="button"
              disabled={used}
              onClick={() => handlePiece(slice)}
              className={`p-2.5 rounded-2xl border flex flex-col items-center gap-1.5 transition active:scale-95 ${
                used
                  ? 'opacity-30 border-slate-700 bg-slate-900/40'
                  : 'border-cyan-300/40 bg-[#0b1938] hover:border-amber-300'
              }`}
            >
              <CreationAnimalSVG animal={animal} slice={slice} size={110} />
              <span className="text-xs font-bold text-slate-200">{SLICE_LABELS[slice]}</span>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-cyan-300/25 bg-[#07122b] px-3.5 py-2.5 text-xs sm:text-sm text-cyan-100">
        {msg}
      </div>
    </div>
  );
};

/* =====================================================================
   LA CREACIÓN · 6–8 años · Reto "¿Qué día se hizo?"
   ===================================================================== */
export const WhichDayClassifierGame: React.FC<MiniGameProps> = ({ onComplete, onMistake }) => {
  const [idx, setIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [msg, setMsg] = useState('');
  const isImpulsive = usePromptTimestamp(idx);

  const item = CREATION_DAY_CLASSIFY_ITEMS[idx];

  const handleDay = (day: number) => {
    if (solved) return;
    if (day === item.day) {
      sfxOk();
      setSolved(true);
      setMsg(`¡Correcto! Día ${item.day}: ${item.detail}`);
      window.setTimeout(() => {
        if (idx + 1 >= CREATION_DAY_CLASSIFY_ITEMS.length) onComplete();
        else {
          setIdx(idx + 1);
          setSolved(false);
          setMsg('');
        }
      }, 950);
    } else {
      sfxSoftHint();
      onMistake(isImpulsive());
      setMsg('Recuerda el orden: Día 1 luz, Día 2 cielo y mar, Día 3 plantas, Día 4 sol y luna, Día 5 peces y aves, Día 6 animales y personas, Día 7 descanso.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-semibold text-amber-200">
        <span>¿Qué día se hizo?</span>
        <span className="tabular-nums">
          {idx + 1} / {CREATION_DAY_CLASSIFY_ITEMS.length}
        </span>
      </div>

      <div className="holo-well rounded-2xl border border-amber-300/30 p-5 flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
          <DayIconBadge kind={item.iconKey} size={42} />
        </div>
        <div>
          <div className="text-xs text-cyan-200 font-semibold">Toca el número de día correcto</div>
          <div className="font-display text-xl font-bold text-white">{item.label}</div>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
        {[1, 2, 3, 4, 5, 6, 7].map((d) => (
          <button
            key={d}
            type="button"
            disabled={solved}
            onClick={() => handleDay(d)}
            className={`min-h-[54px] rounded-xl border font-display font-extrabold text-lg transition active:scale-95 ${
              solved && d === item.day
                ? 'border-emerald-300 bg-emerald-500/25 text-emerald-100'
                : 'border-cyan-300/35 bg-[#0a1836] text-white hover:border-amber-300'
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      {msg && (
        <div
          className={`rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm ${
            solved
              ? 'border-emerald-300/50 bg-emerald-500/15 text-emerald-100'
              : 'border-amber-300/40 bg-amber-500/12 text-amber-100'
          }`}
        >
          {msg}
        </div>
      )}
    </div>
  );
};

/* =====================================================================
   COMPARTIDO · Sopa de Letras Interactiva (La Creación / El Arca de Noé)
   ===================================================================== */
export const WordSearchGame: React.FC<
  MiniGameProps & {
    title: string;
    grid: string[][];
    words: WordSearchWord[];
    accentNote?: string;
  }
> = ({ title, grid, words, accentNote, onComplete, onMistake }) => {
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [startCell, setStartCell] = useState<{ r: number; c: number } | null>(null);
  const [msg, setMsg] = useState('Toca la primera letra y luego la última letra de cada palabra.');
  const isImpulsive = usePromptTimestamp(foundWords.length);

  const foundCellSet = useMemo(() => {
    const set = new Set<string>();
    for (const def of words) {
      if (!foundWords.includes(def.word)) continue;
      for (let i = 0; i < def.word.length; i++) {
        set.add(`${def.startRow + i * def.dRow},${def.startCol + i * def.dCol}`);
      }
    }
    return set;
  }, [foundWords, words]);

  const handleCell = (r: number, c: number) => {
    sfxTap();
    if (!startCell) {
      setStartCell({ r, c });
      setMsg('Ahora toca la última letra de esa palabra.');
      return;
    }

    if (startCell.r === r && startCell.c === c) {
      setStartCell(null);
      setMsg('Selección cancelada. Toca la primera letra de una palabra.');
      return;
    }

    const match = words.find((w) => {
      if (foundWords.includes(w.word)) return false;
      const endR = w.startRow + (w.word.length - 1) * w.dRow;
      const endC = w.startCol + (w.word.length - 1) * w.dCol;
      return (
        (startCell.r === w.startRow && startCell.c === w.startCol && r === endR && c === endC) ||
        (startCell.r === endR && startCell.c === endC && r === w.startRow && c === w.startCol)
      );
    });

    setStartCell(null);

    if (match) {
      sfxOk();
      const next = [...foundWords, match.word];
      setFoundWords(next);
      setMsg(`¡Encontraste ${match.display}!`);
      if (next.length === words.length) {
        window.setTimeout(onComplete, 800);
      }
    } else {
      sfxSoftHint();
      onMistake(isImpulsive());
      setMsg('Esa línea no forma una palabra pendiente. Busca en horizontal o vertical.');
    }
  };

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-cyan-200">
        <span>{title}</span>
        <span className="tabular-nums">
          {foundWords.length} / {words.length} palabras
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {words.map((w) => {
          const ok = foundWords.includes(w.word);
          return (
            <span
              key={w.word}
              className={`px-2.5 py-1 rounded-lg border text-xs font-bold ${
                ok
                  ? 'border-emerald-300/60 bg-emerald-500/20 text-emerald-100 line-through'
                  : 'border-amber-300/35 bg-[#091533] text-amber-100'
              }`}
            >
              {w.display}
            </span>
          );
        })}
      </div>

      {accentNote && <p className="text-[11px] text-slate-300">{accentNote}</p>}

      <div className="grid grid-cols-10 gap-1 max-w-md mx-auto">
        {grid.map((row, r) =>
          row.map((letter, c) => {
            const key = `${r},${c}`;
            const isStart = startCell?.r === r && startCell?.c === c;
            const isFound = foundCellSet.has(key);
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleCell(r, c)}
                className={`aspect-square rounded-lg border text-xs sm:text-sm font-mono font-extrabold flex items-center justify-center transition ${
                  isStart
                    ? 'border-amber-300 bg-amber-400/35 text-white scale-105'
                    : isFound
                      ? 'border-emerald-300/70 bg-emerald-500/25 text-emerald-100'
                      : 'border-sky-300/20 bg-[#08132e] text-slate-100 hover:border-cyan-300/60'
                }`}
              >
                {letter}
              </button>
            );
          })
        )}
      </div>

      <div className="rounded-xl border border-cyan-300/25 bg-[#07122b] px-3.5 py-2 text-xs text-cyan-100">
        {msg}
      </div>
    </div>
  );
};

export const CreationWordSearchGame: React.FC<MiniGameProps> = (props) => (
  <WordSearchGame
    {...props}
    title="Sopa de Letras de la Creación"
    grid={CREATION_WORD_SEARCH_GRID}
    words={CREATION_WORD_SEARCH_WORDS}
    accentNote="Consejo: toca la primera letra y luego la última letra (en la cuadrícula, ÁRBOLES aparece sin tilde como ARBOLES)."
  />
);

/* =====================================================================
   LA CREACIÓN · 6–8 años · Conteo y Registro de Especies Mezcladas
   ===================================================================== */
export const MixedAnimalCountGame: React.FC<MiniGameProps> = ({ onComplete, onMistake }) => {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [msg, setMsg] = useState('Cuenta cuántos animales hay de cada especie en el jardín.');
  const isImpulsive = usePromptTimestamp(Object.keys(answers).length);

  const mixedScene = useMemo(() => {
    const arr: MixedAnimalKey[] = [];
    for (const row of CREATION_MIXED_COUNTS) {
      for (let i = 0; i < row.count; i++) arr.push(row.kind);
    }
    const out = [...arr];
    for (let i = out.length - 1; i > 0; i--) {
      const j = (i * 7 + 3) % (i + 1);
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }, []);

  const handleSet = (kind: string, val: number) => {
    const target = CREATION_MIXED_COUNTS.find((x) => x.kind === kind);
    if (!target) return;
    if (val === target.count) {
      sfxOk();
      const next = { ...answers, [kind]: val };
      setAnswers(next);
      setMsg(`¡Exacto! Hay ${val} ${target.label.toLowerCase()}.`);
      if (Object.keys(next).length === CREATION_MIXED_COUNTS.length) {
        window.setTimeout(onComplete, 750);
      }
    } else {
      sfxSoftHint();
      onMistake(isImpulsive());
      setMsg(`Vuelve a contar con cuidado cuántos ${target.label.toLowerCase()} ves.`);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-semibold text-emerald-200">
        <span>Conteo y Registro de la Creación</span>
        <span className="tabular-nums">
          {Object.keys(answers).length} / {CREATION_MIXED_COUNTS.length}
        </span>
      </div>

      <div className="holo-well rounded-2xl border border-emerald-300/25 p-4 flex flex-wrap justify-center gap-2.5">
        {mixedScene.map((kind, i) => (
          <div key={`${kind}-${i}`} className="p-1.5 rounded-xl bg-white/5 border border-white/10">
            <SmallCountIconSVG kind={kind} size={34} />
          </div>
        ))}
      </div>

      <div className="space-y-2">
        {CREATION_MIXED_COUNTS.map((row) => {
          const solved = answers[row.kind] === row.count;
          return (
            <div
              key={row.kind}
              className={`rounded-xl border px-3 py-2.5 flex flex-wrap items-center justify-between gap-2 ${
                solved
                  ? 'border-emerald-300/55 bg-emerald-500/12'
                  : 'border-slate-700 bg-[#08122b]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <SmallCountIconSVG kind={row.kind} size={30} />
                <span className="text-sm font-bold text-white">{row.label}</span>
              </div>
              {solved ? (
                <span className="text-sm font-bold text-emerald-200 inline-flex items-center gap-1">
                  <Check className="w-4 h-4" /> {row.count}
                </span>
              ) : (
                <div className="flex gap-1.5">
                  {[2, 3, 4, 5, 6].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => handleSet(row.kind, n)}
                      className="min-w-[38px] min-h-[38px] rounded-lg border border-cyan-300/35 bg-[#0c1d42] text-sm font-bold text-white hover:border-amber-300"
                    >
                      {n}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-cyan-300/25 bg-[#07122b] px-3.5 py-2 text-xs text-cyan-100">
        {msg}
      </div>
    </div>
  );
};

/* =====================================================================
   LA CREACIÓN · 6–8 años · Reto Práctico "5 Formas de Cuidar la Creación"
   ===================================================================== */
export const StewardshipFiveWaysGame: React.FC<MiniGameProps> = ({ onComplete, onMistake }) => {
  const [picked, setPicked] = useState<string[]>([]);
  const [msg, setMsg] = useState('Elige los 5 compromisos reales para cuidar las plantas, el agua, los animales y tu hogar.');
  const isImpulsive = usePromptTimestamp(picked.length);

  const toggle = (id: string) => {
    const opt = CREATION_STEWARDSHIP_OPTIONS.find((o) => o.id === id);
    if (!opt || picked.includes(id)) return;
    if (opt.isGood) {
      sfxOk();
      const next = [...picked, id];
      setPicked(next);
      setMsg(`¡Excelente compromiso! ${opt.reason}`);
      if (next.length === 5) window.setTimeout(onComplete, 800);
    } else {
      sfxSoftHint();
      onMistake(isImpulsive());
      setMsg(`No esa: ${opt.reason} Busca las 5 acciones que protegen la obra de Dios.`);
    }
  };

  return (
    <div className="space-y-3.5">
      <div className="flex items-center justify-between text-xs font-semibold text-emerald-200">
        <span>5 Formas de Cuidar la Creación</span>
        <span className="tabular-nums">{picked.length} / 5</span>
      </div>

      <div className="space-y-2">
        {CREATION_STEWARDSHIP_OPTIONS.map((opt) => {
          const ok = picked.includes(opt.id);
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => toggle(opt.id)}
              className={`w-full min-h-[48px] px-4 py-2.5 rounded-2xl border text-left text-sm flex items-center justify-between gap-2 transition ${
                ok
                  ? 'border-emerald-300/70 bg-emerald-500/20 text-emerald-100 font-semibold'
                  : 'border-slate-700 bg-[#08122b] text-slate-100 hover:border-cyan-300/60'
              }`}
            >
              <span>{opt.label}</span>
              {ok && <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />}
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-cyan-300/25 bg-[#07122b] px-3.5 py-2.5 text-xs text-cyan-100">
        {msg}
      </div>
    </div>
  );
};

/* =====================================================================
   COMPARTIDO · Mapa Mental Interactivo (4 nodos)
   ===================================================================== */
export const MindMapFillGame: React.FC<
  MiniGameProps & { title: string; slots: MindMapSlot[] }
> = ({ title, slots, onComplete, onMistake }) => {
  const [idx, setIdx] = useState(0);
  const [doneIds, setDoneIds] = useState<string[]>([]);
  const [msg, setMsg] = useState('');
  const isImpulsive = usePromptTimestamp(idx);

  const slot = slots[idx];

  const handlePick = (opt: string) => {
    if (!slot || doneIds.includes(slot.id)) return;
    if (opt === slot.answer) {
      sfxOk();
      const next = [...doneIds, slot.id];
      setDoneIds(next);
      setMsg(slot.explain);
      window.setTimeout(() => {
        if (next.length === slots.length) onComplete();
        else {
          setIdx(idx + 1);
          setMsg('');
        }
      }, 950);
    } else {
      sfxSoftHint();
      onMistake(isImpulsive());
      setMsg('Relee el pasaje bíblico con calma antes de elegir.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-semibold text-violet-200">
        <span>{title}</span>
        <span className="tabular-nums">
          {doneIds.length} / {slots.length}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {slots.map((s, i) => {
          const filled = doneIds.includes(s.id);
          return (
            <div
              key={s.id}
              className={`rounded-xl border p-2.5 text-center transition ${
                filled
                  ? 'border-emerald-300/60 bg-emerald-500/15'
                  : i === idx
                    ? 'border-amber-300/70 bg-amber-400/12'
                    : 'border-slate-700 bg-[#071128]'
              }`}
            >
              <div className="text-[10px] text-slate-300 font-semibold">{s.ref}</div>
              <div className="font-display text-xs sm:text-sm font-bold text-white mt-0.5">
                {filled ? s.answer : '¿ ?'}
              </div>
            </div>
          );
        })}
      </div>

      {slot && (
        <div className="holo-well rounded-2xl border border-violet-300/30 p-4 space-y-3">
          <p className="font-display text-base sm:text-lg font-bold text-white leading-snug">
            {slot.prompt}
          </p>
          <div className="space-y-2">
            {slot.options.map((opt) => (
              <button
                key={opt}
                type="button"
                disabled={doneIds.includes(slot.id)}
                onClick={() => handlePick(opt)}
                className="w-full min-h-[48px] px-4 rounded-xl border border-cyan-300/35 bg-[#0a1836] hover:border-amber-300 text-left text-sm font-semibold text-white transition"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      {msg && (
        <div className="rounded-xl border border-emerald-300/35 bg-emerald-500/10 px-3.5 py-2.5 text-xs sm:text-sm text-emerald-100">
          {msg}
        </div>
      )}
    </div>
  );
};

/* =====================================================================
   COMPARTIDO · Tabla de Atributos / Versículos
   ===================================================================== */
export const AttributesVerseTableGame: React.FC<
  MiniGameProps & { title: string; items: VerseMatchItem[] }
> = ({ title, items, onComplete, onMistake }) => {
  const [selectedRef, setSelectedRef] = useState<string | null>(items[0]?.id || null);
  const [matched, setMatched] = useState<string[]>([]);
  const [msg, setMsg] = useState('Selecciona un versículo y luego toca su enseñanza o atributo.');
  const isImpulsive = usePromptTimestamp(`${selectedRef}-${matched.length}`);

  const choices = useMemo(
    () => [...items.map((i) => i.answer)].sort((a, b) => a.localeCompare(b)),
    [items]
  );

  const handleChoice = (ans: string) => {
    if (!selectedRef) return;
    const item = items.find((i) => i.id === selectedRef);
    if (!item || matched.includes(item.id)) return;

    if (item.answer === ans) {
      sfxOk();
      const next = [...matched, item.id];
      setMatched(next);
      setMsg(`¡Exacto! ${item.ref} nos enseña: ${item.answer}.`);
      const nextOpen = items.find((i) => !next.includes(i.id));
      setSelectedRef(nextOpen?.id || null);
      if (next.length === items.length) window.setTimeout(onComplete, 850);
    } else {
      sfxSoftHint();
      onMistake(isImpulsive());
      setMsg('Lee la cita bíblica con calma e inténtalo de nuevo.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-semibold text-amber-200">
        <span>{title}</span>
        <span className="tabular-nums">
          {matched.length} / {items.length}
        </span>
      </div>

      <div className="space-y-2">
        {items.map((item) => {
          const isDone = matched.includes(item.id);
          const isSel = selectedRef === item.id;
          return (
            <button
              key={item.id}
              type="button"
              disabled={isDone}
              onClick={() => {
                sfxTap();
                setSelectedRef(item.id);
              }}
              className={`w-full rounded-xl border p-3 text-left transition ${
                isDone
                  ? 'border-emerald-300/60 bg-emerald-500/12'
                  : isSel
                    ? 'border-amber-300 bg-amber-400/15'
                    : 'border-slate-700 bg-[#08122b] hover:border-cyan-300/50'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-bold text-white">{item.ref}</span>
                {isDone && (
                  <span className="text-xs font-bold text-emerald-200">{item.answer} ✓</span>
                )}
              </div>
              <div className="text-xs text-slate-300 mt-0.5">{item.excerpt}</div>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-2">
        {choices.map((c) => {
          const used = items.some((i) => matched.includes(i.id) && i.answer === c);
          return (
            <button
              key={c}
              type="button"
              disabled={used || !selectedRef}
              onClick={() => handleChoice(c)}
              className={`min-h-[44px] px-3.5 rounded-xl border text-xs sm:text-sm font-bold transition ${
                used
                  ? 'opacity-30 border-slate-700 bg-slate-900 text-slate-500'
                  : 'border-cyan-300/45 bg-[#0b1b3f] text-cyan-100 hover:border-amber-300'
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-cyan-300/25 bg-[#07122b] px-3.5 py-2 text-xs text-cyan-100">
        {msg}
      </div>
    </div>
  );
};

/* =====================================================================
   COMPARTIDO · Constructor de Versículo palabra por palabra
   ===================================================================== */
export const VerseOrderBuilderGame: React.FC<
  MiniGameProps & { verseRef: string; words: string[] }
> = ({ verseRef, words, onComplete, onMistake }) => {
  const [pickedIndices, setPickedIndices] = useState<number[]>([]);
  const [msg, setMsg] = useState(`Ordena palabra por palabra el versículo (${verseRef}).`);
  const isImpulsive = usePromptTimestamp(pickedIndices.length);

  const shuffledIndices = useMemo(() => {
    const arr = words.map((_, i) => i);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = (i * 5 + 2) % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [words]);

  const handleWord = (origIdx: number) => {
    if (pickedIndices.includes(origIdx)) return;
    const expectedText = words[pickedIndices.length];
    if (words[origIdx] === expectedText) {
      sfxPop();
      const next = [...pickedIndices, origIdx];
      setPickedIndices(next);
      if (next.length === words.length) {
        sfxOk();
        setMsg(`¡Excelente! Completaste ${verseRef}.`);
        window.setTimeout(onComplete, 900);
      } else {
        setMsg('¡Muy bien! Elige la siguiente palabra.');
      }
    } else {
      sfxSoftHint();
      onMistake(isImpulsive());
      setMsg('Escucha en tu mente cómo suena el versículo y busca la palabra que sigue.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-semibold text-amber-200">
        <span>Constructor de Versículo · {verseRef}</span>
        <span className="tabular-nums">
          {pickedIndices.length} / {words.length}
        </span>
      </div>

      <div className="holo-well rounded-2xl border border-amber-300/35 p-4 min-h-[78px] flex flex-wrap gap-1.5 items-center">
        {pickedIndices.length === 0 ? (
          <span className="text-xs text-slate-400">Aquí aparecerá tu versículo ordenado…</span>
        ) : (
          pickedIndices.map((idx, pos) => (
            <span
              key={`${idx}-${pos}`}
              className="px-2.5 py-1 rounded-lg border border-emerald-300/50 bg-emerald-500/20 text-sm font-bold text-emerald-100"
            >
              {words[idx]}
            </span>
          ))
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {shuffledIndices.map((origIdx) => {
          const used = pickedIndices.includes(origIdx);
          return (
            <button
              key={origIdx}
              type="button"
              disabled={used}
              onClick={() => handleWord(origIdx)}
              className={`min-h-[42px] px-3 rounded-xl border text-sm font-semibold transition ${
                used
                  ? 'opacity-25 border-slate-700 bg-slate-900 text-slate-500'
                  : 'border-cyan-300/40 bg-[#0b1b3f] text-white hover:border-amber-300'
              }`}
            >
              {words[origIdx]}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-cyan-100">{msg}</span>
        {pickedIndices.length > 0 && pickedIndices.length < words.length && (
          <button
            type="button"
            onClick={() => setPickedIndices([])}
            className="text-xs text-slate-300 hover:text-white inline-flex items-center gap-1 shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reiniciar
          </button>
        )}
      </div>
    </div>
  );
};

/* =====================================================================
   COMPARTIDO · Reflexión Teológica / Crítica (9–12 y 13+ años)
   ===================================================================== */
export const ReflectionQuizGame: React.FC<
  MiniGameProps & { title?: string; questions?: ReflectionQuestion[] }
> = ({ title = 'Reflexión Teológica', questions = CREATION_REFLECTION_QUESTIONS, onComplete, onMistake }) => {
  const [idx, setIdx] = useState(0);
  const [ok, setOk] = useState(false);
  const [msg, setMsg] = useState('');
  const isImpulsive = usePromptTimestamp(idx);

  const q = questions[idx];

  const handlePick = (opt: string) => {
    if (ok || !q) return;
    if (opt === q.answer) {
      sfxOk();
      setOk(true);
      setMsg(q.explain);
      window.setTimeout(() => {
        if (idx + 1 >= questions.length) onComplete();
        else {
          setIdx(idx + 1);
          setOk(false);
          setMsg('');
        }
      }, 1100);
    } else {
      sfxSoftHint();
      onMistake(isImpulsive());
      setMsg('Reflexiona con calma en el pasaje bíblico y vuelve a intentarlo.');
    }
  };

  if (!q) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-semibold text-cyan-200">
        <span className="inline-flex items-center gap-1.5">
          <HelpCircle className="w-4 h-4 text-cyan-300" /> {title}
        </span>
        <span className="tabular-nums">
          {idx + 1} / {questions.length}
        </span>
      </div>

      <p className="font-display text-lg font-bold text-white leading-snug">{q.question}</p>

      <div className="space-y-2">
        {q.options.map((opt) => (
          <button
            key={opt}
            type="button"
            disabled={ok}
            onClick={() => handlePick(opt)}
            className="w-full min-h-[52px] px-4 py-3 rounded-2xl border border-cyan-300/35 bg-[#091633] hover:border-amber-300 text-left text-sm text-white transition"
          >
            {opt}
          </button>
        ))}
      </div>

      {msg && (
        <div
          className={`rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm ${
            ok
              ? 'border-emerald-300/50 bg-emerald-500/15 text-emerald-100'
              : 'border-amber-300/40 bg-amber-500/12 text-amber-100'
          }`}
        >
          {msg}
        </div>
      )}
    </div>
  );
};

/* =====================================================================
   ADÁN Y EVA · 3–5 años · "¿Cuántos tienes?" (Partes del cuerpo)
   ===================================================================== */
export const BodyPartsCountGame: React.FC<MiniGameProps> = ({ onComplete, onMistake }) => {
  const [idx, setIdx] = useState(0);
  const [ok, setOk] = useState(false);
  const [msg, setMsg] = useState('');
  const isImpulsive = usePromptTimestamp(idx);

  const q = ADAM_EVE_BODY_PART_QUIZ[idx];

  const handlePick = (n: number) => {
    if (ok) return;
    if (n === q.answer) {
      sfxOk();
      setOk(true);
      setMsg(`¡Sí! ${q.thanks}`);
      window.setTimeout(() => {
        if (idx + 1 >= ADAM_EVE_BODY_PART_QUIZ.length) onComplete();
        else {
          setIdx(idx + 1);
          setOk(false);
          setMsg('');
        }
      }, 950);
    } else {
      sfxSoftHint();
      onMistake(isImpulsive());
      setMsg('Toca suavemente tu cuerpo para contar con calma.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-semibold text-pink-200">
        <span>Dios me hizo especial · {q.part}</span>
        <span className="tabular-nums">
          {idx + 1} / {ADAM_EVE_BODY_PART_QUIZ.length}
        </span>
      </div>

      <div className="holo-well rounded-2xl border border-pink-300/30 p-5 text-center space-y-2">
        <Sparkles className="w-8 h-8 text-amber-300 mx-auto" />
        <p className="font-display text-xl font-bold text-white">{q.question}</p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {q.options.map((opt) => (
          <button
            key={opt}
            type="button"
            disabled={ok}
            onClick={() => handlePick(opt)}
            className="min-h-[60px] rounded-2xl border border-cyan-300/40 bg-[#0b1938] hover:border-amber-300 text-2xl font-display font-extrabold text-white transition active:scale-95"
          >
            {opt}
          </button>
        ))}
      </div>

      {msg && (
        <div
          className={`rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm ${
            ok
              ? 'border-emerald-300/50 bg-emerald-500/15 text-emerald-100'
              : 'border-amber-300/40 bg-amber-500/12 text-amber-100'
          }`}
        >
          {msg}
        </div>
      )}
    </div>
  );
};

/* =====================================================================
   ADÁN Y EVA · 3–5 años · "¿Dios creó…?"
   ===================================================================== */
export const DidGodCreateGame: React.FC<MiniGameProps> = ({ onComplete }) => {
  const [checked, setChecked] = useState<number[]>([]);

  const handleTap = (i: number) => {
    if (checked.includes(i)) return;
    sfxOk();
    const next = [...checked, i];
    setChecked(next);
    if (next.length === ADAM_EVE_DID_GOD_CREATE.length) {
      window.setTimeout(onComplete, 800);
    }
  };

  return (
    <div className="space-y-4">
      <div className="text-xs font-semibold text-emerald-200">
        Toca cada tarjeta y di en voz alta: “¡Sí, Dios lo hizo!”
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {ADAM_EVE_DID_GOD_CREATE.map((it, i) => {
          const done = checked.includes(i);
          return (
            <button
              key={it.item}
              type="button"
              onClick={() => handleTap(i)}
              className={`min-h-[82px] rounded-2xl border p-4 text-left transition ${
                done
                  ? 'border-emerald-300/70 bg-emerald-500/20 text-emerald-100'
                  : 'border-amber-300/35 bg-[#091533] text-white hover:border-amber-300'
              }`}
            >
              <div className="font-display text-sm font-bold">
                ¿Dios creó {it.item.toLowerCase()}?
              </div>
              <div className="text-xs mt-1 text-slate-200">
                {done ? `¡Sí, lo hizo! ${it.detail}` : 'Toca para responder'}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* =====================================================================
   ADÁN Y EVA · 6–8 años · Adán nombra a los animales
   ===================================================================== */
export const AdamNameAnimalsGame: React.FC<MiniGameProps> = ({ onComplete, onMistake }) => {
  const [idx, setIdx] = useState(0);
  const [ok, setOk] = useState(false);
  const [msg, setMsg] = useState('');
  const isImpulsive = usePromptTimestamp(idx);

  const target = ADAM_EVE_ANIMALS[idx];
  const opts = useMemo(() => {
    const others = ADAM_EVE_ANIMALS.filter((a) => a.id !== target.id);
    return [target, others[idx % others.length], others[(idx + 2) % others.length]].sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }, [target, idx]);

  const handlePick = (id: string) => {
    if (ok) return;
    if (id === target.id) {
      sfxOk();
      setOk(true);
      setMsg(`¡Muy bien! Es el ${target.name} (${target.habitat}).`);
      window.setTimeout(() => {
        if (idx + 1 >= ADAM_EVE_ANIMALS.length) onComplete();
        else {
          setIdx(idx + 1);
          setOk(false);
          setMsg('');
        }
      }, 850);
    } else {
      sfxSoftHint();
      onMistake(isImpulsive());
      setMsg('Lee la pista con atención para descubrir qué animal es.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-semibold text-emerald-200">
        <span>Adán nombra a los animales</span>
        <span className="tabular-nums">
          {idx + 1} / {ADAM_EVE_ANIMALS.length}
        </span>
      </div>

      <div className="holo-well rounded-2xl border border-emerald-300/30 p-5 space-y-1.5">
        <div className="text-xs font-semibold text-cyan-200">Pista del jardín</div>
        <div className="font-display text-lg font-bold text-white">{target.clue}</div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {opts.map((o) => (
          <button
            key={o.id}
            type="button"
            disabled={ok}
            onClick={() => handlePick(o.id)}
            className="min-h-[52px] rounded-2xl border border-cyan-300/40 bg-[#0b1938] hover:border-amber-300 font-display font-bold text-white transition"
          >
            {o.name}
          </button>
        ))}
      </div>

      {msg && (
        <div
          className={`rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm ${
            ok
              ? 'border-emerald-300/50 bg-emerald-500/15 text-emerald-100'
              : 'border-amber-300/40 bg-amber-500/12 text-amber-100'
          }`}
        >
          {msg}
        </div>
      )}
    </div>
  );
};

/* =====================================================================
   EL ARCA DE NOÉ · 3–5 años · ¿Entra al arca o vive en el mar?
   ===================================================================== */
export const NoahHabitatSortGame: React.FC<MiniGameProps> = ({ onComplete, onMistake }) => {
  const [idx, setIdx] = useState(0);
  const [ok, setOk] = useState(false);
  const [msg, setMsg] = useState('');
  const isImpulsive = usePromptTimestamp(idx);

  const item = NOAH_HABITAT_ITEMS[idx];

  const handlePick = (chooseArk: boolean) => {
    if (ok) return;
    if (chooseArk === item.goesInArk) {
      sfxOk();
      setOk(true);
      setMsg(`¡Muy bien! ${item.reason}`);
      window.setTimeout(() => {
        if (idx + 1 >= NOAH_HABITAT_ITEMS.length) onComplete();
        else {
          setIdx(idx + 1);
          setOk(false);
          setMsg('');
        }
      }, 950);
    } else {
      sfxSoftHint();
      onMistake(isImpulsive());
      setMsg('Piensa dónde vive este animal: ¿en la tierra o en el mar?');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-semibold text-cyan-200">
        <span>¿Entra al arca o vive en el mar?</span>
        <span className="tabular-nums">
          {idx + 1} / {NOAH_HABITAT_ITEMS.length}
        </span>
      </div>

      <div className="holo-well rounded-2xl border border-amber-300/35 p-6 text-center space-y-2">
        <div className="text-xs font-semibold text-cyan-200">Génesis 6:20</div>
        <div className="font-display text-2xl font-bold text-white">{item.name}</div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          disabled={ok}
          onClick={() => handlePick(true)}
          className="min-h-[60px] rounded-2xl border border-amber-300/45 bg-amber-500/12 hover:border-amber-300 font-display font-bold text-base text-amber-100 inline-flex items-center justify-center gap-2 transition active:scale-95"
        >
          <Ship className="w-5 h-5" /> Sí, entra al arca
        </button>
        <button
          type="button"
          disabled={ok}
          onClick={() => handlePick(false)}
          className="min-h-[60px] rounded-2xl border border-cyan-300/45 bg-cyan-500/12 hover:border-cyan-300 font-display font-bold text-base text-cyan-100 inline-flex items-center justify-center gap-2 transition active:scale-95"
        >
          <Waves className="w-5 h-5" /> No, vive en el mar
        </button>
      </div>

      {msg && (
        <div
          className={`rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm ${
            ok
              ? 'border-emerald-300/50 bg-emerald-500/15 text-emerald-100'
              : 'border-amber-300/40 bg-amber-500/12 text-amber-100'
          }`}
        >
          {msg}
        </div>
      )}
    </div>
  );
};

/* =====================================================================
   EL ARCA DE NOÉ · 3–5 años · Comida para el arca (Génesis 6:21)
   ===================================================================== */
export const NoahFoodMatchGame: React.FC<MiniGameProps> = ({ onComplete, onMistake }) => {
  const [idx, setIdx] = useState(0);
  const [ok, setOk] = useState(false);
  const [msg, setMsg] = useState('');
  const isImpulsive = usePromptTimestamp(idx);

  const pair = NOAH_FOOD_MATCHES[idx];
  const foodChoices = useMemo(
    () => [...NOAH_FOOD_MATCHES.map((m) => m.food)].sort((a, b) => a.localeCompare(b)),
    []
  );

  const handlePick = (food: string) => {
    if (ok) return;
    if (food === pair.food) {
      sfxOk();
      setOk(true);
      setMsg(`¡Exacto! Noé preparó ${pair.food.toLowerCase()} para el ${pair.animal.toLowerCase()}.`);
      window.setTimeout(() => {
        if (idx + 1 >= NOAH_FOOD_MATCHES.length) onComplete();
        else {
          setIdx(idx + 1);
          setOk(false);
          setMsg('');
        }
      }, 900);
    } else {
      sfxSoftHint();
      onMistake(isImpulsive());
      setMsg(`Observa bien qué alimento le gusta comer al ${pair.animal.toLowerCase()}.`);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-semibold text-emerald-200">
        <span>Alimento para el arca · Génesis 6:21</span>
        <span className="tabular-nums">
          {idx + 1} / {NOAH_FOOD_MATCHES.length}
        </span>
      </div>

      <div className="holo-well rounded-2xl border border-emerald-300/30 p-5 text-center space-y-1.5">
        <div className="text-xs font-semibold text-cyan-200">¿Qué comida debe guardar Noé para el…?</div>
        <div className="font-display text-2xl font-bold text-white">{pair.animal}</div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {foodChoices.map((f) => (
          <button
            key={f}
            type="button"
            disabled={ok}
            onClick={() => handlePick(f)}
            className="min-h-[52px] px-3 rounded-2xl border border-cyan-300/40 bg-[#0b1938] hover:border-amber-300 font-display font-bold text-sm sm:text-base text-white transition active:scale-95"
          >
            {f}
          </button>
        ))}
      </div>

      {msg && (
        <div
          className={`rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm ${
            ok
              ? 'border-emerald-300/50 bg-emerald-500/15 text-emerald-100'
              : 'border-amber-300/40 bg-amber-500/12 text-amber-100'
          }`}
        >
          {msg}
        </div>
      )}
    </div>
  );
};

/* =====================================================================
   EL ARCA DE NOÉ · 6–8 años · ¿Agrada a Dios o es pecado? (1 Juan 1:9)
   ===================================================================== */
export const NoahSinVsGoodGame: React.FC<MiniGameProps> = ({ onComplete, onMistake }) => {
  const [idx, setIdx] = useState(0);
  const [ok, setOk] = useState(false);
  const [msg, setMsg] = useState('');
  const isImpulsive = usePromptTimestamp(idx);

  const item = NOAH_SIN_VS_GOOD[idx];

  const handlePick = (chooseSin: boolean) => {
    if (ok) return;
    if (chooseSin === item.isSin) {
      sfxOk();
      setOk(true);
      setMsg(item.reason);
      window.setTimeout(() => {
        if (idx + 1 >= NOAH_SIN_VS_GOOD.length) onComplete();
        else {
          setIdx(idx + 1);
          setOk(false);
          setMsg('');
        }
      }, 900);
    } else {
      sfxSoftHint();
      onMistake(isImpulsive());
      setMsg('Piensa con calma: ¿esta acción muestra amor y obediencia a Dios o daña a los demás?');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-semibold text-amber-200">
        <span>Un corazón limpio · 1 Juan 1:9</span>
        <span className="tabular-nums">
          {idx + 1} / {NOAH_SIN_VS_GOOD.length}
        </span>
      </div>

      <div className="holo-well rounded-2xl border border-amber-300/35 p-6 text-center space-y-1.5">
        <div className="text-xs font-semibold text-cyan-200">Clasifica esta actitud</div>
        <div className="font-display text-2xl font-bold text-white">{item.word}</div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          disabled={ok}
          onClick={() => handlePick(false)}
          className="min-h-[56px] rounded-2xl border border-emerald-300/45 bg-emerald-500/12 hover:border-emerald-300 font-display font-bold text-base text-emerald-100 transition active:scale-95"
        >
          Agrada a Dios
        </button>
        <button
          type="button"
          disabled={ok}
          onClick={() => handlePick(true)}
          className="min-h-[56px] rounded-2xl border border-rose-300/45 bg-rose-500/12 hover:border-rose-300 font-display font-bold text-base text-rose-100 transition active:scale-95"
        >
          Es pecado
        </button>
      </div>

      {msg && (
        <div
          className={`rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm ${
            ok
              ? 'border-emerald-300/50 bg-emerald-500/15 text-emerald-100'
              : 'border-amber-300/40 bg-amber-500/12 text-amber-100'
          }`}
        >
          {msg}
        </div>
      )}
    </div>
  );
};

/* =====================================================================
   EL ARCA DE NOÉ · 6–8 años · El carácter de Noé (5 cualidades)
   ===================================================================== */
export const NoahCharacterTraitsGame: React.FC<MiniGameProps> = ({ onComplete, onMistake }) => {
  const [picked, setPicked] = useState<string[]>([]);
  const [msg, setMsg] = useState('Elige las 5 cualidades que describen el carácter de Noé.');
  const isImpulsive = usePromptTimestamp(picked.length);

  const totalGood = useMemo(
    () => NOAH_CHARACTER_TRAITS.filter((t) => t.fitsNoah).length,
    []
  );

  const handleToggle = (trait: string, fitsNoah: boolean) => {
    if (picked.includes(trait)) return;
    if (fitsNoah) {
      sfxOk();
      const next = [...picked, trait];
      setPicked(next);
      setMsg(`¡Sí! Noé fue ${trait.toLowerCase()}.`);
      if (next.length === totalGood) window.setTimeout(onComplete, 850);
    } else {
      sfxSoftHint();
      onMistake(isImpulsive());
      setMsg(`“${trait}” no describe a Noé. Recuerda que Génesis 6 dice que era un hombre justo y fiel.`);
    }
  };

  return (
    <div className="space-y-3.5">
      <div className="flex items-center justify-between text-xs font-semibold text-amber-200">
        <span>Cualidades del corazón de Noé</span>
        <span className="tabular-nums">
          {picked.length} / {totalGood}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {NOAH_CHARACTER_TRAITS.map((item) => {
          const ok = picked.includes(item.trait);
          return (
            <button
              key={item.trait}
              type="button"
              onClick={() => handleToggle(item.trait, item.fitsNoah)}
              className={`min-h-[50px] px-3.5 rounded-2xl border text-sm font-bold flex items-center justify-between gap-2 transition ${
                ok
                  ? 'border-emerald-300/70 bg-emerald-500/20 text-emerald-100'
                  : 'border-slate-700 bg-[#08122b] text-slate-100 hover:border-cyan-300/60'
              }`}
            >
              <span>{item.trait}</span>
              {ok && <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />}
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-cyan-300/25 bg-[#07122b] px-3.5 py-2.5 text-xs text-cyan-100">
        {msg}
      </div>
    </div>
  );
};

/* =====================================================================
   EL ARCA DE NOÉ · 9–12 y 13+ años · Verdadero o Falso (Génesis 6–7)
   ===================================================================== */
export const NoahTrueFalseGame: React.FC<MiniGameProps> = ({ onComplete, onMistake }) => {
  const [idx, setIdx] = useState(0);
  const [ok, setOk] = useState(false);
  const [msg, setMsg] = useState('');
  const isImpulsive = usePromptTimestamp(idx);

  const item = NOAH_TRUE_FALSE[idx];

  const handleAnswer = (choice: boolean) => {
    if (ok) return;
    if (choice === item.isTrue) {
      sfxOk();
      setOk(true);
      setMsg(item.explain);
      window.setTimeout(() => {
        if (idx + 1 >= NOAH_TRUE_FALSE.length) onComplete();
        else {
          setIdx(idx + 1);
          setOk(false);
          setMsg('');
        }
      }, 1050);
    } else {
      sfxSoftHint();
      onMistake(isImpulsive());
      setMsg(`Revisa con atención la cita ${item.ref} y vuelve a intentarlo.`);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-semibold text-violet-200">
        <span>¿Verdadero o Falso? · Génesis 6–7</span>
        <span className="tabular-nums">
          {idx + 1} / {NOAH_TRUE_FALSE.length}
        </span>
      </div>

      <div className="holo-well rounded-2xl border border-violet-300/35 p-5 space-y-2">
        <div className="text-xs font-semibold text-amber-300">{item.ref}</div>
        <p className="font-display text-lg font-bold text-white leading-snug">{item.statement}</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          disabled={ok}
          onClick={() => handleAnswer(true)}
          className="min-h-[56px] rounded-2xl border border-emerald-300/45 bg-emerald-500/12 hover:border-emerald-300 font-display font-bold text-base text-emerald-100 transition active:scale-95"
        >
          Verdadero
        </button>
        <button
          type="button"
          disabled={ok}
          onClick={() => handleAnswer(false)}
          className="min-h-[56px] rounded-2xl border border-rose-300/45 bg-rose-500/12 hover:border-rose-300 font-display font-bold text-base text-rose-100 transition active:scale-95"
        >
          Falso
        </button>
      </div>

      {msg && (
        <div
          className={`rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm ${
            ok
              ? 'border-emerald-300/50 bg-emerald-500/15 text-emerald-100'
              : 'border-amber-300/40 bg-amber-500/12 text-amber-100'
          }`}
        >
          {msg}
        </div>
      )}
    </div>
  );
};
