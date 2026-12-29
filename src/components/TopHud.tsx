import React, { useState } from 'react';
import { Flame, SlidersHorizontal, Star, Users, Volume2, VolumeX, X } from 'lucide-react';
import { ParentSettings, Profile } from '../types';
import { getRank } from '../lib/storage';
import { formatVoiceLabel, speakText } from '../lib/speech';
import { sfxTap } from '../lib/audio';

interface TopHudProps {
  profile: Profile;
  settings: ParentSettings;
  voices: SpeechSynthesisVoice[];
  onUpdateSettings: (patch: Partial<ParentSettings>) => void;
  onToggleVoice: () => void;
  onSwitchProfile: () => void;
}

export const TopHud: React.FC<TopHudProps> = ({
  profile,
  settings,
  voices,
  onUpdateSettings,
  onToggleVoice,
  onSwitchProfile,
}) => {
  const [voiceOpen, setVoiceOpen] = useState(false);
  const rank = getRank(profile.stars);

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#081128]/90 backdrop-blur-md pt-safe">
        <div className="mx-auto max-w-5xl px-4 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-4 min-w-0">
            <div className="flex items-center gap-1.5 text-amber-300 font-semibold text-sm tabular-nums whitespace-nowrap shrink-0">
              <Star className="w-4 h-4 fill-amber-300" />
              <span>{profile.stars}</span>
            </div>
            <div className="flex items-center gap-1.5 text-emerald-300 font-semibold text-sm tabular-nums whitespace-nowrap shrink-0">
              <Flame className="w-4 h-4" />
              <span>{profile.daily.streak || profile.streak || 1}d</span>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-300 whitespace-nowrap shrink-0">
              <span style={{ color: rank.color }} className="font-semibold">
                {rank.title}
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="truncate max-w-[140px]">{profile.name}</span>
            </div>
          </div>

          <div className="flex items-center gap-0.5 shrink-0">
            <span
              style={{ color: rank.color }}
              className="sm:hidden text-xs font-semibold mr-2 whitespace-nowrap"
            >
              {rank.title}
            </span>
            <button
              onClick={() => {
                sfxTap();
                setVoiceOpen(true);
              }}
              aria-label="Elegir voz cálida"
              title="Elegir voz"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-300 hover:bg-slate-800/80 hover:text-white transition"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>
            <button
              onClick={onToggleVoice}
              aria-label={settings.voiceEnabled ? 'Silenciar voz' : 'Activar voz'}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-300 hover:bg-slate-800/80 hover:text-white transition"
            >
              {settings.voiceEnabled ? (
                <Volume2 className="w-5 h-5 text-cyan-300" />
              ) : (
                <VolumeX className="w-5 h-5 text-slate-500" />
              )}
            </button>
            <button
              onClick={onSwitchProfile}
              aria-label="Cambiar perfil"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-300 hover:bg-slate-800/80 hover:text-white transition"
            >
              <Users className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Discrete Voice Selector & Test Popover */}
      {voiceOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
          onClick={() => setVoiceOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-3xl border border-slate-700 bg-[#0f1a3a] p-5 text-slate-100 anim-pop-in space-y-4"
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
