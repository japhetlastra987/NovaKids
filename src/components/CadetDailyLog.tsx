import React from 'react';
import {
  Apple,
  Award,
  CheckCircle2,
  Droplets,
  Heart,
  Home,
  Sparkles,
  Star,
  Sun,
} from 'lucide-react';
import { AgeStage, Profile } from '../types';
import { AvatarSVG, HoloPedestal } from './VectorArt';
import {
  CADET_HABITS,
  CHARACTER_BADGE_META,
  CadetHabitId,
  CharacterBadgeId,
  getCadetStatus,
} from '../lib/cadetAndMissions';
import { appendDiscovery, appendTodayActivity, todayKey } from '../lib/storage';
import { sfxGold, sfxOk, sfxTap } from '../lib/audio';
import { speakText } from '../lib/speech';

interface CadetDailyLogProps {
  profile: Profile;
  onUpdateProfile: (updater: (p: Profile) => Profile) => void;
  onNotify?: (msg: string, tone?: 'ok' | 'warn') => void;
}

const HABIT_ICON: Record<CadetHabitId, React.ComponentType<{ className?: string }>> = {
  bath: Droplets,
  teeth: Sparkles,
  healthy: Apple,
  tidy: Home,
  prayer: Sun,
  kind: Heart,
};

export const CadetDailyLog: React.FC<CadetDailyLogProps> = ({
  profile,
  onUpdateProfile,
  onNotify,
}) => {
  const ageStage: AgeStage = profile.ageStage || 'primaria_baja';
  const isLittle = ageStage === 'bebes' || ageStage === 'inicial';
  const isTeen = ageStage === 'adolescentes';
  const status = getCadetStatus(profile);
  const earnedBadges = new Set(profile.characterBadges || []);

  const toggleHabit = (habitId: CadetHabitId) => {
    const today = todayKey();
    const habit = CADET_HABITS.find((h) => h.id === habitId);
    if (!habit) return;
    const already = status.habitsDoneToday.includes(habitId);

    if (already) {
      sfxTap();
      onUpdateProfile((p) => {
        const currentList = p.cadetLog?.[today] || [];
        return {
          ...p,
          cadetLog: {
            ...(p.cadetLog || {}),
            [today]: currentList.filter((id) => id !== habitId),
          },
        };
      });
      return;
    }

    const nextCount = status.completedCount + 1;
    const completesAll = nextCount >= status.totalCount;
    const grantStar = completesAll && !status.rewardClaimedToday;

    if (grantStar) sfxGold();
    else sfxOk();

    onUpdateProfile((p) => {
      const currentList = p.cadetLog?.[today] || [];
      const updatedList = Array.from(new Set([...currentList, habitId]));
      const nextProfile: Profile = {
        ...p,
        cadetLog: {
          ...(p.cadetLog || {}),
          [today]: updatedList,
        },
        ...(habit.isHygieneOrPrayer ? { lastHygieneOrPrayerAt: Date.now() } : {}),
        ...(grantStar
          ? {
              stars: p.stars + 1,
              cadetHabitRewardDate: today,
              ...appendTodayActivity(p, 'Completó Mi Día de Cadete'),
              discoveryNodes: appendDiscovery(p, 'Completó su rutina diaria de hábitos', 'offline'),
            }
          : {}),
      };
      return nextProfile;
    });

    if (grantStar) {
      const msg = `¡Felicidades, ${profile.name}! Completaste tu rutina de hoy, tu traje espacial brilla y ganaste una estrella.`;
      onNotify?.('¡Rutina completa! +1 estrella y energía al 100%.', 'ok');
      speakText(msg);
    } else if (habit.isHygieneOrPrayer && status.isDusty) {
      onNotify?.('¡Traje limpio! Tu explorador recuperó su brillo y energía.', 'ok');
      speakText(`¡Muy bien, ${profile.name}! Tu traje espacial volvió a brillar.`);
    } else {
      onNotify?.(`Hábito registrado: ${habit.label}.`, 'ok');
    }
  };

  return (
    <section
      className={`rounded-3xl p-4 sm:p-6 space-y-5 ${
        isTeen ? 'tactical-panel' : 'holo-panel border-cyan-300/35'
      }`}
    >
      {/* Top: Mirror of Identity (Avatar + Energy Bar) */}
      <div className="flex flex-col md:flex-row items-center gap-5">
        <div className="relative flex flex-col items-center shrink-0">
          <div className="relative z-10">
            <AvatarSVG
              avatar={profile.avatar}
              size={isLittle ? 116 : 104}
              mood={status.allDoneToday ? 'gold' : status.isDusty ? 'think' : 'happy'}
              dusty={status.isDusty}
            />
          </div>
          <HoloPedestal
            color={status.isDusty ? '#a8a29e' : status.allDoneToday ? '#facc15' : '#22d3ee'}
            size={112}
            className="-mt-6 opacity-80"
          />
        </div>

        <div className="flex-1 min-w-0 w-full space-y-2.5 text-center md:text-left">
          <div className="flex flex-wrap items-center justify-center md:justify-between gap-2">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                {isTeen ? 'Disciplina y Hábitos Diarios' : 'Mi Día de Cadete'}
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white leading-tight">
                {status.isDusty
                  ? '¡Necesito un baño y recargar energía!'
                  : status.allDoneToday
                    ? '¡Rutina de hoy completada!'
                    : 'Cuida tu cuerpo, tu cuarto y tu corazón'}
              </h2>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl border border-amber-300/40 bg-amber-500/12 text-amber-200 text-xs font-bold tabular-nums">
              <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
              {status.completedCount}/{status.totalCount} hoy
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {status.avatarMessage}
          </p>

          {/* Energy meter */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className={status.isDusty ? 'text-amber-300' : 'text-emerald-300'}>
                Energía vital del traje
              </span>
              <span className="font-mono tabular-nums text-white">{status.energyPct}%</span>
            </div>
            <div className="h-3 rounded-full bg-slate-900 border border-slate-700 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  status.isDusty
                    ? 'bg-amber-500/80'
                    : status.allDoneToday
                      ? 'bg-gradient-to-r from-emerald-400 to-amber-300'
                      : 'bg-gradient-to-r from-cyan-400 to-emerald-400'
                }`}
                style={{ width: `${status.energyPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 6 Illustrated Daily Habits */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {CADET_HABITS.map((h) => {
          const Icon = HABIT_ICON[h.id];
          const done = status.habitsDoneToday.includes(h.id);
          const desc = isLittle
            ? h.descByAge.little
            : isTeen
              ? h.descByAge.teen
              : h.descByAge.kids;
          return (
            <button
              key={h.id}
              type="button"
              onClick={() => toggleHabit(h.id)}
              className={`min-h-[76px] p-3.5 rounded-2xl border text-left flex items-start gap-3 transition active:scale-[0.985] ${
                done
                  ? 'border-emerald-300/70 bg-emerald-500/18 text-white'
                  : 'border-sky-300/20 bg-[#081533]/75 text-slate-100 hover:border-cyan-300/50'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${
                  done ? 'border-emerald-300 bg-emerald-400/25' : 'border-slate-700 bg-slate-900/80'
                }`}
              >
                {done ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-300" />
                ) : (
                  <Icon className="w-5 h-5 text-slate-200" />
                )}
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold leading-tight">{h.label}</div>
                <div className="text-[11px] text-slate-300 leading-snug mt-0.5">{desc}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Reward & Character Badges Summary */}
      <div className="pt-3 border-t border-sky-300/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="text-xs text-slate-300">
          {status.rewardClaimedToday
            ? 'Ya reclamaste tu estrella diaria de rutina hoy. ¡Sigue firme mañana!'
            : 'Al marcar los 6 hábitos de hoy ganas +1 estrella y tu traje brilla al 100%.'}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(['respeto', 'paciencia', 'gratitud', 'amor'] as CharacterBadgeId[]).map((bid) => {
            const b = CHARACTER_BADGE_META[bid];
            const unlocked = earnedBadges.has(bid);
            return (
              <span
                key={bid}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-semibold ${
                  unlocked
                    ? 'border-amber-300/55 bg-amber-500/15 text-amber-100'
                    : 'border-slate-700/70 bg-slate-900/50 text-slate-500'
                }`}
                title={`${b.label}: ${b.desc} (${b.verse})`}
              >
                <Award className="w-3 h-3" /> {b.label}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
};
