import React, { useState } from 'react';
import {
  ArrowRight,
  Bell,
  BookMarked,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Compass,
  Egg,
  Film,
  Gamepad2,
  Globe2,
  Heart,
  Layers,
  Lock,
  Music,
  Palette,
  QrCode,
  Rocket,
  Sigma,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import {
  AGE_STAGE_META,
  AgeStage,
  AppScreen,
  GalaxyType,
  PLANET_CATALOG,
  Profile,
  SessionMode,
} from '../types';
import { AvatarSVG, HoloPedestal, ShipSVG } from '../components/VectorArt';
import { CompanionGuide, CompanionMood } from '../components/CompanionGuide';
import { formatMmSs } from '../lib/storage';
import { sfxTap } from '../lib/audio';
import { speakText } from '../lib/speech';
import { estrellitaAvatarTap } from '../lib/dialogues';
import { BIBLE_STORIES } from '../lib/bibleContent';
import { VISUAL_ASSETS } from '../lib/visualAssets';
import { TEEN_ARCHIVE_TRACKS, WORLD_CHAPTERS } from '../lib/worldMapCatalog';
import { CadetDailyLog } from '../components/CadetDailyLog';
import { getCadetStatus } from '../lib/cadetAndMissions';

interface HubScreenProps {
  profile: Profile;
  sessionMode: SessionMode;
  dailyLimitReached: boolean;
  remainingMinutes: number | null;
  arcadeUnlocked: boolean;
  arcadeDailyDone: number;
  arcadeDailyGoal: number;
  arcadeSecondsRemaining: number;
  onUpdateProfile: (updater: (p: Profile) => Profile) => void;
  onNotify: (msg: string, tone?: 'ok' | 'warn') => void;
  onOpenGalaxy: (type: GalaxyType) => void;
  onOpenScreen: (screen: AppScreen) => void;
  onOpenHangar: () => void;
  onOpenConstellations: () => void;
  onOpenArcade: () => void;
}

export const HubScreen: React.FC<HubScreenProps> = ({
  profile,
  dailyLimitReached,
  remainingMinutes,
  arcadeUnlocked,
  arcadeDailyDone,
  arcadeDailyGoal,
  arcadeSecondsRemaining,
  onUpdateProfile,
  onNotify,
  onOpenGalaxy,
  onOpenScreen,
  onOpenHangar,
  onOpenConstellations,
  onOpenArcade,
}) => {
  const ageStage: AgeStage = profile.ageStage || 'primaria_baja';
  const cadet = getCadetStatus(profile);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [cadetOpen, setCadetOpen] = useState(false);
  const [guideMood, setGuideMood] = useState<CompanionMood>('welcome');
  const [guideMessage, setGuideMessage] = useState<string>(
    `¡Hola, ${profile.name}! Tus estrellas impulsan el viaje por cada planeta. ¿Dónde comenzamos hoy?`
  );
  const [burstKey, setBurstKey] = useState(0);

  const bibleCompleted = Object.values(profile.bibleProgress || {}).filter((v) => v > 0).length;
  const totalBible = BIBLE_STORIES.length;
  const unlockedWorldsCount = new Set(['genesis', ...(profile.unlockedWorlds || [])]).size;
  const masteredMath = PLANET_CATALOG.math.filter(
    (p) => (profile.planetProgress[p.id] || 0) >= 100
  ).length;

  const handleTapCompanion = () => {
    sfxTap();
    const msg = estrellitaAvatarTap(profile.name);
    setGuideMood('celebrate');
    setGuideMessage(msg);
    setBurstKey((k) => k + 1);
    speakText(msg);
  };

  /* ==================== 1. MODO BEBÉS (0–2) E INICIAL (3–5) ==================== */
  if (ageStage === 'bebes' || ageStage === 'inicial') {
    const cards: Array<{
      id: string;
      title: string;
      subtitle: string;
      voiceText: string;
      image: string;
      accent: string;
      borderClass: string;
      icon: React.ComponentType<{ className?: string }>;
      onClick: () => void;
    }> = [
      {
        id: 'bible',
        title: 'Palabra Viva',
        subtitle: ageStage === 'bebes' ? 'Historias y amor de Dios' : 'Cuentos bíblicos ilustrados',
        voiceText: `Vamos a Palabra Viva para escuchar una historia hermosa sobre el amor de Dios.`,
        image: VISUAL_ASSETS.stationFaith,
        accent: '#fde047',
        borderClass: 'border-amber-300/60',
        icon: BookOpen,
        onClick: () => onOpenScreen('bible'),
      },
      {
        id: 'music',
        title: 'Música',
        subtitle: 'Toca campanitas y escucha sonidos',
        voiceText: `Vamos a jugar con la música y las siete campanitas.`,
        image: VISUAL_ASSETS.stationMusic,
        accent: '#f0abfc',
        borderClass: 'border-fuchsia-300/60',
        icon: Music,
        onClick: () => onOpenScreen('music_tiles'),
      },
      {
        id: 'sensory',
        title: 'Juegos Sensoriales',
        subtitle: 'Explora colores, calma y dibujos',
        voiceText: `Vamos a los Juegos Sensoriales para explorar con calma y alegría.`,
        image: VISUAL_ASSETS.scienceCosmos,
        accent: '#6ee7b7',
        borderClass: 'border-emerald-300/60',
        icon: Sparkles,
        onClick: () => onOpenScreen(ageStage === 'bebes' ? 'calm' : 'drawing'),
      },
    ];

    return (
      <main className="relative z-10 mx-auto max-w-4xl px-4 pt-6 pb-24 flex flex-col items-center justify-center min-h-[calc(100dvh-132px)] space-y-6">
        <div className="text-center space-y-1">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
            ¡Toca para jugar, {profile.name}!
          </h1>
          <p className="text-sm sm:text-base text-cyan-100">
            Elige una tarjeta grande para escuchar y explorar.
          </p>
        </div>

        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-5">
          {cards.map((c) => {
            const Icon = c.icon;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  sfxTap();
                  speakText(c.voiceText);
                  c.onClick();
                }}
                className={`group relative min-h-[260px] sm:min-h-[300px] rounded-[2rem] border-2 ${c.borderClass} overflow-hidden text-left flex flex-col justify-end p-5 bg-[#081533]/85 shadow-2xl transition-transform active:scale-[0.97] hover:scale-[1.02]`}
              >
                <img
                  src={c.image}
                  alt={c.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-80 transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040a1a] via-[#040a1a]/55 to-transparent" />
                <div className="relative z-10 space-y-2">
                  <div
                    className="w-14 h-14 rounded-2xl bg-[#07122b]/85 border flex items-center justify-center"
                    style={{ borderColor: c.accent }}
                  >
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                    {c.title}
                  </h2>
                  <p className="text-sm text-slate-100 font-medium leading-snug">
                    {c.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => {
            sfxTap();
            speakText('Vamos al Planeta English World para aprender palabras en inglés.');
            onOpenScreen('english_world');
          }}
          className="min-h-[58px] px-6 rounded-full border-2 border-sky-300/60 bg-sky-500/20 hover:bg-sky-500/30 text-white font-display text-lg font-bold inline-flex items-center gap-2.5 transition active:scale-95"
        >
          <Globe2 className="w-6 h-6 text-sky-200" />
          English World · Inglés
        </button>
      </main>
    );
  }

  /* ==================== 2. MODO ADOLESCENTES (13+): CONSOLA TÁCTICA / ARCHIVO ESTELAR ==================== */
  if (ageStage === 'adolescentes') {
    const knowledgeCount = (profile.unlockedKnowledgeIds || []).length;
    const totalMissions = profile.missionsCompleted || 0;

    return (
      <main className="relative z-10 mx-auto max-w-6xl px-3 sm:px-4 pt-5 pb-24 space-y-5">
        {/* Restrained Tactical Header */}
        <section className="tactical-panel rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-300">
              Consola Táctica · {AGE_STAGE_META[ageStage].label} ({AGE_STAGE_META[ageStage].range})
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Archivo Estelar de {profile.name}
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Estudio bíblico contextual, apologética, pensamiento crítico y retos de ciencia y lógica sin distracciones.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 shrink-0 tabular-nums">
            <div className="rounded-xl border border-slate-700/80 bg-slate-900/75 px-3.5 py-2.5 text-center">
              <div className="text-[11px] text-slate-400">Estrellas</div>
              <div className="font-display text-xl font-bold text-amber-300">{profile.stars}</div>
            </div>
            <div className="rounded-xl border border-slate-700/80 bg-slate-900/75 px-3.5 py-2.5 text-center">
              <div className="text-[11px] text-slate-400">Misiones</div>
              <div className="font-display text-xl font-bold text-sky-300">{totalMissions}</div>
            </div>
            <div className="rounded-xl border border-slate-700/80 bg-slate-900/75 px-3.5 py-2.5 text-center">
              <div className="text-[11px] text-slate-400">Fichas</div>
              <div className="font-display text-xl font-bold text-emerald-300">{knowledgeCount}</div>
            </div>
          </div>
        </section>

        {/* Quick Tactical Actions */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            {
              title: 'Rutas de Mundos',
              desc: `${unlockedWorldsCount}/${WORLD_CHAPTERS.length} capítulos abiertos`,
              icon: Compass,
              onClick: onOpenConstellations,
            },
            {
              title: 'Estudio Bíblico',
              desc: `${bibleCompleted}/${totalBible} estudios leídos`,
              icon: BookOpen,
              onClick: () => onOpenScreen('bible'),
            },
            {
              title: 'Ciencia Real',
              desc: 'Física, cosmos y método',
              icon: Sparkles,
              onClick: () => onOpenScreen('science'),
            },
            {
              title: 'Razonamiento',
              desc: `${masteredMath}/${PLANET_CATALOG.math.length} módulos dominados`,
              icon: Sigma,
              onClick: () => onOpenGalaxy('math'),
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => {
                  sfxTap();
                  item.onClick();
                }}
                className="tactical-panel-interactive rounded-xl p-4 text-left space-y-1.5"
              >
                <Icon className="w-4 h-4 text-sky-300" />
                <div className="font-display text-sm sm:text-base font-bold text-white leading-tight">
                  {item.title}
                </div>
                <div className="text-xs text-slate-400">{item.desc}</div>
              </button>
            );
          })}
        </section>

        {/* Deep Study & Critical Reflection Modules */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-white">
              Módulos de Investigación y Reflexión
            </h2>
            <button
              type="button"
              onClick={() => {
                sfxTap();
                onOpenScreen('bitacora');
              }}
              className="text-xs font-semibold text-sky-300 hover:text-sky-200 inline-flex items-center gap-1"
            >
              Ver archivo completo <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {TEEN_ARCHIVE_TRACKS.map((track) => (
              <article
                key={track.id}
                className="tactical-panel-interactive rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-sky-300 uppercase tracking-wider">
                      {track.category}
                    </span>
                    <span className="text-slate-400 font-mono text-[11px]">{track.reference}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white leading-snug">
                    {track.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {track.summary}
                  </p>
                  <div className="rounded-lg border border-slate-700/80 bg-slate-900/70 p-3 text-xs text-slate-200 italic leading-relaxed">
                    “{track.question}”
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      sfxTap();
                      if (track.actionKind === 'math' || track.actionKind === 'reading') {
                        onOpenGalaxy(track.actionKind);
                      } else {
                        onOpenScreen(track.actionKind);
                      }
                    }}
                    className="min-h-[42px] px-4 rounded-xl border border-sky-400/40 bg-sky-500/15 hover:bg-sky-500/25 text-sky-100 text-xs font-semibold inline-flex items-center gap-2 transition"
                  >
                    {track.actionLabel}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Daily Discipline & Habits for Teens */}
        <section className="space-y-3">
          <button
            type="button"
            onClick={() => {
              sfxTap();
              setCadetOpen((v) => !v);
            }}
            className="w-full min-h-[54px] px-4 py-3 tactical-panel rounded-2xl flex items-center justify-between gap-3 text-left hover:border-sky-400/50 transition"
          >
            <div>
              <div className="text-sm font-bold text-white">
                Disciplina y Hábitos Diarios ({cadet.completedCount}/{cadet.totalCount} hoy)
              </div>
              <div className="text-xs text-slate-400">{cadet.avatarMessage}</div>
            </div>
            {cadetOpen ? (
              <ChevronUp className="w-4 h-4 text-sky-300 shrink-0" />
            ) : (
              <ChevronDown className="w-4 h-4 text-sky-300 shrink-0" />
            )}
          </button>
          {cadetOpen && (
            <CadetDailyLog
              profile={profile}
              onUpdateProfile={onUpdateProfile}
              onNotify={onNotify}
            />
          )}
        </section>

        {/* Secondary Study Tools */}
        <section className="tactical-panel rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-300">
            Herramientas complementarias disponibles:
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'Planeta English World', onClick: () => onOpenScreen('english_world') },
              { label: 'Lectura y Redacción', onClick: () => onOpenGalaxy('reading') },
              { label: 'Iglesia QR', onClick: () => onOpenScreen('church_qr') },
              { label: 'Bitácora', onClick: () => onOpenScreen('bitacora') },
              { label: 'Zona de Enfoque', onClick: () => onOpenScreen('peace') },
            ].map((b) => (
              <button
                key={b.label}
                type="button"
                onClick={() => {
                  sfxTap();
                  b.onClick();
                }}
                className="min-h-[38px] px-3.5 rounded-lg border border-slate-700 bg-slate-900/75 text-slate-200 hover:border-sky-400/45 text-xs font-medium transition"
              >
                {b.label}
              </button>
            ))}
          </div>
        </section>
      </main>
    );
  }

  /* ==================== 3. MODO PRIMARIA BAJA (6–8) Y PRIMARIA ALTA (9–12) ==================== */
  const primaryAreas: Array<{
    id: string;
    title: string;
    subtitle: string;
    meta: string;
    image: string;
    panelClass: string;
    icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
    accent: string;
    onClick: () => void;
  }> = [
    {
      id: 'worlds',
      title: 'Mapa de Mundos',
      subtitle: 'Viaja planeta por planeta usando tus estrellas como combustible',
      meta: `${unlockedWorldsCount}/${WORLD_CHAPTERS.length} planetas`,
      image: VISUAL_ASSETS.cockpitBackdrop,
      panelClass: 'holo-panel border-cyan-300/45',
      icon: Compass,
      accent: '#22d3ee',
      onClick: onOpenConstellations,
    },
    {
      id: 'bible',
      title: 'Galaxia Palabra Viva',
      subtitle: 'Planetas bíblicos, narración inmersiva y Misiones en la Tierra',
      meta: `${bibleCompleted}/${totalBible} historias`,
      image: VISUAL_ASSETS.stationFaith,
      panelClass: 'holo-panel-gold',
      icon: BookOpen,
      accent: '#facc15',
      onClick: () => onOpenScreen('bible'),
    },
    {
      id: 'music',
      title: 'Galaxia Música y Ritmo',
      subtitle: '7 campanitas estelares, acordes y oído musical',
      meta: 'Clase sonora',
      image: VISUAL_ASSETS.stationMusic,
      panelClass: 'holo-panel-music',
      icon: Music,
      accent: '#e879f9',
      onClick: () => onOpenGalaxy('music'),
    },
    {
      id: 'curious',
      title: 'Galaxia Mente Curiosa',
      subtitle: 'Matemáticas, lectura, ciencia del universo y lógica',
      meta: `${masteredMath}/${PLANET_CATALOG.math.length} logros`,
      image: VISUAL_ASSETS.scienceCosmos,
      panelClass: 'holo-panel-emerald',
      icon: Sparkles,
      accent: '#34d399',
      onClick: () => onOpenGalaxy('math'),
    },
  ];

  const cabinTools: Array<{
    id: string;
    label: string;
    desc: string;
    icon: React.ComponentType<{ className?: string }>;
    color: string;
    onClick: () => void;
  }> = [
    {
      id: 'english_world',
      label: 'Planeta English World',
      desc: 'Inglés desde cero con voz',
      icon: Globe2,
      color: 'text-sky-300',
      onClick: () => onOpenScreen('english_world'),
    },
    {
      id: 'arcade',
      label: arcadeUnlocked ? 'Zona Arcade' : 'Arcade (Bloqueado)',
      desc: arcadeUnlocked
        ? `${formatMmSs(arcadeSecondsRemaining)} disponibles hoy`
        : `${arcadeDailyDone}/${arcadeDailyGoal} misiones hoy`,
      icon: arcadeUnlocked ? Gamepad2 : Lock,
      color: arcadeUnlocked ? 'text-cyan-300' : 'text-amber-300',
      onClick: onOpenArcade,
    },
    {
      id: 'church_qr',
      label: 'Iglesia QR',
      desc: 'Asistencia semanal',
      icon: QrCode,
      color: 'text-amber-300',
      onClick: () => onOpenScreen('church_qr'),
    },
    {
      id: 'bitacora',
      label: 'Bitácora',
      desc: 'Fichas de aprendizaje',
      icon: BookMarked,
      color: 'text-sky-300',
      onClick: () => onOpenScreen('bitacora'),
    },
    {
      id: 'drawing',
      label: 'Dibujar',
      desc: 'Diario creativo',
      icon: Palette,
      color: 'text-pink-300',
      onClick: () => onOpenScreen('drawing'),
    },
    {
      id: 'stories',
      label: 'Cuentos',
      desc: 'Estudio de historias',
      icon: Film,
      color: 'text-violet-300',
      onClick: () => onOpenScreen('stories'),
    },
    {
      id: 'duo',
      label: 'En Equipo',
      desc: 'Retos compartidos',
      icon: Users,
      color: 'text-emerald-300',
      onClick: () => onOpenScreen('duo'),
    },
    {
      id: 'pet',
      label: 'Mascota Cósmica',
      desc: 'Cuidar y alimentar',
      icon: Egg,
      color: 'text-amber-200',
      onClick: () => onOpenScreen('pet_sanctuary'),
    },
    {
      id: 'peace',
      label: 'Rincón de Paz',
      desc: 'Respiración y calma',
      icon: Heart,
      color: 'text-rose-300',
      onClick: () => onOpenScreen('peace'),
    },
    {
      id: 'bell',
      label: '7 Campanitas',
      desc: 'Piano directo',
      icon: Bell,
      color: 'text-fuchsia-300',
      onClick: () => onOpenScreen('music_tiles'),
    },
  ];

  return (
    <main className="relative z-10 mx-auto max-w-6xl px-3 sm:px-4 pt-4 pb-24 space-y-5">
      {/* Compact Cockpit Welcome with Living Estrellita + Avatar/Ship Snapshot */}
      <section className="holo-panel rounded-3xl p-4 sm:p-5 flex flex-col lg:flex-row items-center justify-between gap-4">
        <div className="flex-1 min-w-0 w-full space-y-2.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-cyan-200">
            <span className="font-semibold">
              {AGE_STAGE_META[ageStage].label} ({AGE_STAGE_META[ageStage].range})
            </span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="inline-flex items-center gap-1 text-amber-300 font-bold tabular-nums">
              <Star className="w-3.5 h-3.5 fill-amber-300" /> {profile.stars} combustible estelar
            </span>
            {remainingMinutes !== null && !dailyLimitReached && (
              <>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="text-slate-300 tabular-nums">{remainingMinutes} min restantes</span>
              </>
            )}
          </div>

          <CompanionGuide
            mood={guideMood}
            message={guideMessage}
            equippedAcc={profile.equippedGuideAcc}
            size={64}
            compact
            burstKey={burstKey}
            onTap={handleTapCompanion}
            onSpeak={() => speakText(guideMessage)}
          />
        </div>

        {/* Pilot & Ship miniature dock */}
        <button
          type="button"
          onClick={() => {
            sfxTap();
            onOpenHangar();
          }}
          className="shrink-0 flex items-center gap-3 px-4 py-3 rounded-2xl border border-sky-300/25 bg-[#081533]/80 hover:border-cyan-300/60 transition w-full lg:w-auto justify-center"
        >
          <div className="relative flex items-center justify-center w-14 h-14">
            <HoloPedestal size={56} className="absolute bottom-0 opacity-75" />
            <div className="relative z-10 anim-float">
              <AvatarSVG avatar={profile.avatar} size={46} dusty={cadet.isDusty} />
            </div>
          </div>
          <div className="anim-float hidden sm:block">
            <ShipSVG ship={profile.ship} size={56} />
          </div>
          <div className="text-left">
            <div className="text-xs font-bold text-white inline-flex items-center gap-1">
              <Rocket className="w-3.5 h-3.5 text-cyan-300" /> Hangar
            </div>
            <div className="text-[11px] text-slate-300">
              {cadet.isDusty ? '¡Traje con polvo!' : `${cadet.energyPct}% energía`}
            </div>
          </div>
        </button>
      </section>

      {/* Mi Día de Cadete collapsible identity mirror banner */}
      <section className="space-y-3">
        <button
          type="button"
          onClick={() => {
            sfxTap();
            setCadetOpen((v) => !v);
          }}
          className={`w-full min-h-[58px] px-4 sm:px-5 py-3 rounded-2xl border flex items-center justify-between gap-3 text-left transition ${
            cadet.isDusty
              ? 'border-amber-400/60 bg-amber-950/45 hover:border-amber-300'
              : 'border-emerald-300/35 bg-[#07162e]/85 hover:border-emerald-300/70'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <AvatarSVG avatar={profile.avatar} size={40} dusty={cadet.isDusty} />
            <div className="min-w-0">
              <div className="font-display text-sm sm:text-base font-bold text-white leading-tight">
                Mi Día de Cadete ({cadet.completedCount}/{cadet.totalCount} hábitos hoy)
              </div>
              <div className={`text-xs truncate ${cadet.isDusty ? 'text-amber-200' : 'text-emerald-200'}`}>
                {cadet.avatarMessage}
              </div>
            </div>
          </div>
          {cadetOpen ? (
            <ChevronUp className="w-5 h-5 text-cyan-200 shrink-0" />
          ) : (
            <ChevronDown className="w-5 h-5 text-cyan-200 shrink-0" />
          )}
        </button>

        {cadetOpen && (
          <CadetDailyLog
            profile={profile}
            onUpdateProfile={onUpdateProfile}
            onNotify={onNotify}
          />
        )}
      </section>

      {/* Daily limit calm notice */}
      {dailyLimitReached && (
        <div className="rounded-2xl border border-amber-300/45 bg-amber-950/60 px-4 py-3 text-sm text-amber-100">
          Llegaste a tu meta de descanso por hoy. ¡Gran trabajo, {profile.name}! Puedes seguir explorando el Rincón de Paz o volver mañana.
        </div>
      )}

      {/* Strictly 4 Clean Primary Areas */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {primaryAreas.map((area) => {
          const Icon = area.icon;
          return (
            <button
              key={area.id}
              type="button"
              onClick={() => {
                sfxTap();
                area.onClick();
              }}
              className={`group relative min-h-[168px] rounded-3xl ${area.panelClass} overflow-hidden text-left p-5 flex flex-col justify-between transition-transform active:scale-[0.985] hover:scale-[1.01]`}
            >
              <img
                src={area.image}
                alt={area.title}
                className="absolute inset-0 w-full h-full object-cover opacity-35 transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#050c20]/95 via-[#050c20]/75 to-[#050c20]/30" />

              <div className="relative z-10 flex items-center justify-between gap-2">
                <span
                  className="w-11 h-11 rounded-2xl bg-[#07132f]/85 border flex items-center justify-center"
                  style={{ borderColor: `${area.accent}88` }}
                >
                  <Icon className="w-5 h-5" style={{ color: area.accent }} />
                </span>
                <span className="text-xs font-semibold tabular-nums" style={{ color: area.accent }}>
                  {area.meta}
                </span>
              </div>

              <div className="relative z-10 space-y-1 pt-4">
                <h2 className="font-display text-2xl font-bold text-white leading-tight flex items-center gap-2">
                  {area.title}
                  <ArrowRight className="w-4 h-4 text-slate-300 transition-transform group-hover:translate-x-1" />
                </h2>
                <p className="text-xs sm:text-sm text-slate-200 leading-snug max-w-md">
                  {area.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </section>

      {/* Collapsible "Herramientas de Cabina" Drawer */}
      <section className="holo-panel rounded-3xl overflow-hidden">
        <button
          type="button"
          onClick={() => {
            sfxTap();
            setToolsOpen((o) => !o);
          }}
          aria-expanded={toolsOpen}
          className="w-full min-h-[58px] px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-sky-400/5 transition"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-cyan-400/15 border border-cyan-300/35 flex items-center justify-center text-cyan-200 shrink-0">
              <Layers className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="font-display text-base font-bold text-white">
                Herramientas de Cabina
              </div>
              <div className="text-xs text-slate-300 truncate">
                Planeta English World, Iglesia QR, Bitácora, Dibujar, Cuentos y Zona Arcade
              </div>
            </div>
          </div>
          {toolsOpen ? (
            <ChevronUp className="w-5 h-5 text-cyan-200 shrink-0" />
          ) : (
            <ChevronDown className="w-5 h-5 text-cyan-200 shrink-0" />
          )}
        </button>

        {toolsOpen && (
          <div className="px-4 sm:px-5 pb-5 pt-1 border-t border-sky-300/15 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {cabinTools.map((tool) => {
              const Icon = tool.icon;
              return (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => {
                    sfxTap();
                    tool.onClick();
                  }}
                  className="min-h-[68px] p-3 rounded-2xl border border-sky-300/20 bg-[#081533]/80 hover:border-cyan-300/50 text-left flex items-start gap-2.5 transition"
                >
                  <Icon className={`w-4 h-4 mt-0.5 shrink-0 ${tool.color}`} />
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-bold text-white leading-tight truncate">
                      {tool.label}
                    </div>
                    <div className="text-[11px] text-slate-300 leading-snug mt-0.5">
                      {tool.desc}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
};
