import React, { useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Clock,
  Download,
  Feather,
  Fuel,
  Gift,
  Heart,
  Lock,
  MessageCircleHeart,
  Sparkles,
  Trash2,
  Unlock,
  Upload,
  Volume2,
} from 'lucide-react';
import {
  AGE_STAGE_META,
  AGE_STAGE_ORDER,
  AgeStage,
  EMOTION_DEFS,
  GALAXY_META,
  GALAXY_ORDER,
  ParentSettings,
  Profile,
} from '../types';
import { AvatarSVG, EmotionMonsterSVG, HoloPedestal } from '../components/VectorArt';
import { PWAInstallButton } from '../components/PWAInstallButton';
import { PrintableChurchQR } from '../components/PrintableChurchQR';
import { formatVoiceLabel, speakText } from '../lib/speech';
import { sfxOk, sfxSoftHint, sfxTap } from '../lib/audio';
import { buildFaberMazlishBridge, getZdpSummary } from '../lib/pedagogyEngine';
import { BIBLE_STORIES } from '../lib/bibleContent';
import {
  DEFAULT_ARCADE_MINUTES,
  DEFAULT_DAILY_GOAL,
  formatMmSs,
  getEffectiveDailyGoal,
  isArcadeGoalMet,
  todayKey,
} from '../lib/storage';

interface ParentsScreenProps {
  profile: Profile;
  settings: ParentSettings;
  voices: SpeechSynthesisVoice[];
  onUpdateSettings: (patch: Partial<ParentSettings>) => void;
  onSetAgeStage: (stage: AgeStage) => void;
  onSetDailyGoal: (goal: number) => void;
  onSetArcadeDailyMinutes: (minutes: number) => void;
  onGrantArcadeBonus: (extraSeconds: number) => void;
  onUnlockArcadeToday: () => void;
  onExportBackup: () => void;
  onImportBackup: (file: File) => void;
  onDeleteProfile: (id: string) => void;
  onNotify: (msg: string, tone?: 'ok' | 'warn') => void;
}

const GALAXIES = GALAXY_ORDER;
const LIMIT_OPTIONS = [0, 15, 30, 45, 60];
const DAILY_GOAL_OPTIONS = [2, 3, 5, 7];
const ARCADE_MIN_OPTIONS = [5, 10, 15, 20];

