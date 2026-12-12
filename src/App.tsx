import { useEffect, useRef, useState } from 'react';
import { GlobeIntroScreen } from './components/globe/GlobeIntroScreen';
import { ParallaxDiveTransition } from './components/transition/ParallaxDiveTransition';
import { AdventureWorkspace } from './components/adventure/AdventureWorkspace';
import { TripPostcardModal } from './components/postcard/TripPostcardModal';
import {
  DiscoverSpotsStage,
  Explore360Stage,
  WelcomeSplashStage,
} from './components/storyboard/DestinationShowcaseStages';
import {
  CelebrateAllSetStage,
  KeepExploringFinaleStage,
} from './components/storyboard/CelebrationAndFinale';
import { DESTINATION_PRESETS } from './data/destinations';
import {
  buildTripFromRoughIdea,
  createTripFromPreset,
  generateTripWithGemini,
} from './utils/tripEngine';
import type { AppStage, DestinationPreset, MascotId, TripPlan } from './types/travel';

const STORAGE_TRIPS_KEY = 'wander_saved_trips_v1';
const STORAGE_GEMINI_KEY = 'wander_gemini_key_v1';

function loadSavedTrips(): TripPlan[] {
  try {
    const raw = localStorage.getItem(STORAGE_TRIPS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [stage, setStage] = useState<AppStage>('intro');
  const [activeMascot, setActiveMascot] = useState<MascotId>('sparky');
  const [currentTrip, setCurrentTrip] = useState<TripPlan | null>(null);
  const [focusTarget, setFocusTarget] = useState<{ lat: number; lng: number } | null>(null);
  const [savedTrips, setSavedTrips] = useState<TripPlan[]>(loadSavedTrips);
  const [geminiKey, setGeminiKey] = useState<string>(
    () => localStorage.getItem(STORAGE_GEMINI_KEY) || '',
  );
  const [showPostcard, setShowPostcard] = useState(false);
  const [spot360Index, setSpot360Index] = useState(0);
  const [showCloudDive, setShowCloudDive] = useState(false);

  const timersRef = useRef<Array<ReturnType<typeof setTimeout>>>([]);

  const clearScheduled = () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_TRIPS_KEY, JSON.stringify(savedTrips));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedTrips]);

  useEffect(() => {
    return () => clearScheduled();
  }, []);

  const handleSaveGeminiKey = (key: string) => {
    setGeminiKey(key);
    try {
      if (key) localStorage.setItem(STORAGE_GEMINI_KEY, key);
      else localStorage.removeItem(STORAGE_GEMINI_KEY);
    } catch {
      // Ignore
    }
  };

  const triggerStoryboardJourney = (plan: TripPlan, skipIntroToPlan = false) => {
    clearScheduled();
    setCurrentTrip(plan);
    setActiveMascot(plan.activeMascot);
    setFocusTarget({ lat: plan.lat, lng: plan.lng });
    setStage('exploring');

    if (skipIntroToPlan) {
      const t1 = setTimeout(() => setShowCloudDive(true), 700);
      const t2 = setTimeout(() => {
        setShowCloudDive(false);
        setStage('plan');
      }, 2100);
      timersRef.current.push(t1, t2);
      return;
    }

    // Panel 3 (Exploring lock) -> Parallax Cloud Dive -> Panel 4 (Welcome Splash)
    const t1 = setTimeout(() => setShowCloudDive(true), 1050);
    const t2 = setTimeout(() => {
      setShowCloudDive(false);
      setStage('welcome');
    }, 2400);
    timersRef.current.push(t1, t2);
  };

  const handleLaunchPreset = (preset: DestinationPreset) => {
    const plan = createTripFromPreset(preset, activeMascot);
    triggerStoryboardJourney(plan);
  };

  const handleLaunchIdea = async (idea: string) => {
    const quickPlan = buildTripFromRoughIdea(idea, activeMascot);
    triggerStoryboardJourney(quickPlan);

    if (geminiKey) {
      try {
        const aiPlan = await generateTripWithGemini(idea, geminiKey, activeMascot);
        setCurrentTrip((prev) => (prev?.id === quickPlan.id ? { ...aiPlan, id: prev.id } : aiPlan));
      } catch {
        // Keep instant offline plan seamlessly
      }
    }
  };

  const handleOpenSavedTrip = (trip: TripPlan) => {
    triggerStoryboardJourney(trip, true);
  };

  const handleUpdateTrip = (updated: TripPlan) => {
    setCurrentTrip(updated);
    setActiveMascot(updated.activeMascot);
    setSavedTrips((prev) =>
      prev.some((t) => t.id === updated.id)
        ? prev.map((t) => (t.id === updated.id ? updated : t))
        : prev,
    );
  };

  const isCurrentSaved = currentTrip
    ? savedTrips.some((t) => t.id === currentTrip.id)
    : false;

  const ensureTripSaved = (trip: TripPlan) => {
    setSavedTrips((prev) =>
      prev.some((t) => t.id === trip.id) ? prev : [trip, ...prev],
    );
  };

  const handleToggleSave = () => {
    if (!currentTrip) return;
    setSavedTrips((prev) =>
      prev.some((t) => t.id === currentTrip.id)
        ? prev.filter((t) => t.id !== currentTrip.id)
        : [currentTrip, ...prev],
    );
  };

  const handleFinishAdventure = () => {
    if (currentTrip) {
      ensureTripSaved(currentTrip);
      setStage('celebrate');
    }
  };

  const handleBackToGlobe = () => {
    clearScheduled();
    setShowCloudDive(false);
    setFocusTarget(null);
    setStage('intro');
  };

  const isGlobeStage = stage === 'intro' || stage === 'search' || stage === 'exploring';

  return (
    <div className="min-h-screen w-full">
      {isGlobeStage && (
        <GlobeIntroScreen
          presets={DESTINATION_PRESETS}
          globeMode={stage}
          activeMascot={activeMascot}
          onChangeMode={(mode) => setStage(mode)}
          onChangeMascot={setActiveMascot}
          onLaunchPreset={handleLaunchPreset}
          onLaunchIdea={handleLaunchIdea}
          savedTrips={savedTrips}
          onOpenSavedTrip={handleOpenSavedTrip}
          exploringTrip={stage === 'exploring' ? currentTrip : null}
          focusTarget={focusTarget}
        />
      )}

      <ParallaxDiveTransition trip={currentTrip} visible={showCloudDive} />

      {stage === 'welcome' && currentTrip && (
        <WelcomeSplashStage
          trip={currentTrip}
          onContinue={() => setStage('discover')}
          onSkipToPlan={() => setStage('plan')}
          onBackToGlobe={handleBackToGlobe}
        />
      )}

      {stage === 'discover' && currentTrip && (
        <DiscoverSpotsStage
          trip={currentTrip}
          onExploreSpot360={(idx) => {
            setSpot360Index(idx);
            setStage('explore360');
          }}
          onViewFullPlan={() => setStage('plan')}
          onBack={() => setStage('welcome')}
        />
      )}

      {stage === 'explore360' && currentTrip && (
        <Explore360Stage
          trip={currentTrip}
          initialSpotIndex={spot360Index}
          onBackToDiscover={() => setStage('discover')}
          onViewFullPlan={() => setStage('plan')}
        />
      )}

      {stage === 'plan' && currentTrip && (
        <AdventureWorkspace
          trip={currentTrip}
          isSaved={isCurrentSaved}
          geminiKey={geminiKey}
          onSaveGeminiKey={handleSaveGeminiKey}
          onUpdateTrip={handleUpdateTrip}
          onToggleSave={handleToggleSave}
          onOpenPostcard={() => setShowPostcard(true)}
          onOpenExplore360={() => {
            setSpot360Index(0);
            setStage('explore360');
          }}
          onFinishAdventure={handleFinishAdventure}
          onBackToGlobe={handleBackToGlobe}
        />
      )}

      {stage === 'celebrate' && currentTrip && (
        <CelebrateAllSetStage
          trip={currentTrip}
          onBackToPlan={() => setStage('plan')}
          onOpenPostcard={() => setShowPostcard(true)}
          onGoKeepExploring={() => setStage('finale')}
        />
      )}

      {stage === 'finale' && (
        <KeepExploringFinaleStage
          onStartNewAdventure={handleBackToGlobe}
          onBackToPlan={() => setStage('plan')}
        />
      )}

      {currentTrip && (
        <TripPostcardModal
          trip={currentTrip}
          open={showPostcard}
          onClose={() => setShowPostcard(false)}
        />
      )}
    </div>
  );
}
