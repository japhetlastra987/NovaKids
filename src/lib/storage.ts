import {
  BADGE_DEFS,
  CURRENT_SCHEMA_VERSION,
  DiscoveryNode,
  EmotionKey,
  GalaxyType,
  PLANET_CATALOG,
  ParentSettings,
  Profile,
  RANKS,
  SpaceRank,
  ZdpSkillRecord,
} from '../types';

import { KNOWLEDGE_CARDS } from '../lib/knowledgeCatalog';

export const PROFILES_KEY = 'al_espacio_v2';
export const CHURCH_QR_CODE = 'ALESPACIO-IGLESIA-FIEL';

/** Strictly valid only on Wednesdays (3) and Sundays (0) */
export function isChurchDay(date = new Date()): boolean {
  const day = date.getDay();
  return day === 0 || day === 3;
}

export function computeChurchWeeklyStreak(history: string[]): number {
  if (!history || history.length === 0) return 0;
  const uniqueWeeks = new Set(
    history.map((d) => {
      const dt = new Date(`${d}T12:00:00`);
      if (Number.isNaN(dt.getTime())) return '';
      const firstJan = new Date(dt.getFullYear(), 0, 1);
      const days = Math.floor((dt.getTime() - firstJan.getTime()) / 86400000);
      const week = Math.ceil((days + firstJan.getDay() + 1) / 7);
      return `${dt.getFullYear()}-W${week}`;
    }).filter(Boolean)
  );
  return uniqueWeeks.size;
}

export function recordTopicResult(
  p: Profile,
  topicKey: string,
  label: string,
  area: GalaxyType,
  planetId: string | undefined,
  correct: boolean
): Profile {
  const next = { ...(p.weakTopics || {}) };
  const existing = next[topicKey];
  if (!correct) {
    next[topicKey] = {
      label,
      area,
      planetId,
      misses: (existing?.misses || 0) + 1,
      streak: 0,
    };
  } else if (existing) {
    const newStreak = (existing.streak || 0) + 1;
    if (newStreak >= 3) {
      delete next[topicKey];
    } else {
      next[topicKey] = { ...existing, streak: newStreak };
    }
  }
  return { ...p, weakTopics: next };
}

export function getPriorityWeakTopic(p: Profile) {
  const entries = Object.entries(p.weakTopics || {});
  if (entries.length === 0) return null;
  entries.sort((a, b) => b[1].misses - a[1].misses);
  const [key, data] = entries[0];
  return { key, ...data };
}

export function unlockKnowledgeForMission(
  p: Profile,
  galaxy: GalaxyType,
  planetId?: string
): Profile {
  const set = new Set(p.unlockedKnowledgeIds || []);
  KNOWLEDGE_CARDS.forEach((c) => {
    if (c.alwaysUnlocked) set.add(c.id);
    if (planetId && c.triggerPlanetId === planetId) set.add(c.id);
    if (c.triggerGalaxy === galaxy && !c.triggerPlanetId) set.add(c.id);
  });
  return { ...p, unlockedKnowledgeIds: Array.from(set) };
}

export function unlockKnowledgeForBibleStory(p: Profile, storyId: string): Profile {
  const set = new Set(p.unlockedKnowledgeIds || []);
  KNOWLEDGE_CARDS.forEach((c) => {
    if (c.triggerStoryId === storyId) set.add(c.id);
  });
  return { ...p, unlockedKnowledgeIds: Array.from(set) };
}
export const SETTINGS_KEY = 'al_espacio_settings_v1';
export const BACKUP_BEFORE_MIGRATION_KEY = 'backup_before_migration';
export const LEGACY_PROFILE_KEYS = [
  'al_espacio_v1',
  'al_espacio_profiles',
  'al_espacio',
  'aprendo_y_me_divierto_profiles',
  'astromente_profiles_v1',
];

export const DEFAULT_DAILY_GOAL = 3;
export const DEFAULT_ARCADE_MINUTES = 10;
export const ARCADE_TIME_UP_MESSAGE =
  '¡Excelente trabajo hoy, comandante! Tu tiempo de premio terminó. Nos vemos mañana para una nueva aventura de aprendizaje';

export const DEFAULT_SETTINGS: ParentSettings = {
  dailyLimitMinutes: 0, // 0 = sin límite
  voiceEnabled: true,
  voiceName: '',
  voiceRate: 0.94,
  sfxEnabled: true,
  calmMode: false,
  dailyGoalRequired: DEFAULT_DAILY_GOAL,
  arcadeDailyMinutes: DEFAULT_ARCADE_MINUTES,
};

export function formatMmSs(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds || 0));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export function getEffectiveDailyGoal(p: Profile, settings?: ParentSettings): number {
  const raw = settings?.dailyGoalRequired ?? p.dailyGoalRequired ?? DEFAULT_DAILY_GOAL;
  return Math.max(1, Math.min(20, Math.round(raw)));
}

export function getEffectiveArcadeDailySeconds(settings?: ParentSettings): number {
  const mins = settings?.arcadeDailyMinutes ?? DEFAULT_ARCADE_MINUTES;
  return Math.max(60, Math.min(120 * 60, Math.round(mins * 60)));
}

