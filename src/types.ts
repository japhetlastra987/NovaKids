export type GalaxyType = 'math' | 'reading' | 'time' | 'moral' | 'music';
export type MissionMode = 'planet' | 'sun' | 'comet';
export type GameType = 'dash' | 'tetris' | 'mem' | 'race' | 'tiles';
export type WorldId = 'interior' | 'mind' | 'ethics' | 'world';
export type SessionMode = 'home' | 'music' | 'sunday';
export type EmotionKey = 'alegria' | 'calma' | 'tristeza' | 'enojo' | 'miedo' | 'frustracion';
export type AgeStage = 'bebes' | 'inicial' | 'primaria_baja' | 'primaria_alta' | 'adolescentes';
export type SkinRarity = 'basico' | 'avanzado' | 'epico' | 'legendario';
export type SkinKind = 'traje' | 'casco' | 'nave' | 'mascota';

export const AGE_STAGE_ORDER: AgeStage[] = [
  'bebes',
  'inicial',
  'primaria_baja',
  'primaria_alta',
  'adolescentes',
];

export const AGE_STAGE_META: Record<
  AgeStage,
  { id: AgeStage; label: string; shortLabel: string; range: string; speechRate: number; desc: string }
> = {
  bebes: {
    id: 'bebes',
    label: 'Bebés (0–2 años)',
    shortLabel: '0–2 años',
    range: '0–2',
    speechRate: 0.82,
    desc: 'Modo 100% visual y sensorial: ilustraciones grandes, sonidos suaves y frases breves al tocar.',
  },
  inicial: {
    id: 'inicial',
    label: 'Inicial (3–5 años)',
    shortLabel: '3–5 años',
    range: '3–5',
    speechRate: 0.86,
    desc: 'Retos visuales, conteo, sílabas iniciales y voz pausada.',
  },
  primaria_baja: {
    id: 'primaria_baja',
    label: 'Primaria Baja (6–8 años)',
    shortLabel: '6–8 años',
    range: '6–8',
    speechRate: 0.94,
    desc: 'Sumas, restas, multiplicación, comprensión lectora y virtudes.',
  },
  primaria_alta: {
    id: 'primaria_alta',
    label: 'Primaria Alta (9–12 años)',
    shortLabel: '9–12 años',
    range: '9–12',
    speechRate: 1.02,
    desc: 'Problemas de varios pasos, lógica, ortografía, acentos y discernimiento.',
  },
  adolescentes: {
    id: 'adolescentes',
    label: 'Adolescentes (13+ años)',
    shortLabel: '13+ años',
    range: '13+',
    speechRate: 1.05,
    desc: 'Contexto teológico profundo, preguntas de reflexión crítica y aplicación práctica.',
  },
};

export const GROWTH_MINDSET_FAIL_MESSAGE =
  'Hoy no lo logramos, comandante. Respira, aprende del error y vuelve a intentarlo; el esfuerzo nos hace más fuertes.';

export interface EmotionDef {
  id: EmotionKey;
  label: string;
  color: string;
  bgTint: string;
  needsCalm: boolean;
  bodyCue: string;
  parentTip: string;
}

export const EMOTION_DEFS: EmotionDef[] = [
  {
    id: 'alegria',
    label: 'Alegría',
    color: '#facc15',
    bgTint: 'rgba(250, 204, 21, 0.16)',
    needsCalm: false,
    bodyCue: 'Como un sol tibio que da ganas de saltar y compartir.',
    parentTip: 'Hoy se sintió alegre: celebra qué momento o juego encendió esa sonrisa.',
  },
  {
    id: 'calma',
    label: 'Calma',
    color: '#34d399',
    bgTint: 'rgba(52, 211, 153, 0.16)',
    needsCalm: false,
    bodyCue: 'Como un bosque tranquilo donde respiras suave y despacio.',
    parentTip: 'Hoy estuvo en calma: reconoce lo bien que se siente explorar sin prisa.',
  },
  {
    id: 'tristeza',
    label: 'Tristeza',
    color: '#60a5fa',
    bgTint: 'rgba(96, 165, 250, 0.16)',
    needsCalm: true,
    bodyCue: 'Como una nube suave de lluvia que pide un abrazo o compañía.',
    parentTip: 'Hoy registró tristeza: valida su sentir con un abrazo antes de dar consejos.',
  },
  {
    id: 'enojo',
    label: 'Enojo',
    color: '#fb7185',
    bgTint: 'rgba(251, 113, 133, 0.16)',
    needsCalm: true,
    bodyCue: 'Como un fuego caliente que quiere avisarnos que algo no nos gustó.',
    parentTip: 'Hoy sintió enojo: practiquen juntos respirar como la estrella antes de hablar.',
  },
  {
    id: 'miedo',
    label: 'Miedo',
    color: '#a78bfa',
    bgTint: 'rgba(167, 139, 250, 0.16)',
    needsCalm: true,
    bodyCue: 'Como una sombra que nos pide luz, calma y saber que estamos seguros.',
    parentTip: 'Hoy sintió miedo: pregúntale qué le ayudaría a sentirse seguro y acompañado.',
  },
  {
    id: 'frustracion',
    label: 'Cansancio / Frustración',
    color: '#fb923c',
    bgTint: 'rgba(251, 146, 60, 0.16)',
    needsCalm: true,
    bodyCue: 'Cuando la mente pide una pausa corta o intentar un pasito más pequeño.',
    parentTip: 'Hoy sintió cansancio o frustración: elogia su esfuerzo por seguir intentándolo.',
  },
];

