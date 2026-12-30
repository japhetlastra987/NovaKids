import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { AppScreen, GALAXY_META, GalaxyType, MissionMode, ParentSettings, Profile, SessionMode } from './types';
import {
  checkAndUnlockBadges,
  createDefaultProfile,
  ensureProfile,
  exportProfilesBackup,
  loadProfiles,
  loadSettings,
  parseProfilesBackup,
  saveProfiles,
  saveSettings,
  touchDailyStreak,
} from './lib/storage';
import { setSfxEnabled, sfxOk } from './lib/audio';
import { cancelSpeech, speakText, subscribeVoicesChanged, syncSpeechSettings } from './lib/speech';
import { estrellitaGreeting } from './lib/dialogues';
import { TopHud } from './components/TopHud';
import { BottomNav } from './components/BottomNav';
import { ChestReward, GalacticChestModal } from './components/GalacticChestModal';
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
import { PianoTilesGame } from './components/PianoTilesGame';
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
  const [arcadeSeconds, setArcadeSeconds] = useState(35);
  const [raceBonus, setRaceBonus] = useState(false);
  const [sessionMode, setSessionMode] = useState<SessionMode>('home');
  const [toast, setToast] = useState<{ text: string; tone: 'ok' | 'warn' } | null>(null);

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
    const updated = touchDailyStreak(p);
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
    const created = createDefaultProfile(name);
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
        const touched = touchDailyStreak(p);
        return {
          ...touched,
          stars: touched.stars + outcome.starsEarned,
          missionsCompleted: (touched.missionsCompleted || 0) + 1,
          goldenRuns: (touched.goldenRuns || 0) + (outcome.goldenAchieved ? 1 : 0),
          rescuesCompleted: (touched.rescuesCompleted || 0) + (outcome.fromRescue ? 1 : 0),
        };
      });
    }
    setScreen('result');
  };

  const dailyLimitSec = settings.dailyLimitMinutes > 0 ? settings.dailyLimitMinutes * 60 : null;
  const usedSec = activeProfile?.daily.usageSeconds || 0;
  const dailyLimitReached = dailyLimitSec !== null && usedSec >= dailyLimitSec;
  const remainingMinutes =
    dailyLimitSec !== null ? Math.max(0, Math.ceil((dailyLimitSec - usedSec) / 60)) : null;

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
      screen === 'science');

  return (
    <div className="cockpit-bg relative min-h-dvh text-slate-100">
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
          onUpdateSettings={(patch) => setSettings((s) => ({ ...s, ...patch }))}
          onToggleVoice={() => setSettings((s) => ({ ...s, voiceEnabled: !s.voiceEnabled }))}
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
          onOpenGalaxy={handleOpenGalaxy}
          onOpenScreen={(next) => {
            cancelSpeech();
            setScreen(next);
          }}
          onOpenHangar={() => setScreen('hangar')}
          onOpenConstellations={() => setScreen('constellations')}
          onOpenArcade={() => {
            if (dailyLimitReached) {
              notify('Límite diario alcanzado.', 'warn');
              return;
            }
            setArcadeSeconds(40);
            setScreen('arcade');
          }}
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
          onRewardStars={(stars, factTitle) => {
            updateActiveProfile((p) => ({
              ...p,
              stars: p.stars + stars,
              curiosityCount: (p.curiosityCount || 0) + 1,
              discoveryNodes: appendDiscovery(p, `Ciencia real: ${factTitle}`, 'discovery'),
            }));
            notify(`¡Ganaste +${stars} estrellas de ciencia!`, 'ok');
          }}
        />
      ) : screen === 'galaxy' ? (
        <GalaxyMapScreen
          profile={activeProfile}
          galaxy={missionType}
          dailyLimitReached={dailyLimitReached}
          onStartMission={(g, pId, mode) => handleStartMission(g, pId, mode)}
          onOpenStories={() => setScreen('stories')}
          onOpenMusicTiles={() => setScreen('music_tiles')}
          onBack={() => setScreen('hub')}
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
            onScore={(_pts, starsEarned) => {
              updateActiveProfile((p) => ({
                ...p,
                stars: p.stars + starsEarned,
                discoveryNodes: appendDiscovery(p, 'Tocó Piano Tiles: Campanitas Estelares', 'discovery'),
              }));
              notify(`¡Ganaste +${starsEarned} estrellas musicales!`, 'ok');
            }}
          />
        </main>
      ) : screen === 'constellations' ? (
        <ConstellationsScreen
          profile={activeProfile}
          onSelectTopic={(area, lv, pId) => handleStartMission(area, pId, 'planet', lv)}
          onBack={() => setScreen('hub')}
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
          onCompleteOfflineMission={(title) => {
            updateActiveProfile((p) => ({
              ...p,
              stars: p.stars + 3,
              offlineMissionsDone: (p.offlineMissionsDone || 0) + 1,
              perseveranceCount: (p.perseveranceCount || 0) + 1,
              discoveryNodes: appendDiscovery(p, `Reto real: ${title}`, 'offline'),
            }));
          }}
          onGoArcade={(secs, gotRaceBonus) => {
            setArcadeSeconds(secs);
            setRaceBonus(gotRaceBonus);
            setScreen('arcade');
          }}
          onRetry={() => handleStartMission(missionType, missionPlanetId, missionMode, missionLevelOverride)}
          onGoHub={() => setScreen('galaxy')}
        />
      ) : screen === 'hangar' ? (
        <HangarScreen
          profile={activeProfile}
          onUpdateProfile={updateActiveProfile}
          onNotify={notify}
        />
      ) : screen === 'badges' ? (
        <BadgesScreen profile={activeProfile} />
      ) : screen === 'arcade' ? (
        <ArcadeScreen
          profile={activeProfile}
          initialSeconds={arcadeSeconds}
          raceBonus={raceBonus}
          onAddStars={(stars) => updateActiveProfile((p) => ({ ...p, stars: p.stars + stars }))}
          onExit={() => setScreen('hub')}
        />
      ) : (
        <ParentsScreen
          profile={activeProfile}
          settings={settings}
          voices={voices}
          onUpdateSettings={(patch) => setSettings((s) => ({ ...s, ...patch }))}
          onExportBackup={handleExport}
          onImportBackup={handleImport}
          onDeleteProfile={handleDeleteProfile}
          onNotify={notify}
        />
      )}

      {showChrome && (
        <BottomNav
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
            screen === 'science'
              ? 'hub'
              : screen
          }
          onNavigate={(next) => {
            cancelSpeech();
            setScreen(next);
          }}
        />
      )}

      {chestTopicLabel && activeProfile && (
        <GalacticChestModal
          profile={activeProfile}
          topicLabel={chestTopicLabel}
          onClaim={handleClaimChest}
          onClose={() => setChestTopicLabel(null)}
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
