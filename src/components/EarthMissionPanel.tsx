import React, { useState } from 'react';
import { Award, CheckCircle2, HeartHandshake, ShieldCheck, Star } from 'lucide-react';
import { AgeStage, Profile } from '../types';
import { CHARACTER_BADGE_META, getEarthMissionForStory } from '../lib/cadetAndMissions';
import { appendDiscovery, appendTodayActivity } from '../lib/storage';
import { sfxGold, sfxOk, sfxSoftHint, sfxTap } from '../lib/audio';
import { speakText } from '../lib/speech';

interface EarthMissionPanelProps {
  storyId: string;
  profile: Profile;
  onUpdateProfile: (updater: (p: Profile) => Profile) => void;
}

export const EarthMissionPanel: React.FC<EarthMissionPanelProps> = ({
  storyId,
  profile,
  onUpdateProfile,
}) => {
  const ageStage: AgeStage = profile.ageStage || 'primaria_baja';
  const mission = getEarthMissionForStory(storyId);
  const badge = CHARACTER_BADGE_META[mission.badge];
  const alreadyDone = (profile.earthMissionsDone || []).includes(mission.id);

  const [pickedOptId, setPickedOptId] = useState<string | null>(null);
  const [parentConfirmed, setParentConfirmed] = useState(false);

  const pickedOpt = mission.dilemma.options.find((o) => o.id === pickedOptId) || null;
  const dilemmaSolved = Boolean(pickedOpt?.correct);

  const handleCompleteMission = () => {
    if (alreadyDone) return;
    sfxGold();
    onUpdateProfile((p) => ({
      ...p,
      stars: p.stars + 1,
      earthMissionsDone: Array.from(new Set([...(p.earthMissionsDone || []), mission.id])),
      characterBadges: Array.from(new Set([...(p.characterBadges || []), mission.badge])),
      ...appendTodayActivity(p, `Misión en la Tierra: ${badge.label}`),
      discoveryNodes: appendDiscovery(p, `Cumplió misión familiar: ${mission.title}`, 'offline'),
    }));
    speakText(
      `¡Qué orgullo, ${profile.name}! Cumpliste tu Misión en la Tierra, ganaste una estrella y desbloqueaste la insignia de ${badge.label}.`
    );
  };

  return (
    <section className="rounded-3xl border border-amber-300/35 bg-[#07122a]/90 p-5 space-y-5 text-left">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
            <HeartHandshake className="w-4 h-4" />
            Misión en la Tierra (en familia)
          </div>
          <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
            {mission.title}
          </h3>
        </div>
        <span
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl border text-xs font-semibold"
          style={{
            borderColor: `${badge.color}66`,
            color: badge.color,
            backgroundColor: `${badge.color}18`,
          }}
        >
          <Award className="w-3.5 h-3.5" /> Insignia: {badge.label}
        </span>
      </div>

      {/* Real-life challenge task */}
      <div className="rounded-2xl border border-sky-300/20 bg-[#0b1938]/85 p-4 text-sm sm:text-base text-white leading-relaxed">
        {mission.tasks[ageStage]}
      </div>

      {/* Interactive Moral Dilemma */}
      <div className="space-y-2.5 pt-2 border-t border-slate-700/70">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-bold text-cyan-200 uppercase tracking-wide">
            Discernimiento moral cotidiano
          </span>
          <span className="text-slate-400 font-mono text-[11px]">{mission.dilemma.verseRef}</span>
        </div>
        <p className="font-display text-base font-bold text-white leading-snug">
          {mission.dilemma.question[ageStage]}
        </p>

        <div className="space-y-2">
          {mission.dilemma.options.map((opt) => {
            const isPicked = pickedOptId === opt.id;
            const okState = isPicked && opt.correct;
            const errState = isPicked && !opt.correct;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setPickedOptId(opt.id);
                  if (opt.correct) sfxOk();
                  else sfxSoftHint();
                  speakText(opt.feedback);
                }}
                className={`w-full min-h-[48px] px-4 py-2.5 rounded-xl border text-left text-xs sm:text-sm transition ${
                  okState
                    ? 'border-emerald-400 bg-emerald-500/20 text-emerald-100 font-semibold'
                    : errState
                      ? 'border-amber-400/70 bg-amber-500/15 text-amber-100'
                      : 'border-slate-700 bg-[#081229] text-slate-100 hover:border-cyan-300/60'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {pickedOpt && (
          <div
            className={`rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
              pickedOpt.correct
                ? 'border-emerald-400/45 bg-emerald-500/12 text-emerald-100'
                : 'border-amber-400/45 bg-amber-500/12 text-amber-100'
            }`}
          >
            {pickedOpt.feedback}
          </div>
        )}
      </div>

      {/* Parent Verification & Complete Button */}
      {alreadyDone ? (
        <div className="rounded-2xl border border-emerald-400/45 bg-emerald-500/15 px-4 py-3 flex items-center gap-2.5 text-sm font-semibold text-emerald-100">
          <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />
          ¡Misión cumplida en casa! Insignia de {badge.label} guardada.
        </div>
      ) : (
        <div className="space-y-3 pt-1">
          <label className="flex items-center gap-2.5 text-xs text-slate-300 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={parentConfirmed}
              onChange={(e) => {
                sfxTap();
                setParentConfirmed(e.target.checked);
              }}
              className="w-4 h-4 accent-emerald-400 rounded"
            />
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
              Confirmación de papá o mamá (opcional)
            </span>
          </label>

          <button
            type="button"
            disabled={!dilemmaSolved}
            onClick={handleCompleteMission}
            className={`w-full min-h-[50px] rounded-2xl font-display font-bold text-sm inline-flex items-center justify-center gap-2 transition ${
              dilemmaSolved
                ? 'holo-btn-gold'
                : 'border border-slate-700 bg-slate-900/60 text-slate-400 cursor-not-allowed'
            }`}
          >
            <Star className="w-4 h-4" />
            {dilemmaSolved
              ? parentConfirmed
                ? 'Misión cumplida en casa (Validada · +1 ★)'
                : 'Misión cumplida en casa (+1 ★)'
              : 'Responde primero la reflexión cotidiana'}
          </button>
        </div>
      )}
    </section>
  );
};