export interface DiscoveryNode {
  id: string;
  date: string;
  title: string;
  kind: 'effort' | 'discovery' | 'emotion' | 'synergy' | 'idea' | 'calm' | 'offline';
}

export interface SavedIdea {
  id: string;
  date: string;
  title: string;
  dataUrl?: string;
}

export interface DrawingEntry {
  id: string;
  date: string;
  title: string;
  mood: EmotionKey;
  dataUrl: string;
}

export interface CosmicPetState {
  name: string;
  xp: number;
  happiness: number; // 0..100
  fedCount: number;
  lastCaredDate: string;
  // Expanded Sanctuary stats (backward-compatible)
  hunger?: number; // 0..100 (100 = well fed)
  cleanliness?: number; // 0..100 (100 = sparkling clean)
  affection?: number; // 0..100
  wisdom?: number; // 0..100
  bondPoints?: number; // Vínculo y Amor
  equippedPetSkin?: string; // e.g. 'pet_helmet', 'pet_cape'
  unlockedPetSkins?: string[];
  wisdomVerses?: Array<{ storyId: string; ref: string; verse: string; date: string }>;
  wisdomStories?: Array<{ storyId: string; title: string; date: string }>;
  careActionsTotal?: number;
}

export interface GratitudeEntry {
  id: string;
  date: string;
  text: string;
  kind: 'visual' | 'voice' | 'text';
}

export interface BibleReadLog {
  date: string;
  storyId: string;
  title: string;
  level: 1 | 2 | 3 | 4;
  verse: string;
}

export interface ZdpSkillRecord {
  skillKey: string;
  label: string;
  area: GalaxyType;
  mastery: number; // 0..100
  attempts: number;
  successes: number;
  consecutiveMisses: number;
  recoveredCount: number; // times succeeded AFTER making a mistake
  lastPracticedAt: string; // YYYY-MM-DD
  nextReviewAt: string; // YYYY-MM-DD (spaced repetition)
  reviewStage: number; // 0..4 (1d, 2d, 4d, 7d, 14d)
  lastScaffoldLayer: 0 | 1 | 2 | 3;
}

export interface SessionTelemetryEntry {
  id: string;
  date: string; // YYYY-MM-DD
  skillKey: string;
  label: string;
  area: GalaxyType;
  durationSec: number;
  misses: number;
  recovered: boolean;
  maxScaffoldLayer: 0 | 1 | 2 | 3;
  usedVoiceDilemma: boolean;
  emotion?: EmotionKey;
}

export type AppScreen =
  | 'profiles'
  | 'hub'
  | 'galaxy'
  | 'constellations'
  | 'hangar'
  | 'badges'
  | 'parents'
  | 'mission'
  | 'result'
  | 'arcade'
  | 'emotions'
  | 'calm'
  | 'ideacanvas'
  | 'ethics'
  | 'social'
  | 'drawing'
  | 'stories'
  | 'duo'
  | 'music_tiles'
  | 'bible'
  | 'peace'
  | 'science'
  | 'bitacora'
  | 'pet_sanctuary'
  | 'church_qr'
  | 'english_world'
  | 'territory_lesson';

export type AvatarShape =
  | 'astro'
  | 'robot'
  | 'cat'
  | 'fox'
  | 'cube'
  | 'dino'
  | 'knight'
  | 'ninja'
  | 'wizard';

export type AvatarPet =
  | 'none'
  | 'starling'
  | 'drone'
  | 'comet'
  | 'bot'
  | 'dragon'
  | 'starbaby';

export type AvatarTrail = 'none' | 'cyan' | 'gold' | 'emerald' | 'rainbow';

export interface AvatarConfig {
  shape: AvatarShape;
  color: string;
  visor: 'happy' | 'cool' | 'cyber' | 'starry';
  acc: 'none' | 'antenna' | 'crown' | 'wings' | 'halo';
  pet: AvatarPet;
  trail?: AvatarTrail;
  // Modular wardrobe (optional & combinable)
  accentColor?: string;
  hairColor?: string;
  skinTone?: string;
  hat?: string; // 'none' | 'hat_cap' | 'hat_crown' | 'hat_explorer' | 'hat_aviator' | 'hat_halo'
  glasses?: string; // 'none' | 'gl_science' | 'gl_holo' | 'gl_sun' | 'gl_monocle'
  shirt?: string; // 'none' | 'sh_stars' | 'sh_captain' | 'sh_royal' | 'sh_galaxy'
  pants?: string; // 'none' | 'pt_astro' | 'pt_cargo' | 'pt_boots'
}

export interface ShipConfig {
  hullColor: string;
  engineLevel: 1 | 2 | 3;
  wingStyle: 'classic' | 'delta' | 'solar';
}

export interface SkillProgress {
  level: number;
  mastery: number; // 0..100 overall accuracy
  correct: number;
  attempts: number;
  streak: number;
  tutorCount: number;
}

