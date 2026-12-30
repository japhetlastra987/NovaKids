import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Heart,
  Music,
  Palette,
  Send,
  Sparkles,
  Sun,
  Trees,
  Users,
  Utensils,
  Volume2,
  Wind,
} from 'lucide-react';
import { GratitudeEntry, Profile } from '../types';
import { PEACE_VERSES } from '../lib/bibleContent';
import { HoldToTalk } from '../components/HoldToTalk';
import { sfxOk, sfxSynergy, sfxTap } from '../lib/audio';
import { speakText } from '../lib/speech';
import { appendDiscovery, appendTodayActivity, todayKey } from '../lib/storage';

interface PeaceCornerScreenProps {
  profile: Profile;
  onUpdateProfile: (updater: (p: Profile) => Profile) => void;
  onOpenDrawing: () => void;
  onOpenCalm: () => void;
  onBack: () => void;
}

const GRATITUDE_CARDS = [
  { id: 'familia', label: 'Familia', icon: Users, color: '#fb7185' },
  { id: 'comida', label: 'Comida', icon: Utensils, color: '#fbbf24' },
  { id: 'salud', label: 'Salud', icon: Heart, color: '#34d399' },
  { id: 'amigos', label: 'Amigos', icon: Sparkles, color: '#a78bfa' },
  { id: 'naturaleza', label: 'Naturaleza', icon: Trees, color: '#22d3ee' },
  { id: 'musica', label: 'Música', icon: Music, color: '#38bdf8' },
];

const TEMPLE_HABITS = [
  { id: 'water', label: 'Tomar agua', color: '#38bdf8' },
  { id: 'move', label: 'Moverme 10 min', color: '#34d399' },
  { id: 'sleep', label: 'Dormir a tiempo', color: '#a78bfa' },
  { id: 'eat', label: 'Comer sano y agradecer', color: '#fbbf24' },
];

