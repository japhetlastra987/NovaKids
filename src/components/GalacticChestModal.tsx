import React, { useMemo, useState } from 'react';
import { Gift, Sparkles, Star, CheckCircle2 } from 'lucide-react';
import {
  AVATAR_CATALOG,
  AvatarPet,
  AvatarShape,
  AvatarTrail,
  Profile,
} from '../types';
import { AvatarSVG } from './VectorArt';
import { sfxGold, sfxTap } from '../lib/audio';
import { speakText } from '../lib/speech';

export type ChestReward =
  | { kind: 'shape'; id: AvatarShape; label: string }
  | { kind: 'pet'; id: AvatarPet; label: string }
  | { kind: 'trail'; id: AvatarTrail; label: string }
  | { kind: 'stars'; amount: number; label: string };

interface GalacticChestModalProps {
  profile: Profile;
  topicLabel: string;
  onClaim: (reward: ChestReward) => void;
  onClose: () => void;
}

const BURST_STARS = [
  { tx: '-64px', ty: '-52px', color: '#facc15', s: 16 },
  { tx: '66px', ty: '-48px', color: '#34d399', s: 14 },
  { tx: '-82px', ty: '-12px', color: '#38bdf8', s: 13 },
  { tx: '82px', ty: '-10px', color: '#fb7185', s: 14 },
  { tx: '-36px', ty: '-76px', color: '#fde047', s: 12 },
  { tx: '38px', ty: '-74px', color: '#a78bfa', s: 15 },
];