export function isArcadeGoalMet(p: Profile, settings?: ParentSettings): boolean {
  const today = todayKey();
  if (p.lastStudyDate !== today) {
    return false;
  }
  if (p.arcadeUnlockedTodayByParent) return true;
  return (p.dailyMissionsCompleted || 0) >= getEffectiveDailyGoal(p, settings);
}

/**
 * Ensures daily fuel fields exist and resets daily progress on a new calendar day.
 * Never overwrites remaining seconds on the SAME day (preserves 0 if already used up).
 */
export function syncDailyFuel(p: Profile, settings?: ParentSettings): Profile {
  const today = todayKey();
  const goal = getEffectiveDailyGoal(p, settings);
  const defaultSec = getEffectiveArcadeDailySeconds(settings);

  if (p.lastStudyDate !== today) {
    return {
      ...p,
      lastStudyDate: today,
      dailyMissionsCompleted: 0,
      dailyGoalRequired: goal,
      arcadeSecondsRemaining: defaultSec,
      arcadeUnlockedTodayByParent: false,
    };
  }

  const missions = Number.isFinite(p.dailyMissionsCompleted)
    ? Math.max(0, Math.floor(Number(p.dailyMissionsCompleted)))
    : 0;
  const remaining = Number.isFinite(p.arcadeSecondsRemaining)
    ? Math.max(0, Math.floor(Number(p.arcadeSecondsRemaining)))
    : defaultSec;

  if (
    p.dailyMissionsCompleted === missions &&
    p.dailyGoalRequired === goal &&
    p.arcadeSecondsRemaining === remaining &&
    typeof p.arcadeUnlockedTodayByParent === 'boolean'
  ) {
    return p;
  }

  return {
    ...p,
    lastStudyDate: today,
    dailyMissionsCompleted: missions,
    dailyGoalRequired: goal,
    arcadeSecondsRemaining: remaining,
    arcadeUnlockedTodayByParent: Boolean(p.arcadeUnlockedTodayByParent),
  };
}

export function incrementDailyMission(p: Profile, settings?: ParentSettings): Profile {
  const synced = syncDailyFuel(p, settings);
  return {
    ...synced,
    lastStudyDate: todayKey(),
    dailyMissionsCompleted: (synced.dailyMissionsCompleted || 0) + 1,
  };
}

export function todayKey(): string {
  return new Date().toLocaleDateString('en-CA');
}

export function yesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toLocaleDateString('en-CA');
}

export function createDefaultProfile(name: string): Profile {
  const cleanName = name.trim().replace(/\s+/g, ' ').slice(0, 16);
  const today = todayKey();
  return {
    id: `p${Date.now()}${Math.floor(Math.random() * 1000)}`,
    name: cleanName,
    stars: 0,
    streak: 1,
    bestStreak: 1,
    goldenRuns: 0,
    rescuesCompleted: 0,
    missionsCompleted: 0,
    avatar: {
      shape: 'astro',
      color: '#22d3ee',
      visor: 'happy',
      acc: 'none',
      pet: 'starling',
      trail: 'cyan',
    },
    ship: {
      hullColor: '#22d3ee',
      engineLevel: 1,
      wingStyle: 'classic',
    },
    unlockedShapes: ['astro', 'cat', 'robot', 'fox', 'cube'],
    unlockedAcc: ['none'],
    unlockedPets: ['none', 'starling'],
    unlockedTrails: ['none', 'cyan'],
    unlockedWings: ['classic'],
    unlockedEngines: [1],
    unlockedBadges: [],
    masteredTopics: {
      math: [],
      reading: [],
      time: [],
      moral: [],
      music: [],
    },
    topicMastery: {
      math: 0,
      reading: 0,
      time: 0,
      moral: 0,
      music: 0,
    },
    planetProgress: {},
    skills: {
      math: { level: 1, mastery: 0, correct: 0, attempts: 0, streak: 0, tutorCount: 0 },
      reading: { level: 1, mastery: 0, correct: 0, attempts: 0, streak: 0, tutorCount: 0 },
      time: { level: 1, mastery: 0, correct: 0, attempts: 0, streak: 0, tutorCount: 0 },
      moral: { level: 1, mastery: 0, correct: 0, attempts: 0, streak: 0, tutorCount: 0 },
      music: { level: 1, mastery: 0, correct: 0, attempts: 0, streak: 0, tutorCount: 0 },
    },
    readHistory: [],
    moralHistory: [],
    daily: {
      date: today,
      streak: 1,
      usageSeconds: 0,
    },
    skillHistory: [],
    synergyPoints: 0,
    perseveranceCount: 0,
    ideasCreated: 0,
    calmSessions: 0,
    offlineMissionsDone: 0,
    todayActivities: [],
    lastActivityDate: today,
    emotionLog: [],
    discoveryNodes: [],
    savedIdeas: [],
    gritScore: 0,
    curiosityCount: 0,
    zdpMap: {},
    sessionTelemetry: [],
    savedDrawings: [],
    cosmicPet: {
      name: 'Lumi',
      xp: 0,
      happiness: 85,
      fedCount: 0,
      lastCaredDate: today,
      hunger: 80,
      cleanliness: 85,
      affection: 85,
      wisdom: 10,
      bondPoints: 0,
      equippedPetSkin: undefined,
      unlockedPetSkins: [],
      wisdomVerses: [],
      wisdomStories: [],
      careActionsTotal: 0,
    },
    bibleProgress: {},
    bibleHistory: [],
    gratitudeEntries: [],
    lastStudyDate: today,
    dailyMissionsCompleted: 0,
    dailyGoalRequired: DEFAULT_DAILY_GOAL,
    arcadeSecondsRemaining: DEFAULT_ARCADE_MINUTES * 60,
    arcadeUnlockedTodayByParent: false,
    ageStage: 'primaria_baja',
    lastMoodCheckDate: undefined,
    unlockedSkins: [],
    equippedSkinId: undefined,
    unlockedGarments: [],
    weakTopics: {},
    unlockedKnowledgeIds: ['sci_sun', 'bib_adam', 'mus_scale'],
    lastChurchAttendanceDate: undefined,
    churchAttendanceHistory: [],
    churchWeeklyStreak: 0,
    unlockedWorlds: ['genesis'],
    equippedGuideAcc: 'none',
    unlockedGuideAccs: ['none'],
    cabinTheme: 'aurora',
    unlockedCabinThemes: ['aurora'],
    schemaVersion: CURRENT_SCHEMA_VERSION,
  };
}