export const PeaceCornerScreen: React.FC<PeaceCornerScreenProps> = ({
  profile,
  onUpdateProfile,
  onOpenDrawing,
  onOpenCalm,
  onBack,
}) => {
  const [verseIdx, setVerseIdx] = useState(0);
  const [noteText, setNoteText] = useState('');
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [savedFeedback, setSavedFeedback] = useState<string | null>(null);
  const [voiceMode, setVoiceMode] = useState(false);
  const [checkedHabits, setCheckedHabits] = useState<Record<string, boolean>>({});

  const currentVerse = PEACE_VERSES[verseIdx];
  const entries = [...(profile.gratitudeEntries || [])].reverse();

  const handlePlayVerse = (idx = verseIdx) => {
    const v = PEACE_VERSES[idx];
    sfxTap();
    speakText(`${v.verse} ${v.ref}.`, 0.9);
  };

  const handleNextVerse = () => {
    const next = (verseIdx + 1) % PEACE_VERSES.length;
    setVerseIdx(next);
    handlePlayVerse(next);
  };

  const saveEntry = (text: string, kind: 'text' | 'voice' | 'visual') => {
    const clean = text.trim();
    if (!clean) return;
    sfxSynergy();
    const entry: GratitudeEntry = {
      id: `grat_${Date.now()}`,
      date: todayKey(),
      text: clean,
      kind,
    };

    onUpdateProfile((p) => {
      const act = appendTodayActivity(p, 'Rincón de Paz y Gratitud');
      return {
        ...p,
        ...act,
        stars: p.stars + 2,
        synergyPoints: (p.synergyPoints || 0) + 2,
        gratitudeEntries: [...(p.gratitudeEntries || []).slice(-39), entry],
        discoveryNodes: appendDiscovery(p, `Dio gracias por: ${clean}`, 'discovery'),
      };
    });

    setSavedFeedback(`¡Guardado! Qué hermoso agradecer por "${clean}".`);
    speakText(`¡Qué hermoso, ${profile.name}! Gracias a Dios por ${clean}.`, 0.9);
    setNoteText('');
    setSelectedCard(null);
    setVoiceMode(false);
    window.setTimeout(() => setSavedFeedback(null), 3500);
  };

  const handleCardPick = (cardLabel: string) => {
    sfxOk();
    setSelectedCard(cardLabel);
    setNoteText(`Gracias por ${cardLabel.toLowerCase()}`);
    speakText(`Gracias por ${cardLabel}.`, 0.92);
  };

  return (
    <main className="relative z-10 mx-auto max-w-6xl px-3 sm:px-4 pt-4 pb-24 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            sfxTap();
            onBack();
          }}
          className="holo-circle-btn w-11 h-11 text-cyan-200"
          aria-label="Volver"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="text-center flex-1 min-w-[200px]">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-white to-amber-200">
            Palabra Viva — Fe, Salud y Vida
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Versículos de paz, muro de oración y gratitud, y hábitos sanos
          </p>
        </div>

        <span className="holo-pill px-3.5 py-1.5 rounded-full text-xs font-bold text-amber-300 inline-flex items-center gap-1.5 tabular-nums">
          <Sun className="w-3.5 h-3.5" /> ★ {profile.stars}
        </span>
      </div>

      {/* 3-Column Holographic Cockpit matching Palabra Viva mockup */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
        {/* COL 1 GOLD: Versículo de Paz */}
        <section className="holo-panel-gold holo-brackets-gold rounded-3xl p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-200 inline-flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-300" />
                Versículo de Paz
              </span>
              <span className="text-[11px] font-mono text-amber-200/80 tabular-nums">
                {verseIdx + 1}/{PEACE_VERSES.length}
              </span>
            </div>

            <div className="holo-well rounded-2xl p-4 border border-amber-300/30 space-y-2">
              <p className="font-display text-xl font-bold text-white leading-snug">
                “{currentVerse.verse}”
              </p>
              <div className="text-xs font-semibold text-amber-300">{currentVerse.ref}</div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => handlePlayVerse(verseIdx)}
              className="w-full min-h-[46px] px-4 rounded-2xl holo-btn-gold font-bold text-sm inline-flex items-center justify-center gap-2"
            >
              <Volume2 className="w-4 h-4" />
              Escuchar versículo
            </button>
            <button
              type="button"
              onClick={handleNextVerse}
              className="w-full min-h-[44px] px-4 rounded-2xl holo-card-btn text-slate-100 font-semibold text-sm"
            >
              Otro versículo
            </button>
          </div>
        </section>

        {/* COL 2 VIOLET: Muro de Oración y Gratitud */}
        <section className="holo-panel-violet holo-brackets-violet rounded-3xl p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-white">
                Muro de Oración y Gratitud
              </h2>
              <button
                type="button"
                onClick={() => {
                  sfxTap();
                  setVoiceMode((v) => !v);
                }}
                className="min-h-[34px] px-3 rounded-full holo-card-btn text-[11px] font-semibold text-violet-200"
              >
                {voiceMode ? 'Escribir' : 'Con voz'}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              {GRATITUDE_CARDS.map((card) => {
                const Icon = card.icon;
                const active = selectedCard === card.label;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => handleCardPick(card.label)}
                    className={`min-h-[58px] p-1.5 rounded-xl border flex flex-col items-center justify-center gap-1 transition active:scale-95 ${
                      active
                        ? 'holo-btn-violet'
                        : 'holo-well border-violet-300/20 text-slate-200 hover:border-violet-300/60'
                    }`}
                  >
                    <Icon className="w-4 h-4" style={{ color: card.color }} />
                    <span className="text-[10px] font-semibold">{card.label}</span>
                  </button>
                );
              })}
            </div>

            {voiceMode ? (
              <div className="holo-well rounded-2xl p-3 border border-violet-300/30">
                <HoldToTalk
                  onListenExample={() =>
                    speakText('Gracias por mi familia, por la comida y por este día bonito.', 0.9)
                  }
                  onComplete={() =>
                    saveEntry(
                      selectedCard
                        ? `Mi gratitud por ${selectedCard.toLowerCase()} (con voz)`
                        : 'Una oración de gratitud con mi voz',
                      'voice'
                    )
                  }
                />
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  saveEntry(noteText, selectedCard ? 'visual' : 'text');
                }}
                className="space-y-2"
              >
                <input
                  type="text"
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  placeholder="Hoy doy gracias por..."
                  maxLength={90}
                  className="w-full min-h-[44px] rounded-xl border border-violet-300/35 bg-[#07102a]/85 px-3 text-sm text-white placeholder:text-slate-400 focus:border-cyan-300 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!noteText.trim()}
                  className="w-full min-h-[44px] rounded-xl holo-btn-violet font-bold text-sm inline-flex items-center justify-center gap-2 disabled:opacity-45"
                >
                  <Send className="w-4 h-4" /> Guardar oración (+2★)
                </button>
              </form>
            )}

            {savedFeedback && (
              <div className="rounded-xl border border-emerald-400/50 bg-emerald-500/15 px-3 py-2 text-xs font-medium text-emerald-100">
                {savedFeedback}
              </div>
            )}
          </div>

          {entries.length > 0 && (
            <div className="space-y-1.5 pt-2 border-t border-violet-300/20">
              {entries.slice(0, 2).map((item) => (
                <div
                  key={item.id}
                  className="holo-well rounded-xl px-3 py-2 flex items-center gap-2 text-xs"
                >
                  <Heart className="w-3.5 h-3.5 text-rose-300 fill-rose-300 shrink-0" />
                  <span className="text-white truncate flex-1">{item.text}</span>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* COL 3 EMERALD: Cuidando el Templo (Salud) */}
        <section className="holo-panel-emerald holo-brackets-emerald rounded-3xl p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <h2 className="font-display text-lg font-bold text-white">
              Cuidando el Templo (Salud)
            </h2>

            <div className="grid grid-cols-2 gap-2.5">
              {TEMPLE_HABITS.map((h) => {
                const done = Boolean(checkedHabits[h.id]);
                return (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => {
                      sfxOk();
                      setCheckedHabits((prev) => ({ ...prev, [h.id]: !prev[h.id] }));
                    }}
                    className={`min-h-[82px] rounded-2xl border p-2.5 flex flex-col items-center justify-center gap-1.5 text-center transition active:scale-95 ${
                      done
                        ? 'bg-emerald-500/25 border-emerald-300/80 text-white'
                        : 'holo-well border-emerald-300/20 text-slate-200 hover:border-emerald-300/55'
                    }`}
                  >
                    <div
                      className="w-9 h-9 rounded-full border-2 flex items-center justify-center"
                      style={{ borderColor: h.color, backgroundColor: `${h.color}20` }}
                    >
                      {done ? (
                        <Check className="w-4 h-4 text-emerald-200" />
                      ) : (
                        <Sparkles className="w-4 h-4" style={{ color: h.color }} />
                      )}
                    </div>
                    <span className="text-[11px] font-semibold leading-tight">{h.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-[11px] text-emerald-100/85 text-center holo-well rounded-xl py-2 px-3">
              ¡Cuidar tu cuerpo también honra a Dios!
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  sfxTap();
                  onOpenDrawing();
                }}
                className="min-h-[44px] px-3 rounded-xl holo-card-btn text-pink-200 text-xs font-semibold inline-flex items-center justify-center gap-1.5"
              >
                <Palette className="w-4 h-4" /> Dibujar
              </button>
              <button
                type="button"
                onClick={() => {
                  sfxTap();
                  onOpenCalm();
                }}
                className="min-h-[44px] px-3 rounded-xl holo-btn-emerald text-xs font-semibold inline-flex items-center justify-center gap-1.5"
              >
                <Wind className="w-4 h-4" /> Calma
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};
