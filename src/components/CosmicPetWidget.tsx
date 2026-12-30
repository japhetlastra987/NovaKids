import React, { useId, useState } from 'react';
import { Heart, Sparkles, Star } from 'lucide-react';
import { Profile } from '../types';
import { sfxOk, sfxPop, sfxTap } from '../lib/audio';
import { speakText } from '../lib/speech';
import { todayKey } from '../lib/storage';

export type PetStage = 'egg' | 'baby' | 'guardian';

export function getPetStage(profile: Profile): {
  stage: PetStage;
  label: string;
  progress: number;
  nextHint: string;
  power: number;
} {
  const days = Math.max(profile.bestStreak || 1, profile.streak || 1);
  const fed = profile.cosmicPet?.fedCount || 0;
  const power = days + Math.floor(fed / 2);

  if (power >= 7) {
    return {
      stage: 'guardian',
      label: 'Guardián Estelar',
      progress: 100,
      nextHint: '¡Evolución máxima!',
      power,
    };
  }
  if (power >= 3) {
    return {
      stage: 'baby',
      label: 'Bebé Estelar',
      progress: Math.round(((power - 3) / 4) * 100),
      nextHint: `Faltan ${7 - power} para Guardián`,
      power,
    };
  }
  return {
    stage: 'egg',
    label: 'Huevo Cósmico',
    progress: Math.round((power / 3) * 100),
    nextHint: `Faltan ${3 - power} para nacer`,
    power,
  };
}