export interface HistoryEntry {
  date: string; // YYYY-MM-DD
  area: GalaxyType;
  level: number;
  planetId?: string;
  correct: boolean;
  seconds: number;
  neededTutor?: boolean;
}

export interface Profile {
  id: string;
  name: string;
  stars: number;
  streak: number;
  bestStreak: number;
  goldenRuns: number;
  rescuesCompleted: number;
  missionsCompleted: number;
  avatar: AvatarConfig;
  ship: ShipConfig;
  unlockedShapes: string[];
  unlockedAcc: string[];
  unlockedPets: string[];
  unlockedTrails: string[];
  unlockedWings: string[];
  unlockedEngines: number[];
  unlockedBadges: string[];
  masteredTopics: Record<GalaxyType, number[]>;
  topicMastery: Record<GalaxyType, number>;
  planetProgress: Record<string, number>; // 0..100 per planetId / sunId
  skills: Record<GalaxyType, SkillProgress>;
  readHistory: number[];
  moralHistory: number[];
  daily: {
    date: string;
    streak: number;
    usageSeconds: number;
  };
  skillHistory: HistoryEntry[];
  // Humanist architecture fields (optional for backward compatibility)
  dailyEmotion?: { date: string; emotion: EmotionKey };
  emotionLog?: Array<{ date: string; emotion: EmotionKey; source: 'checkin' | 'planet' }>;
  synergyPoints?: number;
  perseveranceCount?: number;
  ideasCreated?: number;
  calmSessions?: number;
  offlineMissionsDone?: number;
  todayActivities?: string[];
  lastActivityDate?: string;
  discoveryNodes?: DiscoveryNode[];
  savedIdeas?: SavedIdea[];
  // Neuro-pedagogical Living Learner Profile fields
  schemaVersion?: number;
  gritScore?: number; // Flowers earned by reflecting & retrying after error
  curiosityCount?: number; // Leaves earned via Wonder triggers, exploration & ideas
  zdpMap?: Record<string, ZdpSkillRecord>; // Zone of Proximal Development & spaced repetition
  sessionTelemetry?: SessionTelemetryEntry[]; // Session-level telemetry for Parent Bridge
  savedDrawings?: DrawingEntry[]; // Galería Espacial from Emotional Drawing Diary
  cosmicPet?: CosmicPetState; // Evolving Cosmic Pet state
  // Christian Formation & Gratitude fields
  bibleProgress?: Record<string, number>; // highest level completed (0..4) per storyId
  bibleReadToday?: BibleReadLog;
  bibleHistory?: BibleReadLog[];
  gratitudeEntries?: GratitudeEntry[];
  // Daily effort unlock for Arcade Mode (optional for backward compatibility)
  lastStudyDate?: string; // YYYY-MM-DD
  dailyMissionsCompleted?: number;
  dailyGoalRequired?: number;
  arcadeSecondsRemaining?: number;
  arcadeUnlockedTodayByParent?: boolean;
  // Character formation, Age stage, Single daily mood check & 30-skin collection
  ageStage?: AgeStage;
  lastMoodCheckDate?: string; // YYYY-MM-DD
  unlockedSkins?: string[];
  equippedSkinId?: string;
  // Modular wardrobe unlocked garments
  unlockedGarments?: string[];
  // Active learning weak-topic review queue (requires 3 consecutive correct answers to clear)
  weakTopics?: Record<
    string,
    { label: string; area: GalaxyType; planetId?: string; misses: number; streak: number }
  >;
  // Bitácora Galáctica (collectible knowledge cards)
  unlockedKnowledgeIds?: string[];
  // Church QR Attendance (Wednesdays & Sundays)
  lastChurchAttendanceDate?: string; // YYYY-MM-DD
  churchAttendanceHistory?: string[]; // sorted YYYY-MM-DD[]
  churchWeeklyStreak?: number;
  // Progressive World Map ("Mapa de Mundos") & Estrellita / Cabin customization
  unlockedWorlds?: string[];
  equippedGuideAcc?: string;
  unlockedGuideAccs?: string[];
  cabinTheme?: 'aurora' | 'emerald' | 'solar' | 'nebula';
  unlockedCabinThemes?: string[];
  // Daily Cadet Log ("Mi Día de Cadete") & Moral Formation ("Misiones en la Tierra")
  cadetLog?: Record<string, string[]>;
  cadetHabitRewardDate?: string;
  lastHygieneOrPrayerAt?: number;
  earthMissionsDone?: string[];
  characterBadges?: string[];
  // Planeta English World progress & home missions
  englishProgress?: Record<string, number>;
  englishMissionsDone?: string[];
  // 7-Galaxy curriculum territory progress & offline Earth missions (backward-compatible)
  territoryProgress?: Record<string, number>;
  territoryEarthDone?: string[];
}

export const CURRENT_SCHEMA_VERSION = 2;

export interface ParentSettings {
  dailyLimitMinutes: number; // 0 = sin límite
  voiceEnabled: boolean;
  voiceName: string;
  voiceRate: number; // 0.75..1.25
  sfxEnabled: boolean;
  calmMode?: boolean; // Modo Sensorial Calmo (Autismo / TDAH)
  dailyGoalRequired?: number; // Misiones diarias para desbloquear Arcade (default 3)
  arcadeDailyMinutes?: number; // Minutos diarios de premio Arcade (default 10)
}

