import React, { useMemo, useRef, useState } from 'react';
import {
  Clock,
  Download,
  Heart,
  Lock,
  MessageCircleHeart,
  Trash2,
  Upload,
  Volume2,
} from 'lucide-react';
import { EMOTION_DEFS, GALAXY_META, GALAXY_ORDER, ParentSettings, Profile } from '../types';
import { EmotionMonsterSVG } from '../components/VectorArt';
import { PWAInstallButton } from '../components/PWAInstallButton';
import { formatVoiceLabel, speakText } from '../lib/speech';
import { sfxOk, sfxSoftHint, sfxTap } from '../lib/audio';
import { buildFaberMazlishBridge, getZdpSummary } from '../lib/pedagogyEngine';

interface ParentsScreenProps {
  profile: Profile;
  settings: ParentSettings;
  voices: SpeechSynthesisVoice[];
  onUpdateSettings: (patch: Partial<ParentSettings>) => void;
  onExportBackup: () => void;
  onImportBackup: (file: File) => void;
  onDeleteProfile: (id: string) => void;
  onNotify: (msg: string, tone?: 'ok' | 'warn') => void;
}

const GALAXIES = GALAXY_ORDER;
const LIMIT_OPTIONS = [0, 15, 30, 45, 60];

export const ParentsScreen: React.FC<ParentsScreenProps> = ({
  profile,
  settings,
  voices,
  onUpdateSettings,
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
        <section className="rounded-3xl border border-slate-800 bg-[#0d1735]/92 p-7 text-center anim-pop-in">
          <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center mx-auto mb-4">
            <Lock className="w-5 h-5 text-cyan-300" />
          </div>
          <h1 className="font-display text-2xl font-bold text-white">
            Panel para padres
          </h1>
          <p className="text-sm text-slate-400 mt-1.5">
            Resuelve esta suma sencilla para entrar:
          </p>
          <div className="font-display text-3xl font-bold text-cyan-300 tabular-nums my-5">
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
              className="w-full min-h-[52px] rounded-2xl border border-slate-700 bg-[#070f23] px-4 text-center text-lg font-mono text-white focus:border-cyan-400 focus:outline-none"
            />
            {gateErr && <p className="text-xs text-rose-300">{gateErr}</p>}
            <button
              type="submit"
              className="w-full min-h-[52px] rounded-2xl bg-cyan-400 text-slate-950 font-semibold text-base hover:bg-cyan-300 transition"
            >
              Entrar
            </button>
          </form>
        </section>
      </main>
    );
  }

  // Analyze strengths & tutoring needs
  const strongest = [...GALAXIES].sort(
    (a, b) => profile.skills[b].mastery - profile.skills[a].mastery
  )[0];
  const needsHelp = [...GALAXIES].sort(
    (a, b) => (profile.skills[b].tutorCount || 0) - (profile.skills[a].tutorCount || 0)
  )[0];
  const usageMin = Math.round((profile.daily.usageSeconds || 0) / 60);

  return (
    <main className="relative z-10 mx-auto max-w-4xl px-4 pt-5 pb-24 space-y-5">
      <header className="flex items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Reporte de {profile.name}
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Progreso real guardado en este dispositivo.
          </p>
        </div>
        <button
          onClick={() => setUnlocked(false)}
          className="min-h-[40px] px-3.5 rounded-xl border border-slate-700 text-xs font-medium text-slate-300 hover:text-white"
        >
          Bloquear
        </button>
      </header>

      {/* Puente para Padres: Resumen Emocional + Mapa ZDP + 3 Preguntas Faber & Mazlish */}
      {(() => {
        const bridge = buildFaberMazlishBridge(profile);
        const zdp = getZdpSummary(profile);

        return (
          <section className="rounded-3xl border border-rose-400/35 bg-[#0d1735]/95 p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <MessageCircleHeart className="w-5 h-5 text-rose-300" />
                <h2 className="font-display text-lg font-semibold text-white">
                  Puente para Padres · Faber & Mazlish
                </h2>
              </div>
              <span className="text-[11px] text-slate-400 tabular-nums">
                {bridge.todaySessions.length} sesión(es) hoy
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[#081128] border border-slate-800 p-4 space-y-1.5">
                <div className="text-xs text-slate-400">Resumen emocional del día</div>
                <div className="flex items-center gap-2 font-display text-lg font-bold text-white">
                  <span
                    className="w-4 h-4 rounded-full shrink-0"
                    style={{ backgroundColor: bridge.emotionDef?.color || '#64748b' }}
                  />
                  {bridge.emotionDef ? bridge.emotionDef.label : 'Aún sin registrar hoy'}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {bridge.emotionSummary}
                </p>
              </div>

              <div className="rounded-2xl bg-[#081128] border border-slate-800 p-4 grid grid-cols-2 gap-2 text-center">
                <div>
                  <div className="font-display text-xl font-bold text-amber-300 tabular-nums">
                    {profile.gritScore || 0}
                  </div>
                  <div className="text-[11px] text-slate-400">Flores (Grit)</div>
                </div>
                <div>
                  <div className="font-display text-xl font-bold text-emerald-300 tabular-nums">
                    {(profile.curiosityCount || 0) + (profile.ideasCreated || 0)}
                  </div>
                  <div className="text-[11px] text-slate-400">Curiosidad</div>
                </div>
                <div>
                  <div className="font-display text-xl font-bold text-rose-300 tabular-nums">
                    {profile.synergyPoints || 0}
                  </div>
                  <div className="text-[11px] text-slate-400">Sinergia</div>
                </div>
                <div>
                  <div className="font-display text-xl font-bold text-sky-300 tabular-nums">
                    {profile.offlineMissionsDone || 0}
                  </div>
                  <div className="text-[11px] text-slate-400">Retos reales</div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold text-amber-300 flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 fill-amber-300" />
                3 preguntas detonadoras (basadas en lo que vivió hoy):
              </div>
              <ul className="space-y-2">
                {bridge.questions.map((q, idx) => (
                  <li
                    key={idx}
                    className="rounded-2xl bg-slate-950/75 border border-slate-800 px-4 py-3 text-sm text-slate-100 leading-relaxed"
                  >
                    <span className="font-mono text-xs text-cyan-300 mr-2">{idx + 1}.</span>
                    {q}
                  </li>
                ))}
              </ul>
            </div>

            {zdp.skills.length > 0 && (
              <div className="pt-3 border-t border-slate-800/80 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-cyan-300">
                    Zona de Desarrollo Próximo (ZDP) y Repetición Espaciada
                  </span>
                  <span className="text-slate-400 tabular-nums">
                    {zdp.dueToday.length} por repasar
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {zdp.skills.slice(0, 6).map((sk) => (
                    <div
                      key={sk.skillKey}
                      className="rounded-xl bg-[#081128] border border-slate-800 px-3 py-2.5 space-y-1"
                    >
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
                        <span>Recuperaciones: {sk.recoveredCount}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {profile.savedDrawings && profile.savedDrawings.length > 0 && (
              <div className="pt-3 border-t border-slate-800/80 space-y-2.5">
                <div className="text-xs font-semibold text-pink-300">
                  Galería Espacial · Dibujos para conversar juntos
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[...profile.savedDrawings].reverse().slice(0, 4).map((art) => {
                    const em = EMOTION_DEFS.find((e) => e.id === art.mood);
                    return (
                      <div key={art.id} className="rounded-xl bg-[#081128] border border-slate-800 p-2 space-y-1.5">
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
              </div>
            )}
          </section>
        );
      })()}

      {/* Real Progress Chart */}
      <section className="rounded-3xl border border-slate-800 bg-[#0d1735]/90 p-5 sm:p-6 space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-white">
            Avance por galaxia
          </h2>
          <span className="text-xs text-slate-400 tabular-nums">
            Hoy: {usageMin} min de uso
          </span>
        </div>

        <div className="space-y-4">
          {GALAXIES.map((type) => {
            const g = GALAXY_META[type];
            const sk = profile.skills[type];
            const pct = Math.round((sk.level / g.maxLevel) * 100);
            const acc = sk.attempts > 0 ? Math.round((sk.correct / sk.attempts) * 100) : 0;
            const stepLabel = g.stepLabels[Math.min(g.stepLabels.length - 1, sk.level - 1)];
            return (
              <div key={type} className="space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                  <div>
                    <span className="font-semibold text-white">{g.shortTitle}</span>
                    <span className="text-slate-400 text-xs ml-2">
                      Escalón {sk.level}/{g.maxLevel} · {stepLabel}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-slate-300 tabular-nums">
                    {acc}% precisión · {sk.tutorCount || 0} tutorías
                  </span>
                </div>
                <div className="h-3 w-full rounded-full bg-slate-950 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${Math.max(6, pct)}%`, backgroundColor: g.accent }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="pt-4 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <div className="rounded-2xl bg-emerald-500/10 border border-emerald-400/25 p-3.5">
            <div className="text-xs text-emerald-300 font-medium">Mayor fortaleza</div>
            <div className="text-white font-semibold mt-0.5">
              {GALAXY_META[strongest].shortTitle} ({profile.skills[strongest].mastery}% dominio)
            </div>
          </div>
          <div className="rounded-2xl bg-cyan-500/10 border border-cyan-400/25 p-3.5">
            <div className="text-xs text-cyan-300 font-medium">Más tutoría recibida</div>
            <div className="text-white font-semibold mt-0.5">
              {profile.skills[needsHelp].tutorCount > 0
                ? `${GALAXY_META[needsHelp].shortTitle} (${profile.skills[needsHelp].tutorCount} pausas)`
                : 'Aún sin dificultades registradas'}
            </div>
          </div>
        </div>
      </section>

      {/* Daily Screen Time Control */}
      <section className="rounded-3xl border border-slate-800 bg-[#0d1735]/90 p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-amber-300" />
          <h2 className="font-display text-lg font-semibold text-white">
            Control de tiempo diario
          </h2>
        </div>
        <p className="text-sm text-slate-400">
          Limita los minutos de aprendizaje y juego por día para evitar exceso de pantalla.
        </p>
        <div className="flex flex-wrap gap-2">
          {LIMIT_OPTIONS.map((min) => {
            const active = settings.dailyLimitMinutes === min;
            return (
              <button
                key={min}
                onClick={() => {
                  sfxTap();
                  onUpdateSettings({ dailyLimitMinutes: min });
                }}
                className={`min-h-[44px] px-4 rounded-xl border text-sm font-medium tabular-nums transition ${
                  active
                    ? 'border-amber-300 bg-amber-400/20 text-white'
                    : 'border-slate-700 bg-slate-900/75 text-slate-300 hover:border-slate-500'
                }`}
              >
                {min === 0 ? 'Sin límite' : `${min} min`}
              </button>
            );
          })}
        </div>
      </section>

      {/* Voice Settings */}
      <section className="rounded-3xl border border-slate-800 bg-[#0d1735]/90 p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Volume2 className="w-5 h-5 text-emerald-300" />
          <h2 className="font-display text-lg font-semibold text-white">
            Configuración de voz de Estrellita
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="space-y-1.5 text-sm">
            <span className="text-slate-300">Voz en español</span>
            <select
              value={settings.voiceName}
              onChange={(e) => onUpdateSettings({ voiceName: e.target.value })}
              className="w-full min-h-[46px] rounded-xl border border-slate-700 bg-[#070f23] px-3 text-white text-sm"
            >
              <option value="">Automática (la más cálida)</option>
              {voices.map((v) => (
                <option key={v.name} value={v.name}>
                  {formatVoiceLabel(v)}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1.5 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-300">Velocidad de habla</span>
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
              className="w-full accent-cyan-400 h-11"
            />
          </label>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() =>
              speakText(
                `Hola ${profile.name}, soy Estrellita. ¡Vamos a explorar juntos!`,
                settings.voiceRate
              )
            }
            className="min-h-[44px] px-4 rounded-xl bg-emerald-400/20 border border-emerald-400/50 text-emerald-200 text-sm font-medium hover:bg-emerald-400/30"
          >
            Probar voz
          </button>
          <button
            onClick={() => onUpdateSettings({ sfxEnabled: !settings.sfxEnabled })}
            className="min-h-[44px] px-4 rounded-xl border border-slate-700 bg-slate-900/75 text-slate-200 text-sm font-medium"
          >
            Efectos de sonido: {settings.sfxEnabled ? 'Activados' : 'Silenciados'}
          </button>
        </div>
      </section>

      {/* Install & Backup Management */}
      <section className="rounded-3xl border border-slate-800 bg-[#0d1735]/90 p-5 sm:p-6 space-y-4">
        <h2 className="font-display text-lg font-semibold text-white">
          Respaldo e instalación en Android
        </h2>
        <div className="flex flex-wrap gap-3">
          <PWAInstallButton compact />
          <button
            onClick={onExportBackup}
            className="min-h-[44px] px-4 rounded-xl border border-slate-700 bg-slate-900/80 text-slate-200 text-sm font-medium inline-flex items-center gap-2 hover:border-emerald-400/50"
          >
            <Download className="w-4 h-4 text-emerald-300" /> Exportar JSON
          </button>
          <button
            onClick={() => fileRef.current?.click()}
            className="min-h-[44px] px-4 rounded-xl border border-slate-700 bg-slate-900/80 text-slate-200 text-sm font-medium inline-flex items-center gap-2 hover:border-violet-400/50"
          >
            <Upload className="w-4 h-4 text-violet-300" /> Importar JSON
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

        <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
          <span className="text-xs text-slate-400">
            Eliminar únicamente el perfil de {profile.name}
          </span>
          {!confirmDelete ? (
            <button
              onClick={() => setConfirmDelete(true)}
              className="min-h-[40px] px-3.5 rounded-xl border border-rose-500/40 text-rose-300 text-xs font-medium inline-flex items-center gap-1.5 hover:bg-rose-500/10"
            >
              <Trash2 className="w-3.5 h-3.5" /> Eliminar perfil
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  onDeleteProfile(profile.id);
                  onNotify('Perfil eliminado.');
                }}
                className="min-h-[40px] px-3.5 rounded-xl bg-rose-500 text-white text-xs font-semibold"
              >
                Confirmar
              </button>
              <button
                onClick={() => setConfirmDelete(false)}
                className="min-h-[40px] px-3 rounded-xl border border-slate-700 text-slate-300 text-xs"
              >
                Cancelar
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};
