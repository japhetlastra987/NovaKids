import React from 'react';
import { EnglishWordId } from '../lib/englishWorldData';

interface EnglishWordArtProps {
  id: EnglishWordId;
  size?: number;
  className?: string;
}

/**
 * Crisp, high-contrast vector SVG illustrations for Planeta English World.
 * 100% offline, works cleanly in Calm Sensory Mode and all screen sizes.
 */
export const EnglishWordArt: React.FC<EnglishWordArtProps> = ({
  id,
  size = 96,
  className = '',
}) => {
  const renderScene = () => {
    switch (id) {
      case 'mom':
        return (
          <>
            <rect width="120" height="120" rx="26" fill="url(#bgWarm)" />
            {/* Hair back */}
            <path d="M32 62c0-20 12-34 28-34s28 14 28 34c0 14-5 24-10 28H42c-5-4-10-14-10-28z" fill="#5c3420" />
            {/* Shoulders / Dress */}
            <path d="M26 112c2-18 16-28 34-28s32 10 34 28z" fill="#ec4899" />
            <path d="M48 84c4 6 20 6 24 0" fill="#f9a8d4" />
            {/* Neck */}
            <rect x="53" y="72" width="14" height="14" rx="5" fill="#f6c7a1" />
            {/* Face */}
            <ellipse cx="60" cy="56" rx="20" ry="22" fill="#f8d2b4" />
            {/* Hair bangs */}
            <path d="M39 50c4-14 38-14 42 0-6-8-14-10-21-5-7-5-15-3-21 5z" fill="#5c3420" />
            {/* Eyes */}
            <circle cx="52" cy="56" r="2.7" fill="#1e293b" />
            <circle cx="68" cy="56" r="2.7" fill="#1e293b" />
            {/* Cheeks */}
            <circle cx="46" cy="63" r="4" fill="#f472b6" opacity="0.45" />
            <circle cx="74" cy="63" r="4" fill="#f472b6" opacity="0.45" />
            {/* Smile */}
            <path d="M52 65c3 5 13 5 16 0" fill="none" stroke="#9f1239" strokeWidth="2.8" strokeLinecap="round" />
            {/* Small heart accent */}
            <path d="M92 26c0-4 6-6 8-2 2-4 8-2 8 2 0 5-8 10-8 10s-8-5-8-10z" fill="#fb7185" />
          </>
        );

      case 'dad':
        return (
          <>
            <rect width="120" height="120" rx="26" fill="url(#bgSky)" />
            {/* Shirt / Shoulders */}
            <path d="M22 112c3-20 18-30 38-30s35 10 38 30z" fill="#2563eb" />
            <path d="M50 82l10 12 10-12" fill="#e0f2fe" />
            {/* Neck */}
            <rect x="52" y="70" width="16" height="16" rx="5" fill="#eab692" />
            {/* Face */}
            <ellipse cx="60" cy="54" rx="21" ry="22" fill="#f1c39f" />
            {/* Short hair */}
            <path d="M38 50c1-16 10-24 22-24s21 8 22 24c-4-7-10-10-22-10s-18 3-22 10z" fill="#3b2618" />
            {/* Soft beard trim */}
            <path d="M41 60c2 12 10 17 19 17s17-5 19-17c-4 6-10 8-19 8s-15-2-19-8z" fill="#472d1c" opacity="0.35" />
            {/* Eyes */}
            <circle cx="52" cy="53" r="2.7" fill="#0f172a" />
            <circle cx="68" cy="53" r="2.7" fill="#0f172a" />
            {/* Glasses */}
            <rect x="44" y="47" width="14" height="11" rx="4" fill="none" stroke="#1e293b" strokeWidth="2.2" />
            <rect x="62" y="47" width="14" height="11" rx="4" fill="none" stroke="#1e293b" strokeWidth="2.2" />
            <line x1="58" y1="52" x2="62" y2="52" stroke="#1e293b" strokeWidth="2.2" />
            {/* Smile */}
            <path d="M52 64c3 4 13 4 16 0" fill="none" stroke="#7c2d12" strokeWidth="2.6" strokeLinecap="round" />
            {/* Star accent */}
            <circle cx="96" cy="24" r="5" fill="#fde047" />
          </>
        );

      case 'baby':
        return (
          <>
            <rect width="120" height="120" rx="26" fill="url(#bgMint)" />
            {/* Swaddle blanket */}
            <ellipse cx="60" cy="86" rx="28" ry="22" fill="#38bdf8" />
            <path d="M36 80c12 14 36 14 48 0" fill="none" stroke="#e0f2fe" strokeWidth="3.5" strokeLinecap="round" />
            {/* Head */}
            <circle cx="60" cy="52" r="24" fill="#fbe0ca" />
            {/* Curl of hair */}
            <path d="M56 30c4-6 12-4 10 3-2 4-7 4-6 0" fill="none" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
            {/* Eyes */}
            <circle cx="51" cy="51" r="3" fill="#0f172a" />
            <circle cx="69" cy="51" r="3" fill="#0f172a" />
            <circle cx="52" cy="50" r="1" fill="#ffffff" />
            <circle cx="70" cy="50" r="1" fill="#ffffff" />
            {/* Rosy cheeks */}
            <circle cx="44" cy="58" r="4.5" fill="#fb7185" opacity="0.45" />
            <circle cx="76" cy="58" r="4.5" fill="#fb7185" opacity="0.45" />
            {/* Pacifier */}
            <circle cx="60" cy="63" r="6" fill="#fde047" />
            <circle cx="60" cy="63" r="3" fill="#f59e0b" />
          </>
        );

      case 'brother':
        return (
          <>
            <rect width="120" height="120" rx="26" fill="url(#bgSky)" />
            {/* Cap back */}
            <path d="M37 46c0-15 11-24 23-24s23 9 23 24z" fill="#0ea5e9" />
            <rect x="60" y="38" width="28" height="8" rx="4" fill="#0284c7" />
            {/* Shirt */}
            <path d="M28 112c3-18 15-26 32-26s29 8 32 26z" fill="#22c55e" />
            <rect x="53" y="72" width="14" height="15" rx="5" fill="#eab692" />
            {/* Face */}
            <ellipse cx="60" cy="56" rx="20" ry="20" fill="#f4caa7" />
            {/* Eyes */}
            <circle cx="52" cy="56" r="2.8" fill="#0f172a" />
            <circle cx="68" cy="56" r="2.8" fill="#0f172a" />
            {/* Big grin */}
            <path d="M51 64c4 6 14 6 18 0z" fill="#ffffff" stroke="#7c2d12" strokeWidth="2" />
          </>
        );

      case 'sister':
        return (
          <>
            <rect width="120" height="120" rx="26" fill="url(#bgRose)" />
            {/* Pigtails */}
            <circle cx="34" cy="48" r="11" fill="#7c2d12" />
            <circle cx="86" cy="48" r="11" fill="#7c2d12" />
            <circle cx="40" cy="46" r="3.5" fill="#facc15" />
            <circle cx="80" cy="46" r="3.5" fill="#facc15" />
            {/* Shirt */}
            <path d="M28 112c3-18 15-26 32-26s29 8 32 26z" fill="#a855f7" />
            <rect x="53" y="72" width="14" height="15" rx="5" fill="#f6c7a1" />
            {/* Face */}
            <ellipse cx="60" cy="55" rx="20" ry="21" fill="#f8d4b7" />
            {/* Bangs */}
            <path d="M40 49c3-15 37-15 40 0-8-7-32-7-40 0z" fill="#7c2d12" />
            {/* Eyes */}
            <circle cx="52" cy="56" r="2.8" fill="#0f172a" />
            <circle cx="68" cy="56" r="2.8" fill="#0f172a" />
            <circle cx="45" cy="63" r="4" fill="#fb7185" opacity="0.45" />
            <circle cx="75" cy="63" r="4" fill="#fb7185" opacity="0.45" />
            {/* Smile */}
            <path d="M52 65c3 5 13 5 16 0" fill="none" stroke="#9f1239" strokeWidth="2.6" strokeLinecap="round" />
          </>
        );

      case 'grandma':
        return (
          <>
            <rect width="120" height="120" rx="26" fill="url(#bgWarm)" />
            {/* Hair bun */}
            <circle cx="60" cy="24" r="11" fill="#cbd5e1" />
            {/* Hair */}
            <path d="M36 52c0-15 11-26 24-26s24 11 24 26c0 12-5 20-9 23H45c-4-3-9-11-9-23z" fill="#e2e8f0" />
            {/* Cardigan */}
            <path d="M24 112c3-18 16-28 36-28s33 10 36 28z" fill="#7c3aed" />
            {/* Pearls */}
            <circle cx="48" cy="84" r="3" fill="#fef3c7" />
            <circle cx="54" cy="87" r="3" fill="#fef3c7" />
            <circle cx="60" cy="88" r="3" fill="#fef3c7" />
            <circle cx="66" cy="87" r="3" fill="#fef3c7" />
            <circle cx="72" cy="84" r="3" fill="#fef3c7" />
            {/* Face */}
            <ellipse cx="60" cy="56" rx="20" ry="21" fill="#f7cfb0" />
            {/* Glasses */}
            <circle cx="51" cy="55" r="7" fill="none" stroke="#475569" strokeWidth="2.2" />
            <circle cx="69" cy="55" r="7" fill="none" stroke="#475569" strokeWidth="2.2" />
            <line x1="58" y1="55" x2="62" y2="55" stroke="#475569" strokeWidth="2.2" />
            <circle cx="51" cy="55" r="2.2" fill="#0f172a" />
            <circle cx="69" cy="55" r="2.2" fill="#0f172a" />
            {/* Warm smile */}
            <path d="M52 66c4 4 12 4 16 0" fill="none" stroke="#9f1239" strokeWidth="2.5" strokeLinecap="round" />
          </>
        );

      case 'grandpa':
        return (
          <>
            <rect width="120" height="120" rx="26" fill="url(#bgMint)" />
            {/* Sweater */}
            <path d="M22 112c4-20 18-30 38-30s34 10 38 30z" fill="#0f766e" />
            <path d="M50 82l10 10 10-10" fill="#fef3c7" />
            {/* Face */}
            <ellipse cx="60" cy="54" rx="21" ry="22" fill="#f0c19d" />
            {/* Silver side hair */}
            <path d="M37 52c0-10 4-17 9-20-2 8-2 15-1 22z" fill="#cbd5e1" />
            <path d="M83 52c0-10-4-17-9-20 2 8 2 15 1 22z" fill="#cbd5e1" />
            {/* Bushy eyebrows */}
            <rect x="44" y="45" width="12" height="3.5" rx="1.8" fill="#cbd5e1" />
            <rect x="64" y="45" width="12" height="3.5" rx="1.8" fill="#cbd5e1" />
            {/* Eyes */}
            <circle cx="51" cy="53" r="2.5" fill="#0f172a" />
            <circle cx="69" cy="53" r="2.5" fill="#0f172a" />
            {/* Mustache */}
            <path d="M46 63c4-4 10-4 14 0 4-4 10-4 14 0-4 5-10 5-14 2-4 3-10 3-14-2z" fill="#e2e8f0" />
            {/* Smile */}
            <path d="M53 68c3 3 11 3 14 0" fill="none" stroke="#7c2d12" strokeWidth="2.3" strokeLinecap="round" />
          </>
        );

      case 'hello':
        return (
          <>
            <rect width="120" height="120" rx="26" fill="url(#bgSky)" />
            {/* Waving rays */}
            <path d="M24 38c-4-6-2-14 4-18" fill="none" stroke="#fde047" strokeWidth="4" strokeLinecap="round" />
            <path d="M96 38c4-6 2-14-4-18" fill="none" stroke="#fde047" strokeWidth="4" strokeLinecap="round" />
            {/* Waving hand */}
            <g transform="translate(8 -2) rotate(-8 60 60)">
              <rect x="42" y="54" width="36" height="40" rx="16" fill="#fbbf24" />
              <rect x="34" y="34" width="11" height="28" rx="5.5" fill="#fbbf24" />
              <rect x="47" y="24" width="11" height="34" rx="5.5" fill="#fbbf24" />
              <rect x="60" y="26" width="11" height="32" rx="5.5" fill="#fbbf24" />
              <rect x="72" y="36" width="10" height="26" rx="5" fill="#fbbf24" />
              <rect x="26" y="60" width="22" height="11" rx="5.5" transform="rotate(-24 26 60)" fill="#f59e0b" />
            </g>
            {/* Friendly speech dot */}
            <rect x="18" y="84" width="34" height="20" rx="10" fill="#ffffff" />
            <circle cx="28" cy="94" r="2.6" fill="#0ea5e9" />
            <circle cx="35" cy="94" r="2.6" fill="#0ea5e9" />
            <circle cx="42" cy="94" r="2.6" fill="#0ea5e9" />
          </>
        );

      case 'good_morning':
        return (
          <>
            <rect width="120" height="120" rx="26" fill="url(#bgDawn)" />
            {/* Rays */}
            {[0, 45, 90, 135, 180].map((deg) => (
              <line
                key={deg}
                x1="60"
                y1="72"
                x2={60 + Math.cos((deg * Math.PI) / 180) * 44}
                y2={72 - Math.sin((deg * Math.PI) / 180) * 44}
                stroke="#fde047"
                strokeWidth="4.5"
                strokeLinecap="round"
                opacity="0.85"
              />
            ))}
            {/* Rising sun */}
            <circle cx="60" cy="74" r="26" fill="#facc15" />
            {/* Eyes & smile */}
            <circle cx="52" cy="68" r="2.5" fill="#78350f" />
            <circle cx="68" cy="68" r="2.5" fill="#78350f" />
            <path d="M53 74c3 4 11 4 14 0" fill="none" stroke="#78350f" strokeWidth="2.5" strokeLinecap="round" />
            {/* Hills */}
            <path d="M0 94c24-18 46-12 68-2 18 8 34-6 52-10v38H0z" fill="#10b981" />
          </>
        );

      case 'please':
        return (
          <>
            <rect width="120" height="120" rx="26" fill="url(#bgRose)" />
            {/* Soft glow */}
            <circle cx="60" cy="54" r="34" fill="#fde68a" opacity="0.28" />
            {/* Joined hands */}
            <path d="M58 26c-4 0-7 4-7 10v34l-8 14c-3 5 1 12 7 12h8V26z" fill="#f8d4b7" stroke="#d97706" strokeWidth="2" />
            <path d="M62 26c4 0 7 4 7 10v34l8 14c3 5-1 12-7 12h-8V26z" fill="#f5c6a5" stroke="#d97706" strokeWidth="2" />
            {/* Sparkles */}
            <path d="M28 40l3-7 3 7 7 3-7 3-3 7-3-7-7-3z" fill="#fde047" />
            <path d="M88 30l2.5-6 2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5z" fill="#bae6fd" />
          </>
        );

      case 'thank_you':
        return (
          <>
            <rect width="120" height="120" rx="26" fill="url(#bgWarm)" />
            {/* Bouquet / Heart gift */}
            <path d="M60 92C26 70 22 44 38 34c10-6 18 0 22 8 4-8 12-14 22-8 16 10 12 36-22 58z" fill="#fb7185" />
            <path d="M44 42c-4 4-4 10 0 14" fill="none" stroke="#ffe4e6" strokeWidth="3.5" strokeLinecap="round" />
            {/* Golden sparkles */}
            <path d="M28 28l3-6 3 6 6 3-6 3-3 6-3-6-6-3z" fill="#fde047" />
            <path d="M90 80l3-6 3 6 6 3-6 3-3 6-3-6-6-3z" fill="#fde047" />
          </>
        );

      case 'i_love_you':
        return (
          <>
            <rect width="120" height="120" rx="26" fill="url(#bgRose)" />
            {/* Big radiant heart */}
            <path d="M60 96C20 72 16 40 36 28c11-6 20 2 24 10 4-8 13-16 24-10 20 12 16 44-24 68z" fill="#f43f5e" />
            {/* Smiling cute face inside heart */}
            <circle cx="48" cy="52" r="3.2" fill="#fff1f2" />
            <circle cx="72" cy="52" r="3.2" fill="#fff1f2" />
            <path d="M51 62c5 6 13 6 18 0" fill="none" stroke="#fff1f2" strokeWidth="3.2" strokeLinecap="round" />
            {/* Orbiting mini hearts */}
            <circle cx="24" cy="24" r="5" fill="#fde047" />
            <circle cx="98" cy="26" r="4" fill="#fbcfe8" />
          </>
        );

      case 'im_sorry':
        return (
          <>
            <rect width="120" height="120" rx="26" fill="url(#bgSky)" />
            {/* Soft gentle face */}
            <circle cx="60" cy="60" r="34" fill="#fde68a" />
            <circle cx="48" cy="56" r="3.2" fill="#1e293b" />
            <circle cx="72" cy="56" r="3.2" fill="#1e293b" />
            {/* Soft apologetic brows */}
            <path d="M40 46c4-3 9-3 12 0" fill="none" stroke="#92400e" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M68 46c3-3 8-3 12 0" fill="none" stroke="#92400e" strokeWidth="2.6" strokeLinecap="round" />
            {/* Gentle calm mouth */}
            <path d="M50 72c6-4 14-4 20 0" fill="none" stroke="#92400e" strokeWidth="2.8" strokeLinecap="round" />
            {/* Small band-aid / peace heart */}
            <path d="M84 26c0-4 6-6 8-2 2-4 8-2 8 2 0 6-8 10-8 10s-8-4-8-10z" fill="#38bdf8" />
          </>
        );

      case 'hands':
        return (
          <>
            <rect width="120" height="120" rx="26" fill="url(#bgMint)" />
            {/* Left hand */}
            <g transform="translate(-18 6) rotate(-10 50 66)">
              <rect x="34" y="54" width="28" height="32" rx="12" fill="#f5c6a5" />
              <rect x="29" y="38" width="8" height="22" rx="4" fill="#f5c6a5" />
              <rect x="39" y="30" width="8" height="26" rx="4" fill="#f5c6a5" />
              <rect x="49" y="32" width="8" height="24" rx="4" fill="#f5c6a5" />
              <rect x="58" y="40" width="7" height="20" rx="3.5" fill="#f5c6a5" />
            </g>
            {/* Right hand */}
            <g transform="translate(18 6) rotate(10 70 66)">
              <rect x="58" y="54" width="28" height="32" rx="12" fill="#f5c6a5" />
              <rect x="55" y="40" width="7" height="20" rx="3.5" fill="#f5c6a5" />
              <rect x="64" y="32" width="8" height="24" rx="4" fill="#f5c6a5" />
              <rect x="74" y="30" width="8" height="26" rx="4" fill="#f5c6a5" />
              <rect x="84" y="38" width="8" height="22" rx="4" fill="#f5c6a5" />
            </g>
          </>
        );

      case 'teeth':
        return (
          <>
            <rect width="120" height="120" rx="26" fill="url(#bgSky)" />
            {/* Smiling mouth outline */}
            <path d="M22 48c10 42 66 42 76 0-16 10-60 10-76 0z" fill="#fb7185" />
            {/* Clean bright teeth */}
            <path d="M28 50c14 7 50 7 64 0-3 14-14 20-32 20s-29-6-32-20z" fill="#ffffff" />
            <line x1="46" y1="54" x2="46" y2="68" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="60" y1="55" x2="60" y2="70" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="74" y1="54" x2="74" y2="68" stroke="#cbd5e1" strokeWidth="2" />
            {/* Sparkle */}
            <path d="M88 30l3-7 3 7 7 3-7 3-3 7-3-7-7-3z" fill="#fde047" />
          </>
        );

      case 'face':
        return (
          <>
            <rect width="120" height="120" rx="26" fill="url(#bgWarm)" />
            {/* Ears */}
            <circle cx="28" cy="62" r="9" fill="#f5c6a5" />
            <circle cx="92" cy="62" r="9" fill="#f5c6a5" />
            {/* Face */}
            <circle cx="60" cy="60" r="32" fill="#f8d4b7" />
            {/* Hair tuft */}
            <path d="M36 40c8-12 40-12 48 0-8-4-40-4-48 0z" fill="#7c2d12" />
            {/* Eyes */}
            <circle cx="48" cy="56" r="4" fill="#0f172a" />
            <circle cx="72" cy="56" r="4" fill="#0f172a" />
            <circle cx="49.5" cy="54.5" r="1.3" fill="#ffffff" />
            <circle cx="73.5" cy="54.5" r="1.3" fill="#ffffff" />
            {/* Nose */}
            <circle cx="60" cy="63" r="3" fill="#e5a07a" />
            {/* Cheeks */}
            <circle cx="40" cy="66" r="5" fill="#fb7185" opacity="0.45" />
            <circle cx="80" cy="66" r="5" fill="#fb7185" opacity="0.45" />
            {/* Smile */}
            <path d="M48 73c6 7 18 7 24 0" fill="none" stroke="#9f1239" strokeWidth="3" strokeLinecap="round" />
          </>
        );

      case 'wash_hands':
        return (
          <>
            <rect width="120" height="120" rx="26" fill="url(#bgSky)" />
            {/* Water stream */}
            <path d="M48 16h24v8H48z" fill="#94a3b8" />
            <path d="M54 24c0 22-4 28-4 40h20c0-12-4-18-4-40z" fill="#38bdf8" opacity="0.85" />
            {/* Hands in water */}
            <rect x="30" y="64" width="32" height="24" rx="12" fill="#f5c6a5" />
            <rect x="58" y="64" width="32" height="24" rx="12" fill="#eab692" />
            {/* Soap bubbles */}
            <circle cx="42" cy="56" r="9" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="78" cy="54" r="8" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="60" cy="58" r="10" fill="#ffffff" stroke="#7dd3fc" strokeWidth="2" />
            <circle cx="52" cy="86" r="6" fill="#ffffff" opacity="0.9" />
            <circle cx="68" cy="84" r="7" fill="#e0f2fe" opacity="0.9" />
          </>
        );

      case 'brush_teeth':
        return (
          <>
            <rect width="120" height="120" rx="26" fill="url(#bgMint)" />
            {/* Tooth */}
            <path d="M36 44c0-14 14-18 24-10 10-8 24-4 24 10 0 18-6 36-13 38-6 2-8-14-11-14s-5 16-11 14c-7-2-13-20-13-38z" fill="#ffffff" stroke="#bae6fd" strokeWidth="2.5" />
            {/* Toothbrush diagonal */}
            <g transform="rotate(-18 62 72)">
              <rect x="18" y="68" width="84" height="10" rx="5" fill="#0ea5e9" />
              <rect x="20" y="57" width="22" height="12" rx="4" fill="#f8fafc" stroke="#38bdf8" strokeWidth="1.5" />
            </g>
            {/* Bubbles */}
            <circle cx="88" cy="28" r="6" fill="#e0f2fe" />
            <circle cx="28" cy="34" r="5" fill="#e0f2fe" />
          </>
        );

      case 'sleep':
        return (
          <>
            <rect width="120" height="120" rx="26" fill="url(#bgNight)" />
            {/* Crescent moon */}
            <path d="M68 24a28 28 0 1 0 26 42 22 22 0 1 1-26-42z" fill="#fde047" />
            {/* Sleeping eyes */}
            <path d="M40 72c5 5 11 5 16 0" fill="none" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
            {/* Zzz */}
            <text x="68" y="46" fill="#bae6fd" fontSize="18" fontWeight="800" fontFamily="sans-serif">Z</text>
            <text x="82" y="34" fill="#fde047" fontSize="14" fontWeight="800" fontFamily="sans-serif">z</text>
            {/* Stars */}
            <circle cx="26" cy="34" r="3" fill="#ffffff" />
            <circle cx="94" cy="76" r="2.8" fill="#fde047" />
            <circle cx="32" cy="92" r="2.4" fill="#bae6fd" />
          </>
        );

      case 'red':
        return (
          <>
            <rect width="120" height="120" rx="26" fill="#450a0a" />
            <circle cx="60" cy="62" r="34" fill="#ef4444" />
            <path d="M58 26c4-10 14-12 20-8-4 8-12 12-20 8z" fill="#22c55e" />
            <rect x="57" y="20" width="5" height="12" rx="2.5" fill="#78350f" />
            <ellipse cx="46" cy="50" rx="7" ry="11" fill="#fca5a5" opacity="0.55" transform="rotate(-18 46 50)" />
          </>
        );

      case 'blue':
        return (
          <>
            <rect width="120" height="120" rx="26" fill="#082f49" />
            {/* Glossy droplet */}
            <path d="M60 18c20 26 32 42 32 58a32 32 0 1 1-64 0c0-16 12-32 32-58z" fill="#38bdf8" />
            <path d="M44 66c0-10 4-20 10-28-2 10 0 22 4 30-4 4-14 4-14-2z" fill="#bae6fd" opacity="0.65" />
          </>
        );

      case 'yellow':
        return (
          <>
            <rect width="120" height="120" rx="26" fill="#422006" />
            {/* Radiant sun circle */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1={60 + Math.cos((deg * Math.PI) / 180) * 32}
                y1={60 + Math.sin((deg * Math.PI) / 180) * 32}
                x2={60 + Math.cos((deg * Math.PI) / 180) * 44}
                y2={60 + Math.sin((deg * Math.PI) / 180) * 44}
                stroke="#fde047"
                strokeWidth="5"
                strokeLinecap="round"
              />
            ))}
            <circle cx="60" cy="60" r="26" fill="#facc15" />
            <circle cx="52" cy="56" r="2.8" fill="#78350f" />
            <circle cx="68" cy="56" r="2.8" fill="#78350f" />
            <path d="M52 65c4 5 12 5 16 0" fill="none" stroke="#78350f" strokeWidth="2.8" strokeLinecap="round" />
          </>
        );

      case 'green':
        return (
          <>
            <rect width="120" height="120" rx="26" fill="#052e16" />
            {/* Crisp leaf */}
            <path d="M28 92c0-42 28-66 64-66 0 36-24 66-64 66z" fill="#22c55e" />
            <path d="M28 92c20-20 40-40 60-60" fill="none" stroke="#bbf7d0" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M46 72h18" fill="none" stroke="#bbf7d0" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M58 58h16" fill="none" stroke="#bbf7d0" strokeWidth="2.5" strokeLinecap="round" />
          </>
        );

      case 'dog':
        return (
          <>
            <rect width="120" height="120" rx="26" fill="url(#bgWarm)" />
            {/* Floppy ears */}
            <ellipse cx="32" cy="58" rx="12" ry="24" transform="rotate(14 32 58)" fill="#92400e" />
            <ellipse cx="88" cy="58" rx="12" ry="24" transform="rotate(-14 88 58)" fill="#92400e" />
            {/* Head */}
            <circle cx="60" cy="58" r="28" fill="#d97706" />
            {/* Snout */}
            <ellipse cx="60" cy="70" rx="16" ry="12" fill="#fde68a" />
            {/* Eyes */}
            <circle cx="48" cy="52" r="4" fill="#0f172a" />
            <circle cx="72" cy="52" r="4" fill="#0f172a" />
            {/* Nose */}
            <ellipse cx="60" cy="66" rx="6" ry="4.2" fill="#1e293b" />
            {/* Happy tongue */}
            <path d="M56 75v8a4 4 0 0 0 8 0v-8z" fill="#fb7185" />
          </>
        );

      case 'cat':
        return (
          <>
            <rect width="120" height="120" rx="26" fill="url(#bgRose)" />
            {/* Ears */}
            <polygon points="32,52 38,22 56,38" fill="#f97316" />
            <polygon points="88,52 82,22 64,38" fill="#f97316" />
            <polygon points="37,46 41,28 52,38" fill="#fed7aa" />
            <polygon points="83,46 79,28 68,38" fill="#fed7aa" />
            {/* Head */}
            <ellipse cx="60" cy="64" rx="30" ry="25" fill="#fb923c" />
            {/* Eyes */}
            <circle cx="48" cy="59" r="4" fill="#0f172a" />
            <circle cx="72" cy="59" r="4" fill="#0f172a" />
            {/* Nose */}
            <polygon points="56,67 64,67 60,72" fill="#f43f5e" />
            {/* Whiskers */}
            <line x1="22" y1="64" x2="40" y2="66" stroke="#fff7ed" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="22" y1="72" x2="40" y2="70" stroke="#fff7ed" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="98" y1="64" x2="80" y2="66" stroke="#fff7ed" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="98" y1="72" x2="80" y2="70" stroke="#fff7ed" strokeWidth="2.2" strokeLinecap="round" />
          </>
        );

      case 'lion':
        return (
          <>
            <rect width="120" height="120" rx="26" fill="url(#bgDawn)" />
            {/* Fluffy mane */}
            <circle cx="60" cy="60" r="38" fill="#b45309" />
            <circle cx="60" cy="60" r="32" fill="#d97706" />
            {/* Ears */}
            <circle cx="40" cy="36" r="8" fill="#fbbf24" />
            <circle cx="80" cy="36" r="8" fill="#fbbf24" />
            {/* Face */}
            <circle cx="60" cy="62" r="24" fill="#fbbf24" />
            {/* Eyes */}
            <circle cx="51" cy="56" r="3.5" fill="#0f172a" />
            <circle cx="69" cy="56" r="3.5" fill="#0f172a" />
            {/* Muzzle */}
            <ellipse cx="60" cy="68" rx="12" ry="9" fill="#fef3c7" />
            <polygon points="55,64 65,64 60,69" fill="#78350f" />
            <path d="M54 72c3 3 9 3 12 0" fill="none" stroke="#78350f" strokeWidth="2.2" strokeLinecap="round" />
          </>
        );

      case 'bird':
        return (
          <>
            <rect width="120" height="120" rx="26" fill="url(#bgSky)" />
            {/* Branch */}
            <rect x="16" y="88" width="88" height="8" rx="4" fill="#78350f" />
            {/* Tail */}
            <polygon points="22,68 42,60 36,78" fill="#0284c7" />
            {/* Body */}
            <ellipse cx="60" cy="64" rx="24" ry="20" fill="#38bdf8" />
            {/* Wing */}
            <path d="M48 64c8-12 22-8 24 4-10 8-22 6-24-4z" fill="#0ea5e9" />
            {/* Belly */}
            <ellipse cx="66" cy="70" rx="12" ry="10" fill="#e0f2fe" />
            {/* Beak */}
            <polygon points="82,58 98,64 82,70" fill="#facc15" />
            {/* Eye */}
            <circle cx="72" cy="56" r="3.5" fill="#0f172a" />
            <circle cx="73" cy="55" r="1.2" fill="#ffffff" />
            {/* Music note */}
            <circle cx="88" cy="30" r="4.5" fill="#fde047" />
            <rect x="91" y="18" width="2.8" height="12" rx="1.4" fill="#fde047" />
          </>
        );
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className={className}
      role="img"
      aria-label={id}
    >
      <defs>
        <linearGradient id="bgWarm" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="100%" stopColor="#fde68a" />
        </linearGradient>
        <linearGradient id="bgSky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="100%" stopColor="#7dd3fc" />
        </linearGradient>
        <linearGradient id="bgMint" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d1fae5" />
          <stop offset="100%" stopColor="#6ee7b7" />
        </linearGradient>
        <linearGradient id="bgRose" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffe4e6" />
          <stop offset="100%" stopColor="#fecdd3" />
        </linearGradient>
        <linearGradient id="bgDawn" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="55%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#fb923c" />
        </linearGradient>
        <linearGradient id="bgNight" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#312e81" />
        </linearGradient>
      </defs>
      {renderScene()}
    </svg>
  );
};
