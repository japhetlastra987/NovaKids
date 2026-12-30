import React, { useEffect, useRef, useState } from 'react';
import { Music, Play, RotateCcw, Sparkles, Star } from 'lucide-react';
import { BELL_NOTES, BellNoteId, playBellNote, sfxGold, sfxTap } from '../lib/audio';
import { BellCharacterSVG } from './MusicalBells';

interface SongDef {
  id: string;
  title: string;
  subtitle: string;
  color: string;
  notes: BellNoteId[];
  speed: number; // % per second
  spawnGapMs: number;
}

const SONGS: SongDef[] = [
  {
    id: 'estrellita',
    title: 'Estrellita dónde estás',
    subtitle: 'Suave y perfecta para empezar',
    color: '#facc15',
    notes: ['DO', 'DO', 'SOL', 'SOL', 'LA', 'LA', 'SOL', 'FA', 'FA', 'MI', 'MI', 'RE', 'RE', 'DO'],
    speed: 29,
    spawnGapMs: 920,
  },
  {
    id: 'cristo_me_ama',
    title: 'Cristo me ama',
    subtitle: 'Canción tierna y fácil de cantar',
    color: '#34d399',
    notes: ['SOL', 'MI', 'MI', 'RE', 'MI', 'SOL', 'SOL', 'LA', 'LA', 'SOL', 'SOL', 'MI', 'RE', 'DO'],
    speed: 31,
    spawnGapMs: 880,
  },
  {
    id: 'cumpleanos',
    title: 'Feliz Cumpleaños',
    subtitle: 'Para celebrar con campanitas',
    color: '#f472b6',
    notes: ['DO', 'DO', 'RE', 'DO', 'FA', 'MI', 'DO', 'DO', 'RE', 'DO', 'SOL', 'FA'],
    speed: 33,
    spawnGapMs: 850,
  },
  {
    id: 'alegria',
    title: 'Himno de la Alegría',
    subtitle: 'Melodía brillante de estrellas',
    color: '#38bdf8',
    notes: ['MI', 'MI', 'FA', 'SOL', 'SOL', 'FA', 'MI', 'RE', 'DO', 'DO', 'RE', 'MI', 'MI', 'RE', 'RE'],
    speed: 36,
    spawnGapMs: 780,
  },
  {
    id: 'alabare',
    title: 'Alabaré (Coro)',
    subtitle: 'Ritmo alegre y salto de notas',
    color: '#fb923c',
    notes: ['DO', 'MI', 'SOL', 'SOL', 'SOL', 'FA', 'MI', 'RE', 'RE', 'FA', 'LA', 'LA', 'SOL', 'FA', 'MI', 'DO'],
    speed: 38,
    spawnGapMs: 730,
  },
  {
    id: 'escalera',
    title: 'Escalera de 7 Campanitas',
    subtitle: 'Sube y baja de DO hasta SI',
    color: '#a855f7',
    notes: ['DO', 'RE', 'MI', 'FA', 'SOL', 'LA', 'SI', 'SI', 'LA', 'SOL', 'FA', 'MI', 'RE', 'DO'],
    speed: 34,
    spawnGapMs: 800,
  },
];

interface FallingTile {
  id: number;
  note: BellNoteId;
  lane: number; // 0..6
  y: number; // 0..110 (%)
  hit: boolean;
  missed: boolean;
}

