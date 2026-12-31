import React, { useState } from 'react';
import {
  Bell,
  BookMarked,
  BookOpen,
  Clock,
  Compass,
  Drum,
  Egg,
  Film,
  Gamepad2,
  Heart,
  Lightbulb,
  Lock,
  Music,
  Palette,
  Piano,
  QrCode,
  Rocket,
  Sigma,
  Sparkles,
  Sun,
  Users,
} from 'lucide-react';
import {
  AppScreen,
  EMOTION_DEFS,
  GalaxyType,
  PLANET_CATALOG,
  Profile,
  SessionMode,
} from '../types';
import {
  AvatarSVG,
  HoloPedestal,
  ShipSVG,
  StationMedallionSVG,
} from '../components/VectorArt';
import { CosmicPetSVG, getPetStage } from '../components/CosmicPetWidget';
import { CompanionGuide, CompanionMood } from '../components/CompanionGuide';
import { formatMmSs, getRank, todayKey } from '../lib/storage';
import { sfxTap } from '../lib/audio';
import { speakText } from '../lib/speech';
import { estrellitaAvatarTap } from '../lib/dialogues';
import { BIBLE_STORIES } from '../lib/bibleContent';
import { VISUAL_ASSETS } from '../lib/visualAssets';

interface HubScreenProps {
  profile: Profile;
  sessionMode: SessionMode;
  dailyLimitReached: boolean;
  remainingMinutes: number | null;
  arcadeUnlocked: boolean;
  arcadeDailyDone: number;
  arcadeDailyGoal: number;
  arcadeSecondsRemaining: number;
  onOpenGalaxy: (type: GalaxyType) => void;
  onOpenScreen: (screen: AppScreen) => void;
  onOpenHangar: () => void;
  onOpenArcade: () => void;
  onOpenConstellations: () => void;
}

