import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import {
  AGE_STAGE_META,
  AppScreen,
  GALAXY_META,
  GalaxyType,
  MissionMode,
  ParentSettings,
  Profile,
  SessionMode,
} from './types';
import {
  checkAndUnlockBadges,
  createDefaultProfile,
  ensureProfile,
  exportProfilesBackup,
  getEffectiveArcadeDailySeconds,
  getEffectiveDailyGoal,
  incrementDailyMission,
  isArcadeGoalMet,
  loadProfiles,
  loadSettings,
  parseProfilesBackup,
  recordEmotion,
  saveProfiles,
  saveSettings,
  syncDailyFuel,
  todayKey,
  touchDailyStreak,
  unlockKnowledgeForMission,
} from './lib/storage';
import { setSfxEnabled, sfxOk } from './lib/audio';
import {
  cancelSpeech,
  speakText,
  subscribeVoicesChanged,
  syncAgeStageForSpeech,
  syncSpeechSettings,
  unlockSpeechEngine,
} from './lib/speech';
import { estrellitaGreeting } from './lib/dialogues';
import { TopHud } from './components/TopHud';
import { BottomNav } from './components/BottomNav';
import { ChestReward, GalacticChestModal } from './components/GalacticChestModal';
import { FuelCabinModal } from './components/FuelCabinModal';
import { DailyMoodCheckModal } from './components/DailyMoodCheckModal';
import { ProfilesScreen } from './screens/ProfilesScreen';
import { HubScreen } from './screens/HubScreen';
import { GalaxyMapScreen } from './screens/GalaxyMapScreen';
import { ConstellationsScreen } from './screens/ConstellationsScreen';
import { MissionOutcome, MissionScreen } from './screens/MissionScreen';
import { ResultScreen } from './screens/ResultScreen';
import { HangarScreen } from './screens/HangarScreen';
import { BadgesScreen } from './screens/BadgesScreen';
import { ArcadeScreen } from './screens/ArcadeScreen';
import { ParentsScreen } from './screens/ParentsScreen';
import { EmotionLabScreen } from './screens/EmotionLabScreen';
import { CalmLabScreen } from './screens/CalmLabScreen';
import { IdeaCanvasScreen } from './screens/IdeaCanvasScreen';
import { EthicsStoryScreen } from './screens/EthicsStoryScreen';
import { SocialSimScreen } from './screens/SocialSimScreen';
import { DrawingDiaryScreen } from './screens/DrawingDiaryScreen';
import { StoryStudioScreen } from './screens/StoryStudioScreen';
import { DuoTeamScreen } from './screens/DuoTeamScreen';
import { BibleStoriesScreen } from './screens/BibleStoriesScreen';
import { PeaceCornerScreen } from './screens/PeaceCornerScreen';
import { ScienceScreen } from './screens/ScienceScreen';
import { BitacoraScreen } from './screens/BitacoraScreen';
import { PetSanctuaryScreen } from './screens/PetSanctuaryScreen';
import { ChurchAttendanceScreen } from './screens/ChurchAttendanceScreen';
import { EnglishWorldScreen } from './screens/EnglishWorldScreen';
import { TerritoryLessonScreen } from './screens/TerritoryLessonScreen';
import { ActiveBreakModal } from './components/ActiveBreakModal';
import { PianoTilesGame } from './components/PianoTilesGame';
import { EstrellitaFloatingBuddy } from './components/EstrellitaFloatingBuddy';
import { WorldChapterId } from './lib/worldMapCatalog';
import { appendDiscovery } from './lib/storage';
import { VISUAL_ASSETS } from './lib/visualAssets';

