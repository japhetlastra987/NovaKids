import React, { useState } from 'react';
import { Check, Lock, Rocket, Star, User } from 'lucide-react';
import { AVATAR_CATALOG, AvatarConfig, Profile, SHIP_CATALOG, ShipConfig } from '../types';
import { AvatarSVG, ShipSVG, getTrailColors } from '../components/VectorArt';
import { CosmicPetCareCard } from '../components/CosmicPetWidget';
import { sfxBad, sfxOk, sfxTap } from '../lib/audio';

interface HangarScreenProps {
  profile: Profile;
  onUpdateProfile: (updater: (p: Profile) => Profile) => void;
  onNotify: (msg: string, tone?: 'ok' | 'warn') => void;
}

export const HangarScreen: React.FC<HangarScreenProps> = ({
  profile,
  onUpdateProfile,
  onNotify,
}) => {
  const [tab, setTab] = useState<'avatar' | 'ship'>('avatar');

  const pickAvatarPart = <K extends keyof AvatarConfig>(
    key: K,
    id: AvatarConfig[K],
    cost: number,
    unlockListKey?: 'unlockedShapes' | 'unlockedAcc' | 'unlockedPets' | 'unlockedTrails'
  ) => {
    if (unlockListKey && cost > 0) {
      const unlocked = profile[unlockListKey] as string[];
      if (!unlocked.includes(String(id))) {
        if (profile.stars < cost) {
          sfxBad();
          onNotify(`Necesitas ${cost} estrellas o abrir un Cofre Galáctico.`, 'warn');
          return;
        }
        sfxOk();
        onUpdateProfile((p) => ({
          ...p,
          stars: p.stars - cost,
          [unlockListKey]: Array.from(new Set([...p[unlockListKey], String(id)])),
          avatar: { ...p.avatar, [key]: id },
        }));
        onNotify('¡Nuevo objeto desbloqueado!', 'ok');
        return;
      }
    }
    sfxTap();
    onUpdateProfile((p) => ({
      ...p,
      avatar: { ...p.avatar, [key]: id },
    }));
  };

  const pickShipPart = <K extends keyof ShipConfig>(
    key: K,
    id: ShipConfig[K],
    cost: number,
    unlockListKey?: 'unlockedWings' | 'unlockedEngines'
  ) => {
    if (unlockListKey) {
      const unlocked = profile[unlockListKey] as (string | number)[];
      if (!unlocked.includes(id)) {
        if (profile.stars < cost) {
          sfxBad();
          onNotify(`Necesitas ${cost} estrellas para mejorar tu nave.`, 'warn');
          return;
        }
        sfxOk();
        onUpdateProfile((p) => ({
          ...p,
          stars: p.stars - cost,
          [unlockListKey]: [...p[unlockListKey], id],
          ship: { ...p.ship, [key]: id },
        }));
        onNotify('¡Nave mejorada y lista para volar!', 'ok');
        return;
      }
    }
    sfxTap();
    onUpdateProfile((p) => ({
      ...p,
      ship: { ...p.ship, [key]: id },
    }));
  };

  return (
    <main className="relative z-10 mx-auto max-w-5xl px-4 pt-5 pb-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Hangar de Avatar y Nave
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Personaliza skins, mascotas, estelas y mejora tu nave espacial.
          </p>
        </div>

        {/* Segmented control */}
        <div className="inline-flex p-1 rounded-xl bg-slate-900/90 border border-slate-800 self-start">
          <button
            onClick={() => {
              sfxTap();
              setTab('avatar');
            }}
            className={`min-h-[40px] px-4 rounded-lg text-sm font-medium inline-flex items-center gap-1.5 transition whitespace-nowrap ${
              tab === 'avatar' ? 'bg-cyan-400 text-slate-950' : 'text-slate-300 hover:text-white'
            }`}
          >
            <User className="w-4 h-4" /> Avatar
          </button>
          <button
            onClick={() => {
              sfxTap();
              setTab('ship');
            }}
            className={`min-h-[40px] px-4 rounded-lg text-sm font-medium inline-flex items-center gap-1.5 transition whitespace-nowrap ${
              tab === 'ship' ? 'bg-cyan-400 text-slate-950' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Rocket className="w-4 h-4" /> Nave
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Preview Stage */}
        <section className="lg:col-span-5 rounded-3xl border border-slate-800 bg-[#0d1735]/90 p-6 flex flex-col items-center text-center lg:sticky lg:top-20">
          <div className="anim-float my-3">
            {tab === 'avatar' ? (
              <AvatarSVG avatar={profile.avatar} size={196} mood="happy" />
            ) : (
              <ShipSVG ship={profile.ship} size={220} />
            )}
          </div>
          <div className="font-display text-lg font-semibold text-white">
            {tab === 'avatar' ? profile.name : `Nave Estelar · Motor ${profile.ship.engineLevel}`}
          </div>
          <div className="mt-1 text-sm text-amber-300 inline-flex items-center gap-1.5 tabular-nums">
            <Star className="w-4 h-4 fill-amber-300" />
            <span>{profile.stars} estrellas disponibles</span>
          </div>
          <p className="mt-3 text-xs text-slate-400 max-w-xs">
            {tab === 'avatar'
              ? 'Tus skins y estelas aparecen en Carreras Lunares, Geometry Dash, Tetris y Memorama.'
              : 'Tu nave mejorada vuela contigo en la Zona Arcade.'}
          </p>
          <div className="w-full mt-5 text-left">
            <CosmicPetCareCard profile={profile} onUpdateProfile={onUpdateProfile} />
          </div>
        </section>

        {/* Customization Controls */}
        <section className="lg:col-span-7 space-y-5">
          {tab === 'avatar' ? (
            <>
              <div className="rounded-3xl border border-slate-800 bg-[#0d1735]/85 p-5">
                <h2 className="text-sm font-semibold text-slate-200 mb-3">1. Skins y personajes</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {AVATAR_CATALOG.shapes.map((it) => {
                    const unlocked = it.cost === 0 || profile.unlockedShapes.includes(it.id);
                    const active = profile.avatar.shape === it.id;
                    return (
                      <button
                        key={it.id}
                        onClick={() => pickAvatarPart('shape', it.id, it.cost, 'unlockedShapes')}
                        className={`p-2.5 rounded-2xl border text-center transition flex flex-col items-center gap-1 active:scale-[0.98] ${
                          active
                            ? 'border-cyan-400 bg-cyan-400/15 text-white'
                            : 'border-slate-700 bg-slate-900/70 text-slate-200 hover:border-slate-500'
                        }`}
                      >
                        <AvatarSVG
                          avatar={{ ...profile.avatar, shape: it.id, pet: 'none' }}
                          size={58}
                        />
                        <span className="text-xs font-semibold truncate max-w-full">
                          {it.label}
                        </span>
                        {active ? (
                          <span className="text-[11px] text-emerald-300 inline-flex items-center gap-1">
                            <Check className="w-3 h-3" /> Equipada
                          </span>
                        ) : !unlocked ? (
                          <span className="inline-flex items-center gap-1 text-[11px] text-amber-300 tabular-nums">
                            <Lock className="w-3 h-3" /> {it.cost}
                          </span>
                        ) : (
                          <span className="text-[11px] text-slate-400 truncate max-w-full">
                            {it.desc || 'Lista'}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-3xl border border-slate-800 bg-[#0d1735]/85 p-5">
                <h2 className="text-sm font-semibold text-slate-200 mb-3">2. Color del traje</h2>
                <div className="flex flex-wrap gap-2.5">
                  {AVATAR_CATALOG.colors.map((it) => {
                    const active = profile.avatar.color === it.id;
                    return (
                      <button
                        key={it.id}
                        onClick={() => pickAvatarPart('color', it.id, 0)}
                        className={`min-h-[44px] pl-2.5 pr-3.5 rounded-xl border text-sm font-medium inline-flex items-center gap-2 transition ${
                          active
                            ? 'border-white bg-slate-800 text-white'
                            : 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-slate-500'
                        }`}
                      >
                        <span
                          className="w-5 h-5 rounded-full border border-white/30"
                          style={{ backgroundColor: it.id }}
                        />
                        {it.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-3xl border border-slate-800 bg-[#0d1735]/85 p-5">
                <h2 className="text-sm font-semibold text-slate-200 mb-3">3. Visor</h2>
                <div className="flex flex-wrap gap-2">
                  {AVATAR_CATALOG.visors.map((it) => {
                    const active = profile.avatar.visor === it.id;
                    return (
                      <button
                        key={it.id}
                        onClick={() => pickAvatarPart('visor', it.id, 0)}
                        className={`min-h-[44px] px-4 rounded-xl border text-sm font-medium transition ${
                          active
                            ? 'border-cyan-400 bg-cyan-400/20 text-white'
                            : 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-slate-500'
                        }`}
                      >
                        {it.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-3xl border border-slate-800 bg-[#0d1735]/85 p-5">
                <h2 className="text-sm font-semibold text-slate-200 mb-3">4. Accesorios</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {AVATAR_CATALOG.accs.map((it) => {
                    const unlocked = it.cost === 0 || profile.unlockedAcc.includes(it.id);
                    const active = profile.avatar.acc === it.id;
                    return (
                      <button
                        key={it.id}
                        onClick={() => pickAvatarPart('acc', it.id, it.cost, 'unlockedAcc')}
                        className={`min-h-[52px] px-3.5 py-2 rounded-xl border text-left transition flex items-center justify-between gap-2 ${
                          active
                            ? 'border-emerald-400 bg-emerald-400/15 text-white'
                            : 'border-slate-700 bg-slate-900/70 text-slate-200 hover:border-slate-500'
                        }`}
                      >
                        <span className="text-sm font-medium truncate">{it.label}</span>
                        {active ? (
                          <Check className="w-4 h-4 text-emerald-300 shrink-0" />
                        ) : !unlocked ? (
                          <span className="inline-flex items-center gap-1 text-xs text-amber-300 tabular-nums shrink-0">
                            <Lock className="w-3 h-3" /> {it.cost}
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-3xl border border-slate-800 bg-[#0d1735]/85 p-5">
                <h2 className="text-sm font-semibold text-slate-200 mb-3">5. Mascota flotante</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {AVATAR_CATALOG.pets.map((it) => {
                    const unlocked = it.cost === 0 || profile.unlockedPets.includes(it.id);
                    const active = profile.avatar.pet === it.id;
                    return (
                      <button
                        key={it.id}
                        onClick={() => pickAvatarPart('pet', it.id, it.cost, 'unlockedPets')}
                        className={`min-h-[52px] px-3.5 py-2 rounded-xl border text-left transition flex items-center justify-between gap-2 ${
                          active
                            ? 'border-emerald-400 bg-emerald-400/15 text-white'
                            : 'border-slate-700 bg-slate-900/70 text-slate-200 hover:border-slate-500'
                        }`}
                      >
                        <span className="text-sm font-medium truncate">{it.label}</span>
                        {active ? (
                          <Check className="w-4 h-4 text-emerald-300 shrink-0" />
                        ) : !unlocked ? (
                          <span className="inline-flex items-center gap-1 text-xs text-amber-300 tabular-nums shrink-0">
                            <Lock className="w-3 h-3" /> {it.cost}
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-3xl border border-slate-800 bg-[#0d1735]/85 p-5">
                <h2 className="text-sm font-semibold text-slate-200 mb-3">6. Estela de color</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {AVATAR_CATALOG.trails.map((it) => {
                    const unlocked = it.cost === 0 || profile.unlockedTrails.includes(it.id);
                    const active = (profile.avatar.trail || 'none') === it.id;
                    const colors = getTrailColors(it.id);
                    return (
                      <button
                        key={it.id}
                        onClick={() => pickAvatarPart('trail', it.id, it.cost, 'unlockedTrails')}
                        className={`min-h-[52px] px-3.5 py-2 rounded-xl border text-left transition flex items-center justify-between gap-2 ${
                          active
                            ? 'border-emerald-400 bg-emerald-400/15 text-white'
                            : 'border-slate-700 bg-slate-900/70 text-slate-200 hover:border-slate-500'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className="w-4 h-4 rounded-full border border-white/30 shrink-0"
                            style={{
                              background:
                                colors.length > 1
                                  ? `linear-gradient(135deg, ${colors.join(', ')})`
                                  : colors[0] || '#334155',
                            }}
                          />
                          <span className="text-sm font-medium truncate">{it.label}</span>
                        </div>
                        {active ? (
                          <Check className="w-4 h-4 text-emerald-300 shrink-0" />
                        ) : !unlocked ? (
                          <span className="inline-flex items-center gap-1 text-xs text-amber-300 tabular-nums shrink-0">
                            <Lock className="w-3 h-3" /> {it.cost}
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="rounded-3xl border border-slate-800 bg-[#0d1735]/85 p-5">
                <h2 className="text-sm font-semibold text-slate-200 mb-3">1. Color del casco</h2>
                <div className="flex flex-wrap gap-2.5">
                  {SHIP_CATALOG.hullColors.map((it) => {
                    const active = profile.ship.hullColor === it.id;
                    return (
                      <button
                        key={it.id}
                        onClick={() => pickShipPart('hullColor', it.id, 0)}
                        className={`min-h-[44px] pl-2.5 pr-3.5 rounded-xl border text-sm font-medium inline-flex items-center gap-2 transition ${
                          active
                            ? 'border-white bg-slate-800 text-white'
                            : 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-slate-500'
                        }`}
                      >
                        <span
                          className="w-5 h-5 rounded-full border border-white/30"
                          style={{ backgroundColor: it.id }}
                        />
                        {it.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-3xl border border-slate-800 bg-[#0d1735]/85 p-5">
                <h2 className="text-sm font-semibold text-slate-200 mb-3">2. Alas</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {SHIP_CATALOG.wings.map((it) => {
                    const unlocked = profile.unlockedWings.includes(it.id);
                    const active = profile.ship.wingStyle === it.id;
                    return (
                      <button
                        key={it.id}
                        onClick={() => pickShipPart('wingStyle', it.id, it.cost, 'unlockedWings')}
                        className={`min-h-[72px] p-3.5 rounded-xl border text-left transition flex flex-col justify-between ${
                          active
                            ? 'border-emerald-400 bg-emerald-400/15 text-white'
                            : 'border-slate-700 bg-slate-900/70 text-slate-200 hover:border-slate-500'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold">{it.label}</span>
                          {active ? (
                            <Check className="w-4 h-4 text-emerald-300 shrink-0" />
                          ) : !unlocked ? (
                            <span className="inline-flex items-center gap-1 text-xs text-amber-300 tabular-nums">
                              <Lock className="w-3 h-3" /> {it.cost}
                            </span>
                          ) : null}
                        </div>
                        <span className="text-xs text-slate-400 mt-1">{it.desc}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-3xl border border-slate-800 bg-[#0d1735]/85 p-5">
                <h2 className="text-sm font-semibold text-slate-200 mb-3">3. Motores</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {SHIP_CATALOG.engines.map((it) => {
                    const unlocked = profile.unlockedEngines.includes(it.id);
                    const active = profile.ship.engineLevel === it.id;
                    return (
                      <button
                        key={it.id}
                        onClick={() => pickShipPart('engineLevel', it.id, it.cost, 'unlockedEngines')}
                        className={`min-h-[72px] p-3.5 rounded-xl border text-left transition flex flex-col justify-between ${
                          active
                            ? 'border-emerald-400 bg-emerald-400/15 text-white'
                            : 'border-slate-700 bg-slate-900/70 text-slate-200 hover:border-slate-500'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold">{it.label}</span>
                          {active ? (
                            <Check className="w-4 h-4 text-emerald-300 shrink-0" />
                          ) : !unlocked ? (
                            <span className="inline-flex items-center gap-1 text-xs text-amber-300 tabular-nums">
                              <Lock className="w-3 h-3" /> {it.cost}
                            </span>
                          ) : null}
                        </div>
                        <span className="text-xs text-slate-400 mt-1">{it.desc}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </section>
      </div>
    </main>
  );
};
