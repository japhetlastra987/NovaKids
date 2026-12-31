import React, { useEffect, useRef, useState } from 'react';
import { Home, Play, RefreshCw, Sparkles, TrainFront, Volume2 } from 'lucide-react';
import {
  BELL_NOTES,
  BellNoteId,
  MusicalModeKey,
  playBellChord,
  playBellNote,
  playModeMelody,
  sfxBad,
  sfxPop,
  sfxTap,
  unlockAudioContext,
} from '../lib/audio';
import { BellCharacterSVG } from './MusicalBells';

const getBellDef = (id: BellNoteId) => BELL_NOTES.find((b) => b.id === id) || BELL_NOTES[0];

/* ==================== PLANETA 1: ECO DE CAMPANITAS ==================== */
export const EchoBellsGame: React.FC<{
  sequence: BellNoteId[];
  onSuccess: () => void;
  onMistake: (tip: string) => void;
}> = ({ sequence, onSuccess, onMistake }) => {
  const [litNote, setLitNote] = useState<BellNoteId | null>(null);
  const [playing, setPlaying] = useState(false);
  const [entered, setEntered] = useState<BellNoteId[]>([]);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };

  const playSequence = () => {
    clearTimers();
    setPlaying(true);
    setEntered([]);
    sequence.forEach((n, idx) => {
      const t1 = window.setTimeout(() => {
        setLitNote(n);
        playBellNote(n, 0.55);
      }, idx * 620 + 180);
      const t2 = window.setTimeout(() => {
        setLitNote((prev) => (prev === n ? null : prev));
      }, idx * 620 + 540);
      timersRef.current.push(t1, t2);
    });
    const tEnd = window.setTimeout(() => {
      setPlaying(false);
      setLitNote(null);
    }, sequence.length * 620 + 360);
    timersRef.current.push(tEnd);
  };

  useEffect(() => {
    playSequence();
    return () => clearTimers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sequence.join(',')]);

  const handleTap = (note: BellNoteId) => {
    if (playing) return;
    playBellNote(note, 0.6);
    setLitNote(note);
    window.setTimeout(() => setLitNote((prev) => (prev === note ? null : prev)), 320);

    const expected = sequence[entered.length];
    if (note === expected) {
      const next = [...entered, note];
      setEntered(next);
      if (next.length === sequence.length) {
        window.setTimeout(() => onSuccess(), 380);
      }
    } else {
      sfxBad();
      setEntered([]);
      onMistake(`Escucha de nuevo: empezaba con ${sequence[0]}.`);
    }
  };

  // Show either the 7 bells or highlight the playable staircase clearly
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 flex-wrap">
          {sequence.map((n, idx) => {
            const done = idx < entered.length;
            const def = getBellDef(n);
            return (
              <span
                key={`${n}_${idx}`}
                className="min-w-[44px] h-10 rounded-xl border-2 flex items-center justify-center text-xs font-extrabold transition"
                style={{
                  borderColor: done ? def.lightColor : '#334155',
                  backgroundColor: done ? `${def.color}55` : '#081128',
                  color: done ? '#fff' : '#64748b',
                }}
              >
                {done ? n : '♪'}
              </span>
            );
          })}
        </div>
        <button
          type="button"
          onClick={playSequence}
          disabled={playing}
          className="min-h-[44px] px-3.5 rounded-xl bg-cyan-500/20 border border-cyan-400/50 text-cyan-200 font-bold text-xs inline-flex items-center gap-1.5 disabled:opacity-60"
        >
          <Volume2 className="w-4 h-4" />
          {playing ? 'Escuchando...' : 'Repetir Eco'}
        </button>
      </div>

      <div className="rounded-3xl holo-well border border-cyan-300/25 p-3 sm:p-4">
        <div className="grid grid-cols-7 gap-1 sm:gap-2 items-end min-h-[156px]">
          {BELL_NOTES.map((b, idx) => {
            const active = litNote === b.id;
            const stepPx = idx * 6;
            return (
              <button
                key={b.id}
                type="button"
                onPointerDown={(e) => {
                  e.preventDefault();
                  unlockAudioContext();
                  handleTap(b.id);
                }}
                disabled={playing}
                aria-label={`Campanita ${b.id}`}
                style={{ paddingBottom: `${stepPx}px` }}
                className="flex flex-col items-center justify-end gap-1 transition active:scale-95 focus:outline-none min-h-[48px] touch-manipulation select-none"
              >
                <BellCharacterSVG note={b.id} size={46} active={active} singing={active} />
                <span
                  className="text-[11px] font-display font-extrabold px-1.5 py-0.5 rounded-md border"
                  style={{
                    color: '#fff',
                    borderColor: b.lightColor,
                    backgroundColor: active ? b.color : `${b.color}55`,
                  }}
                >
                  {b.id}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="text-center text-xs text-slate-300 font-semibold">
        {playing
          ? 'Estrellita está tocando la melodía... escucha con atención.'
          : `Toca las campanitas en orden (${entered.length} / ${sequence.length})`}
      </div>
    </div>
  );
};

/* ==================== PLANETA 2: EL GLUE CELESTIAL (ACORDES) ==================== */
const GLUE_POS: Record<number, { x: number; y: number }> = {
  0: { x: 18, y: 68 },
  1: { x: 34, y: 30 },
  2: { x: 50, y: 70 },
  3: { x: 66, y: 30 },
  4: { x: 82, y: 66 },
};

export const MagicGlueGame: React.FC<{
  targetChord: BellNoteId[];
  chordLabel: string;
  onSuccess: () => void;
  onMistake: (tip: string) => void;
}> = ({ targetChord, chordLabel, onSuccess, onMistake }) => {
  const [selected, setSelected] = useState<BellNoteId[]>([]);
  const [solved, setSolved] = useState(false);

  // Build 5 circles: the 3 chord friends + 2 decoy notes
  const [nodeOrder] = useState<BellNoteId[]>(() => {
    const decoys = BELL_NOTES.map((b) => b.id).filter((id) => !targetChord.includes(id));
    const chosen = [...targetChord, decoys[0], decoys[2] || decoys[1]];
    // Fixed friendly mix without mutating targetChord order
    return [chosen[0], chosen[3], chosen[1], chosen[4], chosen[2]].filter(Boolean);
  });

  useEffect(() => {
    setSelected([]);
    setSolved(false);
    const t = window.setTimeout(() => playBellChord(targetChord, 0.08), 300);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetChord.join(',')]);

  const handleToggle = (note: BellNoteId) => {
    if (solved) return;
    playBellNote(note, 0.65);

    if (!targetChord.includes(note)) {
      sfxBad();
      onMistake(`Esa nota suena un poquito distinto. Busca las amigas: ${targetChord.join(' + ')}.`);
      return;
    }

    if (selected.includes(note)) {
      setSelected(selected.filter((n) => n !== note));
      return;
    }

    const next = [...selected, note];
    setSelected(next);
    sfxPop();

    if (next.length === targetChord.length) {
      setSolved(true);
      window.setTimeout(() => {
        playBellChord(targetChord, 0.03);
      }, 220);
      window.setTimeout(() => {
        onSuccess();
      }, 950);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="text-sm font-extrabold text-amber-200 inline-flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-amber-300" />
          Une: <span className="text-white">{targetChord.join(' + ')}</span> ({chordLabel})
        </div>
        <button
          type="button"
          onClick={() => playBellChord(targetChord, 0.05)}
          className="min-h-[44px] px-3.5 rounded-xl bg-amber-500/20 border border-amber-400/50 text-amber-200 font-bold text-xs inline-flex items-center gap-1.5"
        >
          <Volume2 className="w-4 h-4" /> Escuchar Acorde
        </button>
      </div>

      <div className="relative rounded-3xl holo-well border border-cyan-300/25 h-[230px] overflow-hidden">
        {/* Luminous Glue Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
          {selected.map((noteId, idx) => {
            if (idx === 0) return null;
            const prevId = selected[idx - 1];
            const p1 = GLUE_POS[nodeOrder.indexOf(prevId)];
            const p2 = GLUE_POS[nodeOrder.indexOf(noteId)];
            if (!p1 || !p2) return null;
            return (
              <line
                key={`${prevId}-${noteId}`}
                x1={p1.x}
                y1={p1.y}
                x2={p2.x}
                y2={p2.y}
                stroke={solved ? '#fde047' : '#38bdf8'}
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeDasharray={solved ? undefined : '4 2'}
              />
            );
          })}
          {solved && selected.length === 3 && (
            <line
              x1={GLUE_POS[nodeOrder.indexOf(selected[2])].x}
              y1={GLUE_POS[nodeOrder.indexOf(selected[2])].y}
              x2={GLUE_POS[nodeOrder.indexOf(selected[0])].x}
              y2={GLUE_POS[nodeOrder.indexOf(selected[0])].y}
              stroke="#fde047"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          )}
        </svg>

        {nodeOrder.map((noteId, idx) => {
          const def = getBellDef(noteId);
          const pos = GLUE_POS[idx];
          const isPicked = selected.includes(noteId);
          const isFriend = targetChord.includes(noteId);
          return (
            <button
              key={noteId}
              type="button"
              onPointerDown={(e) => {
                e.preventDefault();
                unlockAudioContext();
                handleToggle(noteId);
              }}
              aria-label={`Nota ${noteId}`}
              className={`absolute -translate-x-1/2 -translate-y-1/2 w-[66px] h-[66px] rounded-full border-3 flex flex-col items-center justify-center font-display font-extrabold text-white transition active:scale-90 touch-manipulation select-none ${
                isPicked ? 'scale-110 ring-4 ring-white/40' : 'hover:scale-105'
              } ${isFriend && !isPicked ? 'animate-pulse' : ''}`}
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                backgroundColor: def.color,
                borderColor: isPicked ? '#fef08a' : def.lightColor,
                boxShadow: isPicked ? `0 0 26px ${def.color}` : `0 0 12px ${def.color}66`,
              }}
            >
              <span className="text-base leading-none">{noteId}</span>
            </button>
          );
        })}
      </div>

      <div className="text-center text-xs font-semibold text-cyan-200">
        {solved
          ? `¡Glue Celestial completo! Escucha cómo cantan juntas ${targetChord.join(' + ')}.`
          : `Toca las ${targetChord.length} notas amigas para unirlas con luz (${selected.length}/${targetChord.length}).`}
      </div>
    </div>
  );
};

/* ==================== PLANETA 3: TENSIÓN Y CASA (SOL/SI -> DO) ==================== */
export const TensionHomeGame: React.FC<{
  tensionNote: 'SOL' | 'SI';
  onSuccess: () => void;
  onMistake: (tip: string) => void;
}> = ({ tensionNote, onSuccess, onMistake }) => {
  const [heardTension, setHeardTension] = useState(false);
  const [resolved, setResolved] = useState(false);
  const tensionDef = getBellDef(tensionNote);
  const homeDef = getBellDef('DO');

  const playTension = () => {
    setHeardTension(true);
    playBellNote(tensionNote, 0.85);
  };

  useEffect(() => {
    setHeardTension(false);
    setResolved(false);
    const t = window.setTimeout(() => playTension(), 260);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tensionNote]);

  const handleResolve = (choice: BellNoteId) => {
    playBellNote(choice, 0.8);
    if (choice === 'DO') {
      setResolved(true);
      window.setTimeout(() => {
        playBellNote(tensionNote, 0.4);
        playBellNote('DO', 1.0, 0.42);
      }, 150);
      window.setTimeout(() => onSuccess(), 1100);
    } else {
      sfxBad();
      onMistake('Esa nota todavía tiene emoción en el aire. Busca la campanita Roja "DO" para volver a casa.');
    }
  };

  const options: BellNoteId[] = tensionNote === 'SOL' ? ['DO', 'FA', 'LA'] : ['DO', 'RE', 'MI'];

  return (
    <div className="space-y-4">
      <div className="rounded-3xl holo-well border border-cyan-300/25 p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={playTension}
            className="min-h-[44px] px-3.5 rounded-xl border font-bold text-xs inline-flex items-center gap-1.5 text-white"
            style={{ backgroundColor: `${tensionDef.color}33`, borderColor: tensionDef.lightColor }}
          >
            <Volume2 className="w-4 h-4" /> Sentir Tensión ({tensionNote})
          </button>
          <span className="text-xs font-extrabold text-amber-200">
            {resolved ? '¡Llegamos a Casa!' : '¿Dónde descansa?'}
          </span>
        </div>

        {/* Visual Tension Bridge */}
        <div className="relative h-[126px] flex items-center justify-between px-4 sm:px-8">
          <div className="absolute left-12 right-12 top-1/2 -translate-y-1/2 h-2 rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full transition-all duration-700"
              style={{
                width: resolved ? '100%' : heardTension ? '38%' : '15%',
                background: `linear-gradient(90deg, ${tensionDef.color}, ${homeDef.color})`,
              }}
            />
          </div>

          <button
            type="button"
            onClick={playTension}
            className="relative z-10 flex flex-col items-center gap-1 transition active:scale-95"
          >
            <BellCharacterSVG note={tensionNote} size={62} active={!resolved} singing={heardTension && !resolved} />
            <span className="text-xs font-extrabold text-white bg-slate-900/90 px-2 py-0.5 rounded-lg border border-slate-700">
              ⚡ {tensionNote}
            </span>
          </button>

          <div className="relative z-10 flex flex-col items-center gap-1">
            <div
              className={`rounded-2xl p-1.5 border-2 transition ${
                resolved ? 'border-emerald-300 bg-emerald-500/20 scale-110' : 'border-dashed border-slate-600 bg-slate-900/70'
              }`}
            >
              {resolved ? (
                <BellCharacterSVG note="DO" size={58} active singing />
              ) : (
                <div className="w-[58px] h-[58px] flex items-center justify-center text-slate-400">
                  <Home className="w-8 h-8" />
                </div>
              )}
            </div>
            <span className="text-xs font-extrabold text-emerald-300 bg-slate-900/90 px-2 py-0.5 rounded-lg border border-emerald-500/40">
              🏠 Casa
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        {options.map((noteId) => {
          const def = getBellDef(noteId);
          return (
            <button
              key={noteId}
              type="button"
              onPointerDown={(e) => {
                e.preventDefault();
                unlockAudioContext();
                handleResolve(noteId);
              }}
              className="min-h-[88px] rounded-2xl border-2 flex flex-col items-center justify-center gap-1.5 font-display font-extrabold text-white transition active:scale-95 touch-manipulation select-none"
              style={{
                borderColor: def.lightColor,
                backgroundColor: `${def.color}28`,
              }}
            >
              <BellCharacterSVG note={noteId} size={44} active={resolved && noteId === 'DO'} />
              <span className="text-sm">{noteId === 'DO' ? 'DO (Casa)' : noteId}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* ==================== PLANETA 4: EL TREN DE LOS SABORES (MODOS) ==================== */
export const MODE_FLAVORS: Array<{
  key: MusicalModeKey;
  label: string;
  modeName: string;
  color: string;
  emoji: string;
  feel: string;
}> = [
  { key: 'jonico', label: 'Alegre', modeName: 'Jónico', color: '#facc15', emoji: '☀️', feel: 'Luminoso y feliz' },
  { key: 'lidio', label: 'Celestial', modeName: 'Lidio', color: '#f472b6', emoji: '✨', feel: 'Soñador y brillante' },
  { key: 'mixolidio', label: 'Épico', modeName: 'Mixolidio', color: '#38bdf8', emoji: '🚀', feel: 'Aventura heroica' },
  { key: 'eolico', label: 'Misterioso', modeName: 'Eólico', color: '#a855f7', emoji: '🌙', feel: 'Suave y secreto' },
];

export const ModeTrainGame: React.FC<{
  targetMode: MusicalModeKey;
  onSuccess: () => void;
  onMistake: (tip: string) => void;
}> = ({ targetMode, onSuccess, onMistake }) => {
  const [playingMode, setPlayingMode] = useState<MusicalModeKey | null>(null);
  const [activeStep, setActiveStep] = useState<number>(-1);
  const [picked, setPicked] = useState<MusicalModeKey | null>(null);

  const playFlavor = (mode: MusicalModeKey) => {
    setPlayingMode(mode);
    setActiveStep(0);
    playModeMelody(mode, (step) => {
      setActiveStep(step);
      if (step === 7) {
        window.setTimeout(() => {
          setPlayingMode((p) => (p === mode ? null : p));
          setActiveStep(-1);
        }, 420);
      }
    });
  };

  useEffect(() => {
    setPicked(null);
    const t = window.setTimeout(() => playFlavor(targetMode), 260);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetMode]);

  const handleChoose = (mode: MusicalModeKey) => {
    sfxTap();
    setPicked(mode);
    playFlavor(mode);
    if (mode === targetMode) {
      window.setTimeout(() => onSuccess(), 1600);
    } else {
      const targetDef = MODE_FLAVORS.find((m) => m.key === targetMode)!;
      window.setTimeout(() => {
        sfxBad();
        onMistake(`¡Buen oído explorador! Escucha otra vez el sabor ${targetDef.label} (${targetDef.modeName}).`);
      }, 950);
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-3xl holo-well border border-cyan-300/25 p-4 space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="text-xs font-extrabold text-violet-300 inline-flex items-center gap-1.5">
            <TrainFront className="w-4 h-4" /> El Tren de los Sabores
          </span>
          <button
            type="button"
            onClick={() => playFlavor(targetMode)}
            className="min-h-[44px] px-4 rounded-xl bg-pink-500/20 border border-pink-400/50 text-pink-200 font-bold text-xs inline-flex items-center gap-1.5"
          >
            {playingMode === targetMode ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-pink-200" />}
            Escuchar Melodía Secreta
          </button>
        </div>

        {/* Glowing note rail */}
        <div className="flex items-center justify-center gap-1.5 py-2">
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="w-5 h-5 rounded-full transition-all duration-150"
              style={{
                backgroundColor: activeStep === i ? '#fde047' : '#1e293b',
                transform: activeStep === i ? 'scale(1.35)' : 'scale(1)',
                boxShadow: activeStep === i ? '0 0 14px #fde047' : 'none',
              }}
            />
          ))}
        </div>
      </div>

      {/* 4 Colorful Flavor Train Wagons */}
      <div className="grid grid-cols-2 gap-2.5">
        {MODE_FLAVORS.map((m) => {
          const isSelected = picked === m.key;
          const isPlaying = playingMode === m.key;
          return (
            <button
              key={m.key}
              type="button"
              onClick={() => handleChoose(m.key)}
              className={`min-h-[96px] rounded-2xl border-2 p-3 flex flex-col items-center justify-center gap-1 transition active:scale-95 ${
                isSelected ? 'scale-[1.03]' : ''
              }`}
              style={{
                borderColor: isSelected || isPlaying ? '#fff' : m.color,
                backgroundColor: `${m.color}26`,
                boxShadow: isPlaying ? `0 0 18px ${m.color}66` : 'none',
              }}
            >
              <span className="text-2xl leading-none">{m.emoji}</span>
              <span className="font-display font-extrabold text-white text-base">{m.label}</span>
              <span className="text-[11px] font-bold text-slate-200">{m.modeName}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
