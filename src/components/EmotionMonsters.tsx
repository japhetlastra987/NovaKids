import React, { useId } from 'react';
import { EmotionKey } from '../types';

export const EmotionMonsterSVG: React.FC<{
  emotion: EmotionKey;
  size?: number;
  className?: string;
}> = ({ emotion, size = 84, className = '' }) => {
  const uid = useId().replace(/:/g, '');

  if (emotion === 'alegria') {
    return (
      <svg width={size} height={size} viewBox="0 0 110 110" className={`select-none ${className}`} aria-hidden="true">
        <defs>
          <radialGradient id={`em-joy-${uid}`} cx="38%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#fef9c3" />
            <stop offset="55%" stopColor="#facc15" />
            <stop offset="100%" stopColor="#d97706" />
          </radialGradient>
        </defs>
        <g>
          <animateTransform attributeName="transform" type="translate" values="0,2; 0,-5; 0,2" dur="1.8s" repeatCount="indefinite" />
          {/* Sparkles */}
          <path d="M18,28 L21,20 L24,28 L32,31 L24,34 L21,42 L18,34 L10,31 Z" fill="#fef08a" />
          <path d="M88,20 L90,14 L92,20 L98,22 L92,24 L90,30 L88,24 L82,22 Z" fill="#fde047" />
          {/* Happy raised arms */}
          <path d="M24,62 Q10,44 18,36" fill="none" stroke="#facc15" strokeWidth="9" strokeLinecap="round" />
          <path d="M86,62 Q100,44 92,36" fill="none" stroke="#facc15" strokeWidth="9" strokeLinecap="round" />
          {/* Round bouncy body */}
          <ellipse cx="55" cy="60" rx="33" ry="31" fill={`url(#em-joy-${uid})`} stroke="#fef9c3" strokeWidth="2.5" />
          {/* Cute tuft */}
          <path d="M46,31 Q55,15 64,31" fill="#fde047" stroke="#fef9c3" strokeWidth="2" />
          {/* Joyful curved eyes */}
          <path d="M36,54 Q43,46 50,54" fill="none" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
          <path d="M60,54 Q67,46 74,54" fill="none" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
          {/* Rosy cheeks */}
          <ellipse cx="34" cy="65" rx="6" ry="3.5" fill="#fb7185" opacity="0.55" />
          <ellipse cx="76" cy="65" rx="6" ry="3.5" fill="#fb7185" opacity="0.55" />
          {/* Big happy laugh smile */}
          <path d="M40,66 Q55,83 70,66 Z" fill="#7c2d12" />
          <path d="M45,72 Q55,79 65,72" fill="#fb7185" />
        </g>
      </svg>
    );
  }

  if (emotion === 'calma') {
    return (
      <svg width={size} height={size} viewBox="0 0 110 110" className={`select-none ${className}`} aria-hidden="true">
        <defs>
          <radialGradient id={`em-calm-${uid}`} cx="40%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#d1fae5" />
            <stop offset="55%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#047857" />
          </radialGradient>
        </defs>
        <g>
          <animateTransform attributeName="transform" type="translate" values="0,0; 0,-4; 0,0" dur="3.4s" repeatCount="indefinite" />
          {/* Peaceful halo */}
          <circle cx="55" cy="56" r="44" fill="#34d399" opacity="0.16" />
          {/* Soft leaf ears */}
          <ellipse cx="30" cy="36" rx="10" ry="15" fill="#6ee7b7" transform="rotate(-32 30 36)" />
          <ellipse cx="80" cy="36" rx="10" ry="15" fill="#6ee7b7" transform="rotate(32 80 36)" />
          {/* Cloud-like body */}
          <ellipse cx="55" cy="60" rx="34" ry="30" fill={`url(#em-calm-${uid})`} stroke="#d1fae5" strokeWidth="2.5" />
          {/* Closed serene eyes */}
          <path d="M36,56 Q43,62 50,56" fill="none" stroke="#064e3b" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M60,56 Q67,62 74,56" fill="none" stroke="#064e3b" strokeWidth="3.5" strokeLinecap="round" />
          {/* Gentle rosy glow */}
          <ellipse cx="34" cy="65" rx="5.5" ry="3" fill="#a7f3d0" opacity="0.7" />
          <ellipse cx="76" cy="65" rx="5.5" ry="3" fill="#a7f3d0" opacity="0.7" />
          {/* Soft smile */}
          <path d="M46,69 Q55,75 64,69" fill="none" stroke="#064e3b" strokeWidth="3.5" strokeLinecap="round" />
          {/* Little floating lotus leaf */}
          <path d="M42,93 Q55,100 68,93" fill="none" stroke="#a7f3d0" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        </g>
      </svg>
    );
  }

  if (emotion === 'tristeza') {
    return (
      <svg width={size} height={size} viewBox="0 0 110 110" className={`select-none ${className}`} aria-hidden="true">
        <defs>
          <radialGradient id={`em-sad-${uid}`} cx="38%" cy="32%" r="72%">
            <stop offset="0%" stopColor="#dbeafe" />
            <stop offset="55%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </radialGradient>
        </defs>
        {/* Little floating raincloud */}
        <g>
          <animateTransform attributeName="transform" type="translate" values="-2,0; 2,0; -2,0" dur="3.6s" repeatCount="indefinite" />
          <path d="M34,23 A9,9 0 0,1 48,16 A11,11 0 0,1 69,19 A8,8 0 0,1 74,30 L34,30 Z" fill="#bfdbfe" opacity="0.92" />
          <line x1="44" y1="32" x2="42" y2="39" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="56" y1="33" x2="54" y2="40" stroke="#93c5fd" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="66" y1="32" x2="64" y2="38" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" />
        </g>
        {/* Droopy rounded monster */}
        <ellipse cx="55" cy="67" rx="32" ry="27" fill={`url(#em-sad-${uid})`} stroke="#dbeafe" strokeWidth="2.2" />
        {/* Big empathetic eyes */}
        <circle cx="42" cy="61" r="6" fill="#0f172a" />
        <circle cx="40" cy="59" r="2.2" fill="#ffffff" />
        <circle cx="68" cy="61" r="6" fill="#0f172a" />
        <circle cx="66" cy="59" r="2.2" fill="#ffffff" />
        {/* Tiny tear */}
        <path d="M74,67 Q79,73 74,77 Q69,73 74,67 Z" fill="#bae6fd" />
        {/* Soft sad brows */}
        <path d="M34,53 L47,50" stroke="#1e3a8a" strokeWidth="3" strokeLinecap="round" />
        <path d="M76,53 L63,50" stroke="#1e3a8a" strokeWidth="3" strokeLinecap="round" />
        {/* Little curved pout */}
        <path d="M46,79 Q55,73 64,79" fill="none" stroke="#1e3a8a" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (emotion === 'enojo') {
    return (
      <svg width={size} height={size} viewBox="0 0 110 110" className={`select-none ${className}`} aria-hidden="true">
        <defs>
          <radialGradient id={`em-ang-${uid}`} cx="38%" cy="32%" r="72%">
            <stop offset="0%" stopColor="#fecdd3" />
            <stop offset="55%" stopColor="#fb7185" />
            <stop offset="100%" stopColor="#be123c" />
          </radialGradient>
        </defs>
        {/* Little animated steam puffs from ears */}
        <g opacity="0.85">
          <animateTransform attributeName="transform" type="translate" values="0,2; 0,-5; 0,2" dur="1.1s" repeatCount="indefinite" />
          <circle cx="15" cy="36" r="6" fill="#f1f5f9" />
          <circle cx="10" cy="26" r="4.5" fill="#e2e8f0" />
          <circle cx="95" cy="36" r="6" fill="#f1f5f9" />
          <circle cx="100" cy="26" r="4.5" fill="#e2e8f0" />
        </g>
        {/* Cute spiky tuft & ears */}
        <polygon points="34,36 22,18 44,28" fill="#fb7185" />
        <polygon points="76,36 88,18 66,28" fill="#fb7185" />
        {/* Puffed body */}
        <rect x="23" y="31" width="64" height="60" rx="28" fill={`url(#em-ang-${uid})`} stroke="#fecdd3" strokeWidth="2.5" />
        {/* Fierce cute eyebrows */}
        <path d="M32,48 L48,55" stroke="#4c0519" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M78,48 L62,55" stroke="#4c0519" strokeWidth="4.5" strokeLinecap="round" />
        {/* Determined eyes */}
        <circle cx="42" cy="60" r="5" fill="#0f172a" />
        <circle cx="68" cy="60" r="5" fill="#0f172a" />
        <circle cx="40.5" cy="58.5" r="1.8" fill="#ffffff" />
        <circle cx="66.5" cy="58.5" r="1.8" fill="#ffffff" />
        {/* Puffed cheeks */}
        <ellipse cx="32" cy="70" rx="6" ry="4" fill="#9f1239" opacity="0.35" />
        <ellipse cx="78" cy="70" rx="6" ry="4" fill="#9f1239" opacity="0.35" />
        {/* Wavy grrr mouth */}
        <path d="M40,75 Q48,70 55,75 Q62,80 70,75" fill="none" stroke="#4c0519" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  if (emotion === 'miedo') {
    return (
      <svg width={size} height={size} viewBox="0 0 110 110" className={`select-none ${className}`} aria-hidden="true">
        <defs>
          <radialGradient id={`em-fear-${uid}`} cx="40%" cy="32%" r="72%">
            <stop offset="0%" stopColor="#ede9fe" />
            <stop offset="55%" stopColor="#a78bfa" />
            <stop offset="100%" stopColor="#5b21b6" />
          </radialGradient>
        </defs>
        <g>
          <animateTransform attributeName="transform" type="translate" values="-1.5,0; 1.5,0; -1.5,0" dur="0.9s" repeatCount="indefinite" />
          {/* Shy rounded ears */}
          <circle cx="32" cy="36" r="10" fill="#c4b5fd" />
          <circle cx="78" cy="36" r="10" fill="#c4b5fd" />
          {/* Cozy peeking body */}
          <ellipse cx="55" cy="63" rx="31" ry="29" fill={`url(#em-fear-${uid})`} stroke="#ede9fe" strokeWidth="2.4" />
          {/* Big wide shy eyes */}
          <circle cx="42" cy="56" r="9" fill="#ffffff" />
          <circle cx="44" cy="56" r="5" fill="#1e1b4b" />
          <circle cx="46" cy="54" r="1.8" fill="#ffffff" />
          <circle cx="68" cy="56" r="9" fill="#ffffff" />
          <circle cx="66" cy="56" r="5" fill="#1e1b4b" />
          <circle cx="68" cy="54" r="1.8" fill="#ffffff" />
          {/* Worried little mouth */}
          <ellipse cx="55" cy="73" rx="6" ry="5" fill="#3b0764" />
          {/* Little arms hugging itself */}
          <ellipse cx="36" cy="78" rx="10" ry="6" fill="#c4b5fd" stroke="#ede9fe" strokeWidth="1.5" transform="rotate(18 36 78)" />
          <ellipse cx="74" cy="78" rx="10" ry="6" fill="#c4b5fd" stroke="#ede9fe" strokeWidth="1.5" transform="rotate(-18 74 78)" />
        </g>
      </svg>
    );
  }

  // frustracion / cansancio (orange yawning sleepy monster)
  return (
    <svg width={size} height={size} viewBox="0 0 110 110" className={`select-none ${className}`} aria-hidden="true">
      <defs>
        <radialGradient id={`em-tir-${uid}`} cx="38%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#ffedd5" />
          <stop offset="55%" stopColor="#fb923c" />
          <stop offset="100%" stopColor="#c2410c" />
        </radialGradient>
      </defs>
      {/* Floating sleepy Zs */}
      <g opacity="0.9">
        <animateTransform attributeName="transform" type="translate" values="0,3; 3,-4; 0,3" dur="2.6s" repeatCount="indefinite" />
        <text x="77" y="30" fontSize="15" fontWeight="800" fill="#fed7aa">Z</text>
        <text x="89" y="20" fontSize="11" fontWeight="800" fill="#fdba74">z</text>
      </g>
      {/* Floppy rounded ears */}
      <ellipse cx="26" cy="48" rx="8" ry="13" fill="#fdba74" transform="rotate(-24 26 48)" />
      <ellipse cx="84" cy="48" rx="8" ry="13" fill="#fdba74" transform="rotate(24 84 48)" />
      {/* Soft squishy body */}
      <ellipse cx="55" cy="64" rx="34" ry="27" fill={`url(#em-tir-${uid})`} stroke="#ffedd5" strokeWidth="2.4" />
      {/* Heavy sleepy eyelids */}
      <path d="M34,56 Q42,60 50,56" fill="none" stroke="#431407" strokeWidth="4" strokeLinecap="round" />
      <path d="M60,56 Q68,60 76,56" fill="none" stroke="#431407" strokeWidth="4" strokeLinecap="round" />
      {/* Big cute yawn mouth */}
      <ellipse cx="55" cy="73" rx="8" ry="9" fill="#7c2d12" />
      <ellipse cx="55" cy="77" rx="5" ry="3.5" fill="#fb7185" />
    </svg>
  );
};

export const EmotionIntensityPicker: React.FC<{
  value: number;
  color: string;
  onChange: (val: number) => void;
}> = ({ value, color, onChange }) => {
  const sizes = [28, 36, 44, 52, 60];
  return (
    <div className="flex items-end justify-between gap-2 py-2" role="group" aria-label="Qué tan grande se siente">
      {[1, 2, 3, 4, 5].map((lv, idx) => {
        const active = lv <= value;
        const sz = sizes[idx];
        return (
          <button
            key={lv}
            type="button"
            onClick={() => onChange(lv)}
            aria-label={`Tamaño ${lv} de 5`}
            className="flex-1 min-h-[68px] flex items-end justify-center pb-1 transition-transform active:scale-90 focus:outline-none"
          >
            <svg
              width={sz}
              height={sz}
              viewBox="0 0 64 64"
              className="transition-all duration-200"
              style={{
                filter: active ? `drop-shadow(0 0 10px ${color})` : undefined,
                transform: lv === value ? 'scale(1.12)' : undefined,
              }}
            >
              <path
                d="M32 56 C32 56 8 40 8 22 C8 13 15 8 22 8 C27 8 30 11 32 15 C34 11 37 8 42 8 C49 8 56 13 56 22 C56 40 32 56 32 56 Z"
                fill={active ? color : '#1e293b'}
                stroke={active ? '#ffffff' : '#475569'}
                strokeWidth="3.5"
              />
              {active && (
                <ellipse cx="22" cy="20" rx="4.5" ry="2.8" fill="#ffffff" opacity="0.65" transform="rotate(-24 22 20)" />
              )}
            </svg>
          </button>
        );
      })}
    </div>
  );
};
