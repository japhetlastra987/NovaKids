import React, { useState } from 'react';
import { Check, Heart, Lock, Rocket, Shirt, Sparkles, Star, User } from 'lucide-react';
import { AVATAR_CATALOG, AvatarConfig, Profile, SHIP_CATALOG, ShipConfig, SkinRarity } from '../types';
import { AvatarSVG, HoloPedestal, ShipSVG, getTrailColors } from '../components/VectorArt';
import { CosmicPetCareCard } from '../components/CosmicPetWidget';
import { SpaceSkinSVG } from '../components/SkinArt';
import { RARITY_META, SPACE_SKINS_CATALOG, SpaceSkinDef, getSkinById } from '../lib/skinsCatalog';
import {
  EXTENDED_COLORS,
  GARMENT_CATALOG,
  GARMENT_SLOT_META,
  GarmentDef,
  GarmentSlot,
  HAIR_COLORS,
  SKIN_TONE_COLORS,
} from '../lib/wardrobeCatalog';
import { sfxBad, sfxOk, sfxTap } from '../lib/audio';
import { CompanionGuide } from '../components/CompanionGuide';
import {
  CABIN_THEME_CATALOG,
  CabinThemeDef,
  GUIDE_ACC_CATALOG,
  GuideAccDef,
} from '../lib/worldMapCatalog';
import { getCadetStatus } from '../lib/cadetAndMissions';

interface HangarScreenProps {
  profile: Profile;
  onUpdateProfile: (updater: (p: Profile) => Profile) => void;
  onOpenPetSanctuary?: () => void;
  onNotify: (msg: string, tone?: 'ok' | 'warn') => void;
}

