import {
  EMOTION_DEFS,
  EmotionKey,
  GalaxyType,
  Profile,
  SessionTelemetryEntry,
  ZdpSkillRecord,
} from '../types';
import { appendDiscovery, todayKey } from './storage';

const REVIEW_INTERVAL_DAYS = [1, 2, 4, 7, 14];

function addDays(dateStr: string, days: number): string {
  const d = new Date(`${dateStr}T12:00:00`);
  if (Number.isNaN(d.getTime())) return todayKey();
  d.setDate(d.getDate() + days);
  return d.toLocaleDateString('en-CA');
}

export type ScaffoldLayer = 0 | 1 | 2 | 3;

/**
 * Computes the 3-layer Socratic scaffolding level from consecutive misses:
 * 0 = autonomous flow
 * 1 = Error 1: Socratic question
 * 2 = Error 2: Interactive step-by-step visual hint
 * 3 = Error 3+: Soft return to the planet's Didactic Moon
 */
export function getScaffoldLayer(consecutiveMisses: number): ScaffoldLayer {
  if (consecutiveMisses <= 0) return 0;
  if (consecutiveMisses === 1) return 1;
  if (consecutiveMisses === 2) return 2;
  return 3;
}

/**
 * Updates the Zone of Proximal Development (ZDP) record, spaced repetition date,
 * and Mindset gritScore (rewards retrying & succeeding after a mistake!).
 */
export function applyZdpAttempt(
  profile: Profile,
  params: {
    skillKey: string;
    label: string;
    area: GalaxyType;
    correct: boolean;
    scaffoldLayerUsed: ScaffoldLayer;
    wasRetryAfterMiss: boolean;
  }
): { nextProfile: Profile; gritAwarded: boolean; record: ZdpSkillRecord } {
  const today = todayKey();
  const prevMap = profile.zdpMap || {};
  const existing: ZdpSkillRecord = prevMap[params.skillKey] || {
    skillKey: params.skillKey,
    label: params.label,
    area: params.area,
    mastery: profile.planetProgress[params.skillKey] || 0,
    attempts: 0,
    successes: 0,
    consecutiveMisses: 0,
    recoveredCount: 0,
    lastPracticedAt: today,
    nextReviewAt: today,
    reviewStage: 0,
    lastScaffoldLayer: 0,
  };

  let mastery = existing.mastery;
  let consecutiveMisses = existing.consecutiveMisses;
  let reviewStage = existing.reviewStage;
  let recoveredCount = existing.recoveredCount;
  let gritAwarded = false;

  if (params.correct) {
    const gain = params.wasRetryAfterMiss ? 28 : 34;
    mastery = Math.min(100, mastery + gain);
    if (params.wasRetryAfterMiss || existing.consecutiveMisses > 0) {
      recoveredCount += 1;
      gritAwarded = true;
    }
    consecutiveMisses = 0;
    reviewStage = Math.min(REVIEW_INTERVAL_DAYS.length - 1, reviewStage + 1);
  } else {
    mastery = Math.max(0, mastery - 6); // Gentle adjustment, never punitive wipeout
    consecutiveMisses += 1;
    reviewStage = Math.max(0, reviewStage - 1);
  }

  const daysAhead = params.correct ? REVIEW_INTERVAL_DAYS[reviewStage] : 1;
  const record: ZdpSkillRecord = {
    ...existing,
    label: params.label,
    area: params.area,
    mastery,
    attempts: existing.attempts + 1,
    successes: existing.successes + (params.correct ? 1 : 0),
    consecutiveMisses,
    recoveredCount,
    lastPracticedAt: today,
    nextReviewAt: addDays(today, daysAhead),
    reviewStage,
    lastScaffoldLayer: params.scaffoldLayerUsed,
  };

  const nextProfile: Profile = {
    ...profile,
    gritScore: (profile.gritScore || 0) + (gritAwarded ? 1 : 0),
    zdpMap: {
      ...prevMap,
      [params.skillKey]: record,
    },
    discoveryNodes: gritAwarded
      ? appendDiscovery(profile, `Floreció por perseverar en ${params.label}`, 'effort')
      : profile.discoveryNodes,
  };

  return { nextProfile, gritAwarded, record };
}

export function appendSessionTelemetry(
  profile: Profile,
  entry: Omit<SessionTelemetryEntry, 'id' | 'date'>
): Profile {
  const full: SessionTelemetryEntry = {
    ...entry,
    id: `tel_${Date.now()}_${Math.floor(Math.random() * 999)}`,
    date: todayKey(),
  };
  return {
    ...profile,
    sessionTelemetry: [...(profile.sessionTelemetry || []).slice(-79), full],
  };
}

export function getZdpSummary(profile: Profile): {
  skills: ZdpSkillRecord[];
  dueToday: ZdpSkillRecord[];
  growing: ZdpSkillRecord[];
  flourishing: ZdpSkillRecord[];
} {
  const today = todayKey();
  const skills = Object.values(profile.zdpMap || {}).sort((a, b) => a.mastery - b.mastery);
  const dueToday = skills.filter((s) => s.nextReviewAt <= today && s.mastery < 100);
  const growing = skills.filter((s) => s.mastery < 80);
  const flourishing = skills.filter((s) => s.mastery >= 80);
  return { skills, dueToday, growing, flourishing };
}