export function ensureProfile(raw: Partial<Profile> & { name: string; unlocked?: string[] }): Profile {
  const base = createDefaultProfile(raw.name);
  const today = todayKey();
  const prevDaily = raw.daily as Partial<Profile['daily']> | undefined;
  const isSameDay = prevDaily?.date === today;

  const unlockedAcc = Array.isArray(raw.unlockedAcc)
    ? raw.unlockedAcc
    : Array.isArray(raw.unlocked)
      ? raw.unlocked
      : ['none'];

  const skills: Profile['skills'] = {
    math: { ...base.skills.math, ...(raw.skills?.math || {}) },
    reading: { ...base.skills.reading, ...(raw.skills?.reading || {}) },
    time: { ...base.skills.time, ...(raw.skills?.time || {}) },
    moral: { ...base.skills.moral, ...(raw.skills?.moral || {}) },
    music: { ...base.skills.music, ...(raw.skills?.music || {}) },
  };

  skills.math.level = Math.max(1, Math.min(6, Math.round(skills.math.level || 1)));
  skills.reading.level = Math.max(1, Math.min(4, Math.round(skills.reading.level || 1)));
  skills.time.level = Math.max(1, Math.min(4, Math.round(skills.time.level || 1)));
  skills.moral.level = Math.max(1, Math.min(4, Math.round(skills.moral.level || 1)));
  skills.music.level = Math.max(1, Math.min(4, Math.round(skills.music.level || 1)));

  const planetProgress: Record<string, number> = {
    ...(raw.planetProgress && typeof raw.planetProgress === 'object' ? raw.planetProgress : {}),
  };

  // Clamp any existing values cleanly
  Object.keys(planetProgress).forEach((k) => {
    const v = Number(planetProgress[k]);
    planetProgress[k] = Number.isFinite(v) ? Math.max(0, Math.min(100, Math.round(v))) : 0;
  });

  // Backward-compat migration: seed mastered planet progress from old masteredTopics if empty
  if (Array.isArray(raw.masteredTopics?.math)) {
    const map = ['math_add', 'math_sub', 'math_mul', 'math_div', 'math_frac'];
    raw.masteredTopics.math.forEach((lvl) => {
      const pid = map[lvl - 1];
      if (pid && !planetProgress[pid]) planetProgress[pid] = 100;
    });
  }

  const profile: Profile = {
    ...base,
    ...raw,
    name: String(raw.name || 'Explorador').trim().slice(0, 16),
    stars: Number.isFinite(raw.stars) ? Math.max(0, Number(raw.stars)) : base.stars,
    streak: Number.isFinite(raw.streak) ? Math.max(0, Number(raw.streak)) : 1,
    bestStreak: Number.isFinite(raw.bestStreak)
      ? Math.max(raw.bestStreak!, raw.streak || 0)
      : Math.max(prevDaily?.streak || 0, raw.streak || 1),
    goldenRuns: Number.isFinite(raw.goldenRuns) ? raw.goldenRuns! : 0,
    rescuesCompleted: Number.isFinite(raw.rescuesCompleted) ? raw.rescuesCompleted! : 0,
    missionsCompleted: Number.isFinite(raw.missionsCompleted) ? raw.missionsCompleted! : 0,
    avatar: {
      ...base.avatar,
      ...(raw.avatar || {}),
      trail: raw.avatar?.trail || base.avatar.trail,
    },
    ship: {
      ...base.ship,
      ...(raw.ship || {}),
    },
    unlockedShapes: Array.from(
      new Set(['astro', 'cat', 'robot', 'fox', 'cube', ...(raw.unlockedShapes || [])])
    ),
    unlockedAcc: Array.from(new Set(['none', ...unlockedAcc])),
    unlockedPets: Array.from(new Set(['none', 'starling', ...(raw.unlockedPets || [])])),
    unlockedTrails: Array.from(new Set(['none', 'cyan', ...(raw.unlockedTrails || [])])),
    unlockedWings: Array.from(new Set(['classic', ...(raw.unlockedWings || [])])),
    unlockedEngines: Array.from(new Set([1, ...(raw.unlockedEngines || [])])),
    unlockedBadges: Array.isArray(raw.unlockedBadges) ? raw.unlockedBadges : [],
    masteredTopics: {
      math: Array.isArray(raw.masteredTopics?.math) ? raw.masteredTopics.math : [],
      reading: Array.isArray(raw.masteredTopics?.reading) ? raw.masteredTopics.reading : [],
      time: Array.isArray(raw.masteredTopics?.time) ? raw.masteredTopics.time : [],
      moral: Array.isArray(raw.masteredTopics?.moral) ? raw.masteredTopics.moral : [],
      music: Array.isArray(raw.masteredTopics?.music) ? raw.masteredTopics.music : [],
    },
    topicMastery: {
      math: Number.isFinite(raw.topicMastery?.math) ? Math.max(0, Math.min(100, raw.topicMastery!.math)) : 0,
      reading: Number.isFinite(raw.topicMastery?.reading) ? Math.max(0, Math.min(100, raw.topicMastery!.reading)) : 0,
      time: Number.isFinite(raw.topicMastery?.time) ? Math.max(0, Math.min(100, raw.topicMastery!.time)) : 0,
      moral: Number.isFinite(raw.topicMastery?.moral) ? Math.max(0, Math.min(100, raw.topicMastery!.moral)) : 0,
      music: Number.isFinite(raw.topicMastery?.music) ? Math.max(0, Math.min(100, raw.topicMastery!.music)) : 0,
    },
    planetProgress,
    skills,
    readHistory: Array.isArray(raw.readHistory) ? raw.readHistory : [],
    moralHistory: Array.isArray(raw.moralHistory) ? raw.moralHistory : [],
    daily: {
      date: prevDaily?.date || today,
      streak: Number.isFinite(prevDaily?.streak) ? prevDaily!.streak! : raw.streak || 1,
      usageSeconds: isSameDay && Number.isFinite(prevDaily?.usageSeconds) ? prevDaily!.usageSeconds! : 0,
    },
    skillHistory: Array.isArray(raw.skillHistory) ? raw.skillHistory.slice(-240) : [],
    dailyEmotion: raw.dailyEmotion,
    emotionLog: Array.isArray(raw.emotionLog) ? raw.emotionLog.slice(-60) : [],
    synergyPoints: Number.isFinite(raw.synergyPoints) ? Math.max(0, Number(raw.synergyPoints)) : 0,
    perseveranceCount: Number.isFinite(raw.perseveranceCount) ? Math.max(0, Number(raw.perseveranceCount)) : 0,
    ideasCreated: Number.isFinite(raw.ideasCreated) ? Math.max(0, Number(raw.ideasCreated)) : 0,
    calmSessions: Number.isFinite(raw.calmSessions) ? Math.max(0, Number(raw.calmSessions)) : 0,
    offlineMissionsDone: Number.isFinite(raw.offlineMissionsDone) ? Math.max(0, Number(raw.offlineMissionsDone)) : 0,
    todayActivities: raw.lastActivityDate === today && Array.isArray(raw.todayActivities) ? raw.todayActivities : [],
    lastActivityDate: raw.lastActivityDate || today,
    discoveryNodes: Array.isArray(raw.discoveryNodes) ? raw.discoveryNodes.slice(-50) : [],
    savedIdeas: Array.isArray(raw.savedIdeas) ? raw.savedIdeas.slice(-6) : [],
    gritScore: Number.isFinite(raw.gritScore) ? Math.max(0, Number(raw.gritScore)) : 0,
    curiosityCount: Number.isFinite(raw.curiosityCount) ? Math.max(0, Number(raw.curiosityCount)) : 0,
    zdpMap: raw.zdpMap && typeof raw.zdpMap === 'object' ? raw.zdpMap : {},
    sessionTelemetry: Array.isArray(raw.sessionTelemetry) ? raw.sessionTelemetry.slice(-80) : [],
    savedDrawings: Array.isArray(raw.savedDrawings) ? raw.savedDrawings.slice(-8) : [],
    cosmicPet: raw.cosmicPet
      ? {
          name: String(raw.cosmicPet.name || 'Lumi').slice(0, 14),
          xp: Number.isFinite(raw.cosmicPet.xp) ? Math.max(0, Number(raw.cosmicPet.xp)) : 0,
          happiness: Number.isFinite(raw.cosmicPet.happiness)
            ? Math.max(0, Math.min(100, Number(raw.cosmicPet.happiness)))
            : 85,
          fedCount: Number.isFinite(raw.cosmicPet.fedCount) ? Math.max(0, Number(raw.cosmicPet.fedCount)) : 0,
          lastCaredDate: raw.cosmicPet.lastCaredDate || today,
          hunger: Number.isFinite(raw.cosmicPet.hunger)
            ? Math.max(0, Math.min(100, Number(raw.cosmicPet.hunger)))
            : 80,
          cleanliness: Number.isFinite(raw.cosmicPet.cleanliness)
            ? Math.max(0, Math.min(100, Number(raw.cosmicPet.cleanliness)))
            : 85,
          affection: Number.isFinite(raw.cosmicPet.affection)
            ? Math.max(0, Math.min(100, Number(raw.cosmicPet.affection)))
            : 85,
          wisdom: Number.isFinite(raw.cosmicPet.wisdom)
            ? Math.max(0, Math.min(100, Number(raw.cosmicPet.wisdom)))
            : 10,
          bondPoints: Number.isFinite(raw.cosmicPet.bondPoints)
            ? Math.max(0, Number(raw.cosmicPet.bondPoints))
            : 0,
          equippedPetSkin:
            typeof raw.cosmicPet.equippedPetSkin === 'string'
              ? raw.cosmicPet.equippedPetSkin
              : undefined,
          unlockedPetSkins: Array.isArray(raw.cosmicPet.unlockedPetSkins)
            ? Array.from(new Set(raw.cosmicPet.unlockedPetSkins))
            : [],
          wisdomVerses: Array.isArray(raw.cosmicPet.wisdomVerses)
            ? raw.cosmicPet.wisdomVerses.slice(-40)
            : [],
          wisdomStories: Array.isArray(raw.cosmicPet.wisdomStories)
            ? raw.cosmicPet.wisdomStories.slice(-40)
            : [],
          careActionsTotal: Number.isFinite(raw.cosmicPet.careActionsTotal)
            ? Math.max(0, Number(raw.cosmicPet.careActionsTotal))
            : Number(raw.cosmicPet.fedCount || 0),
        }
      : base.cosmicPet,
    bibleProgress: raw.bibleProgress && typeof raw.bibleProgress === 'object' ? raw.bibleProgress : {},
    bibleReadToday: raw.bibleReadToday,
    bibleHistory: Array.isArray(raw.bibleHistory) ? raw.bibleHistory.slice(-40) : [],
    gratitudeEntries: Array.isArray(raw.gratitudeEntries) ? raw.gratitudeEntries.slice(-40) : [],
    lastStudyDate: typeof raw.lastStudyDate === 'string' && raw.lastStudyDate ? raw.lastStudyDate : today,
    dailyMissionsCompleted: Number.isFinite(raw.dailyMissionsCompleted)
      ? Math.max(0, Math.floor(Number(raw.dailyMissionsCompleted)))
      : 0,
    dailyGoalRequired: Number.isFinite(raw.dailyGoalRequired)
      ? Math.max(1, Math.min(20, Math.round(Number(raw.dailyGoalRequired))))
      : DEFAULT_DAILY_GOAL,
    arcadeSecondsRemaining: Number.isFinite(raw.arcadeSecondsRemaining)
      ? Math.max(0, Math.floor(Number(raw.arcadeSecondsRemaining)))
      : DEFAULT_ARCADE_MINUTES * 60,
    arcadeUnlockedTodayByParent:
      raw.lastStudyDate === today ? Boolean(raw.arcadeUnlockedTodayByParent) : false,
    ageStage:
      raw.ageStage === 'bebes' ||
      raw.ageStage === 'inicial' ||
      raw.ageStage === 'primaria_baja' ||
      raw.ageStage === 'primaria_alta' ||
      raw.ageStage === 'adolescentes'
        ? raw.ageStage
        : 'primaria_baja',
    lastMoodCheckDate:
      typeof raw.lastMoodCheckDate === 'string' && raw.lastMoodCheckDate
        ? raw.lastMoodCheckDate
        : raw.dailyEmotion?.date,
    unlockedSkins: Array.isArray(raw.unlockedSkins) ? Array.from(new Set(raw.unlockedSkins)) : [],
    equippedSkinId: typeof raw.equippedSkinId === 'string' ? raw.equippedSkinId : undefined,
    unlockedGarments: Array.isArray(raw.unlockedGarments)
      ? Array.from(new Set(raw.unlockedGarments))
      : [],
    weakTopics: raw.weakTopics && typeof raw.weakTopics === 'object' ? raw.weakTopics : {},
    unlockedKnowledgeIds: Array.from(
      new Set(['sci_sun', 'bib_adam', 'mus_scale', ...(raw.unlockedKnowledgeIds || [])])
    ),
    lastChurchAttendanceDate:
      typeof raw.lastChurchAttendanceDate === 'string' && raw.lastChurchAttendanceDate
        ? raw.lastChurchAttendanceDate
        : undefined,
    churchAttendanceHistory: Array.isArray(raw.churchAttendanceHistory)
      ? Array.from(new Set(raw.churchAttendanceHistory)).sort()
      : [],
    churchWeeklyStreak: computeChurchWeeklyStreak(
      Array.isArray(raw.churchAttendanceHistory) ? raw.churchAttendanceHistory : []
    ),
    unlockedWorlds: Array.from(
      new Set(['genesis', ...(Array.isArray(raw.unlockedWorlds) ? raw.unlockedWorlds : [])])
    ),
    equippedGuideAcc:
      typeof raw.equippedGuideAcc === 'string' && raw.equippedGuideAcc
        ? raw.equippedGuideAcc
        : 'none',
    unlockedGuideAccs: Array.from(
      new Set(['none', ...(Array.isArray(raw.unlockedGuideAccs) ? raw.unlockedGuideAccs : [])])
    ),
    cabinTheme:
      raw.cabinTheme === 'aurora' ||
      raw.cabinTheme === 'emerald' ||
      raw.cabinTheme === 'solar' ||
      raw.cabinTheme === 'nebula'
        ? raw.cabinTheme
        : 'aurora',
    unlockedCabinThemes: Array.from(
      new Set(['aurora', ...(Array.isArray(raw.unlockedCabinThemes) ? raw.unlockedCabinThemes : [])])
    ),
    cadetLog: raw.cadetLog && typeof raw.cadetLog === 'object' ? raw.cadetLog : {},
    cadetHabitRewardDate:
      typeof raw.cadetHabitRewardDate === 'string' ? raw.cadetHabitRewardDate : undefined,
    lastHygieneOrPrayerAt:
      typeof raw.lastHygieneOrPrayerAt === 'number' && Number.isFinite(raw.lastHygieneOrPrayerAt)
        ? raw.lastHygieneOrPrayerAt
        : undefined,
    earthMissionsDone: Array.isArray(raw.earthMissionsDone)
      ? Array.from(new Set(raw.earthMissionsDone))
      : [],
    characterBadges: Array.from(new Set(raw.characterBadges || [])),
    englishProgress:
      raw.englishProgress && typeof raw.englishProgress === 'object' ? raw.englishProgress : {},
    englishMissionsDone: Array.isArray(raw.englishMissionsDone)
      ? Array.from(new Set(raw.englishMissionsDone))
      : [],
    territoryProgress: (() => {
      const tp: Record<string, number> =
        raw.territoryProgress && typeof raw.territoryProgress === 'object'
          ? { ...raw.territoryProgress }
          : {};
      // Safe lossless migration from previous structures into 7-Galaxy unique territory IDs
      const bp = raw.bibleProgress && typeof raw.bibleProgress === 'object' ? raw.bibleProgress : {};
      if ((bp.creation || 0) > 0 || (bp.adam_eve || 0) > 0) tp.g01_gen_origins = Math.max(tp.g01_gen_origins || 0, 100);
      if ((bp.noah || 0) > 0) tp.g01_gen_flood = Math.max(tp.g01_gen_flood || 0, 100);
      if ((bp.david || 0) > 0 || (bp.daniel || 0) > 0) tp.g01_her_brave = Math.max(tp.g01_her_brave || 0, 100);
      if ((bp.joseph || 0) > 0 || (bp.red_sea || 0) > 0) tp.g01_her_promise = Math.max(tp.g01_her_promise || 0, 100);
      if ((bp.samaritan || 0) > 0) tp.g01_jes_love = Math.max(tp.g01_jes_love || 0, 100);
      if ((bp.storm || 0) > 0 || (bp.lost_sheep || 0) > 0) tp.g01_jes_miracles = Math.max(tp.g01_jes_miracles || 0, 100);

      const ep = raw.englishProgress && typeof raw.englishProgress === 'object' ? raw.englishProgress : {};
      if ((ep.family || 0) >= 100) tp.g02_en_family = 100;
      if ((ep.greetings || 0) >= 100) tp.g02_en_magic = 100;
      if ((ep.body_habits || 0) >= 100) tp.g02_en_body = 100;
      if ((ep.colors_animals || 0) >= 100) tp.g02_en_colors = 100;

      if ((planetProgress.read_puzzle || 0) >= 100) tp.g02_read_decode = Math.max(tp.g02_read_decode || 0, 100);
      if ((planetProgress.time_tense || 0) >= 100) tp.g02_gram_tenses = Math.max(tp.g02_gram_tenses || 0, 100);
      if ((planetProgress.math_add || 0) >= 100 || (planetProgress.math_sub || 0) >= 100) {
        tp.g03_op_addsub = Math.max(tp.g03_op_addsub || 0, 100);
      }
      if ((planetProgress.math_mul || 0) >= 100 || (planetProgress.math_div || 0) >= 100) {
        tp.g03_op_muldiv = Math.max(tp.g03_op_muldiv || 0, 100);
      }
      if ((planetProgress.math_frac || 0) >= 100 || (planetProgress.math_eq || 0) >= 100) {
        tp.g03_frac_parts = Math.max(tp.g03_frac_parts || 0, 100);
      }
      if ((planetProgress.mus_rhythm || 0) >= 100) tp.g07_mus_pulse = Math.max(tp.g07_mus_pulse || 0, 100);
      if ((planetProgress.mus_notes || 0) >= 100) tp.g07_mus_bells = Math.max(tp.g07_mus_bells || 0, 100);
      if ((raw.emotionLog?.length || 0) > 0) tp.g06_em_self = Math.max(tp.g06_em_self || 0, 100);
      if ((raw.savedDrawings?.length || 0) > 0) tp.g07_art_free = Math.max(tp.g07_art_free || 0, 100);
      if ((raw.curiosityCount || 0) > 0) tp.g04_mat_matter = Math.max(tp.g04_mat_matter || 0, 100);
      return tp;
    })(),
    territoryEarthDone: (() => {
      const done = new Set<string>(
        Array.isArray(raw.territoryEarthDone) ? raw.territoryEarthDone : []
      );
      const em = Array.isArray(raw.englishMissionsDone) ? raw.englishMissionsDone : [];
      if (em.includes('family')) done.add('g02_en_family');
      if (em.includes('greetings')) done.add('g02_en_magic');
      if (em.includes('body_habits')) done.add('g02_en_body');
      if (em.includes('colors_animals')) done.add('g02_en_colors');
      return Array.from(done);
    })(),
    schemaVersion: CURRENT_SCHEMA_VERSION,
  };

  return checkAndUnlockBadges(syncDailyFuel(profile)).profile;
}