export const HangarScreen: React.FC<HangarScreenProps> = ({
  profile,
  onUpdateProfile,
  onOpenPetSanctuary,
  onNotify,
}) => {
  const isTeen = profile.ageStage === 'adolescentes';
  const [tab, setTab] = useState<'skins' | 'vestidor' | 'avatar' | 'ship' | 'guia'>('skins');
  const [rarityFilter, setRarityFilter] = useState<'all' | SkinRarity>('all');
  const [garmentSlot, setGarmentSlot] = useState<GarmentSlot>('hat');

  const unlockedSkinSet = new Set(profile.unlockedSkins || []);
  const unlockedGarmentSet = new Set(profile.unlockedGarments || []);
  const unlockedGuideAccSet = new Set(['none', ...(profile.unlockedGuideAccs || [])]);
  const unlockedThemeSet = new Set(['aurora', ...(profile.unlockedCabinThemes || [])]);
  const equippedSkin = getSkinById(profile.equippedSkinId);

  const handlePickGuideAcc = (acc: GuideAccDef) => {
    const unlocked = unlockedGuideAccSet.has(acc.id);
    if (!unlocked) {
      if (profile.stars < acc.cost) {
        sfxBad();
        onNotify(`Te faltan ${acc.cost - profile.stars} estrellas para "${acc.label}".`, 'warn');
        return;
      }
      sfxOk();
      onUpdateProfile((p) => ({
        ...p,
        stars: Math.max(0, p.stars - acc.cost),
        unlockedGuideAccs: Array.from(new Set(['none', ...(p.unlockedGuideAccs || []), acc.id])),
        equippedGuideAcc: acc.id,
      }));
      onNotify(`¡Accesorio equipado para Estrellita: ${acc.label}!`, 'ok');
      return;
    }
    sfxTap();
    onUpdateProfile((p) => ({ ...p, equippedGuideAcc: acc.id }));
    onNotify(`Equipado en Estrellita: ${acc.label}`, 'ok');
  };

  const handlePickCabinTheme = (theme: CabinThemeDef) => {
    const unlocked = unlockedThemeSet.has(theme.id);
    if (!unlocked) {
      if (profile.stars < theme.cost) {
        sfxBad();
        onNotify(`Te faltan ${theme.cost - profile.stars} estrellas para "${theme.label}".`, 'warn');
        return;
      }
      sfxOk();
      onUpdateProfile((p) => ({
        ...p,
        stars: Math.max(0, p.stars - theme.cost),
        unlockedCabinThemes: Array.from(new Set(['aurora', ...(p.unlockedCabinThemes || []), theme.id])),
        cabinTheme: theme.id,
      }));
      onNotify(`¡Color de cabina desbloqueado: ${theme.label}!`, 'ok');
      return;
    }
    sfxTap();
    onUpdateProfile((p) => ({ ...p, cabinTheme: theme.id }));
    onNotify(`Color de cabina aplicado: ${theme.label}`, 'ok');
  };

  const handlePickGarment = (g: GarmentDef) => {
    const unlocked = unlockedGarmentSet.has(g.id);
    const currentInSlot = profile.avatar[g.slot];
    if (!unlocked) {
      if (profile.stars < g.cost) {
        sfxBad();
        onNotify(`Te faltan ${g.cost - profile.stars} estrellas para "${g.label}".`, 'warn');
        return;
      }
      sfxOk();
      onUpdateProfile((p) => ({
        ...p,
        stars: Math.max(0, p.stars - g.cost),
        unlockedGarments: Array.from(new Set([...(p.unlockedGarments || []), g.id])),
        avatar: { ...p.avatar, [g.slot]: g.id },
      }));
      onNotify(`¡Prenda desbloqueada y equipada: ${g.label}!`, 'ok');
      return;
    }
    sfxTap();
    onUpdateProfile((p) => ({
      ...p,
      avatar: { ...p.avatar, [g.slot]: currentInSlot === g.id ? undefined : g.id },
    }));
  };

  const visibleSkins =
    rarityFilter === 'all'
      ? SPACE_SKINS_CATALOG
      : SPACE_SKINS_CATALOG.filter((s) => s.rarity === rarityFilter);

  const handlePickSkin = (skin: SpaceSkinDef) => {
    const unlocked = unlockedSkinSet.has(skin.id);
    if (!unlocked) {
      if (profile.stars < skin.cost) {
        sfxBad();
        const faltan = skin.cost - profile.stars;
        onNotify(
          `Aún te faltan ${faltan} ${faltan === 1 ? 'estrella' : 'estrellas'}. ¡Sigue cumpliendo misiones!`,
          'warn'
        );
        return;
      }
      sfxOk();
      onUpdateProfile((p) => ({
        ...p,
        stars: Math.max(0, p.stars - skin.cost),
        unlockedSkins: Array.from(new Set([...(p.unlockedSkins || []), skin.id])),
        equippedSkinId: skin.id,
        avatar: {
          ...p.avatar,
          ...(skin.avatarShape ? { shape: skin.avatarShape } : {}),
          ...(skin.avatarColor ? { color: skin.avatarColor } : {}),
          ...(skin.avatarVisor ? { visor: skin.avatarVisor } : {}),
          ...(skin.avatarAcc ? { acc: skin.avatarAcc } : {}),
          ...(skin.avatarPet ? { pet: skin.avatarPet } : {}),
          ...(skin.avatarTrail ? { trail: skin.avatarTrail } : {}),
        },
        ship: {
          ...p.ship,
          ...(skin.shipHullColor ? { hullColor: skin.shipHullColor } : {}),
          ...(skin.shipWings ? { wingStyle: skin.shipWings } : {}),
          ...(skin.shipEngine ? { engineLevel: skin.shipEngine } : {}),
        },
      }));
      onNotify(`¡Skin ${RARITY_META[skin.rarity].shortLabel} desbloqueada: ${skin.name}!`, 'ok');
      return;
    }

    sfxTap();
    onUpdateProfile((p) => ({
      ...p,
      equippedSkinId: skin.id,
      avatar: {
        ...p.avatar,
        ...(skin.avatarShape ? { shape: skin.avatarShape } : {}),
        ...(skin.avatarColor ? { color: skin.avatarColor } : {}),
        ...(skin.avatarVisor ? { visor: skin.avatarVisor } : {}),
        ...(skin.avatarAcc ? { acc: skin.avatarAcc } : {}),
        ...(skin.avatarPet ? { pet: skin.avatarPet } : {}),
        ...(skin.avatarTrail ? { trail: skin.avatarTrail } : {}),
      },
      ship: {
        ...p.ship,
        ...(skin.shipHullColor ? { hullColor: skin.shipHullColor } : {}),
        ...(skin.shipWings ? { wingStyle: skin.shipWings } : {}),
        ...(skin.shipEngine ? { engineLevel: skin.shipEngine } : {}),
      },
    }));
    onNotify(`Skin equipada: ${skin.name}`, 'ok');
  };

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
    <main className="relative z-10 mx-auto max-w-6xl px-3 sm:px-4 pt-5 pb-24">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Hangar de Avatar y Nave
          </h1>
          <p className="text-sm text-slate-300 mt-0.5">
            Personaliza skins, mascotas, estelas y mejora tu nave espacial.
          </p>
        </div>

        {/* Luminous capsule segmented control */}
        <div className="inline-flex flex-wrap p-1 rounded-2xl bg-[#081430]/85 border border-sky-300/25 self-start backdrop-blur-md gap-1">
          <button
            type="button"
            onClick={() => {
              sfxTap();
              setTab('skins');
            }}
            className={`min-h-[42px] px-3.5 rounded-xl text-sm font-semibold inline-flex items-center gap-1.5 transition whitespace-nowrap ${
              tab === 'skins'
                ? 'bg-amber-400/25 border border-amber-300/75 text-white'
                : 'border border-transparent text-slate-300 hover:text-white'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-300" /> 30 Skins
          </button>
          <button
            type="button"
            onClick={() => {
              sfxTap();
              setTab('vestidor');
            }}
            className={`min-h-[42px] px-3.5 rounded-xl text-sm font-semibold inline-flex items-center gap-1.5 transition whitespace-nowrap ${
              tab === 'vestidor'
                ? 'bg-pink-400/25 border border-pink-300/75 text-white'
                : 'border border-transparent text-slate-300 hover:text-white'
            }`}
          >
            <Shirt className="w-4 h-4 text-pink-300" /> Vestidor
          </button>
          <button
            type="button"
            onClick={() => {
              sfxTap();
              setTab('avatar');
            }}
            className={`min-h-[42px] px-3.5 rounded-xl text-sm font-semibold inline-flex items-center gap-1.5 transition whitespace-nowrap ${
              tab === 'avatar'
                ? 'bg-cyan-400/25 border border-cyan-300/75 text-white'
                : 'border border-transparent text-slate-300 hover:text-white'
            }`}
          >
            <User className="w-4 h-4 text-cyan-300" /> Avatar
          </button>
          <button
            type="button"
            onClick={() => {
              sfxTap();
              setTab('ship');
            }}
            className={`min-h-[42px] px-3.5 rounded-xl text-sm font-semibold inline-flex items-center gap-1.5 transition whitespace-nowrap ${
              tab === 'ship'
                ? 'bg-cyan-400/25 border border-cyan-300/75 text-white'
                : 'border border-transparent text-slate-300 hover:text-white'
            }`}
          >
            <Rocket className="w-4 h-4 text-cyan-300" /> Nave
          </button>
          <button
            type="button"
            onClick={() => {
              sfxTap();
              setTab('guia');
            }}
            className={`min-h-[42px] px-3.5 rounded-xl text-sm font-semibold inline-flex items-center gap-1.5 transition whitespace-nowrap ${
              tab === 'guia'
                ? 'bg-emerald-400/25 border border-emerald-300/75 text-white'
                : 'border border-transparent text-slate-300 hover:text-white'
            }`}
          >
            <Star className="w-4 h-4 text-emerald-300" /> {isTeen ? 'Cabina' : 'Guía y Cabina'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* ==================== LEFT: PLATAFORMA DEL AVATAR ==================== */}
        <section className="lg:col-span-4 holo-panel holo-brackets rounded-3xl p-5 flex flex-col items-center text-center lg:sticky lg:top-24">
          <div className="text-xs font-bold uppercase tracking-wider text-cyan-200 mb-2">
            {tab === 'skins'
              ? equippedSkin
                ? `Equipada · ${RARITY_META[equippedSkin.rarity].shortLabel}`
                : 'Colección Espacial'
              : tab === 'avatar'
                ? 'Plataforma del Avatar'
                : 'Plataforma de la Nave'}
          </div>

          <div className="flex flex-col items-center my-1">
            <div className="relative z-10 anim-float -mb-7 flex items-end gap-2">
              {tab === 'ship' ? (
                <ShipSVG ship={profile.ship} size={200} />
              ) : (
                <AvatarSVG
                  avatar={profile.avatar}
                  size={172}
                  mood={getCadetStatus(profile).isDusty ? 'think' : 'happy'}
                  dusty={getCadetStatus(profile).isDusty}
                />
              )}
              {tab === 'skins' && equippedSkin && (
                <div className="w-16 h-16 rounded-2xl border border-amber-300/50 bg-[#08132d]/85 p-1 flex items-center justify-center mb-6">
                  <SpaceSkinSVG skin={equippedSkin} size={52} />
                </div>
              )}
            </div>
            <HoloPedestal color={equippedSkin?.primary || profile.avatar.color || '#22d3ee'} size={186} />
          </div>

          <div className="font-display text-2xl font-bold text-white mt-1">
            {tab === 'skins' && equippedSkin
              ? equippedSkin.name
              : tab === 'ship'
                ? `Nave Estelar · Motor ${profile.ship.engineLevel}`
                : profile.name}
          </div>

          <div className="mt-2 px-3.5 py-1.5 rounded-full border border-amber-300/40 bg-amber-400/12 text-sm font-semibold text-amber-200 inline-flex items-center gap-1.5 tabular-nums">
            <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
            <span>{profile.stars} {profile.stars === 1 ? 'estrella ahorrada' : 'estrellas ahorradas'}</span>
          </div>

          <p className="mt-3 text-xs text-slate-300/90 max-w-xs leading-relaxed">
            {tab === 'skins'
              ? `Tienes ${unlockedSkinSet.size} de 30 skins. Cada misión completa otorga 1 estrella: ahorra con constancia para alcanzar los Épicos y Legendarios.`
              : tab === 'vestidor'
                ? 'Combina 16+ colores, sombreros, gafas, camisetas y pantalones encima de tu skin favorita.'
                : tab === 'avatar'
                  ? 'Tus skins y estelas aparecen en Carreras Lunares, Geometry Dash, Tetris y Memorama.'
                  : 'Tu nave mejorada vuela contigo en la Zona Arcade.'}
          </p>

          {!isTeen && onOpenPetSanctuary && (
            <button
              type="button"
              onClick={() => {
                sfxTap();
                onOpenPetSanctuary();
              }}
              className="mt-3 w-full min-h-[44px] rounded-xl holo-btn-cyan text-xs font-bold inline-flex items-center justify-center gap-1.5"
            >
              <Heart className="w-4 h-4" /> Abrir Santuario de Mascotas
            </button>
          )}

          {!isTeen && (
            <div className="w-full mt-4 text-left">
              <CosmicPetCareCard profile={profile} onUpdateProfile={onUpdateProfile} />
            </div>
          )}
        </section>

        {/* ==================== RIGHT: CUSTOMIZATION CONTROLS ==================== */}
        <section className="lg:col-span-8 space-y-4">
          {tab === 'guia' ? (
            <>
              {!isTeen && (
                <div className="holo-panel rounded-3xl p-4 sm:p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="font-display text-lg font-bold text-white">
                        Accesorios de Estrellita
                      </h2>
                      <p className="text-xs text-slate-300">
                        Usa tus estrellas ahorradas para equipar cascos, insignias y coronas visibles en toda la app.
                      </p>
                    </div>
                    <CompanionGuide
                      mood="welcome"
                      equippedAcc={profile.equippedGuideAcc}
                      size={60}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {GUIDE_ACC_CATALOG.map((acc) => {
                      const unlocked = unlockedGuideAccSet.has(acc.id);
                      const active = (profile.equippedGuideAcc || 'none') === acc.id;
                      return (
                        <button
                          key={acc.id}
                          type="button"
                          onClick={() => handlePickGuideAcc(acc)}
                          className={`min-h-[82px] p-3.5 rounded-2xl border text-left transition flex flex-col justify-between ${
                            active
                              ? 'border-emerald-300 bg-emerald-400/18 text-white'
                              : 'border-sky-300/20 bg-[#091532]/75 text-slate-200 hover:border-sky-200/45'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-bold">{acc.label}</span>
                            {active ? (
                              <Check className="w-4 h-4 text-emerald-300 shrink-0" />
                            ) : !unlocked ? (
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300 tabular-nums">
                                <Lock className="w-3 h-3" /> {acc.cost}
                              </span>
                            ) : null}
                          </div>
                          <span className="text-xs text-slate-300 mt-1">{acc.desc}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="holo-panel rounded-3xl p-4 sm:p-5 space-y-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-white">
                    Colores de Cabina
                  </h2>
                  <p className="text-xs text-slate-300">
                    Cambia la atmósfera luminosa de tu estación espacial y guarda tu preferencia.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {CABIN_THEME_CATALOG.map((th) => {
                    const unlocked = unlockedThemeSet.has(th.id);
                    const active = (profile.cabinTheme || 'aurora') === th.id;
                    return (
                      <button
                        key={th.id}
                        type="button"
                        onClick={() => handlePickCabinTheme(th)}
                        className={`min-h-[82px] p-3.5 rounded-2xl border text-left transition flex items-center gap-3 ${
                          active
                            ? 'border-cyan-300 bg-cyan-400/18 text-white'
                            : 'border-sky-300/20 bg-[#091532]/75 text-slate-200 hover:border-sky-200/45'
                        }`}
                      >
                        <span
                          className="w-11 h-11 rounded-xl border border-white/30 shrink-0"
                          style={{ background: th.swatch }}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-bold truncate">{th.label}</span>
                            {active ? (
                              <Check className="w-4 h-4 text-emerald-300 shrink-0" />
                            ) : !unlocked ? (
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300 tabular-nums">
                                <Lock className="w-3 h-3" /> {th.cost}
                              </span>
                            ) : null}
                          </div>
                          <span className="text-xs text-slate-300 block leading-snug mt-0.5">
                            {th.desc}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          ) : tab === 'skins' ? (
            <div className="holo-panel rounded-3xl p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-lg font-bold text-white">
                    Catálogo de 30 Skins Espaciales
                  </h2>
                  <p className="text-xs text-slate-300">
                    Naves, trajes, cascos y mascotas con 4 niveles de rareza
                  </p>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-300 tabular-nums">
                  {unlockedSkinSet.size}/30
                </span>
              </div>

              {/* Rarity filter chips */}
              <div className="flex flex-wrap gap-1.5">
                {(['all', 'basico', 'avanzado', 'epico', 'legendario'] as const).map((r) => {
                  const active = rarityFilter === r;
                  const label =
                    r === 'all'
                      ? 'Todos (30)'
                      : `${RARITY_META[r].label} (${SPACE_SKINS_CATALOG.filter((s) => s.rarity === r).length}) · ${RARITY_META[r].priceRange}`;
                  return (
                    <button
                      key={r}
                      type="button"
                      onClick={() => {
                        sfxTap();
                        setRarityFilter(r);
                      }}
                      className={`min-h-[38px] px-3 rounded-xl border text-xs font-semibold transition ${
                        active
                          ? 'border-cyan-300 bg-cyan-400/22 text-white'
                          : 'border-sky-300/20 bg-[#08132e]/80 text-slate-300 hover:border-cyan-300/45'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {/* 30 Skins Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
                {visibleSkins.map((skin) => {
                  const unlocked = unlockedSkinSet.has(skin.id);
                  const active = profile.equippedSkinId === skin.id;
                  const meta = RARITY_META[skin.rarity];
                  const pct = Math.min(100, Math.round((profile.stars / Math.max(1, skin.cost)) * 100));
                  const canAfford = profile.stars >= skin.cost;

                  return (
                    <button
                      key={skin.id}
                      type="button"
                      onClick={() => handlePickSkin(skin)}
                      className={`rounded-2xl border p-3 text-left flex flex-col gap-2.5 transition active:scale-[0.98] ${
                        active
                          ? 'border-amber-300 bg-amber-400/16 shadow-[0_0_24px_rgba(250,204,21,0.22)]'
                          : unlocked
                            ? `${meta.borderClass} bg-[#0a1a3d]/82 hover:bg-[#102552]/90`
                            : 'border-slate-700/80 bg-[#071026]/80 hover:border-sky-300/45'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <div className="w-16 h-16 rounded-xl bg-slate-950/60 border border-white/10 flex items-center justify-center shrink-0">
                          <SpaceSkinSVG skin={skin} size={58} />
                        </div>
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center gap-1 flex-wrap">
                            <span
                              className={`px-1.5 py-0.5 rounded-md border text-[9px] font-bold uppercase tracking-wide ${meta.badgeClass}`}
                            >
                              {meta.shortLabel}
                            </span>
                            <span className="text-[10px] text-slate-400 capitalize">
                              {skin.kind}
                            </span>
                          </div>
                          <div className="font-display text-sm font-bold text-white leading-tight">
                            {skin.name}
                          </div>
                          <p className="text-[11px] text-slate-300/85 leading-snug line-clamp-2">
                            {skin.desc}
                          </p>
                        </div>
                      </div>

                      <div className="mt-auto pt-1.5 border-t border-white/10 space-y-1">
                        {active ? (
                          <div className="text-xs font-bold text-amber-200 inline-flex items-center gap-1">
                            <Check className="w-3.5 h-3.5" /> Equipada
                          </div>
                        ) : unlocked ? (
                          <div className="text-xs font-semibold text-emerald-300">
                            Desbloqueada · Toca para equipar
                          </div>
                        ) : (
                          <>
                            <div className="flex items-center justify-between text-xs font-bold tabular-nums">
                              <span
                                className={`inline-flex items-center gap-1 ${
                                  canAfford ? 'text-emerald-300' : 'text-amber-300'
                                }`}
                              >
                                <Lock className="w-3 h-3" /> {skin.cost} estrellas
                              </span>
                              <span className="text-[10px] text-slate-400">
                                {canAfford ? '¡Listo!' : `Faltan ${skin.cost - profile.stars}`}
                              </span>
                            </div>
                            <div className="h-1.5 rounded-full bg-slate-950 overflow-hidden">
                              <div
                                className="h-full rounded-full transition-all"
                                style={{
                                  width: `${Math.max(4, pct)}%`,
                                  backgroundColor: canAfford ? '#34d399' : meta.glowColor,
                                }}
                              />
                            </div>
                          </>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : tab === 'vestidor' ? (
            <div className="space-y-4">
              {/* 18-Color Palette for Suit */}
              <div className="holo-panel rounded-3xl p-4 sm:p-5 space-y-3">
                <h2 className="font-display text-base font-bold text-white">
                  1. Paleta de traje ({EXTENDED_COLORS.length} colores)
                </h2>
                <div className="flex flex-wrap gap-2">
                  {EXTENDED_COLORS.map((col) => {
                    const active = profile.avatar.color === col.id;
                    return (
                      <button
                        key={col.id}
                        type="button"
                        onClick={() => pickAvatarPart('color', col.id, 0)}
                        title={col.label}
                        className={`w-9 h-9 rounded-full border-2 transition active:scale-90 ${
                          active ? 'border-white scale-110 ring-2 ring-cyan-300' : 'border-white/25'
                        }`}
                        style={{ backgroundColor: col.id }}
                        aria-label={`Color de traje ${col.label}`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Accent / Hair / Skin Tone */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="holo-panel rounded-2xl p-4 space-y-2.5">
                  <h3 className="font-display text-sm font-bold text-white">Detalles</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {EXTENDED_COLORS.slice(0, 12).map((col) => {
                      const active = profile.avatar.accentColor === col.id;
                      return (
                        <button
                          key={col.id}
                          type="button"
                          onClick={() => pickAvatarPart('accentColor', col.id, 0)}
                          className={`w-7 h-7 rounded-full border-2 ${active ? 'border-white scale-110' : 'border-white/20'}`}
                          style={{ backgroundColor: col.id }}
                          aria-label={`Detalle ${col.label}`}
                        />
                      );
                    })}
                  </div>
                </div>
                <div className="holo-panel rounded-2xl p-4 space-y-2.5">
                  <h3 className="font-display text-sm font-bold text-white">Cabello</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {HAIR_COLORS.map((col) => {
                      const active = profile.avatar.hairColor === col.id;
                      return (
                        <button
                          key={col.id}
                          type="button"
                          onClick={() => pickAvatarPart('hairColor', col.id, 0)}
                          className={`w-7 h-7 rounded-full border-2 ${active ? 'border-white scale-110' : 'border-white/20'}`}
                          style={{ backgroundColor: col.id }}
                          aria-label={`Cabello ${col.label}`}
                        />
                      );
                    })}
                  </div>
                </div>
                <div className="holo-panel rounded-2xl p-4 space-y-2.5">
                  <h3 className="font-display text-sm font-bold text-white">Tono de piel</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {SKIN_TONE_COLORS.map((col) => {
                      const active = profile.avatar.skinTone === col.id;
                      return (
                        <button
                          key={col.id}
                          type="button"
                          onClick={() => pickAvatarPart('skinTone', col.id, 0)}
                          className={`w-7 h-7 rounded-full border-2 ${active ? 'border-white scale-110' : 'border-white/20'}`}
                          style={{ backgroundColor: col.id }}
                          aria-label={`Piel ${col.label}`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Independent Combinable Garments (15–85★) */}
              <div className="holo-panel rounded-3xl p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-base font-bold text-white">
                    2. Prendas combinables (15–85★)
                  </h2>
                  <div className="flex flex-wrap gap-1.5">
                    {(['hat', 'glasses', 'shirt', 'pants'] as GarmentSlot[]).map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => {
                          sfxTap();
                          setGarmentSlot(slot);
                        }}
                        className={`min-h-[36px] px-3 rounded-xl border text-xs font-bold transition ${
                          garmentSlot === slot
                            ? 'border-pink-300 bg-pink-400/22 text-white'
                            : 'border-sky-300/20 bg-[#08132e]/80 text-slate-300'
                        }`}
                      >
                        {GARMENT_SLOT_META[slot].shortLabel}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {GARMENT_CATALOG.filter((g) => g.slot === garmentSlot).map((g) => {
                    const unlocked = unlockedGarmentSet.has(g.id);
                    const active = profile.avatar[g.slot] === g.id;
                    const canAfford = profile.stars >= g.cost;
                    return (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => handlePickGarment(g)}
                        className={`rounded-2xl border p-3 text-left flex items-center gap-3 transition active:scale-[0.98] ${
                          active
                            ? 'border-pink-300 bg-pink-400/18'
                            : unlocked
                              ? 'border-emerald-300/40 bg-[#0a1a3d]/80'
                              : 'border-slate-700 bg-[#071026]/80 hover:border-cyan-300/45'
                        }`}
                      >
                        <div className="w-16 h-16 rounded-xl bg-slate-950/60 border border-white/10 flex items-center justify-center shrink-0">
                          <AvatarSVG avatar={{ ...profile.avatar, [g.slot]: g.id, pet: 'none' }} size={56} />
                        </div>
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="font-display text-sm font-bold text-white leading-tight">
                            {g.label}
                          </div>
                          <div className="text-[11px] text-slate-300">{g.desc}</div>
                          {active ? (
                            <span className="text-xs font-bold text-pink-200 inline-flex items-center gap-1">
                              <Check className="w-3.5 h-3.5" /> Puesta (toca para quitar)
                            </span>
                          ) : unlocked ? (
                            <span className="text-xs font-semibold text-emerald-300">Desbloqueada</span>
                          ) : (
                            <span
                              className={`text-xs font-bold inline-flex items-center gap-1 tabular-nums ${
                                canAfford ? 'text-emerald-300' : 'text-amber-300'
                              }`}
                            >
                              <Lock className="w-3 h-3" /> {g.cost} estrellas
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : tab === 'avatar' ? (
            <>
              {/* 1. Skins y personajes (3x3 Grid) */}
              <div className="holo-panel rounded-3xl p-4 sm:p-5">
                <h2 className="font-display text-base font-bold text-white mb-3.5">
                  1. Skins y personajes
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {AVATAR_CATALOG.shapes.map((it) => {
                    const unlocked = it.cost === 0 || profile.unlockedShapes.includes(it.id);
                    const active = profile.avatar.shape === it.id;
                    return (
                      <button
                        key={it.id}
                        type="button"
                        onClick={() => pickAvatarPart('shape', it.id, it.cost, 'unlockedShapes')}
                        className={`p-3 rounded-2xl border text-left transition flex items-center gap-3 active:scale-[0.98] ${
                          active
                            ? 'border-cyan-300 bg-cyan-400/18 text-white shadow-[0_0_24px_rgba(34,211,238,0.22)]'
                            : 'border-sky-300/18 bg-[#091532]/72 text-slate-200 hover:border-cyan-300/45 hover:bg-[#102048]/85'
                        }`}
                      >
                        <div className="shrink-0 w-16 h-16 rounded-2xl bg-slate-950/55 border border-sky-300/15 flex items-center justify-center">
                          <AvatarSVG
                            avatar={{ ...profile.avatar, shape: it.id, pet: 'none' }}
                            size={60}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="font-display text-sm font-bold text-white truncate">
                            {it.label}
                          </div>
                          {active ? (
                            <span className="mt-0.5 text-xs font-semibold text-cyan-200 inline-flex items-center gap-1">
                              <Check className="w-3.5 h-3.5" /> Equipada
                            </span>
                          ) : !unlocked ? (
                            <span className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-amber-300 tabular-nums">
                              <Lock className="w-3 h-3" /> {it.cost}
                            </span>
                          ) : (
                            <span className="mt-0.5 block text-[11px] text-slate-300 truncate">
                              {it.desc || 'Lista'}
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Color del traje (3D Glowing Spheres) */}
              <div className="holo-panel rounded-3xl p-4 sm:p-5">
                <h2 className="font-display text-base font-bold text-white mb-3.5">
                  2. Color del traje
                </h2>
                <div className="flex flex-wrap gap-2.5">
                  {AVATAR_CATALOG.colors.map((it) => {
                    const active = profile.avatar.color === it.id;
                    return (
                      <button
                        key={it.id}
                        type="button"
                        onClick={() => pickAvatarPart('color', it.id, 0)}
                        className={`min-h-[46px] pl-2 pr-4 rounded-full border text-sm font-semibold inline-flex items-center gap-2.5 transition ${
                          active
                            ? 'border-cyan-300 bg-cyan-400/20 text-white shadow-[0_0_18px_rgba(34,211,238,0.28)]'
                            : 'border-sky-300/20 bg-[#091532]/75 text-slate-200 hover:border-sky-200/50'
                        }`}
                      >
                        <span
                          className="w-7 h-7 rounded-full shrink-0 border border-white/40"
                          style={{
                            background: `radial-gradient(circle at 32% 28%, #ffffff 0%, ${it.id} 46%, #0f172a 100%)`,
                            boxShadow: active ? `0 0 12px ${it.id}` : undefined,
                          }}
                        />
                        {it.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Visor */}
              <div className="holo-panel rounded-3xl p-4 sm:p-5">
                <h2 className="font-display text-base font-bold text-white mb-3">3. Visor</h2>
                <div className="flex flex-wrap gap-2">
                  {AVATAR_CATALOG.visors.map((it) => {
                    const active = profile.avatar.visor === it.id;
                    return (
                      <button
                        key={it.id}
                        type="button"
                        onClick={() => pickAvatarPart('visor', it.id, 0)}
                        className={`min-h-[44px] px-4 rounded-xl border text-sm font-semibold transition ${
                          active
                            ? 'border-cyan-300 bg-cyan-400/22 text-white'
                            : 'border-sky-300/20 bg-[#091532]/75 text-slate-200 hover:border-cyan-300/50'
                        }`}
                      >
                        {it.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 4. Accesorios */}
              <div className="holo-panel rounded-3xl p-4 sm:p-5">
                <h2 className="font-display text-base font-bold text-white mb-3">4. Accesorios</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {AVATAR_CATALOG.accs.map((it) => {
                    const unlocked = it.cost === 0 || profile.unlockedAcc.includes(it.id);
                    const active = profile.avatar.acc === it.id;
                    return (
                      <button
                        key={it.id}
                        type="button"
                        onClick={() => pickAvatarPart('acc', it.id, it.cost, 'unlockedAcc')}
                        className={`min-h-[50px] px-3.5 py-2 rounded-xl border text-left transition flex items-center justify-between gap-2 ${
                          active
                            ? 'border-emerald-300 bg-emerald-400/18 text-white'
                            : 'border-sky-300/20 bg-[#091532]/75 text-slate-200 hover:border-sky-200/45'
                        }`}
                      >
                        <span className="text-sm font-semibold truncate">{it.label}</span>
                        {active ? (
                          <Check className="w-4 h-4 text-emerald-300 shrink-0" />
                        ) : !unlocked ? (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300 tabular-nums shrink-0">
                            <Lock className="w-3 h-3" /> {it.cost}
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 5. Mascota flotante */}
              <div className="holo-panel rounded-3xl p-4 sm:p-5">
                <h2 className="font-display text-base font-bold text-white mb-3">5. Mascota flotante</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {AVATAR_CATALOG.pets.map((it) => {
                    const unlocked = it.cost === 0 || profile.unlockedPets.includes(it.id);
                    const active = profile.avatar.pet === it.id;
                    return (
                      <button
                        key={it.id}
                        type="button"
                        onClick={() => pickAvatarPart('pet', it.id, it.cost, 'unlockedPets')}
                        className={`min-h-[50px] px-3.5 py-2 rounded-xl border text-left transition flex items-center justify-between gap-2 ${
                          active
                            ? 'border-emerald-300 bg-emerald-400/18 text-white'
                            : 'border-sky-300/20 bg-[#091532]/75 text-slate-200 hover:border-sky-200/45'
                        }`}
                      >
                        <span className="text-sm font-semibold truncate">{it.label}</span>
                        {active ? (
                          <Check className="w-4 h-4 text-emerald-300 shrink-0" />
                        ) : !unlocked ? (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300 tabular-nums shrink-0">
                            <Lock className="w-3 h-3" /> {it.cost}
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 6. Estela de color */}
              <div className="holo-panel rounded-3xl p-4 sm:p-5">
                <h2 className="font-display text-base font-bold text-white mb-3">6. Estela de color</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {AVATAR_CATALOG.trails.map((it) => {
                    const unlocked = it.cost === 0 || profile.unlockedTrails.includes(it.id);
                    const active = (profile.avatar.trail || 'none') === it.id;
                    const colors = getTrailColors(it.id);
                    return (
                      <button
                        key={it.id}
                        type="button"
                        onClick={() => pickAvatarPart('trail', it.id, it.cost, 'unlockedTrails')}
                        className={`min-h-[50px] px-3.5 py-2 rounded-xl border text-left transition flex items-center justify-between gap-2 ${
                          active
                            ? 'border-emerald-300 bg-emerald-400/18 text-white'
                            : 'border-sky-300/20 bg-[#091532]/75 text-slate-200 hover:border-sky-200/45'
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
                          <span className="text-sm font-semibold truncate">{it.label}</span>
                        </div>
                        {active ? (
                          <Check className="w-4 h-4 text-emerald-300 shrink-0" />
                        ) : !unlocked ? (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300 tabular-nums shrink-0">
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
              <div className="holo-panel rounded-3xl p-4 sm:p-5">
                <h2 className="font-display text-base font-bold text-white mb-3">1. Color del casco</h2>
                <div className="flex flex-wrap gap-2.5">
                  {SHIP_CATALOG.hullColors.map((it) => {
                    const active = profile.ship.hullColor === it.id;
                    return (
                      <button
                        key={it.id}
                        type="button"
                        onClick={() => pickShipPart('hullColor', it.id, 0)}
                        className={`min-h-[46px] pl-2 pr-4 rounded-full border text-sm font-semibold inline-flex items-center gap-2.5 transition ${
                          active
                            ? 'border-cyan-300 bg-cyan-400/20 text-white'
                            : 'border-sky-300/20 bg-[#091532]/75 text-slate-200 hover:border-sky-200/50'
                        }`}
                      >
                        <span
                          className="w-7 h-7 rounded-full border border-white/40"
                          style={{
                            background: `radial-gradient(circle at 32% 28%, #ffffff 0%, ${it.id} 46%, #0f172a 100%)`,
                          }}
                        />
                        {it.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="holo-panel rounded-3xl p-4 sm:p-5">
                <h2 className="font-display text-base font-bold text-white mb-3">2. Alas</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {SHIP_CATALOG.wings.map((it) => {
                    const unlocked = profile.unlockedWings.includes(it.id);
                    const active = profile.ship.wingStyle === it.id;
                    return (
                      <button
                        key={it.id}
                        type="button"
                        onClick={() => pickShipPart('wingStyle', it.id, it.cost, 'unlockedWings')}
                        className={`min-h-[76px] p-3.5 rounded-2xl border text-left transition flex flex-col justify-between ${
                          active
                            ? 'border-emerald-300 bg-emerald-400/18 text-white'
                            : 'border-sky-300/20 bg-[#091532]/75 text-slate-200 hover:border-sky-200/45'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold">{it.label}</span>
                          {active ? (
                            <Check className="w-4 h-4 text-emerald-300 shrink-0" />
                          ) : !unlocked ? (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300 tabular-nums">
                              <Lock className="w-3 h-3" /> {it.cost}
                            </span>
                          ) : null}
                        </div>
                        <span className="text-xs text-slate-300 mt-1">{it.desc}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="holo-panel rounded-3xl p-4 sm:p-5">
                <h2 className="font-display text-base font-bold text-white mb-3">3. Motores</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {SHIP_CATALOG.engines.map((it) => {
                    const unlocked = profile.unlockedEngines.includes(it.id);
                    const active = profile.ship.engineLevel === it.id;
                    return (
                      <button
                        key={it.id}
                        type="button"
                        onClick={() => pickShipPart('engineLevel', it.id, it.cost, 'unlockedEngines')}
                        className={`min-h-[76px] p-3.5 rounded-2xl border text-left transition flex flex-col justify-between ${
                          active
                            ? 'border-emerald-300 bg-emerald-400/18 text-white'
                            : 'border-sky-300/20 bg-[#091532]/75 text-slate-200 hover:border-sky-200/45'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold">{it.label}</span>
                          {active ? (
                            <Check className="w-4 h-4 text-emerald-300 shrink-0" />
                          ) : !unlocked ? (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300 tabular-nums">
                              <Lock className="w-3 h-3" /> {it.cost}
                            </span>
                          ) : null}
                        </div>
                        <span className="text-xs text-slate-300 mt-1">{it.desc}</span>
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