export const CosmicPetSVG: React.FC<{
  stage: PetStage;
  size?: number;
  jumping?: boolean;
}> = ({ stage, size = 96, jumping = false }) => {
  const uid = useId().replace(/:/g, '');

  if (stage === 'egg') {
    return (
      <svg width={size} height={size} viewBox="0 0 110 110" className={jumping ? 'anim-jump' : 'anim-float'} aria-hidden="true">
        <defs>
          <radialGradient id={`pet-egg-${uid}`} cx="38%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#fef9c3" />
            <stop offset="55%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </radialGradient>
        </defs>
        <ellipse cx="55" cy="60" rx="29" ry="36" fill={`url(#pet-egg-${uid})`} stroke="#e0f2fe" strokeWidth="2.5" />
        {/* Cracks & star glow */}
        <path d="M36,52 L48,60 L43,72 L56,64 L66,73 L64,58 L76,52" fill="none" stroke="#fde047" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
          <animate attributeName="opacity" values="0.5;1;0.5" dur="1.8s" repeatCount="indefinite" />
        </path>
        <circle cx="44" cy="40" r="5" fill="#ffffff" opacity="0.45" />
      </svg>
    );
  }

  if (stage === 'baby') {
    return (
      <svg width={size} height={size} viewBox="0 0 110 110" className={jumping ? 'anim-jump' : 'anim-float'} aria-hidden="true">
        <defs>
          <radialGradient id={`pet-baby-${uid}`} cx="40%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#f5f3ff" />
            <stop offset="55%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#0284c7" />
          </radialGradient>
        </defs>
        {/* Little glowing ears */}
        <polygon points="34,42 26,18 48,34" fill="#fde047" />
        <polygon points="76,42 84,18 62,34" fill="#fde047" />
        {/* Soft baby star body */}
        <ellipse cx="55" cy="62" rx="30" ry="27" fill={`url(#pet-baby-${uid})`} stroke="#e0f2fe" strokeWidth="2.5" />
        {/* Big cute eyes */}
        <circle cx="43" cy="58" r="6" fill="#0f172a" />
        <circle cx="41" cy="56" r="2.2" fill="#ffffff" />
        <circle cx="67" cy="58" r="6" fill="#0f172a" />
        <circle cx="65" cy="56" r="2.2" fill="#ffffff" />
        {/* Rosy cheeks & smile */}
        <ellipse cx="35" cy="67" rx="5" ry="3" fill="#fb7185" opacity="0.6" />
        <ellipse cx="75" cy="67" rx="5" ry="3" fill="#fb7185" opacity="0.6" />
        <path d="M47,69 Q55,76 63,69" fill="none" stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    );
  }

  // Guardian Stage
  return (
    <svg width={size} height={size} viewBox="0 0 110 110" className={jumping ? 'anim-jump' : 'anim-float'} aria-hidden="true">
      <defs>
        <radialGradient id={`pet-guard-${uid}`} cx="40%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="50%" stopColor="#a78bfa" />
          <stop offset="100%" stopColor="#4c1d95" />
        </radialGradient>
      </defs>
      {/* Majestic golden wings */}
      <path d="M26,56 Q4,30 14,18 Q28,30 34,48 Z" fill="#fde047" stroke="#fef9c3" strokeWidth="1.5" />
      <path d="M84,56 Q106,30 96,18 Q82,30 76,48 Z" fill="#fde047" stroke="#fef9c3" strokeWidth="1.5" />
      {/* Halo crown */}
      <ellipse cx="55" cy="22" rx="18" ry="5" fill="none" stroke="#fde047" strokeWidth="3" />
      {/* Guardian body */}
      <ellipse cx="55" cy="62" rx="31" ry="29" fill={`url(#pet-guard-${uid})`} stroke="#fde047" strokeWidth="2.8" />
      {/* Star gem chest */}
      <path d="M55,74 L58,80 L64,81 L59,85 L60,91 L55,88 L50,91 L51,85 L46,81 L52,80 Z" fill="#fef08a" />
      {/* Wise joyful eyes */}
      <circle cx="43" cy="56" r="5.5" fill="#0f172a" />
      <circle cx="41.5" cy="54.5" r="2" fill="#ffffff" />
      <circle cx="67" cy="56" r="5.5" fill="#0f172a" />
      <circle cx="65.5" cy="54.5" r="2" fill="#ffffff" />
      <path d="M46,66 Q55,73 64,66" fill="none" stroke="#fef9c3" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
};

interface CareChallenge {
  question: string;
  options: string[];
  answer: string;
  snack: string;
}

const CARE_CHALLENGES: CareChallenge[] = [
  { question: 'Dale 2 + 1 bayas estelares:', options: ['2', '3', '4'], answer: '3', snack: 'Bayas de luz' },
  { question: '¿Con qué empieza "LU-NA"?', options: ['lu', 'ma', 'so'], answer: 'lu', snack: 'Galleta lunar' },
  { question: '¿Qué gesto hace feliz a tu mascota?', options: ['Acariciarla suave', 'Gritarle fuerte'], answer: 'Acariciarla suave', snack: 'Abrazo cósmico' },
  { question: 'Cuenta: ★ ★ ★ ★', options: ['3', '4', '5'], answer: '4', snack: 'Estrellitas' },
  { question: '¿Con qué empieza "SO-L"?', options: ['pa', 'so', 'mi'], answer: 'so', snack: 'Néctar solar' },
  { question: 'Si está triste, ¿qué haces?', options: ['Acompañarla', 'Ignorarla'], answer: 'Acompañarla', snack: 'Caricia tibia' },
];

export const CosmicPetCareCard: React.FC<{
  profile: Profile;
  onUpdateProfile: (updater: (p: Profile) => Profile) => void;
}> = ({ profile, onUpdateProfile }) => {
  const info = getPetStage(profile);
  const [challenge, setChallenge] = useState<CareChallenge | null>(null);
  const [jump, setJump] = useState(false);
  const [msg, setMsg] = useState('');

  const openFeed = () => {
    sfxTap();
    setMsg('');
    setChallenge(CARE_CHALLENGES[Math.floor(Math.random() * CARE_CHALLENGES.length)]);
  };

  const handleAnswer = (opt: string) => {
    if (!challenge) return;
    if (opt === challenge.answer) {
      sfxOk();
      setJump(true);
      setMsg(`¡Qué rico! ${challenge.snack} (+1 cuidado)`);
      speakText(`¡Yupi! A tu mascota le encantó: ${challenge.snack}.`);
      setChallenge(null);
      onUpdateProfile((p) => {
        const cur = p.cosmicPet || {
          name: 'Lumi',
          xp: 0,
          happiness: 85,
          fedCount: 0,
          lastCaredDate: todayKey(),
        };
        return {
          ...p,
          stars: p.stars + 2,
          cosmicPet: {
            ...cur,
            xp: cur.xp + 10,
            fedCount: cur.fedCount + 1,
            happiness: Math.min(100, cur.happiness + 12),
            lastCaredDate: todayKey(),
          },
        };
      });
      window.setTimeout(() => setJump(false), 700);
    } else {
      sfxPop();
      setMsg('Casi, ¡prueba otra opción!');
    }
  };

  return (
    <div className="rounded-2xl border border-cyan-400/25 bg-[#091532]/75 p-4 space-y-3.5 backdrop-blur-md">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="shrink-0 w-14 h-14 rounded-2xl bg-slate-950/60 border border-violet-400/25 flex items-center justify-center">
            <CosmicPetSVG stage={info.stage} size={50} jumping={jump} />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] font-bold uppercase tracking-wider text-violet-300">
              Mascota Evolutiva
            </div>
            <h3 className="font-display text-base sm:text-lg font-bold text-white leading-tight truncate">
              {info.label}
            </h3>
            <div className="text-[11px] text-slate-300 mt-0.5 truncate">{info.nextHint}</div>
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="inline-flex items-center gap-1 text-rose-300 font-bold text-xs tabular-nums">
            <Heart className="w-3.5 h-3.5 fill-rose-300" />
            {profile.cosmicPet?.happiness ?? 85}% Feliz
          </div>
        </div>
      </div>

      {/* Evolution Bar */}
      <div className="h-2 rounded-full bg-slate-950/90 overflow-hidden border border-slate-800/80">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{
            width: `${Math.max(12, info.progress)}%`,
            background: 'linear-gradient(90deg, #38bdf8, #a78bfa, #facc15)',
          }}
        />
      </div>

      {msg && (
        <div className="text-xs font-bold text-emerald-300 inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" /> {msg}
        </div>
      )}

      {!challenge ? (
        <button
          type="button"
          onClick={openFeed}
          className="w-full min-h-[46px] rounded-xl text-white font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition active:scale-[0.98] border border-cyan-300/35"
          style={{
            background: 'linear-gradient(90deg, rgba(139,92,246,0.9) 0%, rgba(14,165,233,0.92) 100%)',
          }}
        >
          <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
          Alimentar y cuidar (+2 estrellas)
        </button>
      ) : (
        <div className="rounded-xl bg-[#071129]/90 border border-violet-400/40 p-3 space-y-2.5 anim-pop-in">
          <p className="text-xs sm:text-sm font-bold text-white text-center">{challenge.question}</p>
          <div className="flex flex-wrap gap-2 justify-center">
            {challenge.options.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => handleAnswer(opt)}
                className="min-h-[42px] px-4 rounded-xl border border-slate-700 bg-slate-900/90 hover:border-cyan-400 text-white font-bold text-sm transition active:scale-95"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
