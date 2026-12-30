import React, { useState } from 'react';
import {
  Church,
  Feather,
  Flame,
  Home,
  Music,
  SlidersHorizontal,
  Star,
  UserRound,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { EMOTION_DEFS, ParentSettings, Profile, SessionMode } from '../types';
import { getRank, todayKey } from '../lib/storage';
import { formatVoiceLabel, speakText } from '../lib/speech';
import { sfxTap } from '../lib/audio';
import { EmotionMonsterSVG } from './VectorArt';

interface TopHudProps {
  profile: Profile;
  settings: ParentSettings;
  voices: SpeechSynthesisVoice[];
  sessionMode: SessionMode;
  onChangeSessionMode: (mode: SessionMode) => void;
  onUpdateSettings: (patch: Partial<ParentSettings>) => void;
  onToggleVoice: () => void;
  onOpenEmotions?: () => void;
  onSwitchProfile: () => void;
}

const SESSION_MODES: Array<{
  id: SessionMode;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  activeClass: string;
}> = [
  {
    id: 'home',
    label: 'Casa / Libre',
    shortLabel: 'Casa',
    icon: Home,
    activeClass: 'bg-sky-400/25 border-cyan-300/70 text-cyan-100',
  },
  {
    id: 'music',
    label: 'Clase de Música',
    shortLabel: 'Música',
    icon: Music,
    activeClass: 'bg-fuchsia-500/25 border-fuchsia-300/70 text-fuchsia-100',
  },
  {
    id: 'sunday',
    label: 'Escuelita Dominical',
    shortLabel: 'Escuelita',
    icon: Church,
    activeClass: 'bg-amber-400/25 border-amber-300/70 text-amber-100',
  },
];

export const TopHud: React.FC<TopHudProps> = ({
  profile,
  settings,
  voices,
  sessionMode,
  onChangeSessionMode,
  onUpdateSettings,
  onToggleVoice,
  onOpenEmotions,
  onSwitchProfile,
}) => {
  const [voiceOpen, setVoiceOpen] = useState(false);
  const rank = getRank(profile.stars);
  const currentEmotionDef =
    profile.dailyEmotion?.date === todayKey()
      ? EMOTION_DEFS.find((e) => e.id === profile.dailyEmotion?.emotion)
      : undefined;

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-sky-300/20 bg-[#060f26]/80 backdrop-blur-xl pt-safe">
        <div className="mx-auto max-w-6xl px-3 sm:px-4 py-2 flex flex-wrap lg:flex-nowrap items-center justify-between gap-2.5">
          {/* Left: Stars, Streak, Rank, Profile + Cockpit Title */}
          <div className="flex items-center gap-3 min-w-0 shrink-0">
            <div className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl bg-[#0b1938]/85 border border-sky-300/20">
              <div className="flex items-center gap-1 text-amber-300 font-bold text-sm tabular-nums whitespace-nowrap">
                <Star className="w-4 h-4 fill-amber-300" />
                <span>{profile.stars}</span>
              </div>
              <span aria-hidden="true" className="text-slate-600 text-xs">·</span>
              <div className="flex items-center gap-1 text-emerald-300 font-semibold text-xs tabular-nums whitespace-nowrap">
                <Flame className="w-3.5 h-3.5" />
                <span>{profile.daily.streak || profile.streak || 1}d</span>
              </div>
            </div>

            <div className="min-w-0 leading-tight">
              <div className="flex items-center gap-1.5 text-xs whitespace-nowrap">
                <span style={{ color: rank.color }} className="font-semibold">
                  {rank.title}
                </span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="font-semibold text-white truncate max-w-[96px] sm:max-w-[130px]">
                  {profile.name}
                </span>
              </div>
              <div className="hidden xl:block text-[11px] text-slate-300 whitespace-nowrap">
                Estación Espacial Central — Al Espacio: Aprende y Juega
              </div>
            </div>
          </div>

          {/* Center: 3-Mode Luminous Capsule */}
          <div
            role="tablist"
            aria-label="Modo de sesión"
            className="order-3 lg:order-2 w-full lg:w-auto flex items-center justify-center gap-1 p-1 rounded-2xl bg-[#081430]/85 border border-sky-300/20"
          >
            {SESSION_MODES.map((m) => {
              const Icon = m.icon;
              const active = sessionMode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    sfxTap();
                    onChangeSessionMode(m.id);
                  }}
                  className={`flex-1 lg:flex-none min-h-[38px] px-2.5 sm:px-3.5 rounded-xl border text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition whitespace-nowrap ${
                    active
                      ? m.activeClass
                      : 'border-transparent text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline">{m.label}</span>
                  <span className="sm:hidden">{m.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Right: Discreet Emotion, Voice Mute/Unmute, Voice Settings, Profile & Calm Mode */}
          <div className="order-2 lg:order-3 flex items-center gap-1 shrink-0">
            {onOpenEmotions && (
              <button
                type="button"
                onClick={() => {
                  sfxTap();
                  onOpenEmotions();
                }}
                aria-label={
                  currentEmotionDef
                    ? `Tu emoción hoy: ${currentEmotionDef.label}. Toca para cambiarla.`
                    : 'Registrar emoción'
                }
                title={
                  currentEmotionDef
                    ? `Emoción actual: ${currentEmotionDef.label}`
                    : 'Actualizar emoción'
                }
                className="min-h-[40px] min-w-[40px] px-1.5 flex items-center justify-center rounded-xl border border-slate-700/60 bg-[#0b1938]/75 hover:border-cyan-400/50 transition"
              >
                <EmotionMonsterSVG
                  emotion={currentEmotionDef?.id || 'calma'}
                  size={24}
                />
              </button>
            )}
            <button
              type="button"
              onClick={onToggleVoice}
              aria-label={settings.voiceEnabled ? 'Silenciar voz' : 'Activar voz'}
              title={settings.voiceEnabled ? 'Silenciar voz' : 'Activar voz'}
              className={`min-h-[40px] px-2.5 flex items-center justify-center gap-1.5 rounded-xl border text-[11px] font-semibold transition whitespace-nowrap ${
                settings.voiceEnabled
                  ? 'border-cyan-400/45 bg-[#0b1938]/75 text-cyan-100 hover:border-cyan-300'
                  : 'border-rose-400/45 bg-rose-950/40 text-rose-200 hover:border-rose-300'
              }`}
            >
              {settings.voiceEnabled ? (
                <>
                  <Volume2 className="w-4 h-4 text-cyan-300 shrink-0" />
                  <span className="hidden xl:inline">Silenciar Voz</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-4 h-4 text-rose-300 shrink-0" />
                  <span className="hidden xl:inline">Activar Voz</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                sfxTap();
                setVoiceOpen(true);
              }}
              aria-label="Elegir voz cálida"
              title="Ajustes de voz"
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl border border-slate-700/60 bg-[#0b1938]/75 text-slate-200 hover:border-cyan-400/50 transition"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onSwitchProfile}
              aria-label="Cambiar perfil"
              title="Cambiar perfil"
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl border border-slate-700/60 bg-[#0b1938]/75 text-slate-200 hover:border-cyan-400/50 transition"
            >
              <UserRound className="w-4 h-4" />
            </button>
            <button
              type="button"
              role="switch"
              aria-checked={Boolean(settings.calmMode)}
              onClick={() => {
                sfxTap();
                onUpdateSettings({ calmMode: !settings.calmMode });
              }}
              aria-label="Modo Sensorial Calmo"
              className={`min-h-[40px] px-2.5 sm:px-3 rounded-xl border text-[11px] font-semibold inline-flex items-center gap-1.5 transition whitespace-nowrap ${
                settings.calmMode
                  ? 'border-emerald-300/70 bg-emerald-500/25 text-emerald-100'
                  : 'border-slate-700/60 bg-[#0b1938]/75 text-slate-200 hover:border-emerald-300/40'
              }`}
            >
              <Feather className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden md:inline">Modo Sensorial Calmo</span>
              <span className="md:hidden">Calmo</span>
            </button>
          </div>
        </div>
      </header>

      {/* Discrete Voice Selector & Test Popover */}
      {voiceOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4"
          onClick={() => setVoiceOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-3xl holo-panel p-5 text-slate-100 anim-pop-in space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-white">
                Voz de Estrellita
              </h2>
              <button
                onClick={() => setVoiceOpen(false)}
                aria-label="Cerrar"
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <label className="block space-y-1.5 text-sm">
              <span className="text-slate-300 text-xs">
                Voces neuronales en español latinoamericano
              </span>
              <select
                value={settings.voiceName}
                onChange={(e) => onUpdateSettings({ voiceName: e.target.value, voiceEnabled: true })}
                className="w-full min-h-[46px] rounded-xl border border-slate-700 bg-[#070f23] px-3 text-white text-sm"
              >
                <option value="">Automática (la más cálida disponible)</option>
                {voices.map((v) => (
                  <option key={v.name} value={v.name}>
                    {formatVoiceLabel(v)}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1 text-sm">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300">Velocidad amable</span>
                <span className="font-mono text-cyan-300 tabular-nums">
                  {settings.voiceRate.toFixed(2)}x
                </span>
              </div>
              <input
                type="range"
                min="0.78"
                max="1.15"
                step="0.02"
                value={settings.voiceRate}
                onChange={(e) => onUpdateSettings({ voiceRate: Number(e.target.value) })}
                className="w-full accent-cyan-400 h-10"
              />
            </label>

            <div className="flex items-center gap-2.5">
              <button
                onClick={() => {
                  onUpdateSettings({ voiceEnabled: true });
                  speakText(
                    `Hola, ${profile.name}. Soy Estrellita, y me alegra muchísimo aprender contigo hoy.`,
                    settings.voiceRate
                  );
                }}
                className="flex-1 min-h-[46px] rounded-xl bg-emerald-400 text-slate-950 font-semibold text-sm inline-flex items-center justify-center gap-2 hover:bg-emerald-300 transition"
              >
                <Volume2 className="w-4 h-4" />
                Probar voz
              </button>
              <button
                onClick={() => setVoiceOpen(false)}
                className="min-h-[46px] px-4 rounded-xl border border-slate-700 text-slate-200 text-sm font-medium hover:bg-slate-800"
              >
                Listo
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
