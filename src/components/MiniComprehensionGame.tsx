import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Moon, RotateCcw } from 'lucide-react';
import { GalaxyType, MoonGameKind } from '../types';
import { CompanionGuide } from './CompanionGuide';
import { IllustrationKey, WordIllustration } from './WordIllustration';
import { sfxBad, sfxGold, sfxTap } from '../lib/audio';
import { speakText } from '../lib/speech';

interface MiniComprehensionGameProps {
  area: GalaxyType;
  level: number;
  moonKind?: MoonGameKind;
  moonName?: string;
  childName: string;
  onComplete: () => void;
}

function resolveKind(area: GalaxyType, level: number, explicit?: MoonGameKind): MoonGameKind {
  if (explicit) return explicit;
  if (area === 'math') {
    if (level === 2) return 'subtract';
    if (level === 4) return 'division';
    if (level >= 5) return 'fractions';
    return 'groups';
  }
  if (area === 'reading') {
    return level <= 1 || level === 3 ? 'word-tiles' : 'match-pairs';
  }
  if (area === 'time') return 'tense';
  return 'match-pairs';
}

const WORD_TILE_TARGETS: Array<{ word: string; illustration: IllustrationKey; hint: string }> = [
  { word: 'SOL', illustration: 'sol', hint: 'Brilla en el día.' },
  { word: 'LUNA', illustration: 'luna', hint: 'Brilla en la noche.' },
  { word: 'GATO', illustration: 'gato', hint: 'Dice miau.' },
  { word: 'CASA', illustration: 'casa', hint: 'Donde vivimos.' },
];

const PAIR_SETS: Record<'reading' | 'time' | 'moral', Array<{ id: string; left: string; right: string }>> = {
  reading: [
    { id: 'ma', left: 'ma', right: 'mano' },
    { id: 'me', left: 'me', right: 'mesa' },
    { id: 'ci', left: 'ci', right: 'cisne' },
  ],
  time: [
    { id: 'p', left: 'Ayer', right: 'jugué' },
    { id: 'h', left: 'Hoy', right: 'juego' },
    { id: 'f', left: 'Mañana', right: 'jugaré' },
  ],
  moral: [
    { id: 'hon', left: 'Honestidad', right: 'Decir la verdad' },
    { id: 'emp', left: 'Empatía', right: 'Ayudar al triste' },
    { id: 'eq', left: 'Equipo', right: 'Trabajar juntos' },
  ],
};

const TENSE_CARDS = [
  { verb: 'jugué', target: 'Ayer' as const, hint: 'Ya ocurrió en el pasado' },
  { verb: 'juego', target: 'Hoy' as const, hint: 'Está ocurriendo ahora' },
  { verb: 'jugaré', target: 'Mañana' as const, hint: 'Pasará en el futuro' },
];