/**
 * Generates an empathetic emotional summary and 3 conversation starter questions
 * in the style of Faber & Mazlish (describe without judging, validate feelings, invite reflection)
 * grounded directly in what the child practiced, felt, and overcame today.
 */
export function buildFaberMazlishBridge(profile: Profile): {
  emotionSummary: string;
  emotionDef?: (typeof EMOTION_DEFS)[number];
  questions: string[];
  todaySessions: SessionTelemetryEntry[];
} {
  const today = todayKey();
  const todayEmKey: EmotionKey | undefined =
    profile.dailyEmotion?.date === today ? profile.dailyEmotion.emotion : undefined;
  const emotionDef = EMOTION_DEFS.find((e) => e.id === todayEmKey);

  const todaySessions = (profile.sessionTelemetry || []).filter((s) => s.date === today);
  const recoveredToday = todaySessions.filter((s) => s.recovered).length;
  const totalMissesToday = todaySessions.reduce((acc, s) => acc + s.misses, 0);
  const usedVoiceToday = todaySessions.some((s) => s.usedVoiceDilemma);
  const lastSession = todaySessions[todaySessions.length - 1];

  const emotionSummary = emotionDef
    ? emotionDef.needsCalm
      ? `${profile.name} expresó sentir ${emotionDef.label.toLowerCase()} hoy y fue invitado a una respiración de nebulosa antes de jugar. ${
          recoveredToday > 0
            ? `Además superó ${recoveredToday} reto(s) después de equivocarse.`
            : 'Validar cómo se siente primero le ayuda a sentirse seguro para intentar cosas nuevas.'
        }`
      : `${profile.name} se conectó hoy desde la ${emotionDef.label.toLowerCase()}. ${
          todaySessions.length > 0
            ? `Completó ${todaySessions.length} sesión(es) explorando con calma y curiosidad.`
            : 'Un buen momento para preguntarle qué disfrutó más de su día.'
        }`
    : `Hoy todavía no se ha registrado emoción en el termómetro. Puedes invitar a ${profile.name} a ponerle un color a cómo se siente ahora.`;

  const questions: string[] = [];

  // Q1: Feeling validation (Faber & Mazlish)
  if (emotionDef) {
    if (emotionDef.needsCalm) {
      questions.push(
        `"Veo que hoy marcaste ${emotionDef.label.toLowerCase()} en tu termómetro. Suena a que algo se sintió difícil; si quieres contarme, aquí estoy solo para escucharte."`
      );
    } else {
      questions.push(
        `"Me dio gusto ver que hoy elegiste ${emotionDef.label.toLowerCase()}. ¿Qué parte del día te hizo sentir así por dentro?"`
      );
    }
  } else {
    questions.push(
      `"Si tu día de hoy tuviera un color como los de tu termómetro, ¿cuál elegirías y qué lo encendió?"`
    );
  }

  // Q2: Describe effort / perseverance specifically (Mindset + Faber & Mazlish)
  if (recoveredToday > 0 && lastSession) {
    questions.push(
      `"Noté que en ${lastSession.label} hubo ${totalMissesToday} intento(s) que no salieron a la primera y seguiste probando hasta descubrirlo. ¿Qué pista te ayudó más?"`
    );
  } else if (lastSession) {
    questions.push(
      `"Hoy estuviste explorando ${lastSession.label}. ¿Qué cosa nueva te dio más curiosidad o te gustó descubrir ahí?"`
    );
  } else if ((profile.todayActivities || []).length > 0) {
    const act = profile.todayActivities![profile.todayActivities!.length - 1];
    questions.push(
      `"Hoy visitaste ${act}. ¿Qué le explicarías a alguien de la familia sobre lo que hiciste ahí?"`
    );
  } else {
    questions.push(
      `"Cuando algo te parece difícil al principio, ¿qué te gusta hacer para darte una pausa y volver a intentarlo?"`
    );
  }

  // Q3: Autonomy, voice & values reflection
  if (usedVoiceToday) {
    questions.push(
      `"Hoy usaste tu propia voz para contar qué harías en un dilema social. ¿Cómo decidiste qué respuesta cuidaba mejor a los demás?"`
    );
  } else if ((profile.offlineMissionsDone || 0) > 0) {
    questions.push(
      `"¡Vi que hiciste un reto real fuera de la pantalla! ¿Cómo reaccionaron los demás o qué descubriste mientras lo hacías?"`
    );
  } else {
    questions.push(
      `"Si pudieras inventar una regla justa o una idea divertida para nuestra casa esta semana, ¿cuál se te ocurriría?"`
    );
  }

  return {
    emotionSummary,
    emotionDef,
    questions: questions.slice(0, 3),
    todaySessions,
  };
}