/**
 * Lossless migration helper: preserves 100% of an older profile's data
 * (id, name, stars, streak, avatar, unlocked skins/items, skills, history),
 * maps prior progress into the 4 Galaxies and ZDP map without resetting to zero,
 * and fills ONLY missing new fields with safe defaults.
 */
export function migrateProfile(
  raw: Partial<Profile> & {
    name: string;
    unlocked?: string[];
    emotionalState?: { date?: string; emotion?: EmotionKey };
    discoveryTree?: DiscoveryNode[];
  }
): Profile {
  const base = ensureProfile(raw);
  const today = todayKey();

  // Preserve previous id strictly if valid
  if (raw.id && typeof raw.id === 'string') {
    base.id = raw.id;
  }

  // Carry over legacy aliases if present
  if (!base.dailyEmotion && raw.emotionalState?.emotion) {
    base.dailyEmotion = {
      date: raw.emotionalState.date || today,
      emotion: raw.emotionalState.emotion,
    };
  }
  if ((!base.discoveryNodes || base.discoveryNodes.length === 0) && Array.isArray(raw.discoveryTree)) {
    base.discoveryNodes = raw.discoveryTree.slice(-50);
  }

  // Seed planetProgress & zdpMap from prior skills/masteredTopics so nothing ever resets to zero
  const nextPlanetProgress = { ...base.planetProgress };
  const nextZdp: Record<string, ZdpSkillRecord> = { ...(base.zdpMap || {}) };

  const seedGalaxy = (g: GalaxyType) => {
    const sk = base.skills[g];
    const planets = PLANET_CATALOG[g];
    const masteredSet = new Set(base.masteredTopics[g] || []);
    planets.forEach((pl) => {
      const priorPct = nextPlanetProgress[pl.id] || 0;
      let inferred = priorPct;
      if (masteredSet.has(pl.level) || pl.level < sk.level) {
        inferred = Math.max(inferred, 100);
      } else if (pl.level === sk.level && sk.mastery > 0) {
        inferred = Math.max(inferred, Math.min(95, sk.mastery));
      }
      if (inferred > 0) nextPlanetProgress[pl.id] = inferred;

      if (inferred > 0 && !nextZdp[pl.id]) {
        nextZdp[pl.id] = {
          skillKey: pl.id,
          label: pl.name,
          area: g,
          mastery: inferred,
          attempts: Math.max(1, sk.attempts || 1),
          successes: Math.max(1, sk.correct || 1),
          consecutiveMisses: 0,
          recoveredCount: 0,
          lastPracticedAt: today,
          nextReviewAt: today,
          reviewStage: inferred >= 100 ? 2 : 0,
          lastScaffoldLayer: 0,
        };
      }
    });
  };

  (['math', 'reading', 'time', 'moral', 'music'] as GalaxyType[]).forEach(seedGalaxy);

  return checkAndUnlockBadges({
    ...base,
    planetProgress: nextPlanetProgress,
    zdpMap: nextZdp,
    schemaVersion: CURRENT_SCHEMA_VERSION,
  }).profile;
}