export const MiniComprehensionGame: React.FC<MiniComprehensionGameProps> = ({
  area,
  level,
  moonKind,
  moonName,
  childName,
  onComplete,
}) => {
  const kind = useMemo(() => resolveKind(area, level, moonKind), [area, level, moonKind]);
  const [solved, setSolved] = useState(false);

  // Groups (Multiplication)
  const targetGroups = 3;
  const targetPerGroup = 2;
  const [groups, setGroups] = useState<number[]>([0, 0, 0]);

  // Subtract (Visual star removal)
  const subInitial = 7;
  const subTake = 3;
  const [removedStars, setRemovedStars] = useState<number[]>([]);

  // Division (Fair crystal share)
  const totalCrystals = 6;
  const [ships, setShips] = useState<number[]>([0, 0, 0]);
  const remainingCrystals = totalCrystals - ships.reduce((a, b) => a + b, 0);

  // Fractions (Energy bar)
  const denom = 4;
  const targetNum = 3;
  const [cells, setCells] = useState<boolean[]>([false, false, false, false]);
  const filledCount = cells.filter(Boolean).length;

  // Word tiles (Armar palabras con fichas)
  const wordTarget = useMemo(
    () => WORD_TILE_TARGETS[Math.floor(Math.random() * WORD_TILE_TARGETS.length)],
    []
  );
  const shuffledLetters = useMemo(() => {
    const letters = wordTarget.word.split('').map((ch, idx) => ({ id: `${ch}_${idx}`, ch }));
    return [...letters].sort(() => Math.random() - 0.5);
  }, [wordTarget]);
  const [pickedTileIds, setPickedTileIds] = useState<string[]>([]);
  const builtWord = pickedTileIds
    .map((id) => shuffledLetters.find((t) => t.id === id)?.ch || '')
    .join('');

  // Match pairs (Unir parejas)
  const pairSource = useMemo(() => {
    const key = area === 'moral' ? 'moral' : area === 'time' ? 'time' : 'reading';
    return PAIR_SETS[key];
  }, [area]);
  const rightOptions = useMemo(() => [...pairSource].sort(() => Math.random() - 0.5), [pairSource]);
  const [selLeft, setSelLeft] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);

  // Tense wagons
  const [tenseStep, setTenseStep] = useState(0);
  const [tenseDone, setTenseDone] = useState<Record<string, boolean>>({});
  const [tenseWrong, setTenseWrong] = useState(false);

  const finishSuccess = (spoken: string) => {
    setSolved(true);
    sfxGold();
    speakText(spoken);
  };

  const title =
    moonName ||
    (kind === 'groups'
      ? 'Luna de Cápsulas: Grupos iguales'
      : kind === 'subtract'
      ? 'Luna de Estrellas: Restas'
      : kind === 'division'
      ? 'Luna de Cristales: Reparto justo'
      : kind === 'fractions'
      ? 'Luna de Energía: Fracciones'
      : kind === 'word-tiles'
      ? 'Luna de Fichas: Arma la palabra'
      : kind === 'match-pairs'
      ? 'Luna de Parejas: Une las ideas'
      : 'Luna del Reloj: Vagones del tiempo');

  const guideMessage = solved
    ? `¡Lo lograste, ${childName}! Ya puedes regresar al planeta con mucha confianza.`
    : kind === 'groups'
    ? `Sin prisa, ${childName}. Toca cada cápsula para poner ${targetPerGroup} bloques en cada una.`
    : kind === 'subtract'
    ? `Toca ${subTake} estrellas para apagarlas y mira cuántas quedan encendidas.`
    : kind === 'division'
    ? `Reparte los ${totalCrystals} cristales por igual entre las 3 naves.`
    : kind === 'fractions'
    ? `Enciende ${targetNum} de las ${denom} partes iguales para formar ${targetNum}/${denom}.`
    : kind === 'word-tiles'
    ? `Toca las fichas de letras en orden para escribir "${wordTarget.word}".`
    : kind === 'match-pairs'
    ? `Toca primero una tarjeta de la izquierda y luego su pareja correcta a la derecha.`
    : `Acomoda la palabra "${TENSE_CARDS[tenseStep].verb}" en su vagón.`;

  return (
    <div className="anim-pop-in rounded-3xl border border-indigo-400/40 bg-[#0d1735] p-4 sm:p-6 shadow-xl">
      <div className="flex items-center gap-2 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-2">
        <Moon className="w-4 h-4 fill-indigo-300/30" />
        Luna Didáctica · Sin reloj
      </div>
      <h2 className="font-display text-xl sm:text-2xl font-bold text-white mb-3">{title}</h2>

      <CompanionGuide
        mood={solved ? 'celebrate' : 'empathy'}
        message={guideMessage}
        size={60}
        compact
        className="mb-5"
      />

      {/* 1. GROUPS */}
      {kind === 'groups' && (
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            {groups.map((count, gIdx) => (
              <button
                key={gIdx}
                type="button"
                onClick={() => {
                  if (solved) return;
                  sfxTap();
                  setGroups((prev) => prev.map((v, i) => (i === gIdx ? (v >= 4 ? 0 : v + 1) : v)));
                }}
                className={`min-h-[112px] rounded-2xl border-2 p-2.5 flex flex-col items-center justify-between active:scale-95 transition ${
                  count === targetPerGroup
                    ? 'border-emerald-400 bg-emerald-500/10'
                    : 'border-slate-700 bg-[#081128]'
                }`}
              >
                <span className="text-[11px] text-slate-400">Grupo {gIdx + 1}</span>
                <div className="flex flex-wrap justify-center gap-1.5 my-1">
                  {Array.from({ length: count }).map((_, i) => (
                    <span key={i} className="w-5 h-5 rounded-md bg-cyan-400" />
                  ))}
                  {count === 0 && <span className="text-xs text-slate-500">Toca +</span>}
                </div>
                <span className="font-mono text-xs text-slate-200 tabular-nums">
                  {count}/{targetPerGroup}
                </span>
              </button>
            ))}
          </div>
          {!solved && (
            <button
              type="button"
              onClick={() => {
                if (groups.every((c) => c === targetPerGroup)) {
                  finishSuccess(`¡Exacto, ${childName}! Tres grupos de dos son seis.`);
                } else {
                  sfxBad();
                  speakText(`Pon exactamente ${targetPerGroup} bloques en cada grupo.`);
                }
              }}
              className="w-full min-h-[48px] rounded-xl bg-cyan-400 text-slate-950 font-display font-bold"
            >
              Comprobar grupos
            </button>
          )}
        </div>
      )}

      {/* 2. SUBTRACT */}
      {kind === 'subtract' && (
        <div className="space-y-4">
          <div className="flex flex-wrap justify-center gap-2.5 p-4 rounded-2xl bg-[#081128] border border-slate-800">
            {Array.from({ length: subInitial }).map((_, idx) => {
              const off = removedStars.includes(idx);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    if (solved) return;
                    sfxTap();
                    setRemovedStars((prev) =>
                      prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]
                    );
                  }}
                  className={`w-12 h-12 rounded-xl border-2 text-xl transition active:scale-90 ${
                    off
                      ? 'border-slate-800 bg-slate-900/40 text-slate-600 line-through'
                      : 'border-amber-300/70 bg-amber-400/20 text-amber-300'
                  }`}
                >
                  ★
                </button>
              );
            })}
          </div>
          <div className="text-center text-sm text-slate-300 tabular-nums">
            Quitaste <strong className="text-rose-300">{removedStars.length}</strong> de {subInitial} ·
            Quedan <strong className="text-emerald-300">{subInitial - removedStars.length}</strong>
          </div>
          {!solved && (
            <button
              type="button"
              onClick={() => {
                if (removedStars.length === subTake) {
                  finishSuccess(`¡Genial, ${childName}! ${subInitial} menos ${subTake} son ${subInitial - subTake}.`);
                } else {
                  sfxBad();
                  speakText(`Apaga exactamente ${subTake} estrellas tocándolas.`);
                }
              }}
              className="w-full min-h-[48px] rounded-xl bg-sky-400 text-slate-950 font-display font-bold"
            >
              Comprobar resta
            </button>
          )}
        </div>
      )}

      {/* 3. DIVISION */}
      {kind === 'division' && (
        <div className="space-y-4">
          <div className="rounded-xl bg-[#081128] border border-slate-800 px-4 py-3 flex items-center justify-between">
            <span className="text-sm text-slate-300">Cristales por repartir</span>
            <div className="flex gap-1.5">
              {Array.from({ length: remainingCrystals }).map((_, i) => (
                <span key={i} className="w-4 h-4 rotate-45 rounded-[2px] bg-amber-300" />
              ))}
              {remainingCrystals === 0 && (
                <span className="text-xs font-semibold text-emerald-300">¡Todos repartidos!</span>
              )}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {ships.map((count, sIdx) => (
              <button
                key={sIdx}
                type="button"
                onClick={() => {
                  if (solved || remainingCrystals <= 0) return;
                  sfxTap();
                  setShips((prev) => prev.map((v, i) => (i === sIdx ? v + 1 : v)));
                }}
                className="min-h-[112px] rounded-2xl border-2 border-slate-700 bg-[#081128] p-2.5 flex flex-col items-center justify-between active:scale-95 transition"
              >
                <span className="text-[11px] text-slate-400">Nave {sIdx + 1}</span>
                <div className="flex flex-wrap justify-center gap-1.5">
                  {Array.from({ length: count }).map((_, i) => (
                    <span key={i} className="w-4 h-4 rotate-45 rounded-[2px] bg-amber-300" />
                  ))}
                </div>
                <span className="font-mono text-xs text-slate-200 tabular-nums">{count}</span>
              </button>
            ))}
          </div>
          {!solved && (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setShips([0, 0, 0])}
                className="min-h-[48px] px-4 rounded-xl border border-slate-700 text-slate-300 inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  if (remainingCrystals === 0 && ships.every((s) => s === totalCrystals / ships.length)) {
                    finishSuccess(`¡Brillante, ${childName}! Dos cristales por cada nave.`);
                  } else {
                    sfxBad();
                    speakText('Revisa que todas las naves tengan la misma cantidad.');
                  }
                }}
                className="flex-1 min-h-[48px] rounded-xl bg-amber-400 text-slate-950 font-display font-bold"
              >
                Comprobar reparto
              </button>
            </div>
          )}
        </div>
      )}

      {/* 4. FRACTIONS */}
      {kind === 'fractions' && (
        <div className="space-y-4">
          <div className="grid grid-cols-4 gap-2">
            {cells.map((on, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  if (solved) return;
                  sfxTap();
                  setCells((prev) => prev.map((v, idx) => (idx === i ? !v : v)));
                }}
                className={`h-20 rounded-xl border-2 font-mono text-xs font-semibold transition active:scale-95 ${
                  on
                    ? 'bg-emerald-400 border-emerald-200 text-slate-950'
                    : 'bg-[#081128] border-slate-700 text-slate-400'
                }`}
              >
                1/{denom}
              </button>
            ))}
          </div>
          <div className="text-center font-display text-2xl font-bold text-emerald-300 tabular-nums">
            {filledCount} / {denom}
          </div>
          {!solved && (
            <button
              type="button"
              onClick={() => {
                if (filledCount === targetNum) {
                  finishSuccess(`¡Muy bien, ${childName}! Llenaste tres cuartos de la barra.`);
                } else {
                  sfxBad();
                  speakText(`Enciende exactamente ${targetNum} celdas.`);
                }
              }}
              className="w-full min-h-[48px] rounded-xl bg-emerald-400 text-slate-950 font-display font-bold"
            >
              Comprobar barra
            </button>
          )}
        </div>
      )}

      {/* 5. WORD TILES (Armar palabras con fichas) */}
      {kind === 'word-tiles' && (
        <div className="space-y-4 text-center">
          <div className="flex flex-col items-center gap-2">
            <WordIllustration id={wordTarget.illustration} size={86} />
            <span className="text-xs text-slate-400">{wordTarget.hint}</span>
          </div>

          <div className="flex justify-center gap-2">
            {wordTarget.word.split('').map((_, idx) => {
              const ch = builtWord[idx] || '';
              return (
                <div
                  key={idx}
                  className={`w-12 h-14 rounded-xl border-2 flex items-center justify-center font-display text-2xl font-bold ${
                    ch
                      ? 'border-emerald-400 bg-emerald-400/15 text-emerald-200'
                      : 'border-dashed border-slate-600 bg-[#081128] text-slate-500'
                  }`}
                >
                  {ch || '_'}
                </div>
              );
            })}
          </div>

          {!solved && (
            <>
              <div className="flex flex-wrap justify-center gap-2.5 pt-1">
                {shuffledLetters.map((tile) => {
                  const used = pickedTileIds.includes(tile.id);
                  return (
                    <button
                      key={tile.id}
                      type="button"
                      disabled={used}
                      onClick={() => {
                        sfxTap();
                        const next = [...pickedTileIds, tile.id];
                        setPickedTileIds(next);
                        if (next.length === wordTarget.word.length) {
                          const attempt = next
                            .map((id) => shuffledLetters.find((t) => t.id === id)?.ch || '')
                            .join('');
                          if (attempt === wordTarget.word) {
                            finishSuccess(`¡Excelente, ${childName}! Armaste la palabra ${wordTarget.word}.`);
                          } else {
                            sfxBad();
                            speakText(`Casi, vuelve a intentarlo para escribir ${wordTarget.word}.`);
                            window.setTimeout(() => setPickedTileIds([]), 500);
                          }
                        }
                      }}
                      className={`w-12 h-12 rounded-xl border font-display text-xl font-bold transition active:scale-90 ${
                        used
                          ? 'opacity-30 border-slate-800 bg-slate-900 text-slate-600'
                          : 'border-cyan-400/60 bg-cyan-400/15 text-white hover:bg-cyan-400/25'
                      }`}
                    >
                      {tile.ch}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => setPickedTileIds([])}
                className="min-h-[40px] px-4 rounded-xl border border-slate-700 text-xs text-slate-300 inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reordenar letras
              </button>
            </>
          )}
        </div>
      )}

      {/* 6. MATCH PAIRS (Unir parejas) */}
      {kind === 'match-pairs' && (
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2.5">
            {pairSource.map((p) => {
              const done = matchedIds.includes(p.id);
              const active = selLeft === p.id;
              return (
                <button
                  key={`L-${p.id}`}
                  type="button"
                  disabled={done || solved}
                  onClick={() => {
                    sfxTap();
                    setSelLeft(p.id);
                  }}
                  className={`w-full min-h-[54px] px-3 rounded-xl border-2 text-sm font-semibold transition ${
                    done
                      ? 'border-emerald-400 bg-emerald-500/15 text-emerald-300'
                      : active
                      ? 'border-cyan-400 bg-cyan-400/20 text-white'
                      : 'border-slate-700 bg-[#081128] text-slate-200'
                  }`}
                >
                  {p.left}
                </button>
              );
            })}
          </div>
          <div className="space-y-2.5">
            {rightOptions.map((p) => {
              const done = matchedIds.includes(p.id);
              return (
                <button
                  key={`R-${p.id}`}
                  type="button"
                  disabled={done || solved || !selLeft}
                  onClick={() => {
                    if (selLeft === p.id) {
                      sfxTap();
                      const next = [...matchedIds, p.id];
                      setMatchedIds(next);
                      setSelLeft(null);
                      if (next.length === pairSource.length) {
                        finishSuccess(`¡Maravilloso, ${childName}! Uniste todas las parejas.`);
                      }
                    } else {
                      sfxBad();
                      setSelLeft(null);
                    }
                  }}
                  className={`w-full min-h-[54px] px-3 rounded-xl border-2 text-sm font-medium transition ${
                    done
                      ? 'border-emerald-400 bg-emerald-500/15 text-emerald-300'
                      : selLeft
                      ? 'border-slate-600 bg-[#081128] text-white hover:border-amber-300'
                      : 'border-slate-800 bg-[#081128]/60 text-slate-500'
                  }`}
                >
                  {p.right}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 7. TENSE WAGONS */}
      {kind === 'tense' && (
        <div className="space-y-4">
          {!solved && (
            <div className="rounded-2xl bg-[#081128] border border-slate-700 p-4 text-center">
              <div className="text-xs text-slate-400 mb-1">¿En qué vagón va la palabra?</div>
              <div className="font-display text-3xl font-bold text-violet-300">
                "{TENSE_CARDS[tenseStep].verb}"
              </div>
              {tenseWrong && (
                <div className="text-xs text-rose-300 mt-1">{TENSE_CARDS[tenseStep].hint}</div>
              )}
            </div>
          )}
          <div className="grid grid-cols-3 gap-2.5">
            {(['Ayer', 'Hoy', 'Mañana'] as const).map((wagon) => {
              const done = tenseDone[wagon];
              return (
                <button
                  key={wagon}
                  type="button"
                  disabled={done || solved}
                  onClick={() => {
                    const card = TENSE_CARDS[tenseStep];
                    if (wagon === card.target) {
                      sfxTap();
                      setTenseWrong(false);
                      setTenseDone((prev) => ({ ...prev, [wagon]: true }));
                      if (tenseStep + 1 >= TENSE_CARDS.length) {
                        finishSuccess(`¡Excelente, ${childName}! Ordenaste Ayer, Hoy y Mañana.`);
                      } else {
                        setTenseStep((s) => s + 1);
                      }
                    } else {
                      sfxBad();
                      setTenseWrong(true);
                    }
                  }}
                  className={`min-h-[76px] rounded-2xl border-2 px-2 py-3 flex flex-col items-center justify-center gap-1 transition active:scale-95 ${
                    done
                      ? 'border-emerald-400 bg-emerald-500/15 text-emerald-300'
                      : 'border-slate-700 bg-[#081128] text-white'
                  }`}
                >
                  <span className="font-display font-bold text-sm sm:text-base">{wagon}</span>
                  <span className="text-[11px] text-slate-400">
                    {done ? '¡Listo!' : wagon === 'Ayer' ? 'Pasado' : wagon === 'Hoy' ? 'Presente' : 'Futuro'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {solved && (
        <button
          type="button"
          onClick={onComplete}
          className="mt-5 w-full min-h-[50px] rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-display font-bold text-base inline-flex items-center justify-center gap-2 transition active:scale-[0.98]"
        >
          <CheckCircle2 className="w-5 h-5" />
          Volver al planeta
          <ArrowRight className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};