export interface CatalogItem<T = string> {
  id: T;
  label: string;
  cost: number;
  desc?: string;
}

export interface BadgeDef {
  id: string;
  title: string;
  desc: string;
  category: 'racha' | 'maestria' | 'heroismo';
  icon: 'flame' | 'star' | 'trophy' | 'shield' | 'rocket' | 'book' | 'heart' | 'zap';
  color: string;
  check: (p: Profile) => boolean;
}

export interface SpaceRank {
  title: string;
  minStars: number;
  nextStars: number | null;
  color: string;
}

export type MoonGameKind =
  | 'groups'
  | 'division'
  | 'fractions'
  | 'subtract'
  | 'word-tiles'
  | 'match-pairs'
  | 'tense';

export interface PlanetDef {
  id: string;
  galaxy: GalaxyType;
  level: number;
  name: string;
  shortName: string;
  subtitle: string;
  color: string;
  moonName: string;
  moonKind: MoonGameKind;
  isSun?: boolean;
  isComet?: boolean;
}

export const GALAXY_META: Record<
  GalaxyType,
  {
    id: GalaxyType;
    title: string;
    shortTitle: string;
    subtitle: string;
    planetName: string;
    image: string;
    accent: string;
    maxLevel: number;
    stepLabels: string[];
    sunId: string;
    sunName: string;
    cometId: string;
    cometName: string;
  }
> = {
  math: {
    id: 'math',
    title: 'Galaxia Numérica',
    shortTitle: 'Matemáticas',
    subtitle: 'Sumas, restas, grupos, reparto justo y fracciones',
    planetName: 'Sistema Prisma',
    image: '/src/assets/images/galaxy_math_planet_1798563380345.jpg',
    accent: '#22d3ee',
    maxLevel: 6,
    stepLabels: [
      'Planeta Uno-Dos (Imán de Sumas)',
      'Planeta Quita-Pon (Láser de Restas)',
      'Planeta Gemelos (Cápsulas de Multiplicar)',
      'Planeta Reparto Justo (División)',
      'Planeta Rebanadas (Cortador de Fracciones)',
      'Planeta Fusión (Escudos de Fracciones)',
    ],
    sunId: 'math_sun',
    sunName: 'Sol Numérico',
    cometId: 'math_comet',
    cometName: 'Modo Cometa',
  },
  reading: {
    id: 'reading',
    title: 'Galaxia de las Letras y la Voz',
    shortTitle: 'Lectoescritura',
    subtitle: 'Letras faltantes, sílabas, teatro con voz y cuentos',
    planetName: 'Sistema Eco',
    image: '/src/assets/images/galaxy_voice_planet_1798563378830.jpg',
    accent: '#34d399',
    maxLevel: 4,
    stepLabels: [
      'Planeta Rompecabezas (Letras y Sílabas)',
      'Planeta Conecta-Ideas (Oración y Dibujo)',
      'Planeta Teatro Cósmico (Voz y Emoción)',
      'Planeta Cuentos Estelares (Lectura y V/F)',
    ],
    sunId: 'read_sun',
    sunName: 'Sol de la Voz',
    cometId: 'read_comet',
    cometName: 'Cometa de Palabras',
  },
  time: {
    id: 'time',
    title: 'Galaxia del Tiempo',
    shortTitle: 'Gramática',
    subtitle: 'Pasado, presente, futuro y orden de historias',
    planetName: 'Sistema Cronos',
    image: '/src/assets/images/galaxy_voice_planet_1798563378830.jpg',
    accent: '#a78bfa',
    maxLevel: 4,
    stepLabels: [
      'Planeta Ayer (Pasado)',
      'Planeta Hoy (Presente)',
      'Planeta Mañana (Futuro)',
      'Planeta Cronología (Ordenar Historias)',
    ],
    sunId: 'time_sun',
    sunName: 'Sol del Tiempo',
    cometId: 'time_comet',
    cometName: 'Cometa Cronos',
  },
  moral: {
    id: 'moral',
    title: 'Galaxia del Corazón',
    shortTitle: 'Valores',
    subtitle: 'Honestidad, empatía, responsabilidad y cooperación',
    planetName: 'Faro Aurora',
    image: '/src/assets/images/galaxy_moral_planet_1798563380442.jpg',
    accent: '#facc15',
    maxLevel: 4,
    stepLabels: [
      'Planeta Espejo (Honestidad)',
      'Planeta Abrazo (Empatía)',
      'Planeta Escudo (Responsabilidad)',
      'Planeta Equipo (Cooperación)',
    ],
    sunId: 'moral_sun',
    sunName: 'Sol del Corazón',
    cometId: 'moral_comet',
    cometName: 'Cometa Héroe',
  },
  music: {
    id: 'music',
    title: 'Galaxia Sonora',
    shortTitle: 'Música',
    subtitle: 'Campanitas de colores, acordes celestiales, tensión y sabores musicales',
    planetName: 'Sistema Sinfónico',
    image: '/src/assets/images/galaxy_voice_planet_1798563378830.jpg',
    accent: '#f472b6',
    maxLevel: 4,
    stepLabels: [
      'Planeta Eco de Campanitas (Oído)',
      'Planeta El Glue Celestial (Acordes)',
      'Planeta Tensión y Casa (Sol → Do)',
      'Planeta El Tren de los Sabores (Modos)',
    ],
    sunId: 'music_sun',
    sunName: 'Sol Sinfónico',
    cometId: 'music_comet',
    cometName: 'Cometa Melódico',
  },
};

