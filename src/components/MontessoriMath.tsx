import React, { useEffect, useState } from 'react';
import { Sparkles, Star, Zap } from 'lucide-react';
import { sfxLaser, sfxNoteAsc, sfxPop, sfxTap } from '../lib/audio';

/* ==================== ESCALÓN 1: IMÁN DE ASTEROIDES Y ESTRELLAS ==================== */
export const AsteroidMagnetAdd: React.FC<{
  addA: number;
  addB: number;
  disabled?: boolean;
  demoMode?: boolean;
  onCorrect: (msg: string) => void;
  onWrong: (msg: string) => void;
}> = ({ addA, addB, disabled, demoMode, onCorrect }) => {
  const total = addA + addB;
  const [collected, setCollected] = useState<string[]>([]);

  useEffect(() => {
    setCollected([]);
  }, [addA, addB]);

  const itemsA = Array.from({ length: addA }, (_, i) => `a_${i}`);
  const itemsB = Array.from({ length: addB }, (_, i) => `b_${i}`);

  const collectItem = (id: string) => {
    if (disabled || collected.includes(id)) return;
    const next = [...collected, id];
    setCollected(next);
    sfxNoteAsc(next.length);
    if (next.length === total) {
      window.setTimeout(() => {
        onCorrect(`¡Exacto! ${addA} + ${addB} = ${total}.`);
      }, 280);
    }
  };

  return (
    <div className="space-y-4 select-none">
      {demoMode && (
        <div className="text-center text-xs font-bold text-amber-300 bg-amber-400/15 border border-amber-400/40 rounded-xl py-1.5 px-3">
          Pista visual: toca cada asteroide y estrella para llevarlos al reactor.
        </div>
      )}

      {/* Two floating groups */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-slate-700 bg-[#081026] p-3 text-center space-y-2">
          <div className="text-xs font-bold text-cyan-300">{addA} Asteroides</div>
          <div className="flex flex-wrap justify-center gap-2 min-h-[64px] items-center">
            {itemsA.map((id) => {
              const gone = collected.includes(id);
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => collectItem(id)}
                  disabled={gone || disabled}
                  aria-label="Sumar asteroide"
                  className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition-all duration-200 active:scale-75 ${
                    gone
                      ? 'opacity-20 scale-75 border-slate-800 bg-slate-900'
                      : 'border-cyan-400/70 bg-cyan-500/20 hover:scale-110 shadow-[0_0_12px_rgba(34,211,238,0.28)]'
                  } ${demoMode && !gone ? 'animate-pulse' : ''}`}
                >
                  <svg viewBox="0 0 36 36" className="w-8 h-8">
                    <path d="M9,14 L15,6 L27,9 L31,20 L23,30 L11,27 Z" fill="#94a3b8" stroke="#e2e8f0" strokeWidth="1.5" />
                    <circle cx="16" cy="17" r="3" fill="#475569" />
                    <circle cx="24" cy="22" r="2" fill="#475569" />
                  </svg>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-700 bg-[#081026] p-3 text-center space-y-2">
          <div className="text-xs font-bold text-amber-300">{addB} Estrellas</div>
          <div className="flex flex-wrap justify-center gap-2 min-h-[64px] items-center">
            {itemsB.map((id) => {
              const gone = collected.includes(id);
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => collectItem(id)}
                  disabled={gone || disabled}
                  aria-label="Sumar estrella"
                  className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition-all duration-200 active:scale-75 ${
                    gone
                      ? 'opacity-20 scale-75 border-slate-800 bg-slate-900'
                      : 'border-amber-300/80 bg-amber-400/20 hover:scale-110 shadow-[0_0_12px_rgba(250,204,21,0.3)]'
                  } ${demoMode && !gone ? 'animate-pulse' : ''}`}
                >
                  <Star className="w-7 h-7 fill-amber-300 text-amber-200" />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Central Reactor Gauge */}
      <div className="rounded-2xl border-2 border-emerald-400/50 bg-[#071128] p-4 space-y-2.5 text-center">
        <div className="flex items-center justify-center gap-2 text-xs font-bold text-emerald-300 uppercase tracking-wide">
          <Zap className="w-4 h-4 fill-emerald-300" /> Reactor de la Nave
        </div>
        <div className="font-display text-3xl sm:text-4xl font-extrabold text-white tabular-nums">
          {addA} + {addB} = <span className="text-emerald-300">{collected.length}</span>
        </div>
        <div className="h-4 rounded-full bg-slate-900 overflow-hidden border border-slate-800">
          <div
            className="h-full rounded-full transition-all duration-200"
            style={{
              width: `${(collected.length / Math.max(1, total)) * 100}%`,
              background: 'linear-gradient(90deg, #22d3ee, #34d399, #facc15)',
            }}
          />
        </div>
        <p className="text-xs text-slate-400">
          {collected.length === 0 ? 'Toca los objetos para imantarlos al reactor' : `¡Llevas ${collected.length} de ${total}!`}
        </p>
      </div>
    </div>
  );
};

/* ==================== ESCALÓN 2: RAYO LÁSER DE METEORITOS ==================== */
export const LaserMeteorSubtract: React.FC<{
  subTotal: number;
  subTake: number;
  options: string[];
  answer: string;
  disabled?: boolean;
  demoMode?: boolean;
  onCorrect: (msg: string) => void;
  onWrong: (msg: string) => void;
}> = ({ subTotal, subTake, options, answer, disabled, demoMode, onCorrect, onWrong }) => {
  const [blasted, setBlasted] = useState<number[]>([]);
  const [lastBlast, setLastBlast] = useState<number | null>(null);

  useEffect(() => {
    setBlasted([]);
    setLastBlast(null);
  }, [subTotal, subTake]);

  const remaining = subTotal - blasted.length;
  const readyToPick = blasted.length >= subTake;

  const blastMeteor = (idx: number) => {
    if (disabled || blasted.includes(idx) || readyToPick) return;
    sfxLaser();
    setLastBlast(idx);
    setBlasted((prev) => [...prev, idx]);
    window.setTimeout(() => setLastBlast(null), 280);
  };

  return (
    <div className="space-y-4 select-none">
      <div className="text-center font-display text-3xl font-extrabold text-white tabular-nums">
        {subTotal} − {subTake} = ?
      </div>

      <div className="text-center text-xs font-bold text-rose-300">
        {readyToPick
          ? `¡Listo! Destruiste ${subTake}. ¿Cuántos quedaron?`
          : `Toca ${subTake - blasted.length} meteorito(s) para lanzar tu láser`}
      </div>

      <div className="rounded-2xl border border-slate-700 bg-[#081026] p-4 flex flex-wrap justify-center gap-2.5 min-h-[104px] items-center">
        {Array.from({ length: subTotal }).map((_, i) => {
          const isGone = blasted.includes(i);
          const flashing = lastBlast === i;
          return (
            <button
              key={i}
              type="button"
              onClick={() => blastMeteor(i)}
              disabled={isGone || disabled}
              aria-label={isGone ? 'Meteorito destruido' : 'Destruir meteorito'}
              className={`relative w-13 h-13 rounded-2xl border flex items-center justify-center transition-all duration-200 active:scale-75 ${
                isGone
                  ? 'border-rose-500/25 bg-rose-500/5 scale-75 opacity-35'
                  : 'border-orange-400/70 bg-orange-500/20 hover:scale-110'
              } ${demoMode && !isGone && !readyToPick ? 'animate-pulse' : ''}`}
            >
              {flashing && (
                <span className="absolute inset-0 rounded-2xl bg-rose-400/80 animate-ping" />
              )}
              {isGone ? (
                <Sparkles className="w-5 h-5 text-rose-300/70" />
              ) : (
                <svg viewBox="0 0 36 36" className="w-8 h-8">
                  <circle cx="18" cy="18" r="13" fill="#b45309" stroke="#fed7aa" strokeWidth="1.8" />
                  <circle cx="13" cy="14" r="3" fill="#7c2d12" />
                  <circle cx="23" cy="21" r="2.5" fill="#7c2d12" />
                </svg>
              )}
            </button>
          );
        })}
      </div>

      {readyToPick ? (
        <div className="grid grid-cols-2 gap-3 anim-pop-in">
          {options.map((op) => (
            <button
              key={op}
              type="button"
              disabled={disabled}
              onClick={() =>
                op === answer
                  ? onCorrect(`¡Pum! Quedaron ${op} meteoritos.`)
                  : onWrong(`Cuenta los que siguen enteros: son ${remaining}.`)
              }
              className="min-h-[60px] rounded-2xl border-2 border-slate-700 bg-slate-900/90 hover:border-cyan-400 text-2xl font-display font-bold text-white tabular-nums active:scale-95 transition"
            >
              {op}
            </button>
          ))}
        </div>
      ) : (
        <div className="text-center text-xs text-slate-400 tabular-nums">
          Destruidos: {blasted.length} / {subTake}
        </div>
      )}
    </div>
  );
};

/* ==================== ESCALÓN 3: CÁPSULAS GEMELAS (MULTIPLICACIÓN) ==================== */
export const TwinCapsulesMultiply: React.FC<{
  groupsCount: number;
  perGroup: number;
  options: string[];
  answer: string;
  disabled?: boolean;
  demoMode?: boolean;
  onCorrect: (msg: string) => void;
  onWrong: (msg: string) => void;
}> = ({ groupsCount, perGroup, options, answer, disabled, demoMode, onCorrect, onWrong }) => {
  const [filled, setFilled] = useState<number[]>([]);

  useEffect(() => {
    setFilled([]);
  }, [groupsCount, perGroup]);

  const fillCapsule = (idx: number) => {
    if (disabled || filled.includes(idx)) return;
    const next = [...filled, idx];
    setFilled(next);
    sfxNoteAsc(next.length * 2);
  };

  const allFilled = filled.length >= groupsCount;
  const currentTotal = filled.length * perGroup;

  return (
    <div className="space-y-4 select-none">
      <div className="text-center space-y-0.5">
        <div className="font-display text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
          {groupsCount} cápsulas × {perGroup} cristales
        </div>
        <p className="text-xs font-semibold text-indigo-300">
          {allFilled ? '¡Todas llenas! ¿Cuántos cristales hay en total?' : 'Toca cada cápsula para llenarla con cristales'}
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        {Array.from({ length: groupsCount }).map((_, gIdx) => {
          const isLit = filled.includes(gIdx);
          return (
            <button
              key={gIdx}
              type="button"
              onClick={() => fillCapsule(gIdx)}
              disabled={disabled}
              className={`min-w-[104px] min-h-[86px] rounded-2xl border-2 p-2.5 flex flex-col items-center justify-center gap-1.5 transition-all active:scale-95 ${
                isLit
                  ? 'border-indigo-300 bg-indigo-500/20 shadow-[0_0_16px_rgba(129,140,248,0.3)]'
                  : 'border-dashed border-slate-600 bg-[#081026] hover:border-indigo-400'
              } ${demoMode && !isLit ? 'animate-pulse' : ''}`}
            >
              {isLit ? (
                <>
                  <div className="flex flex-wrap justify-center gap-1 max-w-[82px]">
                    {Array.from({ length: perGroup }).map((__, sIdx) => (
                      <span key={sIdx} className="w-4 h-4 rounded-sm rotate-45 bg-cyan-300 inline-block shadow" />
                    ))}
                  </div>
                  <span className="text-[11px] font-bold text-indigo-200 tabular-nums">+{perGroup}</span>
                </>
              ) : (
                <span className="text-xs font-bold text-slate-400">Tocar</span>
              )}
            </button>
          );
        })}
      </div>

      <div className="text-center font-mono text-sm font-bold text-cyan-300 tabular-nums">
        {filled.length > 0
          ? `${Array(filled.length).fill(perGroup).join(' + ')} = ${currentTotal}`
          : '0 cristales cargados'}
      </div>

      {allFilled && (
        <div className="grid grid-cols-2 gap-3 anim-pop-in">
          {options.map((op) => (
            <button
              key={op}
              type="button"
              disabled={disabled}
              onClick={() =>
                op === answer
                  ? onCorrect(`¡Genial! ${groupsCount} × ${perGroup} = ${op}.`)
                  : onWrong(`Suma cada cápsula: son ${answer} en total.`)
              }
              className="min-h-[60px] rounded-2xl border-2 border-slate-700 bg-slate-900/90 hover:border-indigo-400 text-2xl font-display font-bold text-white tabular-nums active:scale-95 transition"
            >
              {op}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

/* ==================== ESCALÓN 4: REPARTO JUSTO (DIVISIÓN) ==================== */
export const FairShareDivide: React.FC<{
  totalItems: number;
  bucketsCount: number;
  disabled?: boolean;
  demoMode?: boolean;
  onCorrect: (msg: string) => void;
  onWrong: (msg: string) => void;
}> = ({ totalItems, bucketsCount, disabled, demoMode, onCorrect, onWrong }) => {
  const [counts, setCounts] = useState<number[]>(() => Array(bucketsCount).fill(0));
  const expected = Math.round(totalItems / bucketsCount);

  useEffect(() => {
    setCounts(Array(bucketsCount).fill(0));
  }, [totalItems, bucketsCount]);

  const given = counts.reduce((a, b) => a + b, 0);
  const left = Math.max(0, totalItems - given);

  const dealTo = (idx: number) => {
    if (disabled || left <= 0) return;
    sfxPop();
    const next = counts.map((c, i) => (i === idx ? c + 1 : c));
    setCounts(next);
    if (given + 1 === totalItems) {
      const fair = next.every((c) => c === expected);
      window.setTimeout(() => {
        if (fair) onCorrect(`¡Reparto justo! Cada uno tiene ${expected}.`);
        else onWrong(`¡Ups! No todos tienen igual. Intenta dar ${expected} a cada uno.`);
      }, 260);
    }
  };

  return (
    <div className="space-y-4 select-none">
      <div className="text-center">
        <div className="font-display text-2xl font-extrabold text-white tabular-nums">
          {totalItems} ÷ {bucketsCount} = ?
        </div>
        <p className="text-xs font-semibold text-emerald-300 mt-0.5">
          Toca a cada amigo para repartir partes iguales.
        </p>
      </div>

      {/* Central battery/fruit pile */}
      <div className="rounded-2xl border border-slate-700 bg-[#081026] p-3 flex flex-wrap justify-center gap-1.5 min-h-[54px] items-center">
        {left > 0 ? (
          Array.from({ length: left }).map((_, i) => (
            <span
              key={i}
              className="w-7 h-7 rounded-lg bg-amber-400/25 border border-amber-300 flex items-center justify-center text-amber-200 font-bold text-sm"
            >
              ●
            </span>
          ))
        ) : (
          <span className="text-xs font-bold text-emerald-300">¡Montón vacío!</span>
        )}
      </div>

      {/* Astronaut buddies */}
      <div className="flex justify-center gap-2.5 flex-wrap">
        {counts.map((c, idx) => (
          <button
            key={idx}
            type="button"
            disabled={disabled || left <= 0}
            onClick={() => dealTo(idx)}
            className={`flex-1 min-w-[82px] max-w-[120px] min-h-[104px] rounded-2xl border-2 p-2.5 flex flex-col items-center justify-between transition active:scale-95 ${
              left > 0
                ? 'border-emerald-400/60 bg-emerald-500/10 hover:bg-emerald-500/20'
                : 'border-slate-700 bg-slate-900/70'
            } ${demoMode && left > 0 ? 'animate-pulse' : ''}`}
          >
            <svg viewBox="0 0 40 40" className="w-9 h-9">
              <circle cx="20" cy="18" r="13" fill="#e2e8f0" stroke="#38bdf8" strokeWidth="2.5" />
              <rect x="11" y="13" width="18" height="10" rx="5" fill="#0f172a" />
              <circle cx="16" cy="18" r="2" fill="#38bdf8" />
              <circle cx="24" cy="18" r="2" fill="#38bdf8" />
            </svg>
            <span className="font-display text-xl font-extrabold text-amber-300 tabular-nums">
              {c}
            </span>
            <span className="text-[10px] font-bold text-emerald-200">Amigo {idx + 1}</span>
          </button>
        ))}
      </div>

      {given > 0 && left > 0 && (
        <div className="text-center">
          <button
            type="button"
            onClick={() => {
              sfxTap();
              setCounts(Array(bucketsCount).fill(0));
            }}
            className="text-xs text-slate-400 hover:text-white underline"
          >
            Reiniciar reparto
          </button>
        </div>
      )}
    </div>
  );
};

/* ==================== ESCALÓN 5: CORTADOR LÁSER (PIZZA / CRISTAL CIRCULAR) ==================== */
export const LaserPieFraction: React.FC<{
  numerator: number;
  denominator: number;
  filledSlices: number[];
  onToggleSlice: (idx: number) => void;
  disabled?: boolean;
  onConfirm: () => void;
}> = ({ numerator, denominator, filledSlices, onToggleSlice, disabled, onConfirm }) => {
  const cx = 100;
  const cy = 100;
  const r = 82;

  const describeSlice = (i: number) => {
    const startAngle = (i / denominator) * Math.PI * 2 - Math.PI / 2;
    const endAngle = ((i + 1) / denominator) * Math.PI * 2 - Math.PI / 2;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;
    return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
  };

  return (
    <div className="flex flex-col items-center gap-4 select-none">
      <div className="flex items-center gap-6 flex-wrap justify-center">
        <div className="text-center font-display text-4xl font-extrabold text-amber-300 leading-tight tabular-nums">
          <div>{numerator}</div>
          <div className="h-1 w-11 bg-white my-1 mx-auto rounded-full" />
          <div>{denominator}</div>
        </div>

        <svg viewBox="0 0 200 200" className="w-48 h-48 drop-shadow-xl">
          {Array.from({ length: denominator }).map((_, i) => {
            const active = filledSlices.includes(i);
            return (
              <path
                key={i}
                d={describeSlice(i)}
                onClick={() => {
                  if (disabled) return;
                  sfxPop();
                  onToggleSlice(i);
                }}
                fill={active ? '#facc15' : '#1e293b'}
                stroke="#0f172a"
                strokeWidth="4"
                className="cursor-pointer transition-colors duration-150 hover:opacity-90"
              />
            );
          })}
          <circle cx={cx} cy={cy} r="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
        </svg>
      </div>

      <p className="text-sm text-slate-300 font-semibold tabular-nums">
        Rebanadas encendidas: <span className="text-amber-300">{filledSlices.length}</span> de {denominator}
      </p>

      <button
        type="button"
        disabled={disabled}
        onClick={onConfirm}
        className="min-h-[54px] px-8 rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold text-base transition active:scale-95"
      >
        Confirmar corte
      </button>
    </div>
  );
};

/* ==================== ESCALÓN 6: FUSIÓN DE ESCUDOS (FRACCIONES OPERATIVAS) ==================== */
export const ShieldFusionFractions: React.FC<{
  n1: number;
  n2: number;
  denominator: number;
  isAdd: boolean;
  options: string[];
  answer: string;
  disabled?: boolean;
  onCorrect: (msg: string) => void;
  onWrong: (msg: string) => void;
}> = ({ n1, n2, denominator, isAdd, options, answer, disabled, onCorrect, onWrong }) => {
  const resultNum = isAdd ? n1 + n2 : Math.max(0, n1 - n2);
  const [fused, setFused] = useState(false);

  useEffect(() => {
    setFused(false);
  }, [n1, n2, denominator, isAdd]);

  const describeArc = (i: number) => {
    const cx = 100;
    const cy = 100;
    const r = 76;
    const startAngle = (i / denominator) * Math.PI * 2 - Math.PI / 2;
    const endAngle = ((i + 1) / denominator) * Math.PI * 2 - Math.PI / 2;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;
    return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
  };

  return (
    <div className="space-y-4 text-center select-none">
      <div className="font-display text-3xl font-extrabold text-white tabular-nums">
        <span className="text-cyan-300">{n1}/{denominator}</span>{' '}
        <span>{isAdd ? '+' : '−'}</span>{' '}
        <span className="text-rose-300">{n2}/{denominator}</span> = ?
      </div>

      {/* Interactive Energy Shield Ring */}
      <div className="flex flex-col items-center gap-2">
        <button
          type="button"
          onClick={() => {
            sfxNoteAsc(resultNum);
            setFused(true);
          }}
          className="relative group focus:outline-none active:scale-95 transition-transform"
          title="Toca para fusionar el escudo"
        >
          <svg viewBox="0 0 200 200" className="w-44 h-44">
            {Array.from({ length: denominator }).map((_, i) => {
              let fill = '#1e293b';
              if (!fused) {
                if (i < n1) fill = '#22d3ee';
              } else {
                if (isAdd) {
                  if (i < n1) fill = '#22d3ee';
                  else if (i < n1 + n2) fill = '#fb7185';
                } else {
                  if (i < resultNum) fill = '#34d399';
                  else if (i < n1) fill = '#475569';
                }
              }
              return (
                <path
                  key={i}
                  d={describeArc(i)}
                  fill={fill}
                  stroke="#0f172a"
                  strokeWidth="4"
                  className="transition-all duration-300"
                />
              );
            })}
            <circle cx="100" cy="100" r="24" fill="#0d1735" stroke="#fde047" strokeWidth="3" />
            <text x="100" y="106" textAnchor="middle" fontSize="14" fontWeight="800" fill="#fef08a">
              {fused ? `${resultNum}/${denominator}` : 'Fusionar'}
            </text>
          </svg>
        </button>
        {!fused && (
          <p className="text-xs font-bold text-amber-300">
            Toca el escudo para ver la fusión
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {options.map((op) => (
          <button
            key={op}
            type="button"
            disabled={disabled}
            onClick={() =>
              op === answer
                ? onCorrect(`¡Escudo fusionado! Es ${op}.`)
                : onWrong(`Cuenta las partes encendidas del anillo: ${answer}.`)
            }
            className="min-h-[60px] rounded-2xl border-2 border-slate-700 bg-slate-900/90 hover:border-rose-400 text-2xl font-display font-bold text-white tabular-nums active:scale-95 transition"
          >
            {op}
          </button>
        ))}
      </div>
    </div>
  );
};