export const GalacticChestModal: React.FC<GalacticChestModalProps> = ({
  profile,
  topicLabel,
  onClaim,
  onClose,
}) => {
  const [opened, setOpened] = useState(false);

  const reward = useMemo<ChestReward>(() => {
    const lockedShapes = AVATAR_CATALOG.shapes.filter(
      (s) => s.cost > 0 && !profile.unlockedShapes.includes(s.id)
    );
    if (lockedShapes.length > 0) {
      const pick = lockedShapes[Math.floor(Math.random() * lockedShapes.length)];
      return { kind: 'shape', id: pick.id, label: `Skin: ${pick.label}` };
    }
    const lockedPets = AVATAR_CATALOG.pets.filter(
      (p) => p.cost > 0 && !profile.unlockedPets.includes(p.id)
    );
    if (lockedPets.length > 0) {
      const pick = lockedPets[Math.floor(Math.random() * lockedPets.length)];
      return { kind: 'pet', id: pick.id, label: `Mascota: ${pick.label}` };
    }
    const lockedTrails = AVATAR_CATALOG.trails.filter(
      (t) => t.cost > 0 && !profile.unlockedTrails.includes(t.id)
    );
    if (lockedTrails.length > 0) {
      const pick = lockedTrails[Math.floor(Math.random() * lockedTrails.length)];
      return { kind: 'trail', id: pick.id, label: `Estela: ${pick.label}` };
    }
    return { kind: 'stars', amount: 25, label: '+25 estrellas doradas' };
  }, [profile]);

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);
    sfxGold();
    speakText(
      reward.kind === 'stars'
        ? `¡Guau, ${profile.name}! Tu Cofre Galáctico trae veinticinco estrellas doradas por dominar ${topicLabel}.`
        : `¡Increíble, ${profile.name}! Abriste un Cofre Galáctico y desbloqueaste ${reward.label}.`
    );
  };

  const handleClaimAndClose = () => {
    sfxTap();
    onClaim(reward);
    onClose();
  };

  const previewAvatar =
    reward.kind === 'shape'
      ? { ...profile.avatar, shape: reward.id }
      : reward.kind === 'pet'
      ? { ...profile.avatar, pet: reward.id }
      : reward.kind === 'trail'
      ? { ...profile.avatar, trail: reward.id }
      : profile.avatar;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Cofre Galáctico"
    >
      <div className="anim-pop-in w-full max-w-md rounded-3xl border border-amber-300/40 bg-[#0d1735] p-6 text-center shadow-2xl">
        <div className="inline-flex items-center gap-1.5 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-1">
          <Sparkles className="w-4 h-4" />
          Dominio 100% logrado
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
          Cofre Galáctico
        </h2>
        <p className="text-sm text-slate-300 mt-1">
          Dominaste <span className="text-amber-300 font-semibold">{topicLabel}</span>
        </p>

        <div className="relative my-6 flex items-center justify-center min-h-[175px]">
          {opened && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
              {BURST_STARS.map((b, i) => (
                <span
                  key={i}
                  className="anim-star-burst absolute"
                  style={
                    {
                      '--tx': b.tx,
                      '--ty': b.ty,
                      animationDelay: `${i * 55}ms`,
                    } as React.CSSProperties
                  }
                >
                  <svg width={b.s} height={b.s} viewBox="0 0 20 20">
                    <path
                      d="M10 1l2.4 6.1L19 10l-6.6 2.9L10 19l-2.4-6.1L1 10l6.6-2.9z"
                      fill={b.color}
                    />
                  </svg>
                </span>
              ))}
            </div>
          )}

          {!opened ? (
            <button
              type="button"
              onClick={handleOpen}
              className="anim-chest-shake group focus:outline-none active:scale-95 transition-transform"
              aria-label="Tocar para abrir Cofre Galáctico"
            >
              <svg width="160" height="142" viewBox="0 0 160 142">
                <defs>
                  <linearGradient id="chestGold" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fde047" />
                    <stop offset="100%" stopColor="#d97706" />
                  </linearGradient>
                  <linearGradient id="chestBody" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#1e3a8a" />
                    <stop offset="100%" stopColor="#0f172a" />
                  </linearGradient>
                </defs>
                <ellipse cx="80" cy="128" rx="56" ry="9" fill="#020617" opacity="0.6" />
                <rect x="24" y="64" width="112" height="58" rx="12" fill="url(#chestBody)" stroke="url(#chestGold)" strokeWidth="5" />
                <rect x="20" y="34" width="120" height="36" rx="14" fill="#1e40af" stroke="url(#chestGold)" strokeWidth="5" />
                <rect x="68" y="54" width="24" height="28" rx="6" fill="url(#chestGold)" stroke="#fffbeb" strokeWidth="2" />
                <circle cx="80" cy="68" r="4.5" fill="#0f172a" />
                <path d="M36,44 L124,44" stroke="#93c5fd" strokeWidth="2" opacity="0.45" strokeLinecap="round" />
              </svg>
              <div className="mt-2 text-sm font-semibold text-amber-300 group-hover:text-amber-200">
                Toca el cofre para abrirlo
              </div>
            </button>
          ) : (
            <div className="anim-pop-in flex flex-col items-center gap-3">
              <div className="relative rounded-2xl border border-amber-300/40 bg-[#081128] px-6 py-4">
                {reward.kind === 'stars' ? (
                  <div className="flex flex-col items-center gap-2 py-2">
                    <Star className="w-16 h-16 text-amber-300 fill-amber-300" />
                    <span className="font-display text-3xl font-bold text-amber-300 tabular-nums">
                      +{reward.amount}
                    </span>
                  </div>
                ) : (
                  <AvatarSVG avatar={previewAvatar} size={118} mood="gold" />
                )}
              </div>
              <div className="inline-flex items-center gap-1.5 text-emerald-300 text-sm font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                <span>{reward.label}</span>
              </div>
              <p className="text-xs text-slate-400">
                {reward.kind === 'stars'
                  ? 'Se sumarán a tu total de estrellas.'
                  : 'Ya puedes equiparlo en Avatar y Nave.'}
              </p>
            </div>
          )}
        </div>

        {!opened ? (
          <button
            type="button"
            onClick={handleOpen}
            className="w-full min-h-[50px] rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-display font-bold text-base inline-flex items-center justify-center gap-2 transition-colors active:scale-[0.98]"
          >
            <Gift className="w-5 h-5" />
            Abrir Cofre
          </button>
        ) : (
          <button
            type="button"
            onClick={handleClaimAndClose}
            className="w-full min-h-[50px] rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-display font-bold text-base transition-colors active:scale-[0.98]"
          >
            ¡Reclamar y seguir!
          </button>
        )}
      </div>
    </div>
  );
};
