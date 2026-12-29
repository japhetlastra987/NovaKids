import React, { useState } from 'react';
import { ArrowLeft, Heart, RefreshCw, Sparkles, Star, Users } from 'lucide-react';
import { EMOTION_DEFS, EmotionKey, Profile } from '../types';
import { EmotionMonsterSVG } from '../components/VectorArt';
import { sfxGold, sfxNoteAsc, sfxOk, sfxTap } from '../lib/audio';
import { speakText } from '../lib/speech';
import { appendDiscovery, appendTodayActivity } from '../lib/storage';

interface DuoTeamScreenProps {
  profile: Profile;
  onUpdateProfile: (updater: (p: Profile) => Profile) => void;
  onBack: () => void;
}

const MIME_CARDS: Array<{ emotion: EmotionKey; action: string }> = [
  { emotion: 'alegria', action: 'Salta como si vieras una estrella fugaz' },
  { emotion: 'calma', action: 'Flota despacito como una nube en el espacio' },
  { emotion: 'tristeza', action: 'Pon cara de lluvia y pide un abrazo gigante' },
  { emotion: 'enojo', action: 'Sopla como un dragón sacando el humito' },
  { emotion: 'miedo', action: 'Asómate despacito desde detrás de una cobija' },
  { emotion: 'frustracion', action: 'Bosteza gigante y estírate hacia el cielo' },
];