export function appendDiscovery(
  p: Profile,
  title: string,
  kind: DiscoveryNode['kind']
): DiscoveryNode[] {
  const node: DiscoveryNode = {
    id: `d${Date.now()}${Math.floor(Math.random() * 999)}`,
    date: todayKey(),
    title,
    kind,
  };
  return [...(p.discoveryNodes || []).slice(-49), node];
}

export function appendTodayActivity(p: Profile, label: string): { todayActivities: string[]; lastActivityDate: string } {
  const today = todayKey();
  const base = p.lastActivityDate === today ? (p.todayActivities || []) : [];
  const next = base.includes(label) ? base : [...base.slice(-11), label];
  return { todayActivities: next, lastActivityDate: today };
}

export function recordEmotion(p: Profile, emotion: EmotionKey, source: 'checkin' | 'planet'): Profile {
  const today = todayKey();
  const emotionLog = [...(p.emotionLog || []).slice(-59), { date: today, emotion, source }];
  return {
    ...p,
    dailyEmotion: { date: today, emotion },
    lastMoodCheckDate: source === 'checkin' ? today : p.lastMoodCheckDate,
    emotionLog,
    discoveryNodes: appendDiscovery(p, `Registró emoción: ${emotion}`, 'emotion'),
  };
}

export function touchDailyStreak(p: Profile, settings?: ParentSettings): Profile {
  const today = todayKey();
  const next = { ...p, daily: { ...p.daily } };
  if (next.daily.date !== today) {
    next.daily.streak = next.daily.date === yesterdayKey() ? next.daily.streak + 1 : 1;
    next.daily.date = today;
    next.daily.usageSeconds = 0;
  }
  next.streak = Math.max(1, next.daily.streak);
  next.bestStreak = Math.max(next.bestStreak || 0, next.streak);
  return checkAndUnlockBadges(syncDailyFuel(next, settings)).profile;
}