export default function App() {
  const [profiles, setProfiles] = useState<Profile[]>(() => loadProfiles());
  const [activeId, setActiveId] = useState<string | null>(null);
  const [screen, setScreen] = useState<AppScreen>('profiles');
  const [settings, setSettings] = useState<ParentSettings>(() => loadSettings());
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [missionType, setMissionType] = useState<GalaxyType>('math');
  const [missionPlanetId, setMissionPlanetId] = useState<string | undefined>(undefined);
  const [missionMode, setMissionMode] = useState<MissionMode>('planet');
  const [missionLevelOverride, setMissionLevelOverride] = useState<number | undefined>(undefined);
  const [missionOutcome, setMissionOutcome] = useState<MissionOutcome | null>(null);
  const [chestTopicLabel, setChestTopicLabel] = useState<string | null>(null);
  const [fuelModalMode, setFuelModalMode] = useState<'locked' | 'exhausted' | null>(null);
  const [raceBonus, setRaceBonus] = useState(false);
  const [sessionMode, setSessionMode] = useState<SessionMode>('home');
  const [toast, setToast] = useState<{ text: string; tone: 'ok' | 'warn' } | null>(null);
  const [activeStudySec, setActiveStudySec] = useState(0);
  const [showActiveBreak, setShowActiveBreak] = useState(false);
  const [activeTerritoryId, setActiveTerritoryId] = useState<string | null>(null);

  const activeProfile = profiles.find((p) => p.id === activeId) || null;

  const notify = useCallback((text: string, tone: 'ok' | 'warn' = 'ok') => {
    setToast({ text, tone });
    window.setTimeout(() => {
      setToast((prev) => (prev?.text === text ? null : prev));
    }, 2800);
  }, []);

  useEffect(() => {
    saveProfiles(profiles);
  }, [profiles]);

  useEffect(() => {
    saveSettings(settings);
    syncSpeechSettings({
      voiceEnabled: settings.voiceEnabled,
      voiceName: settings.voiceName,
      voiceRate: settings.voiceRate,
    });
    setSfxEnabled(settings.sfxEnabled);
    document.documentElement.classList.toggle('calm-sensory', Boolean(settings.calmMode));
  }, [settings]);

  useEffect(() => subscribeVoicesChanged(setVoices), []);

  // Prime Web Speech API on first user gesture so narration works reliably on mobile & desktop
  useEffect(() => {
    const unlock = () => unlockSpeechEngine();
    window.addEventListener('pointerdown', unlock, { once: true, passive: true });
    return () => window.removeEventListener('pointerdown', unlock);
  }, []);

  // Adapt speech pacing automatically to active explorer's ageStage (0–13+ años)
  useEffect(() => {
    syncAgeStageForSpeech(activeProfile?.ageStage || 'primaria_baja');
  }, [activeProfile?.ageStage]);

  // Sync daily fuel & reset if calendar day rolls over while app stays open
  useEffect(() => {
    const syncAll = () => {
      setProfiles((prev) => {
        let changed = false;
        const next = prev.map((p) => {
          const synced = syncDailyFuel(p, settings);
          if (synced !== p) changed = true;
          return synced;
        });
        return changed ? next : prev;
      });
    };
    syncAll();
    const id = window.setInterval(syncAll, 30000);
    const onVis = () => {
      if (document.visibilityState === 'visible') syncAll();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [settings]);

  useEffect(() => {
    if (!activeId || screen === 'profiles') return;
    const id = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      setProfiles((prev) =>
        prev.map((p) =>
          p.id === activeId
            ? {
                ...p,
                daily: {
                  ...p.daily,
                  usageSeconds: (p.daily.usageSeconds || 0) + 10,
                },
              }
            : p
        )
      );
      setActiveStudySec((s) => s + 10);
    }, 10000);
    return () => window.clearInterval(id);
  }, [activeId, screen]);

  const updateActiveProfile = useCallback(
    (updater: (p: Profile) => Profile) => {
      if (!activeId) return;
      setProfiles((prev) =>
        prev.map((p) => {
          if (p.id !== activeId) return p;
          const updated = updater(p);
          const { profile: checked, newlyUnlocked } = checkAndUnlockBadges(updated);
          if (newlyUnlocked.length > 0) {
            window.setTimeout(() => notify('¡Nueva insignia desbloqueada!', 'ok'), 300);
          }
          return checked;
        })
      );
    },
    [activeId, notify]
  );

  const handleSelectProfile = (p: Profile) => {
    const updated = touchDailyStreak(p, settings);
    setProfiles((prev) => prev.map((x) => (x.id === p.id ? updated : x)));
    setActiveId(p.id);
    setScreen('hub');
    sfxOk();
    speakText(estrellitaGreeting(updated.name));
  };

  const handleCreateProfile = (name: string) => {
    const existing = profiles.find((p) => p.name.toLowerCase() === name.toLowerCase());
    if (existing) {
      handleSelectProfile(existing);
      return;
    }
    const created = syncDailyFuel(createDefaultProfile(name), settings);
    setProfiles((prev) => [...prev, created]);
    setActiveId(created.id);
    setScreen('hub');
    sfxOk();
    speakText(`¡Bienvenido a bordo, ${created.name}!`);
  };

  const handleExport = () => {
    exportProfilesBackup(profiles);
    notify('Respaldo descargado en tu dispositivo.');
  };

  const handleImport = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const incoming = parseProfilesBackup(String(reader.result || ''));
        setProfiles((prev) => {
          const map = new Map(prev.map((p) => [p.name.toLowerCase(), ensureProfile(p)]));
          incoming.forEach((p) => map.set(p.name.toLowerCase(), ensureProfile(p)));
          return Array.from(map.values());
        });
        notify('¡Respaldo cargado correctamente!');
      } catch {
        notify('El archivo no es un respaldo válido.', 'warn');
      }
    };
    reader.readAsText(file);
  };

  const handleDeleteProfile = (id: string) => {
    setProfiles((prev) => prev.filter((p) => p.id !== id));
    if (activeId === id) {
      setActiveId(null);
      setScreen('profiles');
    }
  };

  const handleOpenGalaxy = (type: GalaxyType) => {
    cancelSpeech();
    setMissionType(type);
    setScreen('galaxy');
  };

  const handleStartMission = (
    type: GalaxyType,
    planetId?: string,
    mode: MissionMode = 'planet',
    levelOverride?: number
  ) => {
    cancelSpeech();
    setMissionType(type);
    setMissionPlanetId(planetId);
    setMissionMode(mode);
    setMissionLevelOverride(levelOverride);
    setMissionOutcome(null);
    setScreen('mission');
  };

  const handleTopicMastered = (area: GalaxyType, level: number, labelOverride?: string) => {
    const label = labelOverride || GALAXY_META[area].stepLabels[Math.max(0, level - 1)] || GALAXY_META[area].title;
    setChestTopicLabel(label);
  };

  const handleClaimChest = (reward: ChestReward) => {
    updateActiveProfile((p) => {
      if (reward.kind === 'shape') {
        return {
          ...p,
          unlockedShapes: Array.from(new Set([...p.unlockedShapes, reward.id])),
          avatar: { ...p.avatar, shape: reward.id },
        };
      }
      if (reward.kind === 'pet') {
        return {
          ...p,
          unlockedPets: Array.from(new Set([...p.unlockedPets, reward.id])),
          avatar: { ...p.avatar, pet: reward.id },
        };
      }
      if (reward.kind === 'trail') {
        return {
          ...p,
          unlockedTrails: Array.from(new Set([...p.unlockedTrails, reward.id])),
          avatar: { ...p.avatar, trail: reward.id },
        };
      }
      return { ...p, stars: p.stars + reward.amount };
    });
    notify(`¡Recompensa guardada: ${reward.label}!`, 'ok');
  };

  const handleMissionFinish = (outcome: MissionOutcome) => {
    setMissionOutcome(outcome);
    if (outcome.won) {
      updateActiveProfile((p) => {
        const wasUnlocked = isArcadeGoalMet(p, settings);
        const touched = touchDailyStreak(p, settings);
        const fueled = incrementDailyMission(touched, settings);
        const nowUnlocked = isArcadeGoalMet(fueled, settings);
        if (!wasUnlocked && nowUnlocked) {
          window.setTimeout(
            () => notify('¡Meta diaria cumplida! Modo Arcade desbloqueado.', 'ok'),
            450
          );
        }
        return unlockKnowledgeForMission(
          {
            ...fueled,
            stars: fueled.stars + outcome.starsEarned,
            missionsCompleted: (fueled.missionsCompleted || 0) + 1,
            goldenRuns: (fueled.goldenRuns || 0) + (outcome.goldenAchieved ? 1 : 0),
            rescuesCompleted: (fueled.rescuesCompleted || 0) + (outcome.fromRescue ? 1 : 0),
          },
          missionType,
          missionPlanetId
        );
      });
    }
    setScreen('result');
    // Estación de Recarga Física: trigger after 15 continuous active minutes right when mission finishes
    if (activeStudySec >= 900) {
      setShowActiveBreak(true);
    }
  };

  const dailyLimitSec = settings.dailyLimitMinutes > 0 ? settings.dailyLimitMinutes * 60 : null;
  const usedSec = activeProfile?.daily.usageSeconds || 0;
  const dailyLimitReached = dailyLimitSec !== null && usedSec >= dailyLimitSec;
  const remainingMinutes =
    dailyLimitSec !== null ? Math.max(0, Math.ceil((dailyLimitSec - usedSec) / 60)) : null;

  const todayStr = todayKey();
  const arcadeDailyGoal = activeProfile
    ? getEffectiveDailyGoal(activeProfile, settings)
    : settings.dailyGoalRequired ?? 3;
  const arcadeDailyDone =
    activeProfile && activeProfile.lastStudyDate === todayStr
      ? activeProfile.dailyMissionsCompleted || 0
      : 0;
  const arcadeGoalMet = activeProfile ? isArcadeGoalMet(activeProfile, settings) : false;
  const arcadeSecondsRemaining = activeProfile
    ? activeProfile.lastStudyDate === todayStr
      ? activeProfile.arcadeSecondsRemaining ?? getEffectiveArcadeDailySeconds(settings)
      : getEffectiveArcadeDailySeconds(settings)
    : getEffectiveArcadeDailySeconds(settings);

  const needsDailyMoodCheck =
    activeProfile !== null &&
    screen !== 'profiles' &&
    activeProfile.lastMoodCheckDate !== todayStr;

  const handleOpenArcade = useCallback(() => {
    if (!activeProfile) return;
    if (dailyLimitReached) {
      notify('Límite diario alcanzado.', 'warn');
      return;
    }
    const fresh = syncDailyFuel(activeProfile, settings);
    if (fresh !== activeProfile) {
      setProfiles((prev) => prev.map((p) => (p.id === activeProfile.id ? fresh : p)));
    }
    const goalMetNow = isArcadeGoalMet(fresh, settings);
    const secsNow = fresh.arcadeSecondsRemaining ?? getEffectiveArcadeDailySeconds(settings);
    if (!goalMetNow) {
      cancelSpeech();
      setFuelModalMode('locked');
      return;
    }
    if (secsNow <= 0) {
      cancelSpeech();
      setFuelModalMode('exhausted');
      return;
    }
    cancelSpeech();
    setScreen('arcade');
  }, [activeProfile, dailyLimitReached, notify, settings]);

  const handleConsumeArcadeSecond = useCallback(() => {
    if (!activeId) return;
    setProfiles((prev) =>
      prev.map((p) => {
        if (p.id !== activeId) return p;
        const synced = syncDailyFuel(p, settings);
        const cur = synced.arcadeSecondsRemaining ?? getEffectiveArcadeDailySeconds(settings);
        if (cur <= 0) return synced;
        return {
          ...synced,
          arcadeSecondsRemaining: Math.max(0, cur - 1),
        };
      })
    );
  }, [activeId, settings]);

  const showChrome =
    activeProfile !== null &&
    (screen === 'hub' ||
      screen === 'galaxy' ||
      screen === 'constellations' ||
      screen === 'hangar' ||
      screen === 'badges' ||
      screen === 'parents' ||
      screen === 'emotions' ||
      screen === 'calm' ||
      screen === 'ideacanvas' ||
      screen === 'ethics' ||
      screen === 'social' ||
      screen === 'drawing' ||
      screen === 'stories' ||
      screen === 'duo' ||
      screen === 'music_tiles' ||
      screen === 'bible' ||
      screen === 'peace' ||
      screen === 'science' ||
      screen === 'bitacora' ||
      screen === 'pet_sanctuary' ||
      screen === 'church_qr' ||
      screen === 'english_world' ||
      screen === 'territory_lesson');

  const handleUnlockWorld = useCallback(
    (worldId: WorldChapterId, cost: number): boolean => {
      if (!activeProfile) return false;
      const already = new Set(['genesis', ...(activeProfile.unlockedWorlds || [])]);
      if (already.has(worldId)) return true;
      if (activeProfile.stars < cost) {
        notify(`Te faltan ${cost - activeProfile.stars} estrellas para viajar a este planeta.`, 'warn');
        return false;
      }
      updateActiveProfile((p) => ({
        ...p,
        stars: Math.max(0, p.stars - cost),
        unlockedWorlds: Array.from(new Set(['genesis', ...(p.unlockedWorlds || []), worldId])),
        discoveryNodes: appendDiscovery(p, `Desbloqueó el planeta ${worldId}`, 'discovery'),
      }));
      notify('¡Nuevo planeta desbloqueado con Combustible Estelar!', 'ok');
      return true;
    },
    [activeProfile, notify, updateActiveProfile]
  );

  const handleQuickAgeStageChange = useCallback(
    (stage: Profile['ageStage']) => {
      if (!stage) return;
      cancelSpeech();
      updateActiveProfile((p) => ({ ...p, ageStage: stage }));
      syncAgeStageForSpeech(stage);
      notify(`Interfaz y voz adaptadas a ${AGE_STAGE_META[stage].label} (${AGE_STAGE_META[stage].range}).`);
      if (settings.voiceEnabled) {
        window.setTimeout(() => {
          speakText(
            stage === 'adolescentes'
              ? `Archivo Estelar activado para ${activeProfile?.name || 'ti'}.`
              : `Modo ${AGE_STAGE_META[stage].label} listo.`
          );
        }, 120);
      }
    },
    [activeProfile?.name, notify, settings.voiceEnabled, updateActiveProfile]
  );

  const rootThemeClass = activeProfile
    ? `cabin-theme-${activeProfile.cabinTheme || 'aurora'} ${
        activeProfile.ageStage === 'adolescentes' ? 'age-adolescentes' : ''
      }`
    : '';

  return (
    <div className={`cockpit-bg relative min-h-dvh text-slate-100 ${rootThemeClass}`}>
      <div className="cockpit-photo-layer" aria-hidden="true">
        <img
          src={VISUAL_ASSETS.cockpitBackdrop}
          alt=""
          className="w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#040916]/50 via-[#040916]/40 to-[#040916]/75" />
      </div>
      <div className="star-layer" aria-hidden="true" />

      {showChrome && activeProfile && (
        <TopHud
          profile={activeProfile}
          settings={settings}
          voices={voices}
          sessionMode={sessionMode}
          onChangeSessionMode={(nextMode) => {
            setSessionMode(nextMode);
            if (screen !== 'hub') {
              cancelSpeech();
              setScreen('hub');
            }
          }}
          onChangeAgeStage={handleQuickAgeStageChange}
          onUpdateSettings={(patch) => setSettings((s) => ({ ...s, ...patch }))}
          onToggleVoice={() => setSettings((s) => ({ ...s, voiceEnabled: !s.voiceEnabled }))}
          onOpenEmotions={() => {
            cancelSpeech();
            setScreen('emotions');
          }}
          onSwitchProfile={() => {
            cancelSpeech();
            setScreen('profiles');
          }}
        />
      )}

      {screen === 'profiles' || !activeProfile ? (
        <ProfilesScreen
          profiles={profiles}
          onSelect={handleSelectProfile}
          onCreate={handleCreateProfile}
          onExport={handleExport}
          onImport={handleImport}
        />
      ) : screen === 'hub' ? (
        <HubScreen
          profile={activeProfile}
          sessionMode={sessionMode}
          dailyLimitReached={dailyLimitReached}
          remainingMinutes={remainingMinutes}
          arcadeUnlocked={arcadeGoalMet}
          arcadeDailyDone={arcadeDailyDone}
          arcadeDailyGoal={arcadeDailyGoal}
          arcadeSecondsRemaining={arcadeSecondsRemaining}
          onUpdateProfile={updateActiveProfile}
          onNotify={notify}
          onOpenGalaxy={handleOpenGalaxy}
          onOpenScreen={(next) => {
            cancelSpeech();
            setScreen(next);
          }}
          onOpenHangar={() => setScreen('hangar')}
          onOpenConstellations={() => setScreen('constellations')}
          onOpenArcade={handleOpenArcade}
        />
      ) : screen === 'emotions' ? (
        <EmotionLabScreen
          profile={activeProfile}
          onUpdateProfile={updateActiveProfile}
          onGoCalm={() => setScreen('calm')}
          onBack={() => setScreen('hub')}
        />
      ) : screen === 'calm' ? (
        <CalmLabScreen
          profile={activeProfile}
          onUpdateProfile={updateActiveProfile}
          onBack={() => setScreen('hub')}
        />
      ) : screen === 'ideacanvas' ? (
        <IdeaCanvasScreen
          profile={activeProfile}
          onUpdateProfile={updateActiveProfile}
          onBack={() => setScreen('hub')}
        />
      ) : screen === 'ethics' ? (
        <EthicsStoryScreen
          profile={activeProfile}
          onUpdateProfile={updateActiveProfile}
          onBack={() => setScreen('hub')}
        />
      ) : screen === 'social' ? (
        <SocialSimScreen
          profile={activeProfile}
          onUpdateProfile={updateActiveProfile}
          onBack={() => setScreen('hub')}
        />
      ) : screen === 'drawing' ? (
        <DrawingDiaryScreen
          profile={activeProfile}
          onUpdateProfile={updateActiveProfile}
          onBack={() => setScreen('hub')}
        />
      ) : screen === 'stories' ? (
        <StoryStudioScreen
          profile={activeProfile}
          onUpdateProfile={updateActiveProfile}
          onBack={() => setScreen('hub')}
        />
      ) : screen === 'duo' ? (
        <DuoTeamScreen
          profile={activeProfile}
          onUpdateProfile={updateActiveProfile}
          onBack={() => setScreen('hub')}
        />
      ) : screen === 'bible' ? (
        <BibleStoriesScreen
          profile={activeProfile}
          onUpdateProfile={updateActiveProfile}
          onBack={() => setScreen('hub')}
        />
      ) : screen === 'peace' ? (
        <PeaceCornerScreen
          profile={activeProfile}
          onUpdateProfile={updateActiveProfile}
          onOpenDrawing={() => setScreen('drawing')}
          onOpenCalm={() => setScreen('calm')}
          onBack={() => setScreen('hub')}
        />
      ) : screen === 'science' ? (
        <ScienceScreen
          profile={activeProfile}
          onBack={() => setScreen('hub')}
          onRewardStars={(_stars, factTitle) => {
            updateActiveProfile((p) => ({
              ...p,
              stars: p.stars + 1,
              curiosityCount: (p.curiosityCount || 0) + 1,
              discoveryNodes: appendDiscovery(p, `Ciencia real: ${factTitle}`, 'discovery'),
            }));
            notify('¡Ganaste +1 estrella de ciencia!', 'ok');
          }}
        />
      ) : screen === 'bitacora' ? (
        <BitacoraScreen profile={activeProfile} onBack={() => setScreen('hub')} />
      ) : screen === 'pet_sanctuary' ? (
        <PetSanctuaryScreen
          profile={activeProfile}
          onUpdateProfile={updateActiveProfile}
          onOpenBible={() => setScreen('bible')}
          onBack={() => setScreen('hub')}
          onNotify={notify}
        />
      ) : screen === 'church_qr' ? (
        <ChurchAttendanceScreen
          profile={activeProfile}
          onUpdateProfile={updateActiveProfile}
          onBack={() => setScreen('hub')}
          onNotify={notify}
        />
      ) : screen === 'galaxy' ? (
        <GalaxyMapScreen
          profile={activeProfile}
          galaxy={missionType}
          dailyLimitReached={dailyLimitReached}
          onStartMission={(g, pId, mode) => handleStartMission(g, pId, mode)}
          onOpenStories={() => setScreen('stories')}
          onOpenMusicTiles={() => setScreen('music_tiles')}
          onOpenEnglishWorld={() => {
            cancelSpeech();
            setScreen('english_world');
          }}
          onBack={() => setScreen('hub')}
        />
      ) : screen === 'english_world' ? (
        <EnglishWorldScreen
          profile={activeProfile}
          onUpdateProfile={updateActiveProfile}
          onBack={() => {
            cancelSpeech();
            setMissionType('math');
            setScreen('galaxy');
          }}
          onNotify={notify}
        />
      ) : screen === 'music_tiles' ? (
        <main className="relative z-10 mx-auto max-w-2xl px-4 pt-4 pb-24 space-y-4">
          <button
            type="button"
            onClick={() => {
              cancelSpeech();
              setMissionType('music');
              setScreen('galaxy');
            }}
            className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver a Galaxia Sonora
          </button>
          <PianoTilesGame
            onScore={(_pts, _starsEarned) => {
              updateActiveProfile((p) => ({
                ...p,
                stars: p.stars + 1,
                discoveryNodes: appendDiscovery(p, 'Tocó Piano Tiles: Campanitas Estelares', 'discovery'),
              }));
              notify('¡Ganaste +1 estrella musical!', 'ok');
            }}
          />
        </main>
      ) : screen === 'constellations' ? (
        <ConstellationsScreen
          profile={activeProfile}
          onUnlockWorld={handleUnlockWorld}
          onSelectTopic={(area, lv, pId) => handleStartMission(area, pId, 'planet', lv)}
          onOpenTerritory={(id) => {
            cancelSpeech();
            setActiveTerritoryId(id);
            setScreen('territory_lesson');
          }}
          onBack={() => setScreen('hub')}
        />
      ) : screen === 'territory_lesson' && activeTerritoryId ? (
        <TerritoryLessonScreen
          profile={activeProfile}
          territoryId={activeTerritoryId}
          onUpdateProfile={updateActiveProfile}
          onOpenScreen={(next) => {
            cancelSpeech();
            setScreen(next);
          }}
          onLaunchMission={(area, lv, pId) => handleStartMission(area, pId, 'planet', lv)}
          onBack={() => {
            cancelSpeech();
            setScreen('constellations');
          }}
          onNotify={notify}
        />
      ) : screen === 'mission' ? (
        <MissionScreen
          profile={activeProfile}
          type={missionType}
          planetId={missionPlanetId}
          missionMode={missionMode}
          levelOverride={missionLevelOverride}
          calmMode={Boolean(settings.calmMode)}
          onUpdateProfile={updateActiveProfile}
          onTopicMastered={handleTopicMastered}
          onFinish={handleMissionFinish}
          onExit={() => setScreen('galaxy')}
        />
      ) : screen === 'result' && missionOutcome ? (
        <ResultScreen
          profile={activeProfile}
          missionType={missionType}
          outcome={missionOutcome}
          arcadeUnlocked={arcadeGoalMet}
          arcadeDailyDone={arcadeDailyDone}
          arcadeDailyGoal={arcadeDailyGoal}
          arcadeSecondsRemaining={arcadeSecondsRemaining}
          onCompleteOfflineMission={(title) => {
            updateActiveProfile((p) => ({
              ...p,
              stars: p.stars + 1,
              offlineMissionsDone: (p.offlineMissionsDone || 0) + 1,
              perseveranceCount: (p.perseveranceCount || 0) + 1,
              discoveryNodes: appendDiscovery(p, `Reto real: ${title}`, 'offline'),
            }));
          }}
          onGoArcade={(_secs, gotRaceBonus) => {
            setRaceBonus(gotRaceBonus);
            handleOpenArcade();
          }}
          onRetry={() => handleStartMission(missionType, missionPlanetId, missionMode, missionLevelOverride)}
          onGoHub={() => setScreen('galaxy')}
        />
      ) : screen === 'hangar' ? (
        <HangarScreen
          profile={activeProfile}
          onUpdateProfile={updateActiveProfile}
          onOpenPetSanctuary={() => setScreen('pet_sanctuary')}
          onNotify={notify}
        />
      ) : screen === 'badges' ? (
        <BadgesScreen profile={activeProfile} />
      ) : screen === 'arcade' ? (
        <ArcadeScreen
          profile={activeProfile}
          secondsRemaining={arcadeSecondsRemaining}
          dailyGoalMet={arcadeGoalMet}
          raceBonus={raceBonus}
          onConsumeSecond={handleConsumeArcadeSecond}
          onAddStars={(stars) => updateActiveProfile((p) => ({ ...p, stars: p.stars + stars }))}
          onExit={() => setScreen('hub')}
        />
      ) : (
        <ParentsScreen
          profile={activeProfile}
          settings={settings}
          voices={voices}
          onUpdateSettings={(patch) => setSettings((s) => ({ ...s, ...patch }))}
          onSetAgeStage={(stage) => {
            updateActiveProfile((p) => ({ ...p, ageStage: stage }));
            syncAgeStageForSpeech(stage);
            notify(`Etapa ajustada a ${AGE_STAGE_META[stage].label} (${AGE_STAGE_META[stage].range}).`);
          }}
          onSetDailyGoal={(goal) => {
            setSettings((s) => ({ ...s, dailyGoalRequired: goal }));
            setProfiles((prev) =>
              prev.map((p) => ({
                ...p,
                dailyGoalRequired: goal,
              }))
            );
            notify(`Meta diaria ajustada a ${goal} misiones.`);
          }}
          onSetArcadeDailyMinutes={(minutes) => {
            setSettings((s) => ({ ...s, arcadeDailyMinutes: minutes }));
            updateActiveProfile((p) => {
              const synced = syncDailyFuel(p, { ...settings, arcadeDailyMinutes: minutes });
              // Only update today's remaining time if Arcade hasn't been unlocked/consumed yet
              if (!isArcadeGoalMet(synced, settings)) {
                return { ...synced, arcadeSecondsRemaining: minutes * 60 };
              }
              return synced;
            });
            notify(`Premio Arcade diario ajustado a ${minutes} min.`);
          }}
          onGrantArcadeBonus={(extraSeconds) => {
            updateActiveProfile((p) => {
              const synced = syncDailyFuel(p, settings);
              const nextSec = Math.max(0, synced.arcadeSecondsRemaining ?? 0) + extraSeconds;
              return {
                ...synced,
                arcadeSecondsRemaining: nextSec,
              };
            });
            notify(`¡Bono de +${Math.round(extraSeconds / 60)} min agregado para hoy!`);
          }}
          onUnlockArcadeToday={() => {
            updateActiveProfile((p) => {
              const synced = syncDailyFuel(p, settings);
              const curSec = synced.arcadeSecondsRemaining ?? 0;
              const minReward = curSec > 0 ? curSec : getEffectiveArcadeDailySeconds(settings);
              return {
                ...synced,
                arcadeUnlockedTodayByParent: true,
                arcadeSecondsRemaining: minReward,
              };
            });
            notify('¡Modo Arcade desbloqueado por hoy!');
          }}
          onExportBackup={handleExport}
          onImportBackup={handleImport}
          onDeleteProfile={handleDeleteProfile}
          onNotify={notify}
        />
      )}

      {showChrome && activeProfile && (
        <>
          <EstrellitaFloatingBuddy
            profile={activeProfile}
            screen={screen}
            voiceEnabled={settings.voiceEnabled}
            onOpenCustomize={() => {
              cancelSpeech();
              setScreen('hangar');
            }}
          />
          <BottomNav
            ageStage={activeProfile.ageStage}
            current={
              screen === 'galaxy' ||
              screen === 'emotions' ||
              screen === 'calm' ||
              screen === 'ideacanvas' ||
              screen === 'ethics' ||
              screen === 'social' ||
              screen === 'drawing' ||
              screen === 'stories' ||
              screen === 'duo' ||
              screen === 'music_tiles' ||
              screen === 'bible' ||
              screen === 'peace' ||
              screen === 'science' ||
              screen === 'bitacora' ||
              screen === 'pet_sanctuary' ||
              screen === 'church_qr' ||
              screen === 'english_world' ||
              screen === 'territory_lesson'
                ? 'hub'
                : screen
            }
            onNavigate={(next) => {
              cancelSpeech();
              setScreen(next);
            }}
          />
        </>
      )}

      {chestTopicLabel && activeProfile && (
        <GalacticChestModal
          profile={activeProfile}
          topicLabel={chestTopicLabel}
          onClaim={handleClaimChest}
          onClose={() => setChestTopicLabel(null)}
        />
      )}

      {fuelModalMode && activeProfile && (
        <FuelCabinModal
          profile={activeProfile}
          mode={fuelModalMode}
          completed={arcadeDailyDone}
          goal={arcadeDailyGoal}
          secondsRemaining={arcadeSecondsRemaining}
          onGoGalaxy={(g) => {
            setFuelModalMode(null);
            handleOpenGalaxy(g);
          }}
          onGoBible={() => {
            setFuelModalMode(null);
            cancelSpeech();
            setScreen('bible');
          }}
          onClose={() => setFuelModalMode(null)}
        />
      )}

      {needsDailyMoodCheck && activeProfile && (
        <DailyMoodCheckModal
          profile={activeProfile}
          onSelectEmotion={(em) => {
            updateActiveProfile((p) => recordEmotion(p, em.id, 'checkin'));
            sfxOk();
            speakText(
              `Gracias por contarme que te sientes ${em.label.toLowerCase()}, ${activeProfile.name}. ¡Estoy contigo hoy!`
            );
            notify(`Emoción de hoy registrada: ${em.label}.`, 'ok');
          }}
        />
      )}

      {showActiveBreak && activeProfile && (
        <ActiveBreakModal
          childName={activeProfile.name}
          onContinue={() => {
            setShowActiveBreak(false);
            setActiveStudySec(0);
          }}
        />
      )}

      {toast && (
        <div
          role="status"
          className={`fixed left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-2xl border text-sm font-medium shadow-lg anim-pop-in whitespace-nowrap ${
            showChrome ? 'bottom-20' : 'bottom-6'
          } ${
            toast.tone === 'warn'
              ? 'bg-amber-950/95 border-amber-400/60 text-amber-100'
              : 'bg-slate-900/95 border-emerald-400/60 text-emerald-100'
          }`}
        >
          {toast.text}
        </div>
      )}
    </div>
  );
}