export const ParentsScreen: React.FC<ParentsScreenProps> = ({
  profile,
  settings,
  voices,
  onUpdateSettings,
  onSetAgeStage,
  onSetDailyGoal,
  onSetArcadeDailyMinutes,
  onGrantArcadeBonus,
  onUnlockArcadeToday,
  onExportBackup,
  onImportBackup,
  onDeleteProfile,
  onNotify,
}) => {
  const [unlocked, setUnlocked] = useState(false);
  const [inputAns, setInputAns] = useState('');
  const [gateErr, setGateErr] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const challenge = useMemo(() => {
    const a = 11 + Math.floor(Math.random() * 9);
    const b = 6 + Math.floor(Math.random() * 8);
    return { a, b, answer: a + b };
  }, []);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (Number(inputAns.trim()) === challenge.answer) {
      sfxOk();
      setUnlocked(true);
      setGateErr('');
    } else {
      sfxSoftHint();
      setGateErr('Resultado incorrecto. Inténtalo de nuevo.');
    }
  };

  if (!unlocked) {
    return (
      <main className="relative z-10 mx-auto max-w-md px-4 pt-12 pb-24">
        <section className="holo-panel holo-brackets-gold rounded-3xl p-7 text-center anim-pop-in">
          <div className="w-14 h-14 rounded-2xl holo-well border border-cyan-300/45 flex items-center justify-center mx-auto mb-4">
            <Lock className="w-6 h-6 text-cyan-300" />
          </div>
          <h1 className="font-display text-2xl font-bold text-white">
            Puente Familiar · Acceso
          </h1>
          <p className="text-sm text-slate-300 mt-1.5">
            Resuelve esta suma sencilla para entrar:
          </p>
          <div className="font-display text-3xl font-bold text-amber-300 tabular-nums my-5">
            {challenge.a} + {challenge.b} = ?
          </div>

          <form onSubmit={handleUnlock} className="space-y-3">
            <input
              type="number"
              inputMode="numeric"
              value={inputAns}
              onChange={(e) => {
                setInputAns(e.target.value);
                if (gateErr) setGateErr('');
              }}
              placeholder="Escribe la respuesta"
              className="w-full min-h-[52px] rounded-2xl border border-cyan-300/40 bg-[#07102a]/85 px-4 text-center text-lg font-mono text-white focus:border-cyan-300 focus:outline-none"
            />
            {gateErr && <p className="text-xs text-rose-300">{gateErr}</p>}
            <button
              type="submit"
              className="w-full min-h-[52px] rounded-2xl holo-btn-cyan font-display font-bold text-base"
            >
              Entrar
            </button>
          </form>
        </section>
      </main>
    );
  }

  const strongest = [...GALAXIES].sort(
    (a, b) => profile.skills[b].mastery - profile.skills[a].mastery
  )[0];
  const needsHelp = [...GALAXIES].sort(
    (a, b) => (profile.skills[b].tutorCount || 0) - (profile.skills[a].tutorCount || 0)
  )[0];
  const usageMin = Math.round((profile.daily.usageSeconds || 0) / 60);

  const bridge = buildFaberMazlishBridge(profile);
  const zdp = getZdpSummary(profile);
  const today = todayKey();
  const readTodayLog =
    profile.bibleReadToday?.date === today ? profile.bibleReadToday : undefined;
  const latestBibleLog =
    readTodayLog ||
    (profile.bibleHistory && profile.bibleHistory.length > 0
      ? profile.bibleHistory[profile.bibleHistory.length - 1]
      : undefined);
  const bibleStoryDef = latestBibleLog
    ? BIBLE_STORIES.find((s) => s.id === latestBibleLog.storyId)
    : undefined;
  const recentGratitudes = [...(profile.gratitudeEntries || [])].reverse().slice(0, 4);
  const todayGratitude = recentGratitudes.find((g) => g.date === today);
  const familyQuestions: string[] = [];

  if (bridge.questions[0]) familyQuestions.push(bridge.questions[0]);
  if (bibleStoryDef && readTodayLog) {
    familyQuestions.push(
      `Sobre "${bibleStoryDef.title}" (${bibleStoryDef.verseRef}): "${bibleStoryDef.familyQuestion}"`
    );
  } else if (bridge.questions[1]) {
    familyQuestions.push(bridge.questions[1]);
  }
  if (todayGratitude) {
    familyQuestions.push(
      `"Hoy diste gracias por '${todayGratitude.text}'. ¿Quieres que oremos juntos agradeciendo a Dios por eso?"`
    );
  } else if (bridge.questions[2]) {
    familyQuestions.push(bridge.questions[2]);
  }

  const totalBibleCompleted = Object.values(profile.bibleProgress || {}).filter((lv) => lv > 0).length;

  // Area summary cards matching the 4-card holographic grid in mockup
  const faithPct = Math.round((totalBibleCompleted / Math.max(1, BIBLE_STORIES.length)) * 100);
  const musicPct = profile.skills.music?.mastery || 0;
  const curiousPct = Math.round(
    ((profile.skills.math?.mastery || 0) +
      (profile.skills.reading?.mastery || 0) +
      (profile.skills.time?.mastery || 0)) /
      3
  );
  const gritPct = Math.min(100, Math.max(12, (profile.gritScore || 0) * 10 + (profile.streak || 0) * 6));

  return (
    <main className="relative z-10 mx-auto max-w-6xl px-3 sm:px-4 pt-5 pb-24 space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-white to-amber-200 tracking-tight">
            Puente Familiar — Acompaña su Crecimiento
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
            Reportes de {profile.name}, gratitudes, curiosidades y control parental en este dispositivo
          </p>
        </div>
        <button
          type="button"
          onClick={() => setUnlocked(false)}
          className="min-h-[40px] px-4 rounded-full holo-card-btn text-xs font-semibold text-cyan-100"
        >
          Bloquear
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* LEFT GOLD PANEL: Pulso Emocional y Espiritual */}
        <section className="lg:col-span-5 holo-panel-gold holo-brackets-gold rounded-3xl p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
              <MessageCircleHeart className="w-5 h-5 text-amber-300" />
              Pulso Emocional y Espiritual
            </h2>
            <span className="text-[11px] font-mono text-amber-200 tabular-nums">
              {usageMin} min hoy
            </span>
          </div>

          {/* Avatar + emotion card */}
          <div className="holo-well rounded-2xl p-4 flex items-center gap-3.5 border border-amber-300/25">
            <div className="relative flex flex-col items-center shrink-0">
              <AvatarSVG avatar={profile.avatar} size={64} mood="happy" />
              <HoloPedestal size={72} className="-mt-3 opacity-85" />
            </div>
            <div className="min-w-0 space-y-1">
              <div className="text-[11px] text-amber-200/85">Estado hoy:</div>
              <div className="font-display text-xl font-bold text-white flex items-center gap-2">
                <span
                  className="w-3.5 h-3.5 rounded-full shrink-0"
                  style={{ backgroundColor: bridge.emotionDef?.color || '#38bdf8' }}
                />
                {bridge.emotionDef ? bridge.emotionDef.label : 'Aún sin registrar'}
              </div>
              <p className="text-xs text-slate-300 leading-snug">{bridge.emotionSummary}</p>
            </div>
          </div>

          {/* Quick counters */}
          <div className="grid grid-cols-4 gap-2 text-center">
            <div className="holo-well rounded-xl py-2.5 px-1">
              <div className="font-display text-lg font-bold text-amber-300 tabular-nums">
                {profile.gritScore || 0}
              </div>
              <div className="text-[10px] text-slate-300">Flores</div>
            </div>
            <div className="holo-well rounded-xl py-2.5 px-1">
              <div className="font-display text-lg font-bold text-emerald-300 tabular-nums">
                {(profile.curiosityCount || 0) + (profile.ideasCreated || 0)}
              </div>
              <div className="text-[10px] text-slate-300">Curiosidad</div>
            </div>
            <div className="holo-well rounded-xl py-2.5 px-1">
              <div className="font-display text-lg font-bold text-rose-300 tabular-nums">
                {profile.synergyPoints || 0}
              </div>
              <div className="text-[10px] text-slate-300">Sinergia</div>
            </div>
            <div className="holo-well rounded-xl py-2.5 px-1">
              <div className="font-display text-lg font-bold text-sky-300 tabular-nums">
                {totalBibleCompleted}/{BIBLE_STORIES.length}
              </div>
              <div className="text-[10px] text-slate-300">Biblia</div>
            </div>
          </div>

          {/* Lo que compartió hoy */}
          <div className="holo-well rounded-2xl p-4 space-y-3 border border-cyan-300/20 flex-1">
            <h3 className="font-display text-sm font-bold text-cyan-200">
              Lo que {profile.name} compartió hoy
            </h3>

            <div className="space-y-1">
              <div className="text-[11px] font-semibold text-emerald-300 flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 fill-emerald-300" />
                Gratitud u Oración:
              </div>
              {recentGratitudes.length > 0 ? (
                <p className="text-xs text-white leading-relaxed">
                  “{recentGratitudes[0].text}”{' '}
                  <span className="text-slate-400">({recentGratitudes[0].date})</span>
                </p>
              ) : (
                <p className="text-xs text-slate-400">
                  Sin notas todavía. Puede escribir o grabar en el Rincón de Paz.
                </p>
              )}
            </div>

            <div className="space-y-1 pt-2 border-t border-slate-700/60">
              <div className="text-[11px] font-semibold text-sky-300 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                {readTodayLog ? 'Historia bíblica leída hoy:' : 'Última historia bíblica:'}
              </div>
              {bibleStoryDef && latestBibleLog ? (
                <p className="text-xs text-white leading-relaxed">
                  <strong>{bibleStoryDef.title}</strong> · “{bibleStoryDef.shortVerse}” ({bibleStoryDef.verseRef})
                </p>
              ) : (
                <p className="text-xs text-slate-400">Aún sin lectura bíblica registrada.</p>
              )}
            </div>

            <div className="space-y-1.5 pt-2 border-t border-slate-700/60">
              <div className="text-[11px] font-semibold text-amber-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Ideas para conversar u orar juntos:
              </div>
              <ul className="space-y-1.5">
                {familyQuestions.slice(0, 3).map((q, idx) => (
                  <li key={idx} className="text-xs text-slate-200 leading-relaxed">
                    <span className="font-mono text-cyan-300 mr-1.5">{idx + 1}.</span>
                    {q}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* RIGHT COLUMN: Progreso por Áreas, Controles, Voz y Respaldo */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {/* Progreso por Áreas (4 holographic cards) */}
          <section className="holo-panel rounded-3xl p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-white">Progreso por Áreas</h2>
              <span className="text-xs text-cyan-200 tabular-nums">
                {bridge.todaySessions.length} sesión(es) hoy
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-2xl holo-panel-gold p-3.5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-bold text-white">Palabra Viva</span>
                  <span className="text-xs font-mono text-amber-300 tabular-nums">{faithPct}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-950/70 overflow-hidden">
                  <div className="h-full rounded-full bg-amber-400" style={{ width: `${Math.max(5, faithPct)}%` }} />
                </div>
                <div className="text-[11px] text-amber-100/80">
                  {totalBibleCompleted}/{BIBLE_STORIES.length} historias bíblicas
                </div>
              </div>

              <div className="rounded-2xl holo-panel-music p-3.5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-bold text-white">Estudio Sonoro</span>
                  <span className="text-xs font-mono text-cyan-300 tabular-nums">{musicPct}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-950/70 overflow-hidden">
                  <div className="h-full rounded-full bg-cyan-400" style={{ width: `${Math.max(5, musicPct)}%` }} />
                </div>
                <div className="text-[11px] text-cyan-100/80">
                  Escalón {profile.skills.music?.level || 1} · Ritmo y Campanitas
                </div>
              </div>

              <div className="rounded-2xl holo-panel-emerald p-3.5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-bold text-white">Mente Curiosa</span>
                  <span className="text-xs font-mono text-emerald-300 tabular-nums">{curiousPct}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-950/70 overflow-hidden">
                  <div className="h-full rounded-full bg-emerald-400" style={{ width: `${Math.max(5, curiousPct)}%` }} />
                </div>
                <div className="text-[11px] text-emerald-100/80">
                  Números, lectura y noción del tiempo
                </div>
              </div>

              <div className="rounded-2xl holo-panel-violet p-3.5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-bold text-white">Perseverancia y Hábitos</span>
                  <span className="text-xs font-mono text-violet-300 tabular-nums">{gritPct}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-950/70 overflow-hidden">
                  <div className="h-full rounded-full bg-violet-400" style={{ width: `${Math.max(5, gritPct)}%` }} />
                </div>
                <div className="text-[11px] text-violet-100/80">
                  {profile.gritScore || 0} flores · {profile.streak}d de racha
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-xl bg-emerald-500/12 border border-emerald-400/35 px-3.5 py-2.5">
                <div className="text-emerald-300 font-semibold">Mayor fortaleza</div>
                <div className="text-white font-medium mt-0.5">
                  {GALAXY_META[strongest].shortTitle} ({profile.skills[strongest].mastery}% dominio)
                </div>
              </div>
              <div className="rounded-xl bg-cyan-500/12 border border-cyan-400/35 px-3.5 py-2.5">
                <div className="text-cyan-300 font-semibold">Más tutoría recibida</div>
                <div className="text-white font-medium mt-0.5">
                  {profile.skills[needsHelp].tutorCount > 0
                    ? `${GALAXY_META[needsHelp].shortTitle} (${profile.skills[needsHelp].tutorCount} pausas)`
                    : 'Aún sin dificultades registradas'}
                </div>
              </div>
            </div>
          </section>

          {/* Modo Sensorial Calmo + Control de tiempo diario */}
          <section className="holo-panel-emerald rounded-3xl p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-emerald-300/20">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2 font-display text-base font-bold text-white">
                  <Feather className="w-4 h-4 text-teal-300" />
                  Modo Sensorial Calmo (Autismo / TDAH)
                </div>
                <p className="text-xs text-slate-300">
                  Suaviza brillos, apaga animaciones y oculta relojes regresivos.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={Boolean(settings.calmMode)}
                onClick={() => {
                  sfxTap();
                  onUpdateSettings({ calmMode: !settings.calmMode });
                }}
                className={`min-h-[42px] px-5 rounded-full border text-xs font-bold transition shrink-0 ${
                  settings.calmMode
                    ? 'holo-btn-emerald'
                    : 'holo-card-btn text-slate-200'
                }`}
              >
                {settings.calmMode ? 'Activado' : 'Desactivado'}
              </button>
            </div>

            <div className="space-y-2.5 pb-3 border-b border-emerald-300/20">
              <div className="text-sm font-bold text-white">
                Etapa de edad y dificultad (0 a 13+ años)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
                {AGE_STAGE_ORDER.map((stage) => {
                  const meta = AGE_STAGE_META[stage];
                  const active = (profile.ageStage || 'primaria_baja') === stage;
                  return (
                    <button
                      key={stage}
                      type="button"
                      onClick={() => {
                        sfxTap();
                        onSetAgeStage(stage);
                      }}
                      className={`rounded-2xl border p-3 text-left transition ${
                        active
                          ? 'border-cyan-300 bg-cyan-500/20 text-white shadow-[0_0_14px_rgba(34,211,238,0.2)]'
                          : 'holo-card-btn text-slate-200'
                      }`}
                    >
                      <div className="font-display text-sm font-bold">{meta.label}</div>
                      <div className="text-[11px] text-cyan-200/90 mt-0.5">{meta.range}</div>
                      <div className="text-[10px] text-slate-300 leading-snug mt-1">
                        {meta.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <Clock className="w-4 h-4 text-amber-300" />
                Tiempo diario permitido
              </div>
              <div className="flex flex-wrap gap-2">
                {LIMIT_OPTIONS.map((min) => {
                  const active = settings.dailyLimitMinutes === min;
                  return (
                    <button
                      key={min}
                      type="button"
                      onClick={() => {
                        sfxTap();
                        onUpdateSettings({ dailyLimitMinutes: min });
                      }}
                      className={`min-h-[40px] px-4 rounded-xl border text-xs font-semibold tabular-nums transition ${
                        active ? 'holo-btn-gold' : 'holo-card-btn text-slate-200'
                      }`}
                    >
                      {min === 0 ? 'Sin límite' : `${min} min`}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Recompensa Arcade Diaria (Combustible por Esfuerzo) */}
          <section className="holo-panel-gold rounded-3xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-display text-base font-bold text-white">
                <Fuel className="w-4 h-4 text-amber-300" />
                Recompensa Arcade Diaria
              </div>
              <span
                className={`text-xs font-mono font-semibold tabular-nums ${
                  isArcadeGoalMet(profile, settings) && (profile.arcadeSecondsRemaining ?? 0) > 0
                    ? 'text-emerald-300'
                    : 'text-amber-200'
                }`}
              >
                {profile.dailyMissionsCompleted || 0}/{getEffectiveDailyGoal(profile, settings)} misiones ·{' '}
                {formatMmSs(profile.arcadeSecondsRemaining ?? 0)} min
              </span>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-200">
                Misiones diarias para desbloquear el Arcade
              </div>
              <div className="flex flex-wrap gap-2">
                {DAILY_GOAL_OPTIONS.map((goal) => {
                  const active = (settings.dailyGoalRequired ?? DEFAULT_DAILY_GOAL) === goal;
                  return (
                    <button
                      key={goal}
                      type="button"
                      onClick={() => {
                        sfxTap();
                        onSetDailyGoal(goal);
                      }}
                      className={`min-h-[40px] px-4 rounded-xl border text-xs font-semibold tabular-nums transition ${
                        active ? 'holo-btn-gold' : 'holo-card-btn text-slate-200'
                      }`}
                    >
                      {goal} misiones
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-200">
                Tiempo máximo de premio diario
              </div>
              <div className="flex flex-wrap gap-2">
                {ARCADE_MIN_OPTIONS.map((min) => {
                  const active = (settings.arcadeDailyMinutes ?? DEFAULT_ARCADE_MINUTES) === min;
                  return (
                    <button
                      key={min}
                      type="button"
                      onClick={() => {
                        sfxTap();
                        onSetArcadeDailyMinutes(min);
                      }}
                      className={`min-h-[40px] px-4 rounded-xl border text-xs font-semibold tabular-nums transition ${
                        active ? 'holo-btn-emerald' : 'holo-card-btn text-slate-200'
                      }`}
                    >
                      {min} min
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-3 border-t border-amber-300/20 space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-200">
                <Gift className="w-4 h-4 text-amber-300" />
                Bono Especial de Papá/Mamá
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    sfxOk();
                    onGrantArcadeBonus(300);
                  }}
                  className="min-h-[44px] px-4 rounded-xl holo-btn-gold text-xs font-bold inline-flex items-center justify-center gap-1.5"
                >
                  <Gift className="w-4 h-4" />
                  Dar +5 minutos extra hoy
                </button>
                <button
                  type="button"
                  onClick={() => {
                    sfxOk();
                    onUnlockArcadeToday();
                  }}
                  className="min-h-[44px] px-4 rounded-xl holo-btn-cyan text-xs font-bold inline-flex items-center justify-center gap-1.5"
                >
                  <Unlock className="w-4 h-4" />
                  Desbloquear Arcade hoy
                </button>
              </div>
              <p className="text-[11px] text-slate-300 leading-snug">
                El bono y el desbloqueo aplican solo por hoy; mañana el contador vuelve a 0 automáticamente.
              </p>
            </div>
          </section>

          {/* Respaldo, Voz e Instalación */}
          <section className="holo-panel rounded-3xl p-5 space-y-4">
            <div className="flex items-center gap-2 font-display text-base font-bold text-white">
              <Volume2 className="w-4 h-4 text-emerald-300" />
              Voz de Estrellita y Respaldo
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="space-y-1 text-xs">
                <span className="text-slate-300">Voz en español</span>
                <select
                  value={settings.voiceName}
                  onChange={(e) => onUpdateSettings({ voiceName: e.target.value })}
                  className="w-full min-h-[42px] rounded-xl border border-cyan-300/30 bg-[#07102a]/85 px-3 text-white text-xs"
                >
                  <option value="">Automática (la más cálida)</option>
                  {voices.map((v) => (
                    <option key={v.name} value={v.name}>
                      {formatVoiceLabel(v)}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-300">Velocidad</span>
                  <span className="font-mono text-cyan-300 tabular-nums">
                    {settings.voiceRate.toFixed(2)}x
                  </span>
                </div>
                <input
                  type="range"
                  min="0.75"
                  max="1.2"
                  step="0.05"
                  value={settings.voiceRate}
                  onChange={(e) => onUpdateSettings({ voiceRate: Number(e.target.value) })}
                  className="w-full accent-cyan-400 h-10"
                />
              </label>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  speakText(
                    `Hola ${profile.name}, soy Estrellita. ¡Vamos a explorar juntos!`,
                    settings.voiceRate
                  )
                }
                className="min-h-[40px] px-4 rounded-xl holo-btn-emerald text-xs font-semibold"
              >
                Probar voz
              </button>
              <button
                type="button"
                onClick={() => onUpdateSettings({ sfxEnabled: !settings.sfxEnabled })}
                className="min-h-[40px] px-4 rounded-xl holo-card-btn text-slate-200 text-xs font-medium"
              >
                Efectos: {settings.sfxEnabled ? 'Activados' : 'Silenciados'}
              </button>
              <PWAInstallButton compact />
              <button
                type="button"
                onClick={onExportBackup}
                className="min-h-[40px] px-4 rounded-xl holo-card-btn text-slate-100 text-xs font-medium inline-flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5 text-emerald-300" /> Exportar JSON
              </button>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="min-h-[40px] px-4 rounded-xl holo-card-btn text-slate-100 text-xs font-medium inline-flex items-center gap-1.5"
              >
                <Upload className="w-3.5 h-3.5 text-violet-300" /> Importar JSON
              </button>
              <input
                ref={fileRef}
                type="file"
                accept=".json"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) onImportBackup(f);
                  e.target.value = '';
                }}
              />
            </div>

            <div className="pt-3 border-t border-slate-700/60 flex items-center justify-between gap-3">
              <span className="text-[11px] text-slate-400">
                Eliminar únicamente el perfil de {profile.name}
              </span>
              {!confirmDelete ? (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="min-h-[38px] px-3.5 rounded-xl holo-btn-danger text-xs font-medium inline-flex items-center gap-1.5"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Eliminar perfil
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onDeleteProfile(profile.id);
                      onNotify('Perfil eliminado.');
                    }}
                    className="min-h-[38px] px-3.5 rounded-xl bg-rose-500 text-white text-xs font-semibold"
                  >
                    Confirmar
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    className="min-h-[38px] px-3 rounded-xl holo-card-btn text-slate-300 text-xs"
                  >
                    Cancelar
                  </button>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>

      {/* Printable QR Generator for Church Attendance */}
      <PrintableChurchQR onNotify={onNotify} />

      {/* ZDP & Galería Espacial */}
      {(zdp.skills.length > 0 || (profile.savedDrawings && profile.savedDrawings.length > 0)) && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {zdp.skills.length > 0 && (
            <section className="holo-panel rounded-3xl p-5 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-display text-base font-bold text-cyan-200">
                  Zona de Desarrollo Próximo (ZDP)
                </span>
                <span className="text-slate-300 tabular-nums">{zdp.dueToday.length} por repasar</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {zdp.skills.slice(0, 6).map((sk) => (
                  <div key={sk.skillKey} className="holo-well rounded-xl px-3 py-2.5 space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-white truncate">{sk.label}</span>
                      <span className="font-mono text-cyan-300 tabular-nums shrink-0">
                        {sk.mastery}%
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-900 overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${Math.max(4, sk.mastery)}%`,
                          backgroundColor: sk.mastery >= 80 ? '#34d399' : '#22d3ee',
                        }}
                      />
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-400 tabular-nums">
                      <span>Repaso: {sk.nextReviewAt}</span>
                      <span>Recup.: {sk.recoveredCount}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {profile.savedDrawings && profile.savedDrawings.length > 0 && (
            <section className="holo-panel-violet rounded-3xl p-5 space-y-3">
              <div className="font-display text-base font-bold text-pink-200">
                Galería Espacial · Dibujos para conversar
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {[...profile.savedDrawings].reverse().slice(0, 6).map((art) => {
                  const em = EMOTION_DEFS.find((e) => e.id === art.mood);
                  return (
                    <div key={art.id} className="holo-well rounded-xl p-2 space-y-1.5">
                      <img
                        src={art.dataUrl}
                        alt={art.title}
                        className="w-full aspect-video object-cover rounded-lg bg-[#070f23]"
                      />
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[11px] font-medium text-white truncate">{art.title}</span>
                        {em && <EmotionMonsterSVG emotion={em.id} size={22} className="shrink-0" />}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      )}
    </main>
  );
};