export function checkAndUnlockBadges(p: Profile): { profile: Profile; newlyUnlocked: string[] } {
  const current = new Set(p.unlockedBadges);
  const newlyUnlocked: string[] = [];
  for (const b of BADGE_DEFS) {
    if (!current.has(b.id) && b.check(p)) {
      current.add(b.id);
      newlyUnlocked.push(b.id);
    }
  }
  if (newlyUnlocked.length === 0) return { profile: p, newlyUnlocked };
  return {
    profile: { ...p, unlockedBadges: Array.from(current) },
    newlyUnlocked,
  };
}

export function getRank(stars: number): SpaceRank {
  let rank = RANKS[0];
  for (const r of RANKS) {
    if (stars >= r.minStars) rank = r;
  }
  return rank;
}

function parseRawProfileList(rawText: string): Array<Partial<Profile> & { name: string }> {
  const parsed = JSON.parse(rawText);
  const list = Array.isArray(parsed) ? parsed : parsed?.profiles;
  if (!Array.isArray(list)) return [];
  return list.filter((x) => x && typeof x.name === 'string' && x.name.trim());
}

export function loadProfiles(): Profile[] {
  try {
    let rawText = localStorage.getItem(PROFILES_KEY);
    let sourceKey = PROFILES_KEY;
    let foundLegacy = false;

    // Rescue scan: check legacy keys if primary key is empty
    if (!rawText) {
      for (const legacyKey of LEGACY_PROFILE_KEYS) {
        const candidate = localStorage.getItem(legacyKey);
        if (candidate) {
          const parsed = parseRawProfileList(candidate);
          if (parsed.length > 0) {
            rawText = candidate;
            sourceKey = legacyKey;
            foundLegacy = true;
            break;
          }
        }
      }
    }

    if (!rawText) return [];

    const rawList = parseRawProfileList(rawText);
    if (!rawList.length) return [];

    // Check if any profile requires schema migration
    const needsMigration =
      foundLegacy ||
      rawList.some(
        (p) =>
          (p.schemaVersion ?? 0) < CURRENT_SCHEMA_VERSION ||
          p.gritScore === undefined ||
          p.zdpMap === undefined ||
          p.lastStudyDate === undefined ||
          p.dailyMissionsCompleted === undefined ||
          p.dailyGoalRequired === undefined ||
          p.arcadeSecondsRemaining === undefined ||
          p.ageStage === undefined ||
          p.unlockedSkins === undefined ||
          p.unlockedGarments === undefined ||
          p.weakTopics === undefined ||
          p.unlockedKnowledgeIds === undefined ||
          p.churchAttendanceHistory === undefined
      );

    if (needsMigration) {
      try {
        localStorage.setItem(
          BACKUP_BEFORE_MIGRATION_KEY,
          JSON.stringify({
            savedAt: new Date().toISOString(),
            sourceKey,
            data: rawList,
          })
        );
      } catch {
        // Ignore quota failure on safety backup
      }
    }

    const currentSettings = loadSettings();
    const migrated = rawList.map((x) => syncDailyFuel(migrateProfile(x), currentSettings));

    // Also merge any additional legacy profiles not yet present by name/id
    for (const legacyKey of LEGACY_PROFILE_KEYS) {
      if (legacyKey === sourceKey) continue;
      const legacyText = localStorage.getItem(legacyKey);
      if (!legacyText) continue;
      try {
        const legacyItems = parseRawProfileList(legacyText);
        legacyItems.forEach((item) => {
          const key = item.name.trim().toLowerCase();
          if (!migrated.some((m) => m.name.trim().toLowerCase() === key || (item.id && m.id === item.id))) {
            migrated.push(migrateProfile(item));
          }
        });
      } catch {
        // ignore corrupted legacy key
      }
    }

    if (needsMigration) {
      saveProfiles(migrated);
    }

    return migrated;
  } catch {
    return [];
  }
}

