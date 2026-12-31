import React, { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  Droplets,
  Heart,
  Lock,
  Sparkles,
  Star,
  Utensils,
} from 'lucide-react';
import { Profile } from '../types';
import { CosmicPetSVG, getPetStage } from '../components/CosmicPetWidget';
import { HoloPedestal } from '../components/VectorArt';
import { PET_CARE_COST, PET_SKINS_CATALOG, PetSkinDef } from '../lib/wardrobeCatalog';
import { BIBLE_STORIES } from '../lib/bibleContent';
import { MASTER_BIBLE_LESSONS_META } from '../lib/creationLessonsData';
import { appendDiscovery, todayKey } from '../lib/storage';
import { sfxBad, sfxGold, sfxOk, sfxPop, sfxTap } from '../lib/audio';
import { speakText } from '../lib/speech';

interface PetSanctuaryScreenProps {
  profile: Profile;
  onUpdateProfile: (updater: (p: Profile) => Profile) => void;
  onOpenBible: () => void;
  onBack: () => void;
  onNotify: (msg: string, tone?: 'ok' | 'warn') => void;
}

export const PetSanctuaryScreen: React.FC<PetSanctuaryScreenProps> = ({
  profile,
  onUpdateProfile,
  onOpenBible,
  onBack,
  onNotify,
}) => {
  const pet = profile.cosmicPet || {
    name: 'Lumi',
    xp: 0,
    happiness: 85,
    fedCount: 0,
    lastCaredDate: todayKey(),
    hunger: 80,
    cleanliness: 85,
    affection: 85,
    wisdom: 10,
    bondPoints: 0,
    unlockedPetSkins: [],
    wisdomVerses: [],
    wisdomStories: [],
    careActionsTotal: 0,
  };

  const info = getPetStage(profile);
  const [jumping, setJumping] = useState(false);
  const [bathing, setBathing] = useState(false);
  const [bubble, setBubble] = useState(`¡Hola ${profile.name}! Me encanta aprender contigo.`);
  const [panel, setPanel] = useState<'care' | 'skins' | 'wisdom'>('care');

  const hunger = pet.hunger ?? 80;
  const cleanliness = pet.cleanliness ?? 85;
  const affection = pet.affection ?? 85;
  const wisdom = pet.wisdom ?? 10;
  const bondPoints = pet.bondPoints ?? 0;
  const unlockedPetSkins = new Set(pet.unlockedPetSkins || []);
  const verses = pet.wisdomVerses || [];
  const stories = pet.wisdomStories || [];

  const completedMasterLessons = MASTER_BIBLE_LESSONS_META.filter(
    (m) => (profile.bibleProgress?.[m.id] || 0) > 0
  ).map((m) => ({
    id: m.id,
    title: m.title,
    verseRef: m.teachVerseRef,
    shortVerse: `${m.teachVerseText} Oración: ${m.teachPrayerText}`,
    summary: m.teachStorySummary,
  }));

  const completedBibleStories = [
    ...completedMasterLessons,
    ...BIBLE_STORIES.filter((st) => (profile.bibleProgress?.[st.id] || 0) > 0).map((st) => ({
      id: st.id,
      title: st.title,
      verseRef: st.verseRef,
      shortVerse: st.shortVerse,
      summary: st.scenes[2].text,
    })),
  ];

  const pulsePet = (msg: string, showBubbles = false) => {
    setJumping(true);
    setBubble(msg);
    if (showBubbles) setBathing(true);
    window.setTimeout(() => {
      setJumping(false);
      setBathing(false);
    }, showBubbles ? 1600 : 750);
  };

  const handleCareAction = (kind: 'feed' | 'bath' | 'brush') => {
    if (profile.stars < PET_CARE_COST) {
      sfxBad();
      onNotify(
        `Necesitas ${PET_CARE_COST} estrellas para cuidar a ${pet.name}. ¡Cumple una misión para ganar estrellas!`,
        'warn'
      );
      return;
    }

    sfxOk();
    const label =
      kind === 'feed'
        ? `¡Qué ricas bayas estelares! Gracias, ${profile.name}.`
        : kind === 'bath'
          ? '¡Splash de burbujas brillantes! Me siento muy limpio.'
          : '¡Qué suave caricia! Mi corazón brilla de alegría.';

    pulsePet(label, kind === 'bath');
    speakText(label);

    onUpdateProfile((p) => {
      const cur = p.cosmicPet || pet;
      const nextHunger = kind === 'feed' ? Math.min(100, (cur.hunger ?? 80) + 25) : cur.hunger ?? 80;
      const nextClean =
        kind === 'bath' ? Math.min(100, (cur.cleanliness ?? 85) + 25) : cur.cleanliness ?? 85;
      const nextAff =
        kind === 'brush' ? Math.min(100, (cur.affection ?? 85) + 25) : Math.min(100, (cur.affection ?? 85) + 8);
      const nextBond = (cur.bondPoints ?? 0) + 5;
      const nextCareTotal = (cur.careActionsTotal ?? cur.fedCount ?? 0) + 1;

      return {
        ...p,
        stars: Math.max(0, p.stars - PET_CARE_COST),
        cosmicPet: {
          ...cur,
          xp: cur.xp + 12,
          fedCount: kind === 'feed' ? cur.fedCount + 1 : cur.fedCount,
          careActionsTotal: nextCareTotal,
          hunger: nextHunger,
          cleanliness: nextClean,
          affection: nextAff,
          happiness: Math.round((nextHunger + nextClean + nextAff) / 3),
          bondPoints: nextBond,
          lastCaredDate: todayKey(),
        },
        discoveryNodes: appendDiscovery(
          p,
          kind === 'feed'
            ? `Alimentó a ${cur.name}`
            : kind === 'bath'
              ? `Bañó a ${cur.name}`
              : `Acarició a ${cur.name}`,
          'synergy'
        ),
      };
    });

    onNotify(`Cuidado aplicado (-${PET_CARE_COST}★) · +5 Vínculo y Amor`, 'ok');
  };

  const handlePickPetSkin = (skin: PetSkinDef) => {
    if (!unlockedPetSkins.has(skin.id)) {
      if (profile.stars < skin.cost) {
        sfxBad();
        onNotify(`Te faltan ${skin.cost - profile.stars} estrellas para "${skin.label}".`, 'warn');
        return;
      }
      sfxGold();
      pulsePet(`¡Me encanta mi nuevo ${skin.label}!`);
      onUpdateProfile((p) => {
        const cur = p.cosmicPet || pet;
        return {
          ...p,
          stars: Math.max(0, p.stars - skin.cost),
          cosmicPet: {
            ...cur,
            equippedPetSkin: skin.id,
            unlockedPetSkins: Array.from(new Set([...(cur.unlockedPetSkins || []), skin.id])),
            bondPoints: (cur.bondPoints ?? 0) + 4,
          },
        };
      });
      onNotify(`¡Skin para mascota desbloqueada: ${skin.label}!`, 'ok');
      return;
    }

    sfxTap();
    pulsePet(`¡Listo con ${skin.label}!`);
    onUpdateProfile((p) => {
      const cur = p.cosmicPet || pet;
      return {
        ...p,
        cosmicPet: {
          ...cur,
          equippedPetSkin: cur.equippedPetSkin === skin.id ? undefined : skin.id,
        },
      };
    });
  };

  const handleTeachVerse = (storyId: string) => {
    const story = completedBibleStories.find((s) => s.id === storyId);
    if (!story) return;
    if (verses.some((v) => v.storyId === story.id)) {
      sfxPop();
      pulsePet(`¡Ya memorizamos ${story.verseRef}! Escúchalo: ${story.shortVerse}`);
      speakText(`${story.verseRef}. ${story.shortVerse}`);
      return;
    }
    sfxGold();
    pulsePet(`¡Aprendí ${story.verseRef}! Lo guardaré en mi Libreta de Sabiduría.`);
    speakText(`¡Gracias por enseñarme la Palabra de Dios! ${story.verseRef}. ${story.shortVerse}`);
    onUpdateProfile((p) => {
      const cur = p.cosmicPet || pet;
      return {
        ...p,
        cosmicPet: {
          ...cur,
          wisdom: Math.min(100, (cur.wisdom ?? 10) + 15),
          bondPoints: (cur.bondPoints ?? 0) + 8,
          wisdomVerses: [
            ...(cur.wisdomVerses || []),
            { storyId: story.id, ref: story.verseRef, verse: story.shortVerse, date: todayKey() },
          ],
        },
      };
    });
    onNotify(`¡Versículo enseñado! +8 Vínculo y Amor`, 'ok');
  };

  const handleTellStory = (storyId: string) => {
    const story = completedBibleStories.find((s) => s.id === storyId);
    if (!story) return;
    if (stories.some((s) => s.storyId === story.id)) {
      sfxPop();
      pulsePet(`¡Recuerdo la historia de ${story.title}!`);
      speakText(`Recuerdo la historia de ${story.title}. ${story.summary}`);
      return;
    }
    sfxGold();
    pulsePet(`¡Qué hermosa historia: ${story.title}!`);
    speakText(`¡Gracias por contarme ${story.title}! ${story.summary}`);
    onUpdateProfile((p) => {
      const cur = p.cosmicPet || pet;
      return {
        ...p,
        cosmicPet: {
          ...cur,
          wisdom: Math.min(100, (cur.wisdom ?? 10) + 12),
          bondPoints: (cur.bondPoints ?? 0) + 7,
          wisdomStories: [
            ...(cur.wisdomStories || []),
            { storyId: story.id, title: story.title, date: todayKey() },
          ],
        },
      };
    });
    onNotify(`¡Historia guardada en la Libreta de Sabiduría!`, 'ok');
  };

  const meters = [
    { label: 'Hambre', val: hunger, color: '#fb923c' },
    { label: 'Limpieza', val: cleanliness, color: '#38bdf8' },
    { label: 'Cariño', val: affection, color: '#f472b6' },
    { label: 'Sabiduría Bíblica', val: wisdom, color: '#facc15' },
  ];

  return (
    <main className="relative z-10 mx-auto max-w-5xl px-3 sm:px-4 pt-4 pb-24 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-slate-300 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" /> Volver
        </button>
        <div className="inline-flex items-center gap-3 text-xs font-bold tabular-nums">
          <span className="text-rose-300 inline-flex items-center gap-1">
            <Heart className="w-4 h-4 fill-rose-300" /> {bondPoints} Vínculo y Amor
          </span>
          <span className="text-amber-300 inline-flex items-center gap-1">
            <Star className="w-4 h-4 fill-amber-300" /> {profile.stars}★
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* LEFT: Interactive Pet Stage + 4 Meters */}
        <section className="lg:col-span-5 holo-panel-violet holo-brackets-violet rounded-3xl p-5 flex flex-col items-center text-center gap-3">
          <div className="text-[11px] font-bold uppercase tracking-wider text-violet-200">
            Santuario de Mascotas · {info.label}
          </div>

          <button
            type="button"
            onClick={() => {
              sfxPop();
              pulsePet(`¡Me hace muy feliz jugar contigo, ${profile.name}!`);
            }}
            className="flex flex-col items-center focus:outline-none active:scale-95 transition-transform"
            aria-label="Acariciar mascota"
          >
            <div className="relative z-10 -mb-6">
              <CosmicPetSVG
                stage={info.stage}
                size={168}
                jumping={jumping}
                bathing={bathing}
                petSkin={pet.equippedPetSkin}
              />
            </div>
            <HoloPedestal color="#a78bfa" size={172} />
          </button>

          <h1 className="font-display text-2xl font-extrabold text-white">{pet.name}</h1>

          <div className="w-full rounded-2xl holo-well border border-violet-300/25 px-3.5 py-2.5 text-xs text-violet-100">
            “{bubble}”
          </div>

          <div className="w-full space-y-2.5 text-left pt-1">
            {meters.map((m) => (
              <div key={m.label} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-200">{m.label}</span>
                  <span className="font-mono tabular-nums" style={{ color: m.color }}>
                    {m.val}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-950 overflow-hidden border border-white/10">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${Math.max(6, m.val)}%`, backgroundColor: m.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* RIGHT: Care / Pet Skins / Wisdom Tabs */}
        <section className="lg:col-span-7 space-y-4">
          <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-2xl bg-[#081430]/85 border border-sky-300/25">
            {([
              { id: 'care', label: 'Cuidado Diario' },
              { id: 'skins', label: 'Skins Mascota' },
              { id: 'wisdom', label: 'Libreta de Sabiduría' },
            ] as const).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  sfxTap();
                  setPanel(t.id);
                }}
                className={`min-h-[42px] px-4 rounded-xl text-xs sm:text-sm font-bold transition ${
                  panel === t.id
                    ? 'bg-violet-500/30 border border-violet-300 text-white'
                    : 'border border-transparent text-slate-300 hover:text-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {panel === 'care' && (
            <div className="holo-panel rounded-3xl p-5 space-y-4">
              <div>
                <h2 className="font-display text-lg font-bold text-white">
                  Cuidados con esfuerzo ({PET_CARE_COST}★ por acción)
                </h2>
                <p className="text-xs text-slate-300 mt-0.5">
                  Usa tus estrellas ganadas en misiones para cuidar a {pet.name} y desbloquear las insignias Buen Pastor, Corazón Generoso y Maestro Fiel.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => handleCareAction('feed')}
                  className="rounded-2xl border border-orange-300/40 bg-orange-500/14 hover:bg-orange-500/24 p-4 text-center flex flex-col items-center gap-2 transition active:scale-[0.97]"
                >
                  <Utensils className="w-7 h-7 text-orange-300" />
                  <div className="font-display text-sm font-bold text-white">Alimentar</div>
                  <div className="text-[11px] font-bold text-amber-300">{PET_CARE_COST}★ · +25% Hambre</div>
                </button>
                <button
                  type="button"
                  onClick={() => handleCareAction('bath')}
                  className="rounded-2xl border border-cyan-300/40 bg-cyan-500/14 hover:bg-cyan-500/24 p-4 text-center flex flex-col items-center gap-2 transition active:scale-[0.97]"
                >
                  <Droplets className="w-7 h-7 text-cyan-300" />
                  <div className="font-display text-sm font-bold text-white">Bañar</div>
                  <div className="text-[11px] font-bold text-amber-300">{PET_CARE_COST}★ · Burbujas</div>
                </button>
                <button
                  type="button"
                  onClick={() => handleCareAction('brush')}
                  className="rounded-2xl border border-pink-300/40 bg-pink-500/14 hover:bg-pink-500/24 p-4 text-center flex flex-col items-center gap-2 transition active:scale-[0.97]"
                >
                  <Heart className="w-7 h-7 text-pink-300" />
                  <div className="font-display text-sm font-bold text-white">Peinar / Acariciar</div>
                  <div className="text-[11px] font-bold text-amber-300">{PET_CARE_COST}★ · +25% Cariño</div>
                </button>
              </div>
            </div>
          )}

          {panel === 'skins' && (
            <div className="holo-panel rounded-3xl p-5 space-y-4">
              <div>
                <h2 className="font-display text-lg font-bold text-white">
                  Skins Especiales para Mascota (45–180★)
                </h2>
                <p className="text-xs text-slate-300">
                  Ahorra con constancia para vestir a {pet.name} con accesorios exclusivos.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PET_SKINS_CATALOG.map((skin) => {
                  const unlocked = unlockedPetSkins.has(skin.id);
                  const active = pet.equippedPetSkin === skin.id;
                  const canAfford = profile.stars >= skin.cost;
                  return (
                    <button
                      key={skin.id}
                      type="button"
                      onClick={() => handlePickPetSkin(skin)}
                      className={`rounded-2xl border p-3.5 text-left flex items-center gap-3 transition active:scale-[0.98] ${
                        active
                          ? 'border-amber-300 bg-amber-400/16'
                          : unlocked
                            ? 'border-emerald-300/40 bg-[#0b1b3f]/80'
                            : 'border-slate-700 bg-[#071026]/80 hover:border-cyan-300/45'
                      }`}
                    >
                      <div className="w-16 h-16 rounded-xl bg-slate-950/60 border border-white/10 flex items-center justify-center shrink-0">
                        <CosmicPetSVG stage={info.stage} size={56} petSkin={skin.id} />
                      </div>
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="font-display text-sm font-bold text-white leading-tight">
                          {skin.label}
                        </div>
                        <div className="text-[11px] text-slate-300 leading-snug">{skin.desc}</div>
                        {active ? (
                          <div className="text-xs font-bold text-amber-200 inline-flex items-center gap-1">
                            <Check className="w-3.5 h-3.5" /> Equipada
                          </div>
                        ) : unlocked ? (
                          <div className="text-xs font-semibold text-emerald-300">Toca para poner</div>
                        ) : (
                          <div
                            className={`text-xs font-bold inline-flex items-center gap-1 tabular-nums ${
                              canAfford ? 'text-emerald-300' : 'text-amber-300'
                            }`}
                          >
                            <Lock className="w-3 h-3" /> {skin.cost} estrellas
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {panel === 'wisdom' && (
            <div className="holo-panel-gold rounded-3xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-lg font-bold text-white inline-flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-amber-300" />
                    Libreta de Sabiduría
                  </h2>
                  <p className="text-xs text-slate-300">
                    Enséñale a {pet.name} los versículos e historias que completaste en Palabra Viva.
                  </p>
                </div>
                <span className="text-xs font-mono font-bold text-amber-200">
                  {verses.length} versículos · {stories.length} historias
                </span>
              </div>

              {completedBibleStories.length === 0 ? (
                <div className="holo-well rounded-2xl p-4 text-center space-y-3">
                  <Sparkles className="w-7 h-7 text-amber-300 mx-auto" />
                  <p className="text-sm text-slate-200">
                    Completa tu primera historia en <strong>Palabra Viva</strong> para poder enseñársela a {pet.name}.
                  </p>
                  <button
                    type="button"
                    onClick={onOpenBible}
                    className="min-h-[44px] px-5 rounded-xl holo-btn-gold text-xs font-bold"
                  >
                    Ir a Palabra Viva
                  </button>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {completedBibleStories.map((st) => {
                    const taughtVerse = verses.some((v) => v.storyId === st.id);
                    const taughtStory = stories.some((s) => s.storyId === st.id);
                    return (
                      <div key={st.id} className="holo-well rounded-2xl p-3.5 space-y-2 border border-amber-300/20">
                        <div>
                          <div className="font-display text-sm font-bold text-white">{st.title}</div>
                          <div className="text-xs text-amber-200/90 mt-0.5">
                            “{st.shortVerse}” — {st.verseRef}
                          </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => handleTeachVerse(st.id)}
                            className={`min-h-[40px] px-3 rounded-xl border text-xs font-bold transition ${
                              taughtVerse
                                ? 'border-emerald-300/60 bg-emerald-500/20 text-emerald-100'
                                : 'border-amber-300/50 bg-amber-400/15 hover:bg-amber-400/25 text-amber-100'
                            }`}
                          >
                            {taughtVerse ? '✓ Versículo aprendido' : 'Enseñar Versículo Bíblico'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleTellStory(st.id)}
                            className={`min-h-[40px] px-3 rounded-xl border text-xs font-bold transition ${
                              taughtStory
                                ? 'border-emerald-300/60 bg-emerald-500/20 text-emerald-100'
                                : 'border-cyan-300/45 bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-100'
                            }`}
                          >
                            {taughtStory ? '✓ Historia contada' : 'Contarle una Historia Bíblica'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </main>
  );
};
