import React, { useState } from 'react';
import { ArrowLeft, Heart, RefreshCw, Sparkles, Star, Users } from 'lucide-react';
import { EMOTION_DEFS, EmotionKey, Profile } from '../types';
import { AvatarSVG, EmotionMonsterSVG } from '../components/VectorArt';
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
  const [target, setTarget] = useState(() => 6 + Math.floor(Math.random() * 5));
  const [p1Count, setP1Count] = useState(0);
  const [p2Count, setP2Count] = useState(0);
  const [wonRound, setWonRound] = useState(false);
  const [flipTop, setFlipTop] = useState(false);
  const [mimeIdx, setMimeIdx] = useState(0);

  const total = p1Count + p2Count;
  const synergyPct = Math.min(100, Math.round((total / target) * 100));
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
    <main className="relative z-10 mx-auto max-w-5xl px-3 sm:px-4 pt-4 pb-24 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            sfxTap();
            onBack();
          }}
          className="holo-circle-btn w-11 h-11 text-cyan-200"
          aria-label="Volver"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="text-center flex-1 min-w-[200px]">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-white to-cyan-200">
            Modo Dúo — Equipo Familiar y Clase
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Jueguen juntos en la misma pantalla y sumen Sinergia
          </p>
        </div>

        <div className="inline-flex p-1 rounded-2xl holo-pill gap-1">
          <button
            type="button"
            onClick={() => {
              sfxTap();
              setTab('sums');
            }}
            className={`min-h-[38px] px-3.5 rounded-xl text-xs font-bold transition ${
              tab === 'sums' ? 'holo-btn-cyan' : 'text-slate-300 hover:text-white'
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
            className={`min-h-[38px] px-3.5 rounded-xl text-xs font-bold transition ${
              tab === 'mime' ? 'holo-btn-violet' : 'text-slate-300 hover:text-white'
            }`}
          >
            Mímica
          </button>
        </div>
      </div>

      {tab === 'sums' ? (
        <div className="space-y-4">
          {/* Top glowing Synergy bridge pill matching mockup */}
          <div className="flex flex-col items-center gap-2">
            <div className="holo-pill rounded-full px-6 py-2 inline-flex items-center gap-2 font-display text-sm sm:text-base font-bold text-white border-cyan-300/60">
              <Sparkles className="w-4 h-4 text-amber-300" />
              Sinergia de Equipo: <span className="text-cyan-300 tabular-nums">{synergyPct}%</span>
            </div>
            <div className="w-full max-w-md h-2.5 rounded-full bg-slate-950/80 border border-cyan-300/30 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-200"
                style={{
                  width: `${Math.max(4, synergyPct)}%`,
                  background: wonRound
                    ? 'linear-gradient(90deg, #facc15, #34d399)'
                    : 'linear-gradient(90deg, #fbbf24, #22d3ee)',
                }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
            {/* LEFT GOLD: Guía (Papá o Maestro) */}
            <section className={`holo-panel-gold holo-brackets-gold rounded-3xl p-5 sm:p-6 flex flex-col items-center justify-between gap-4 text-center ${flipTop ? 'md:rotate-0 rotate-180' : ''}`}>
              <div className="w-16 h-16 rounded-full border-2 border-amber-300/80 bg-amber-400/15 flex items-center justify-center shadow-[0_0_24px_rgba(251,191,36,0.35)]">
                <Users className="w-8 h-8 text-amber-200" />
              </div>

              <div>
                <h2 className="font-display text-xl font-bold text-amber-200">
                  Guía (Papá o Maestro)
                </h2>
                <p className="text-xs text-amber-100/80 mt-0.5">
                  Toca para enviar energía dorada
                </p>
              </div>

              <button
                type="button"
                disabled={wonRound}
                onClick={() => addEnergy(1)}
                className="w-full min-h-[124px] rounded-2xl holo-btn-gold flex flex-col items-center justify-center gap-1.5 active:scale-95 disabled:opacity-55"
              >
                <div className="flex items-center gap-2 font-display text-3xl font-extrabold text-amber-200 tabular-nums">
                  <Star className="w-7 h-7 fill-amber-300 text-amber-300" />+{p1Count}
                </div>
                <span className="text-xs font-semibold text-amber-100/90">
                  Sumar energía en equipo
                </span>
              </button>
            </section>

            {/* RIGHT CYAN: Explorador */}
            <section className="holo-panel holo-brackets rounded-3xl p-5 sm:p-6 flex flex-col items-center justify-between gap-4 text-center">
              <div className="w-16 h-16 rounded-full border-2 border-cyan-300/80 bg-cyan-400/15 flex items-center justify-center overflow-hidden shadow-[0_0_24px_rgba(34,211,238,0.35)]">
                <AvatarSVG avatar={profile.avatar} size={56} mood="happy" />
              </div>

              <div>
                <h2 className="font-display text-xl font-bold text-cyan-200">
                  Explorador ({profile.name})
                </h2>
                <p className="text-xs text-cyan-100/80 mt-0.5">
                  Toca para enviar energía celeste
                </p>
              </div>

              <button
                type="button"
                disabled={wonRound}
                onClick={() => addEnergy(2)}
                className="w-full min-h-[124px] rounded-2xl bg-cyan-400/20 border border-cyan-300/65 hover:bg-cyan-400/30 flex flex-col items-center justify-center gap-1.5 transition active:scale-95 disabled:opacity-55"
              >
                <div className="flex items-center gap-2 font-display text-3xl font-extrabold text-cyan-200 tabular-nums">
                  <Heart className="w-7 h-7 fill-cyan-300 text-cyan-300" />+{p2Count}
                </div>
                <span className="text-xs font-semibold text-cyan-100/90">
                  Sumar energía en equipo
                </span>
              </button>
            </section>
          </div>

          {/* Central reactor readout */}
          <section className="holo-panel rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3 font-display text-2xl sm:text-3xl font-extrabold tabular-nums">
              <span className="text-amber-300">{p1Count}</span>
              <span className="text-slate-500">+</span>
              <span className="text-cyan-300">{p2Count}</span>
              <span className="text-slate-500">=</span>
              <span className={wonRound ? 'text-emerald-300' : 'text-white'}>
                {total} / {target}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {wonRound ? (
                <button
                  type="button"
                  onClick={nextSumRound}
                  className="min-h-[44px] px-5 rounded-xl holo-btn-emerald font-bold text-sm inline-flex items-center gap-1.5"
                >
                  <RefreshCw className="w-4 h-4" /> Otra suma (+4★)
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setFlipTop((v) => !v)}
                  className="min-h-[40px] px-4 rounded-xl holo-card-btn text-xs font-semibold text-slate-200"
                >
                  {flipTop ? 'Vista normal' : 'Girar lado Guía'}
                </button>
              )}
            </div>
          </section>
        </div>
      ) : (
        <section
          className="holo-panel holo-brackets-gold rounded-3xl p-6 sm:p-8 text-center space-y-5 anim-pop-in max-w-2xl mx-auto"
          style={{ borderColor: currentMimeDef.color }}
        >
          <div className="text-xs font-bold uppercase tracking-wider text-amber-200">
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
              className="min-h-[52px] px-6 rounded-2xl holo-btn-cyan font-bold text-base inline-flex items-center justify-center gap-2"
            >
              <Heart className="w-5 h-5 fill-rose-600 text-rose-600" /> ¡Lo imitamos! (+3 Sinergia)
            </button>
            <button
              type="button"
              onClick={() => {
                sfxTap();
                setMimeIdx((i) => (i + 1) % MIME_CARDS.length);
              }}
              className="min-h-[52px] px-6 rounded-2xl holo-card-btn text-white font-bold text-base inline-flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-5 h-5" /> Otra tarjeta
            </button>
          </div>
        </section>
      )}
    </main>
  );
};