export const PLANET_CATALOG: Record<GalaxyType, PlanetDef[]> = {
  math: [
    {
      id: 'math_add',
      galaxy: 'math',
      level: 1,
      name: 'Planeta Uno-Dos',
      shortName: 'Uno-Dos',
      subtitle: 'Conteo visual y sumas',
      color: '#22d3ee',
      moonName: 'Luna del Ábaco',
      moonKind: 'groups',
    },
    {
      id: 'math_sub',
      galaxy: 'math',
      level: 2,
      name: 'Planeta Quita-Pon',
      shortName: 'Quita-Pon',
      subtitle: 'Restas visuales y cálculo',
      color: '#38bdf8',
      moonName: 'Luna de Estrellas',
      moonKind: 'subtract',
    },
    {
      id: 'math_mul',
      galaxy: 'math',
      level: 3,
      name: 'Planeta Gemelos',
      shortName: 'Gemelos',
      subtitle: 'Multiplicación por grupos',
      color: '#818cf8',
      moonName: 'Luna de Cápsulas',
      moonKind: 'groups',
    },
    {
      id: 'math_div',
      galaxy: 'math',
      level: 4,
      name: 'Planeta Reparto Justo',
      shortName: 'Reparto',
      subtitle: 'División en partes iguales',
      color: '#34d399',
      moonName: 'Luna de Cristales',
      moonKind: 'division',
    },
    {
      id: 'math_frac',
      galaxy: 'math',
      level: 5,
      name: 'Planeta Rebanadas',
      shortName: 'Rebanadas',
      subtitle: 'Cortador láser de fracciones',
      color: '#facc15',
      moonName: 'Luna de Energía',
      moonKind: 'fractions',
    },
    {
      id: 'math_frac_ops',
      galaxy: 'math',
      level: 6,
      name: 'Planeta Fusión',
      shortName: 'Fusión',
      subtitle: 'Fusión de escudos fraccionarios',
      color: '#fb7185',
      moonName: 'Luna del Anillo',
      moonKind: 'fractions',
    },
  ],
  reading: [
    {
      id: 'read_puzzle',
      galaxy: 'reading',
      level: 1,
      name: 'Planeta Rompecabezas',
      shortName: 'Rompecabezas',
      subtitle: 'Letras faltantes, sílaba inicial y voz',
      color: '#34d399',
      moonName: 'Luna de Fichas',
      moonKind: 'word-tiles',
    },
    {
      id: 'read_connect',
      galaxy: 'reading',
      level: 2,
      name: 'Planeta Conecta-Ideas',
      shortName: 'Conecta',
      subtitle: 'Oraciones cortas e ilustraciones',
      color: '#2dd4bf',
      moonName: 'Luna de Parejas',
      moonKind: 'match-pairs',
    },
    {
      id: 'read_theater',
      galaxy: 'reading',
      level: 3,
      name: 'Planeta Teatro Cósmico',
      shortName: 'Teatro',
      subtitle: 'Lectura dramática con emoción y voz',
      color: '#fb923c',
      moonName: 'Luna del Eco',
      moonKind: 'word-tiles',
    },
    {
      id: 'read_stories',
      galaxy: 'reading',
      level: 4,
      name: 'Planeta Cuentos Estelares',
      shortName: 'Cuentos',
      subtitle: 'Lectura corta, V/F y comprensión',
      color: '#f472b6',
      moonName: 'Luna de Ideas',
      moonKind: 'match-pairs',
    },
  ],
  time: [
    {
      id: 'time_past',
      galaxy: 'time',
      level: 1,
      name: 'Planeta Ayer',
      shortName: 'Ayer',
      subtitle: 'Acciones en pasado',
      color: '#a78bfa',
      moonName: 'Luna de Recuerdos',
      moonKind: 'tense',
    },
    {
      id: 'time_present',
      galaxy: 'time',
      level: 2,
      name: 'Planeta Hoy',
      shortName: 'Hoy',
      subtitle: 'Acciones en presente',
      color: '#38bdf8',
      moonName: 'Luna del Ahora',
      moonKind: 'tense',
    },
    {
      id: 'time_future',
      galaxy: 'time',
      level: 3,
      name: 'Planeta Mañana',
      shortName: 'Mañana',
      subtitle: 'Acciones en futuro',
      color: '#facc15',
      moonName: 'Luna del Porvenir',
      moonKind: 'tense',
    },
    {
      id: 'time_order',
      galaxy: 'time',
      level: 4,
      name: 'Planeta Cronología',
      shortName: 'Cronología',
      subtitle: 'Ordenar pasos de una historia',
      color: '#f472b6',
      moonName: 'Luna del Reloj',
      moonKind: 'match-pairs',
    },
  ],
  moral: [
    {
      id: 'moral_mirror',
      galaxy: 'moral',
      level: 1,
      name: 'Planeta Espejo',
      shortName: 'Espejo',
      subtitle: 'Honestidad y confianza',
      color: '#facc15',
      moonName: 'Luna de la Verdad',
      moonKind: 'match-pairs',
    },
    {
      id: 'moral_hug',
      galaxy: 'moral',
      level: 2,
      name: 'Planeta Abrazo',
      shortName: 'Abrazo',
      subtitle: 'Empatía y amabilidad',
      color: '#fb7185',
      moonName: 'Luna de la Calma',
      moonKind: 'match-pairs',
    },
    {
      id: 'moral_shield',
      galaxy: 'moral',
      level: 3,
      name: 'Planeta Escudo',
      shortName: 'Escudo',
      subtitle: 'Responsabilidad diaria',
      color: '#34d399',
      moonName: 'Luna del Cuidado',
      moonKind: 'match-pairs',
    },
    {
      id: 'moral_team',
      galaxy: 'moral',
      level: 4,
      name: 'Planeta Equipo',
      shortName: 'Equipo',
      subtitle: 'Cooperación y liderazgo justo',
      color: '#38bdf8',
      moonName: 'Luna Unida',
      moonKind: 'match-pairs',
    },
  ],
  music: [
    {
      id: 'music_echo',
      galaxy: 'music',
      level: 1,
      name: 'Planeta Eco de Campanitas',
      shortName: 'Eco',
      subtitle: 'Escucha y repite la melodía con las 7 campanitas',
      color: '#ef4444',
      moonName: 'Luna del Oído',
      moonKind: 'match-pairs',
    },
    {
      id: 'music_glue',
      galaxy: 'music',
      level: 2,
      name: 'Planeta El Glue Celestial',
      shortName: 'Glue',
      subtitle: 'Une notas amigas con líneas de luz para crear acordes',
      color: '#facc15',
      moonName: 'Luna de Acordes',
      moonKind: 'match-pairs',
    },
    {
      id: 'music_tension',
      galaxy: 'music',
      level: 3,
      name: 'Planeta Tensión y Casa',
      shortName: 'Casa DO',
      subtitle: 'Siente la emoción de SOL y SI regresando a casa en DO',
      color: '#38bdf8',
      moonName: 'Luna del Regreso',
      moonKind: 'match-pairs',
    },
    {
      id: 'music_modes',
      galaxy: 'music',
      level: 4,
      name: 'Planeta El Tren de los Sabores',
      shortName: 'Sabores',
      subtitle: 'Cambia la emoción: Alegre, Celestial, Épico y Misterioso',
      color: '#a855f7',
      moonName: 'Luna de Colores',
      moonKind: 'match-pairs',
    },
  ],
};