export function saveProfiles(profiles: Profile[]) {
  try {
    localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
  } catch {
    // storage full fallback
  }
}

export function loadSettings(): ParentSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
      dailyGoalRequired: Number.isFinite(parsed?.dailyGoalRequired)
        ? Math.max(1, Math.min(20, Math.round(Number(parsed.dailyGoalRequired))))
        : DEFAULT_DAILY_GOAL,
      arcadeDailyMinutes: Number.isFinite(parsed?.arcadeDailyMinutes)
        ? Math.max(1, Math.min(120, Math.round(Number(parsed.arcadeDailyMinutes))))
        : DEFAULT_ARCADE_MINUTES,
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings: ParentSettings) {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // ignore
  }
}

export function exportProfilesBackup(profiles: Profile[]) {
  const payload = {
    app: 'Al Espacio: Aprende y Juega',
    version: 5,
    exportedAt: new Date().toISOString(),
    profiles,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `respaldo_al_espacio_${todayKey()}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function parseProfilesBackup(text: string): Profile[] {
  const raw = JSON.parse(text);
  const list = Array.isArray(raw) ? raw : raw?.profiles;
  if (!Array.isArray(list)) throw new Error('Formato de respaldo inválido');
  const valid = list
    .filter((x) => x && typeof x.name === 'string' && x.name.trim())
    .map((x) => migrateProfile(x));
  if (!valid.length) throw new Error('El archivo no contiene perfiles');
  return valid;
}

export function getGalaxyMaxLevel(type: GalaxyType): number {
  return type === 'math' ? 6 : 4;
}