export const HubScreen: React.FC<HubScreenProps> = ({
  profile,
  sessionMode,
  dailyLimitReached,
  remainingMinutes,
  arcadeUnlocked,
  arcadeDailyDone,
  arcadeDailyGoal,
  arcadeSecondsRemaining,
  onOpenGalaxy,
  onOpenScreen,
  onOpenHangar,
  onOpenArcade,
  onOpenConstellations,
}) => {
  const [anim, setAnim] = useState<'none' | 'jump' | 'wave' | 'spin'>('none');
  const [guideMood, setGuideMood] = useState<CompanionMood>('welcome');
  const [burstKey, setBurstKey] = useState(0);
  const [bubble, setBubble] = useState(
    `¡Hola ${profile.name}! ¿A qué mundo vamos hoy?`
  );

  const rank = getRank(profile.stars);
  const progressPct = rank.nextStars
    ? Math.min(100, Math.round(((profile.stars - rank.minStars) / (rank.nextStars - rank.minStars)) * 100))
    : 100;

  const todayEmotionDef =
    profile.dailyEmotion?.date === todayKey()
      ? EMOTION_DEFS.find((e) => e.id === profile.dailyEmotion?.emotion)
      : undefined;

  const petInfo = getPetStage(profile);

  const tapAvatar = () => {
    const anims: Array<'jump' | 'wave' | 'spin'> = ['jump', 'wave', 'spin'];
    const a = anims[Math.floor(Math.random() * anims.length)];
    const m = estrellitaAvatarTap(profile.name);
    sfxTap();
    setAnim(a);
    setGuideMood('celebrate');
    setBurstKey((k) => k + 1);
    setBubble(m);
    speakText(m);
    setTimeout(() => setAnim('none'), 650);
  };

  // Real progress percentages for each of the 4 stations
  const bibleDone = Object.values(profile.bibleProgress || {}).filter((lv) => lv > 0).length;
  const faithPct = Math.round(
    (bibleDone / Math.max(1, BIBLE_STORIES.length)) * 100
  );

  const musicList = PLANET_CATALOG.music;
  const musicPct = Math.round(
    musicList.reduce((acc, pl) => acc + (profile.planetProgress[pl.id] || 0), 0) /
      Math.max(1, musicList.length)
  );

  const curiousList = [...PLANET_CATALOG.math, ...PLANET_CATALOG.reading, ...PLANET_CATALOG.time];
  const curiousPct = Math.round(
    curiousList.reduce((acc, pl) => acc + (profile.planetProgress[pl.id] || 0), 0) /
      Math.max(1, curiousList.length)
  );

  const adventureIds = ['soc_share', 'soc_listen', 'soc_help', 'soc_repair', 'eth_honesty', 'eth_justice'];
  const adventurePct = Math.round(
    adventureIds.reduce((acc, id) => acc + (profile.planetProgress[id] || 0), 0) /
      Math.max(1, adventureIds.length)
  );

  return (
    <main className="relative z-10 mx-auto max-w-6xl px-3 sm:px-4 pt-4 pb-24">
      {dailyLimitReached && (
        <div className="mb-4 rounded-2xl border border-amber-400/45 bg-amber-500/15 backdrop-blur-md px-4 py-3 text-sm text-amber-100 text-center font-medium">
          ¡Buen viaje hoy, {profile.name}! Hora de descansar.
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
        {/* ==================== LEFT COLUMN: MI BASE ESPACIAL ==================== */}
        <section className="lg:col-span-4 holo-panel holo-brackets rounded-3xl p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div className="flex flex-col items-center text-center">
            <div className="w-full flex items-center justify-between gap-2 mb-1">
              <h1 className="font-display text-lg font-bold text-white tracking-tight">
                Mi Base Espacial
              </h1>
              {remainingMinutes !== null ? (
                <span className="text-[11px] font-medium text-cyan-200 tabular-nums">
                  {remainingMinutes} min hoy
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    sfxTap();
                    onOpenConstellations();
                  }}
                  className="text-[11px] font-semibold text-cyan-200 hover:text-white inline-flex items-center gap-1"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Mapa
                </button>
              )}
            </div>

            {/* Floating Avatar above glowing holographic pedestal */}
            <button
              type="button"
              onClick={tapAvatar}
              aria-label="Saludar a tu avatar"
              className="relative group flex flex-col items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-full active:scale-95 transition-transform pt-1"
            >
              <div
                className={`relative z-10 -mb-6 ${
                  anim === 'jump'
                    ? 'anim-jump'
                    : anim === 'wave'
                    ? 'anim-wave'
                    : anim === 'spin'
                    ? 'anim-spin'
                    : 'anim-float'
                }`}
              >
                <AvatarSVG
                  avatar={profile.avatar}
                  size={134}
                  mood={anim !== 'none' ? 'happy' : 'normal'}
                />
              </div>
              <HoloPedestal color={profile.avatar.color || '#22d3ee'} size={156} />
            </button>

            {/* Evolving Cosmic Pet Pill -> Pet Sanctuary */}
            <button
              type="button"
              onClick={() => {
                sfxTap();
                onOpenScreen('pet_sanctuary');
              }}
              className="mt-1 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-300/35 bg-[#091532]/85 hover:border-cyan-300/70 transition"
            >
              <CosmicPetSVG stage={petInfo.stage} size={24} petSkin={profile.cosmicPet?.equippedPetSkin} />
              <span className="text-xs font-bold text-white">{petInfo.label}</span>
              <span className="w-12 h-1.5 rounded-full bg-slate-900 overflow-hidden">
                <span
                  className="block h-full rounded-full"
                  style={{
                    width: `${Math.max(15, petInfo.progress)}%`,
                    background: 'linear-gradient(90deg, #38bdf8, #a78bfa, #facc15)',
                  }}
                />
              </span>
            </button>

            {/* Integrated Estrellita Greeting Card */}
            <div className="w-full text-left mt-3">
              <CompanionGuide
                mood={guideMood}
                message={bubble}
                size={50}
                compact
                burstKey={burstKey}
                onTap={tapAvatar}
              />
            </div>

            {/* Emotion & Synergy Pills */}
            <div className="w-full mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  sfxTap();
                  onOpenScreen('emotions');
                }}
                className="min-h-[40px] px-2.5 rounded-xl border border-amber-300/30 bg-[#08132d]/80 hover:border-amber-300/65 flex items-center justify-center gap-1.5 text-xs font-semibold text-white transition"
              >
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: todayEmotionDef?.color || '#facc15' }}
                />
                <span className="truncate">
                  {todayEmotionDef ? todayEmotionDef.label : 'Alegría'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  sfxTap();
                  onOpenScreen('ethics');
                }}
                className="min-h-[40px] px-2.5 rounded-xl border border-rose-300/30 bg-rose-500/10 hover:border-rose-300/65 flex items-center justify-center gap-1.5 text-xs font-semibold text-rose-100 tabular-nums transition"
              >
                <Heart className="w-3.5 h-3.5 fill-rose-300 text-rose-300 shrink-0" />
                <span className="truncate">{profile.synergyPoints || 0} Sinergia</span>
              </button>
            </div>
          </div>

          {/* Rank Progress Bar + Ship & Quick Access Grid */}
          <div className="space-y-3 pt-3 border-t border-sky-300/15">
            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-semibold text-slate-200">
                  Rango: <span style={{ color: rank.color }}>{rank.title}</span>
                </span>
                <span className="text-slate-300 tabular-nums font-medium">
                  {rank.nextStars ? `${profile.stars} / ${rank.nextStars} estrellas` : 'Máximo'}
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-slate-950/90 overflow-hidden border border-sky-300/15">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${Math.max(8, progressPct)}%`,
                    background: 'linear-gradient(90deg, #22d3ee, #34d399, #facc15)',
                  }}
                />
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="shrink-0 -ml-1">
                <ShipSVG ship={profile.ship} size={82} />
              </div>
              <div className="flex-1 grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    sfxTap();
                    onOpenHangar();
                  }}
                  className="holo-card-btn min-h-[40px] px-2 rounded-xl text-xs font-semibold text-white inline-flex items-center justify-center gap-1.5"
                >
                  <Rocket className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                  Hangar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    sfxTap();
                    onOpenArcade();
                  }}
                  className={`min-h-[40px] px-2 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition ${
                    arcadeUnlocked && arcadeSecondsRemaining > 0
                      ? 'holo-card-btn text-emerald-100 border border-emerald-300/45'
                      : 'holo-card-btn text-amber-100 border border-amber-300/35'
                  }`}
                >
                  {arcadeUnlocked && arcadeSecondsRemaining > 0 ? (
                    <>
                      <Gamepad2 className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                      <span className="tabular-nums truncate">
                        {formatMmSs(arcadeSecondsRemaining)}
                      </span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                      <span className="tabular-nums truncate">
                        {arcadeSecondsRemaining <= 0 && arcadeUnlocked
                          ? 'Descanso'
                          : `${arcadeDailyDone}/${arcadeDailyGoal}`}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              <button
                type="button"
                onClick={() => {
                  sfxTap();
                  onOpenScreen('drawing');
                }}
                className="holo-card-btn min-h-[42px] px-1.5 rounded-xl text-[11px] font-semibold text-pink-100 inline-flex items-center justify-center gap-1"
              >
                <Palette className="w-3.5 h-3.5 text-pink-300 shrink-0" />
                Dibujar
              </button>
              <button
                type="button"
                onClick={() => {
                  sfxTap();
                  onOpenScreen('stories');
                }}
                className="holo-card-btn min-h-[42px] px-1.5 rounded-xl text-[11px] font-semibold text-amber-100 inline-flex items-center justify-center gap-1"
              >
                <Film className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                Cuentos
              </button>
              <button
                type="button"
                onClick={() => {
                  sfxTap();
                  onOpenScreen('duo');
                }}
                className="holo-card-btn min-h-[42px] px-1.5 rounded-xl text-[11px] font-semibold text-cyan-100 inline-flex items-center justify-center gap-1"
              >
                <Users className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                En Equipo
              </button>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => {
                  sfxTap();
                  onOpenScreen('church_qr');
                }}
                className="min-h-[44px] px-2.5 rounded-xl border border-amber-300/45 bg-amber-500/15 hover:bg-amber-500/25 text-[11px] font-bold text-amber-100 inline-flex items-center justify-center gap-1.5 transition active:scale-[0.98]"
              >
                <QrCode className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span className="truncate">
                  Iglesia QR ({profile.churchAttendanceHistory?.length || 0} · {profile.churchWeeklyStreak || 0}s)
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  sfxTap();
                  onOpenScreen('bitacora');
                }}
                className="min-h-[44px] px-2.5 rounded-xl border border-cyan-300/40 bg-cyan-500/14 hover:bg-cyan-500/24 text-[11px] font-bold text-cyan-100 inline-flex items-center justify-center gap-1.5 transition active:scale-[0.98]"
              >
                <BookMarked className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                <span className="truncate">Bitácora</span>
              </button>
            </div>
          </div>
        </section>

        {/* ==================== RIGHT AREA: 4 HOLOGRAPHIC STATIONS (2x2) ==================== */}
        <section className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {/* 01 · FE Y CORAZÓN — Palabra Viva */}
          <article
            className={`holo-panel-gold holo-brackets-gold rounded-3xl p-4 sm:p-5 flex flex-col justify-between gap-3 transition ${
              sessionMode === 'sunday' ? 'ring-2 ring-amber-300/80' : ''
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="text-[11px] font-bold tracking-wider text-amber-200 uppercase">
                01 · Fe y Corazón
              </div>
              {sessionMode === 'sunday' && (
                <span className="text-[10px] font-semibold text-amber-200">
                  Escuelita activa
                </span>
              )}
            </div>

            <div className="grid grid-cols-12 gap-3 items-center flex-1">
              <div className="col-span-5 flex items-center justify-center">
                <div className="w-[116px] h-[116px] rounded-full overflow-hidden border border-amber-300/45 shadow-[0_0_24px_rgba(250,204,21,0.3)] bg-[#060d21]">
                  <img
                    src={VISUAL_ASSETS.stationFaith}
                    alt="Palabra Viva"
                    className="w-full h-full object-cover scale-[1.08]"
                  />
                </div>
              </div>
              <div className="col-span-7 flex flex-col gap-2">
                <div>
                  <h2 className="font-display text-xl font-bold text-white leading-tight">
                    Palabra Viva
                  </h2>
                  <p className="text-xs text-amber-100/80 mt-0.5">
                    Historias, canciones y oración
                  </p>
                  <div className="mt-2">
                    <div className="flex items-center justify-between text-[11px] text-amber-200/90 tabular-nums mb-1">
                      <span>{faithPct}% completado</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-950/80 overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${Math.max(faithPct > 0 ? 8 : 0, faithPct)}%`,
                          background: 'linear-gradient(90deg, #fbbf24, #fef08a)',
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5 mt-1">
                  <button
                    type="button"
                    onClick={() => {
                      sfxTap();
                      onOpenScreen('bible');
                    }}
                    className="w-full min-h-[40px] px-3 rounded-xl border border-amber-300/35 bg-amber-500/12 hover:bg-amber-500/22 text-left text-xs font-semibold text-amber-50 inline-flex items-center gap-2 transition active:scale-[0.98]"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    <span className="truncate">Historias Ilustradas</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      sfxTap();
                      onOpenScreen('peace');
                    }}
                    className="w-full min-h-[40px] px-3 rounded-xl border border-amber-300/35 bg-amber-500/12 hover:bg-amber-500/22 text-left text-xs font-semibold text-amber-50 inline-flex items-center gap-2 transition active:scale-[0.98]"
                  >
                    <Sun className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    <span className="truncate">Versículos Cantados</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      sfxTap();
                      onOpenScreen('peace');
                    }}
                    className="w-full min-h-[40px] px-3 rounded-xl border border-amber-300/35 bg-amber-500/12 hover:bg-amber-500/22 text-left text-xs font-semibold text-amber-50 inline-flex items-center gap-2 transition active:scale-[0.98]"
                  >
                    <Heart className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    <span className="truncate">Hablar con Dios</span>
                  </button>
                </div>
              </div>
            </div>
          </article>

          {/* 02 · ESTUDIO SONORO — Música y Ritmo */}
          <article
            className={`holo-panel-music holo-brackets rounded-3xl p-4 sm:p-5 flex flex-col justify-between gap-3 transition ${
              sessionMode === 'music' ? 'ring-2 ring-cyan-300/85' : ''
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="text-[11px] font-bold tracking-wider text-cyan-200 uppercase">
                02 · Estudio Sonoro
              </div>
              {sessionMode === 'music' && (
                <span className="text-[10px] font-semibold text-fuchsia-200">
                  Acceso libre
                </span>
              )}
            </div>

            <div className="grid grid-cols-12 gap-3 items-center flex-1">
              <div className="col-span-5 flex flex-col items-center gap-2">
                <div className="w-[112px] h-[112px] rounded-full overflow-hidden border border-cyan-300/45 shadow-[0_0_24px_rgba(34,211,238,0.3)] bg-[#060d21]">
                  <img
                    src={VISUAL_ASSETS.stationMusic}
                    alt="Estudio Sonoro"
                    className="w-full h-full object-cover scale-[1.08]"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    sfxTap();
                    onOpenGalaxy('music');
                  }}
                  className="w-full min-h-[38px] px-2.5 rounded-xl border border-cyan-300/35 bg-cyan-500/12 hover:bg-cyan-500/22 text-[11px] font-semibold text-cyan-50 inline-flex items-center justify-center gap-1.5 transition"
                >
                  <Piano className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                  <span className="truncate">Estudio Musical</span>
                </button>
              </div>
              <div className="col-span-7 flex flex-col gap-2">
                <div>
                  <h2 className="font-display text-xl font-bold text-white leading-tight">
                    Música y Ritmo
                  </h2>
                  <p className="text-xs text-cyan-100/80 mt-0.5">
                    Notas, instrumentos y creación
                  </p>
                  <div className="mt-2">
                    <div className="flex items-center justify-between text-[11px] text-cyan-200/90 tabular-nums mb-1">
                      <span>{musicPct}% completado</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-950/80 overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${Math.max(musicPct > 0 ? 8 : 0, musicPct)}%`,
                          background: 'linear-gradient(90deg, #22d3ee, #f472b6)',
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5 mt-1">
                  <button
                    type="button"
                    onClick={() => {
                      sfxTap();
                      onOpenGalaxy('music');
                    }}
                    className="w-full min-h-[40px] px-3 rounded-xl border border-cyan-300/35 bg-cyan-500/12 hover:bg-cyan-500/22 text-left text-xs font-semibold text-cyan-50 inline-flex items-center gap-2 transition active:scale-[0.98]"
                  >
                    <Bell className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    <span className="truncate">7 Campanitas (DO–SI)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      sfxTap();
                      onOpenScreen('music_tiles');
                    }}
                    className="w-full min-h-[40px] px-3 rounded-xl border border-fuchsia-300/35 bg-fuchsia-500/12 hover:bg-fuchsia-500/22 text-left text-xs font-semibold text-fuchsia-50 inline-flex items-center gap-2 transition active:scale-[0.98]"
                  >
                    <Drum className="w-3.5 h-3.5 text-fuchsia-300 shrink-0" />
                    <span className="truncate">Pulso y Ritmo</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      sfxTap();
                      onOpenGalaxy('music');
                    }}
                    className="w-full min-h-[40px] px-3 rounded-xl border border-cyan-300/35 bg-cyan-500/12 hover:bg-cyan-500/22 text-left text-xs font-semibold text-cyan-50 inline-flex items-center gap-2 transition active:scale-[0.98]"
                  >
                    <Music className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                    <span className="truncate">Instrumentos</span>
                  </button>
                </div>
              </div>
            </div>
          </article>

          {/* 03 · DESCUBRE Y CREA — Mente Curiosa */}
          <article className="holo-panel-emerald holo-brackets-emerald rounded-3xl p-4 sm:p-5 flex flex-col justify-between gap-3">
            <div className="text-[11px] font-bold tracking-wider text-emerald-200 uppercase">
              03 · Descubre y Crea
            </div>

            <div className="grid grid-cols-12 gap-3 items-center flex-1">
              <div className="col-span-5 flex flex-col items-center gap-2">
                <div className="w-[112px] h-[112px] rounded-full overflow-hidden border border-emerald-300/45 shadow-[0_0_24px_rgba(52,211,153,0.3)] bg-[#060d21]">
                  <img
                    src={VISUAL_ASSETS.scienceCosmos}
                    alt="Sistema Solar y Ciencia"
                    className="w-full h-full object-cover object-left scale-[1.2]"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    sfxTap();
                    onOpenScreen('ideacanvas');
                  }}
                  className="w-full min-h-[38px] px-2 rounded-xl border border-emerald-300/35 bg-emerald-500/12 hover:bg-emerald-500/22 text-[11px] font-semibold text-emerald-50 inline-flex items-center justify-center gap-1 transition"
                >
                  <Lightbulb className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  <span className="truncate">Laboratorio de Ideas</span>
                </button>
              </div>
              <div className="col-span-7 flex flex-col gap-2">
                <div>
                  <h2 className="font-display text-xl font-bold text-white leading-tight">
                    Mente Curiosa
                  </h2>
                  <p className="text-xs text-emerald-100/80 mt-0.5">
                    Números, voz e ideas
                  </p>
                  <div className="mt-2">
                    <div className="flex items-center justify-between text-[11px] text-emerald-200/90 tabular-nums mb-1">
                      <span>{curiousPct}% completado</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-950/80 overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${Math.max(curiousPct > 0 ? 8 : 0, curiousPct)}%`,
                          background: 'linear-gradient(90deg, #34d399, #22d3ee)',
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5 mt-1">
                  <button
                    type="button"
                    onClick={() => {
                      sfxTap();
                      onOpenGalaxy('math');
                    }}
                    className="w-full min-h-[40px] px-3 rounded-xl border border-emerald-300/35 bg-emerald-500/12 hover:bg-emerald-500/22 text-left text-xs font-semibold text-emerald-50 inline-flex items-center gap-2 transition active:scale-[0.98]"
                  >
                    <Sigma className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                    <span className="truncate">Matemáticas Visuales</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      sfxTap();
                      onOpenGalaxy('reading');
                    }}
                    className="w-full min-h-[40px] px-3 rounded-xl border border-emerald-300/35 bg-emerald-500/12 hover:bg-emerald-500/22 text-left text-xs font-semibold text-emerald-50 inline-flex items-center gap-2 transition active:scale-[0.98]"
                  >
                    <Compass className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                    <span className="truncate">Lectura y Voz</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      sfxTap();
                      onOpenGalaxy('time');
                    }}
                    className="w-full min-h-[40px] px-3 rounded-xl border border-emerald-300/35 bg-emerald-500/12 hover:bg-emerald-500/22 text-left text-xs font-semibold text-emerald-50 inline-flex items-center gap-2 transition active:scale-[0.98]"
                  >
                    <Clock className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                    <span className="truncate">Ayer, Hoy y Mañana</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      sfxTap();
                      onOpenScreen('science');
                    }}
                    className="w-full min-h-[40px] px-3 rounded-xl border border-cyan-300/45 bg-cyan-500/18 hover:bg-cyan-500/28 text-left text-xs font-semibold text-cyan-50 inline-flex items-center gap-2 transition active:scale-[0.98]"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    <span className="truncate">Datos del Universo</span>
                  </button>
                </div>
              </div>
            </div>
          </article>

          {/* 04 · AVENTURA Y EQUIPO — Juego y Nave */}
          <article className="holo-panel-violet holo-brackets-violet rounded-3xl p-4 sm:p-5 flex flex-col justify-between gap-3">
            <div className="text-[11px] font-bold tracking-wider text-violet-200 uppercase">
              04 · Aventura y Equipo
            </div>

            <div className="grid grid-cols-12 gap-3 items-center flex-1">
              <div className="col-span-5 flex flex-col items-center gap-2">
                <StationMedallionSVG kind="adventure" size={116} />
                <button
                  type="button"
                  onClick={() => {
                    sfxTap();
                    onOpenHangar();
                  }}
                  className="w-full min-h-[38px] px-2 rounded-xl border border-violet-300/35 bg-violet-500/14 hover:bg-violet-500/24 text-[11px] font-semibold text-violet-50 inline-flex items-center justify-center gap-1 transition"
                >
                  <Rocket className="w-3.5 h-3.5 text-orange-300 shrink-0" />
                  <span className="truncate">Hangar de Naves</span>
                </button>
              </div>
              <div className="col-span-7 flex flex-col gap-2">
                <div>
                  <h2 className="font-display text-xl font-bold text-white leading-tight">
                    Juego y Nave
                  </h2>
                  <p className="text-xs text-violet-100/80 mt-0.5">
                    Retos, equipo y recompensas
                  </p>
                  <div className="mt-2">
                    <div className="flex items-center justify-between text-[11px] text-violet-200/90 tabular-nums mb-1">
                      <span>{adventurePct}% completado</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-950/80 overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${Math.max(adventurePct > 0 ? 8 : 0, adventurePct)}%`,
                          background: 'linear-gradient(90deg, #a78bfa, #fb923c)',
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5 mt-1">
                  <button
                    type="button"
                    onClick={() => {
                      sfxTap();
                      onOpenArcade();
                    }}
                    className={`w-full min-h-[40px] px-3 rounded-xl border text-left text-xs font-semibold inline-flex items-center justify-between gap-2 transition active:scale-[0.98] ${
                      arcadeUnlocked && arcadeSecondsRemaining > 0
                        ? 'border-emerald-300/45 bg-emerald-500/14 hover:bg-emerald-500/24 text-emerald-50'
                        : 'border-amber-300/35 bg-amber-500/12 hover:bg-amber-500/20 text-amber-50'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2 min-w-0">
                      {arcadeUnlocked && arcadeSecondsRemaining > 0 ? (
                        <Gamepad2 className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                      ) : (
                        <Lock className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                      )}
                      <span className="truncate">Zona Arcade</span>
                    </span>
                    <span className="text-[11px] font-mono tabular-nums shrink-0 opacity-90">
                      {arcadeUnlocked && arcadeSecondsRemaining > 0
                        ? `${formatMmSs(arcadeSecondsRemaining)}`
                        : arcadeSecondsRemaining <= 0 && arcadeUnlocked
                          ? '00:00'
                          : `${arcadeDailyDone}/${arcadeDailyGoal}`}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      sfxTap();
                      onOpenScreen('duo');
                    }}
                    className="w-full min-h-[40px] px-3 rounded-xl border border-violet-300/35 bg-violet-500/14 hover:bg-violet-500/24 text-left text-xs font-semibold text-violet-50 inline-flex items-center gap-2 transition active:scale-[0.98]"
                  >
                    <Users className="w-3.5 h-3.5 text-orange-300 shrink-0" />
                    <span className="truncate">Jugar en Equipo</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      sfxTap();
                      onOpenScreen('pet_sanctuary');
                    }}
                    className="w-full min-h-[40px] px-3 rounded-xl border border-violet-300/35 bg-violet-500/14 hover:bg-violet-500/24 text-left text-xs font-semibold text-violet-50 inline-flex items-center gap-2 transition active:scale-[0.98]"
                  >
                    <Egg className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    <span className="truncate">Mascota Cósmica</span>
                  </button>
                </div>
              </div>
            </div>
          </article>
        </section>
      </div>
    </main>
  );
};