export const GALAXY_ORDER: GalaxyType[] = ['math', 'reading', 'time', 'moral', 'music'];

export function getPlanetById(planetId: string): PlanetDef | undefined {
  for (const g of GALAXY_ORDER) {
    const found = PLANET_CATALOG[g].find((p) => p.id === planetId);
    if (found) return found;
  }
  return undefined;
}

export const AVATAR_CATALOG = {
  shapes: [
    { id: 'astro', label: 'Astronauta', cost: 0, desc: 'Clásico explorador' },
    { id: 'cat', label: 'Gato Cósmico', cost: 0, desc: 'Ágil y curioso' },
    { id: 'robot', label: 'Robot', cost: 0, desc: 'Amigo mecánico' },
    { id: 'fox', label: 'Zorro Solar', cost: 0, desc: 'Veloz estelar' },
    { id: 'cube', label: 'Cubo Neón', cost: 0, desc: 'Energía pura' },
    { id: 'dino', label: 'Dino-Astronauta', cost: 28, desc: 'Skin especial' },
    { id: 'knight', label: 'Caballero Estelar', cost: 34, desc: 'Skin especial' },
    { id: 'ninja', label: 'Ciber-Ninja', cost: 38, desc: 'Skin especial' },
    { id: 'wizard', label: 'Guardián de Luz', cost: 45, desc: 'Explorador celestial' },
  ] as CatalogItem<AvatarConfig['shape']>[],
  colors: [
    { id: '#22d3ee', label: 'Cian', cost: 0 },
    { id: '#34d399', label: 'Esmeralda', cost: 0 },
    { id: '#a78bfa', label: 'Violeta', cost: 0 },
    { id: '#facc15', label: 'Dorado', cost: 0 },
    { id: '#fb7185', label: 'Coral', cost: 0 },
    { id: '#38bdf8', label: 'Cielo', cost: 0 },
  ] as CatalogItem<string>[],
  visors: [
    { id: 'happy', label: 'Feliz', cost: 0 },
    { id: 'cool', label: 'Gafas', cost: 0 },
    { id: 'cyber', label: 'Láser', cost: 0 },
    { id: 'starry', label: 'Estrellas', cost: 0 },
  ] as CatalogItem<AvatarConfig['visor']>[],
  accs: [
    { id: 'none', label: 'Ninguno', cost: 0 },
    { id: 'antenna', label: 'Antena', cost: 10 },
    { id: 'crown', label: 'Corona', cost: 25 },
    { id: 'wings', label: 'Alas', cost: 40 },
    { id: 'halo', label: 'Aro Solar', cost: 55 },
  ] as CatalogItem<AvatarConfig['acc']>[],
  pets: [
    { id: 'none', label: 'Ninguna', cost: 0 },
    { id: 'starling', label: 'Estrellita', cost: 0 },
    { id: 'starbaby', label: 'Estrella Bebé', cost: 14 },
    { id: 'drone', label: 'Mini Dron', cost: 22 },
    { id: 'dragon', label: 'Mini-Dragón', cost: 32 },
    { id: 'comet', label: 'Cometa', cost: 35 },
    { id: 'bot', label: 'Robotito', cost: 48 },
  ] as CatalogItem<AvatarConfig['pet']>[],
  trails: [
    { id: 'none', label: 'Sin estela', cost: 0 },
    { id: 'cyan', label: 'Luz Cian', cost: 10 },
    { id: 'emerald', label: 'Brillo Menta', cost: 15 },
    { id: 'gold', label: 'Polvo Dorado', cost: 22 },
    { id: 'rainbow', label: 'Arcoíris', cost: 35 },
  ] as CatalogItem<AvatarTrail>[],
};