export const DuoTeamScreen: React.FC<DuoTeamScreenProps> = ({
  profile,
  onUpdateProfile,
  onBack,
}) => {
  const [tab, setTab] = useState<'sums' | 'mime'>('sums');

  // Cooperative split-screen sum state
  const [target, setTarget] = useState(() => 6 + Math.floor(Math.random() * 5)); // 6..10
  const [p1Count, setP1Count] = useState(0); // Top player (flipped 180° option)
  const [p2Count, setP2Count] = useState(0); // Bottom player
  const [wonRound, setWonRound] = useState(false);
  const [flipTop, setFlipTop] = useState(true);

  // Mime card state
  const [mimeIdx, setMimeIdx] = useState(0);

  const total = p1Count + p2Count;
  const currentMime = MIME_CARDS[mimeIdx];
  const currentMimeDef = EMOTION_DEFS.find((e) => e.id === currentMime.emotion) || EMOTION_DEFS[0];

  const addEnergy = (who: 1 | 2) => {
    if (wonRound) return;
    const nextTotal = total + 1;
    sfxNoteAsc(nextTotal);
    if (who === 1) setP1Count((c) => c + 1);
    else setP2Count((c) => c + 1);

    if (nextTotal === target) {
      setWonRound(true);
      sfxGold();
      speakText(`¡Lo lograron juntos! ${p1Count + (who === 1 ? 1 : 0)} más ${p2Count + (who === 2 ? 1 : 0)} son ${target}.`);
      onUpdateProfile((p) => {
        const act = appendTodayActivity(p, 'Jugó en equipo (Modo Dúo)');
        return {
          ...p,
          ...act,
          stars: p.stars + 4,
          synergyPoints: (p.synergyPoints || 0) + 5,
          discoveryNodes: appendDiscovery(p, 'Ganó un reto cooperativo en Modo Dúo', 'synergy'),
        };
      });
    }
  };

  const nextSumRound = () => {
    sfxTap();
    setTarget(6 + Math.floor(Math.random() * 5));
    setP1Count(0);
    setP2Count(0);
    setWonRound(false);
  };

  return (
    <main className="relative z-10 mx-auto max-w-3xl px-4 pt-4 pb-24 space-y-4">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => {
            sfxTap();
            onBack();
          }}
          className="min-h-[48px] inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white"
        >
          <ArrowLeft className="w-5 h-5" />
          Volver
        </button>
        <div className="inline-flex p-1 rounded-xl bg-slate-900/90 border border-slate-800">
          <button
            type="button"
            onClick={() => {
              sfxTap();
              setTab('sums');
            }}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-bold transition ${
              tab === 'sums' ? 'bg-cyan-400 text-slate-950' : 'text-slate-300'
            }`}
          >
            Sumas Dúo
          </button>
          <button
            type="button"
            onClick={() => {
              sfxTap();
              setTab('mime');
            }}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-bold transition ${
              tab === 'mime' ? 'bg-rose-400 text-slate-950' : 'text-slate-300'
            }`}
          >
            Mímica
          </button>
        </div>
      </div>

      {tab === 'sums' ? (
        <section className="rounded-3xl border-2 border-slate-800 bg-[#0d1735]/95 p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5 font-bold text-cyan-300">
              <Users className="w-4 h-4" /> Jugar en Equipo
            </span>
            <button
              type="button"
              onClick={() => setFlipTop((v) => !v)}
              className="px-2.5 py-1 rounded-lg border border-slate-700 text-[11px] font-semibold"
            >
              {flipTop ? 'Girar lado arriba' : 'Ambos derechos'}
            </button>
          </div>

          {/* Player 1 Zone (Top) */}
          <button
            type="button"
            disabled={wonRound}
            onClick={() => addEnergy(1)}
            className={`w-full min-h-[126px] rounded-3xl border-2 border-amber-400/60 bg-amber-400/15 hover:bg-amber-400/25 flex flex-col items-center justify-center gap-2 transition active:scale-[0.97] ${
              flipTop ? 'rotate-180' : ''
            }`}
          >
            <div className="flex items-center gap-2 font-display text-xl font-bold text-amber-200">
              <Star className="w-6 h-6 fill-amber-300 text-amber-300" />
              Compañero · +{p1Count}
            </div>
            <span className="text-xs font-semibold text-amber-100/80">
              Toca para sumar energía
            </span>
          </button>

          {/* Shared Central Reactor */}
          <div className="rounded-2xl bg-[#081128] border-2 border-slate-700 p-4 text-center space-y-2">
            <div className="flex items-center justify-center gap-3 font-display text-3xl sm:text-4xl font-extrabold tabular-nums">
              <span className="text-amber-300">{p1Count}</span>
              <span className="text-slate-500">+</span>
              <span className="text-cyan-300">{p2Count}</span>
              <span className="text-slate-500">=</span>
              <span className={wonRound ? 'text-emerald-300' : 'text-white'}>
                {total} / {target}
              </span>
            </div>
            <div className="h-4 rounded-full bg-slate-900 overflow-hidden border border-slate-800">
              <div
                className="h-full rounded-full transition-all duration-200"
                style={{
                  width: `${Math.min(100, (total / target) * 100)}%`,
                  background: wonRound
                    ? 'linear-gradient(90deg, #34d399, #facc15)'
                    : 'linear-gradient(90deg, #facc15, #22d3ee)',
                }}
              />
            </div>

            {wonRound && (
              <div className="pt-2 flex flex-col items-center gap-2 anim-pop-in">
                <div className="text-sm font-bold text-emerald-300 inline-flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" /> ¡Equipo genial! +4 estrellas y +5 Sinergia
                </div>
                <button
                  type="button"
                  onClick={nextSumRound}
                  className="min-h-[46px] px-6 rounded-xl bg-emerald-400 text-slate-950 font-bold text-sm inline-flex items-center gap-1.5"
                >
                  <RefreshCw className="w-4 h-4" /> Otra suma juntos
                </button>
              </div>
            )}
          </div>

          {/* Player 2 Zone (Bottom) */}
          <button
            type="button"
            disabled={wonRound}
            onClick={() => addEnergy(2)}
            className="w-full min-h-[126px] rounded-3xl border-2 border-cyan-400/60 bg-cyan-400/15 hover:bg-cyan-400/25 flex flex-col items-center justify-center gap-2 transition active:scale-[0.97]"
          >
            <div className="flex items-center gap-2 font-display text-xl font-bold text-cyan-200">
              <Heart className="w-6 h-6 fill-cyan-300 text-cyan-300" />
              {profile.name} · +{p2Count}
            </div>
            <span className="text-xs font-semibold text-cyan-100/80">
              Toca para sumar energía
            </span>
          </button>
        </section>
      ) : (
        <section
          className="rounded-3xl border-2 p-6 sm:p-8 text-center space-y-5 anim-pop-in"
          style={{
            borderColor: currentMimeDef.color,
            backgroundColor: currentMimeDef.bgTint,
          }}
        >
          <div className="text-xs font-bold uppercase tracking-wider text-slate-200">
            Tarjeta de mímica · Cara a cara
          </div>
          <div className="flex justify-center">
            <EmotionMonsterSVG emotion={currentMime.emotion} size={138} />
          </div>
          <h2 className="font-display text-3xl font-extrabold text-white">
            {currentMimeDef.label}
          </h2>
          <p className="text-lg text-slate-100 font-medium max-w-sm mx-auto leading-snug">
            {currentMime.action}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <button
              type="button"
              onClick={() => {
                sfxOk();
                speakText(`${currentMimeDef.label}. ${currentMime.action}`);
                onUpdateProfile((p) => ({
                  ...p,
                  synergyPoints: (p.synergyPoints || 0) + 3,
                }));
              }}
              className="min-h-[54px] px-6 rounded-2xl bg-white text-slate-950 font-bold text-base inline-flex items-center justify-center gap-2 active:scale-95 transition"
            >
              <Heart className="w-5 h-5 fill-rose-500 text-rose-500" /> ¡Lo imitamos! (+3 Sinergia)
            </button>
            <button
              type="button"
              onClick={() => {
                sfxTap();
                setMimeIdx((i) => (i + 1) % MIME_CARDS.length);
              }}
              className="min-h-[54px] px-6 rounded-2xl border border-white/40 bg-slate-950/60 text-white font-bold text-base inline-flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-5 h-5" /> Otra tarjeta
            </button>
          </div>
        </section>
      )}
    </main>
  );
};