export const PianoTilesGame: React.FC<{
  onScore?: (score: number, starsEarned: number) => void;
  compact?: boolean;
}> = ({ onScore, compact = false }) => {
  const [selectedSongId, setSelectedSongId] = useState<string>(SONGS[0].id);
  const [phase, setPhase] = useState<'menu' | 'playing' | 'done'>('menu');
  const [tiles, setTiles] = useState<FallingTile[]>([]);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [hits, setHits] = useState(0);
  const [activeBell, setActiveBell] = useState<BellNoteId | null>(null);
  const [flashLabel, setFlashLabel] = useState<string>('');

  const tilesRef = useRef<FallingTile[]>([]);
  const spawnedRef = useRef(0);
  const spawnAccumRef = useRef(0);
  const lastTsRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const songRef = useRef<SongDef>(SONGS[0]);
  const idRef = useRef(1);
  const finishedRef = useRef(false);
  const scoreRef = useRef(0);
  const hitsRef = useRef(0);

  const selectedSong = SONGS.find((s) => s.id === selectedSongId) || SONGS[0];

  const stopLoop = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    lastTsRef.current = null;
  };

  useEffect(() => {
    return () => stopLoop();
  }, []);

  const finishSong = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    stopLoop();
    sfxGold();
    const total = songRef.current.notes.length;
    const ratio = hitsRef.current / Math.max(1, total);
    const starsEarned = ratio >= 0.8 ? 5 : ratio >= 0.5 ? 3 : 2;
    setPhase('done');
    onScore?.(scoreRef.current, starsEarned);
  };

  const startSong = (song: SongDef) => {
    sfxTap();
    stopLoop();
    songRef.current = song;
    tilesRef.current = [];
    spawnedRef.current = 0;
    spawnAccumRef.current = song.spawnGapMs; // spawn first tile right away
    finishedRef.current = false;
    scoreRef.current = 0;
    hitsRef.current = 0;
    setTiles([]);
    setScore(0);
    setCombo(0);
    setHits(0);
    setFlashLabel('');
    setPhase('playing');

    const tick = (ts: number) => {
      if (lastTsRef.current === null) lastTsRef.current = ts;
      const dtMs = Math.min(80, ts - lastTsRef.current);
      lastTsRef.current = ts;
      const dtSec = dtMs / 1000;

      // Spawn next note from song
      const s = songRef.current;
      if (spawnedRef.current < s.notes.length) {
        spawnAccumRef.current += dtMs;
        if (spawnAccumRef.current >= s.spawnGapMs) {
          spawnAccumRef.current = 0;
          const noteId = s.notes[spawnedRef.current];
          const lane = BELL_NOTES.findIndex((b) => b.id === noteId);
          tilesRef.current.push({
            id: idRef.current++,
            note: noteId,
            lane: lane >= 0 ? lane : 0,
            y: -8,
            hit: false,
            missed: false,
          });
          spawnedRef.current += 1;
        }
      }

      // Move tiles downward
      let anyAlive = false;
      tilesRef.current = tilesRef.current
        .map((t) => {
          if (t.hit) return t;
          const ny = t.y + s.speed * dtSec;
          if (ny > 106 && !t.missed) {
            return { ...t, y: ny, missed: true };
          }
          return { ...t, y: ny };
        })
        .filter((t) => {
          if (t.hit && t.y > 110) return false;
          if (t.y <= 112 && !t.hit) anyAlive = true;
          return t.y <= 112 && !t.hit;
        });

      setTiles([...tilesRef.current]);

      if (spawnedRef.current >= s.notes.length && !anyAlive) {
        finishSong();
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  const handleTapBell = (laneIdx: number) => {
    const bell = BELL_NOTES[laneIdx];
    playBellNote(bell.id, 0.58);
    setActiveBell(bell.id);
    window.setTimeout(() => setActiveBell((p) => (p === bell.id ? null : p)), 220);

    if (phase !== 'playing') return;

    // Find lowest unhit tile in this lane inside a generous kid-friendly hit zone (42..106%)
    let candidateIdx = -1;
    let bestY = -999;
    tilesRef.current.forEach((t, idx) => {
      if (!t.hit && !t.missed && t.lane === laneIdx && t.y >= 36 && t.y <= 108) {
        if (t.y > bestY) {
          bestY = t.y;
          candidateIdx = idx;
        }
      }
    });

    if (candidateIdx >= 0) {
      tilesRef.current[candidateIdx] = { ...tilesRef.current[candidateIdx], hit: true };
      const nextCombo = combo + 1;
      const gain = 10 + Math.min(20, nextCombo * 2);
      scoreRef.current += gain;
      hitsRef.current += 1;
      setCombo(nextCombo);
      setScore(scoreRef.current);
      setHits(hitsRef.current);
      setFlashLabel(nextCombo >= 3 ? `¡Combo x${nextCombo}!` : `¡${bell.id}! +${gain}`);
      window.setTimeout(() => setFlashLabel(''), 500);
    } else {
      setCombo(0);
    }
  };

  const ratio = Math.round((hits / Math.max(1, selectedSong.notes.length)) * 100);
  const starsPreview = ratio >= 80 ? 5 : ratio >= 50 ? 3 : 2;

  return (
    <div className="space-y-4">
      {phase === 'menu' && (
        <div className="rounded-3xl holo-panel-music holo-brackets-gold p-4 sm:p-5 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-11 h-11 rounded-2xl bg-pink-500/20 border border-pink-400/40 flex items-center justify-center text-pink-300 shrink-0">
              <Music className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-white">
                Piano Tiles: Campanitas Estelares
              </h2>
              <p className="text-xs text-slate-300">
                Elige tu canción y toca cada campanita cuando baje su luz.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            {SONGS.map((song) => {
              const chosen = song.id === selectedSongId;
              return (
                <button
                  key={song.id}
                  type="button"
                  onClick={() => {
                    sfxTap();
                    setSelectedSongId(song.id);
                  }}
                  className={`min-h-[60px] rounded-2xl border-2 px-4 py-3 flex items-center justify-between text-left transition active:scale-[0.98] ${
                    chosen ? 'bg-slate-800/90 border-white' : 'bg-[#081128] border-slate-700'
                  }`}
                >
                  <div>
                    <div className="font-display font-extrabold text-white text-sm sm:text-base">
                      {song.title}
                    </div>
                    <div className="text-xs text-slate-400">{song.subtitle}</div>
                  </div>
                  <span
                    className="w-4 h-4 rounded-full shrink-0"
                    style={{ backgroundColor: song.color, boxShadow: `0 0 10px ${song.color}` }}
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => startSong(selectedSong)}
            className="w-full min-h-[56px] rounded-2xl bg-pink-400 hover:bg-pink-300 text-slate-950 font-display font-extrabold text-base inline-flex items-center justify-center gap-2 transition active:scale-[0.98]"
          >
            <Play className="w-5 h-5 fill-slate-950" />
            ¡Tocar "{selectedSong.title}"!
          </button>
        </div>
      )}

      {phase === 'playing' && (
        <div className="rounded-3xl holo-panel-music holo-brackets-gold p-3 sm:p-4 space-y-2.5">
          <div className="flex items-center justify-between px-1 text-xs font-extrabold">
            <span className="text-amber-300 inline-flex items-center gap-1">
              <Star className="w-4 h-4 fill-amber-300" /> {score} pts
            </span>
            <span className="text-pink-300 truncate max-w-[160px]">{selectedSong.title}</span>
            <span className="text-emerald-300">
              {hits}/{selectedSong.notes.length}
            </span>
          </div>

          {/* 7 Falling Lanes */}
          <div
            className={`relative w-full ${compact ? 'h-[260px]' : 'h-[320px] sm:h-[360px]'} rounded-2xl bg-[#050b1d] border border-slate-800 overflow-hidden select-none`}
          >
            {/* Lane dividers */}
            <div className="absolute inset-0 grid grid-cols-7 pointer-events-none">
              {BELL_NOTES.map((b) => (
                <div
                  key={b.id}
                  className="border-r border-slate-800/60 last:border-r-0"
                  style={{
                    backgroundColor: activeBell === b.id ? `${b.color}22` : 'transparent',
                  }}
                />
              ))}
            </div>

            {/* Hit zone target band */}
            <div className="absolute left-0 right-0 bottom-[66px] h-[54px] bg-white/5 border-y border-dashed border-amber-300/40 pointer-events-none" />

            {/* Flash badge */}
            {flashLabel && (
              <div className="absolute top-3 left-1/2 -translate-x-1/2 z-20 px-3 py-1 rounded-full bg-amber-300 text-slate-950 font-display font-extrabold text-xs shadow-lg">
                {flashLabel}
              </div>
            )}

            {/* Falling colored tiles */}
            {tiles.map((t) => {
              const def = BELL_NOTES[t.lane];
              return (
                <div
                  key={t.id}
                  className="absolute w-[12.5%] h-[38px] rounded-xl border-2 flex items-center justify-center font-display font-extrabold text-[11px] text-white pointer-events-none transition-opacity"
                  style={{
                    left: `${t.lane * 14.285 + 0.9}%`,
                    top: `${t.y}%`,
                    backgroundColor: def.color,
                    borderColor: def.lightColor,
                    boxShadow: `0 0 16px ${def.color}bb`,
                    opacity: t.missed ? 0.25 : 1,
                  }}
                >
                  {t.note}
                </div>
              );
            })}

            {/* Bottom 7 Singing Bells */}
            <div className="absolute left-0 right-0 bottom-0 grid grid-cols-7 gap-0.5 px-0.5 pb-1 bg-gradient-to-t from-[#050b1d] via-[#050b1d]/90 to-transparent">
              {BELL_NOTES.map((b, idx) => {
                const isLit = activeBell === b.id;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onPointerDown={() => handleTapBell(idx)}
                    aria-label={`Tocar ${b.id}`}
                    className={`flex flex-col items-center justify-end min-h-[64px] transition-transform focus:outline-none ${
                      isLit ? '-translate-y-2 scale-105' : ''
                    }`}
                  >
                    <BellCharacterSVG note={b.id} size={compact ? 38 : 42} active={isLit} singing={isLit} />
                    <span
                      className="text-[10px] font-display font-extrabold px-1 rounded text-white leading-tight"
                      style={{ backgroundColor: `${b.color}cc` }}
                    >
                      {b.id}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {phase === 'done' && (
        <div className="rounded-3xl border-2 border-amber-300/60 bg-[#0d1735]/95 p-6 text-center space-y-4 anim-pop-in">
          <Sparkles className="w-10 h-10 text-amber-300 mx-auto" />
          <div>
            <h3 className="font-display text-2xl font-extrabold text-white">¡Concierto Estelar!</h3>
            <p className="text-sm text-cyan-200 mt-1">
              Tocaste {hits} de {selectedSong.notes.length} campanitas ({ratio}%).
            </p>
          </div>
          <div className="flex items-center justify-center gap-4 text-base font-display font-extrabold">
            <span className="text-amber-300 inline-flex items-center gap-1">
              <Star className="w-5 h-5 fill-amber-300" /> +{starsPreview} estrellas
            </span>
            <span className="text-emerald-300">{score} pts</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => startSong(selectedSong)}
              className="min-h-[52px] rounded-2xl bg-pink-400 text-slate-950 font-display font-extrabold text-sm inline-flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" /> Repetir
            </button>
            <button
              type="button"
              onClick={() => setPhase('menu')}
              className="min-h-[52px] rounded-2xl bg-slate-800 border border-slate-600 text-white font-display font-extrabold text-sm"
            >
              Otra canción
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