export const SHIP_CATALOG = {
  hullColors: [
    { id: '#22d3ee', label: 'Cian', cost: 0 },
    { id: '#34d399', label: 'Menta', cost: 0 },
    { id: '#facc15', label: 'Oro', cost: 0 },
    { id: '#fb7185', label: 'Coral', cost: 0 },
    { id: '#a78bfa', label: 'Nebula', cost: 0 },
  ] as CatalogItem<string>[],
  wings: [
    { id: 'classic', label: 'Clásicas', cost: 0, desc: 'Equilibrio suave' },
    { id: 'delta', label: 'Delta Turbo', cost: 18, desc: 'Corte aerodinámico' },
    { id: 'solar', label: 'Velas Solares', cost: 36, desc: 'Energía estelar' },
  ] as CatalogItem<ShipConfig['wingStyle']>[],
  engines: [
    { id: 1, label: 'Motor Ión', cost: 0, desc: 'Llama azul estable' },
    { id: 2, label: 'Motor Plasma', cost: 20, desc: 'Doble propulsor' },
    { id: 3, label: 'Motor Nova', cost: 42, desc: 'Triple impulso dorado' },
  ] as CatalogItem<ShipConfig['engineLevel']>[],
};

export const RANKS: SpaceRank[] = [
  { title: 'Cadete', minStars: 0, nextStars: 25, color: '#94a3b8' },
  { title: 'Piloto', minStars: 25, nextStars: 70, color: '#22d3ee' },
  { title: 'Explorador', minStars: 70, nextStars: 140, color: '#34d399' },
  { title: 'Comandante', minStars: 140, nextStars: null, color: '#facc15' },
];

export const BADGE_DEFS: BadgeDef[] = [
  {
    id: 'streak_3',
    title: 'Chispa Constante',
    desc: 'Racha de 3 días seguidos',
    category: 'racha',
    icon: 'flame',
    color: '#fb923c',
    check: (p) => Math.max(p.bestStreak || 0, p.daily.streak || 0) >= 3,
  },
  {
    id: 'streak_7',
    title: 'Órbita Semanal',
    desc: 'Racha de 7 días seguidos',
    category: 'racha',
    icon: 'flame',
    color: '#facc15',
    check: (p) => Math.max(p.bestStreak || 0, p.daily.streak || 0) >= 7,
  },
  {
    id: 'streak_15',
    title: 'Cometa Imparable',
    desc: 'Racha de 15 días seguidos',
    category: 'racha',
    icon: 'star',
    color: '#f43f5e',
    check: (p) => Math.max(p.bestStreak || 0, p.daily.streak || 0) >= 15,
  },
  {
    id: 'math_3',
    title: 'Constructor de Grupos',
    desc: 'Domina 3 planetas en Numérica',
    category: 'maestria',
    icon: 'rocket',
    color: '#22d3ee',
    check: (p) =>
      p.skills.math.level >= 3 ||
      PLANET_CATALOG.math.filter((pl) => (p.planetProgress[pl.id] || 0) >= 100).length >= 3,
  },
  {
    id: 'math_6',
    title: 'Maestro del Sol Numérico',
    desc: 'Domina todos los planetas de Numérica',
    category: 'maestria',
    icon: 'trophy',
    color: '#38bdf8',
    check: (p) =>
      PLANET_CATALOG.math.every((pl) => (p.planetProgress[pl.id] || 0) >= 100) ||
      (p.planetProgress.math_sun || 0) >= 100,
  },
  {
    id: 'read_3',
    title: 'Voz de las Estrellas',
    desc: 'Avanza 3 pasos en Letras y Voz',
    category: 'maestria',
    icon: 'book',
    color: '#34d399',
    check: (p) => p.skills.reading.level >= 3,
  },
  {
    id: 'time_1',
    title: 'Viajero de Cronos',
    desc: 'Domina un planeta del Tiempo',
    category: 'maestria',
    icon: 'star',
    color: '#a78bfa',
    check: (p) =>
      PLANET_CATALOG.time.some((pl) => (p.planetProgress[pl.id] || 0) >= 100),
  },
  {
    id: 'moral_2',
    title: 'Corazón de Héroe',
    desc: 'Completa 4 decisiones en Valores',
    category: 'maestria',
    icon: 'heart',
    color: '#facc15',
    check: (p) => p.skills.moral.correct >= 4,
  },
  {
    id: 'golden_1',
    title: 'Racha Dorada',
    desc: 'Activa el Modo Racha Dorada',
    category: 'heroismo',
    icon: 'zap',
    color: '#fde047',
    check: (p) => (p.goldenRuns || 0) >= 1,
  },
  {
    id: 'rescue_1',
    title: 'Rescate del Capitán',
    desc: 'Salva una misión de reparación',
    category: 'heroismo',
    icon: 'shield',
    color: '#a78bfa',
    check: (p) => (p.rescuesCompleted || 0) >= 1,
  },
  {
    id: 'effort_persev',
    title: 'Mente que Florece',
    desc: 'Sigue intentándolo con curiosidad 3 veces',
    category: 'heroismo',
    icon: 'heart',
    color: '#34d399',
    check: (p) => (p.perseveranceCount || 0) >= 3,
  },
  {
    id: 'calm_star',
    title: 'Guardián de la Calma',
    desc: 'Completa una respiración guiada en Planeta Calma',
    category: 'maestria',
    icon: 'star',
    color: '#60a5fa',
    check: (p) => (p.calmSessions || 0) >= 1,
  },
  {
    id: 'idea_spark',
    title: '¡Tengo una Idea!',
    desc: 'Guarda tu primera creación en el Laboratorio',
    category: 'heroismo',
    icon: 'zap',
    color: '#facc15',
    check: (p) => (p.ideasCreated || 0) >= 1,
  },
  {
    id: 'synergy_team',
    title: 'Constructor de Sinergia',
    desc: 'Gana 15 puntos de Sinergia ayudando a otros',
    category: 'maestria',
    icon: 'heart',
    color: '#fb7185',
    check: (p) => (p.synergyPoints || 0) >= 15,
  },
  {
    id: 'music_ear',
    title: 'Oído de Campanitas',
    desc: 'Domina un planeta en Galaxia Sonora',
    category: 'maestria',
    icon: 'star',
    color: '#f472b6',
    check: (p) => PLANET_CATALOG.music.some((pl) => (p.planetProgress[pl.id] || 0) >= 100),
  },
  {
    id: 'good_shepherd',
    title: 'Buen Pastor',
    desc: 'Cuida a tu mascota 3 veces con esfuerzo',
    category: 'heroismo',
    icon: 'heart',
    color: '#34d399',
    check: (p) => (p.cosmicPet?.careActionsTotal || 0) >= 3 || (p.cosmicPet?.fedCount || 0) >= 3,
  },
  {
    id: 'generous_heart',
    title: 'Corazón Generoso',
    desc: 'Acumula 20 puntos de Vínculo y Amor con tu mascota',
    category: 'heroismo',
    icon: 'heart',
    color: '#fb7185',
    check: (p) => (p.cosmicPet?.bondPoints || 0) >= 20,
  },
  {
    id: 'faithful_teacher',
    title: 'Maestro Fiel',
    desc: 'Enseña 2 versículos o historias a tu mascota',
    category: 'maestria',
    icon: 'book',
    color: '#facc15',
    check: (p) =>
      (p.cosmicPet?.wisdomVerses?.length || 0) + (p.cosmicPet?.wisdomStories?.length || 0) >= 2,
  },
];

export interface WorldDef {
  id: WorldId;
  order: number;
  title: string;
  inspiration: string;
  subtitle: string;
  accent: string;
  image: string;
  subLabel: string;
}

export const WORLD_ORDER: WorldId[] = ['interior', 'mind', 'ethics', 'world'];

export const WORLD_META: Record<WorldId, WorldDef> = {
  interior: {
    id: 'interior',
    order: 1,
    title: 'Mi Mundo Interior',
    inspiration: 'Emociones y calma',
    subtitle: 'Termómetro por colores, respiración estrella y caja de calma',
    accent: '#34d399',
    image: '/src/assets/images/galaxy_moral_planet_1798563380442.jpg',
    subLabel: '2 planetas',
  },
  mind: {
    id: 'mind',
    order: 2,
    title: 'Mi Mente Exploradora',
    inspiration: 'Ideas, números y voz',
    subtitle: 'Matemáticas, lectoescritura con voz, tiempo, música y Laboratorio de Ideas',
    accent: '#22d3ee',
    image: '/src/assets/images/galaxy_math_planet_1798563380345.jpg',
    subLabel: '4 sistemas + lienzo',
  },
  ethics: {
    id: 'ethics',
    order: 3,
    title: 'Mi Brújula Ética',
    inspiration: 'Virtudes y preguntas',
    subtitle: 'Cuentos ramificados ¿Qué harías tú? y diálogo socrático',
    accent: '#facc15',
    image: '/src/assets/images/galaxy_voice_planet_1798563378830.jpg',
    subLabel: '3 historias',
  },
  world: {
    id: 'world',
    order: 4,
    title: 'Nosotros y el Mundo',
    inspiration: '7 Hábitos y sinergia',
    subtitle: 'Simuladores de diálogo asertivo: compartir, escuchar y reparar',
    accent: '#fb7185',
    image: '/src/assets/images/galaxy_moral_planet_1798563380442.jpg',
    subLabel: '4 simuladores',
  },
};

