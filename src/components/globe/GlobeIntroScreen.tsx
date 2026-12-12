import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  Compass,
  Loader2,
  Search,
  Shuffle,
} from 'lucide-react';
import { InteractiveGlobe } from './InteractiveGlobe';
import { MascotCharacter, MascotTrioSquad } from '../mascots/GoogleMascots';
import { MASCOTS } from '../../data/mascots';
import type { DestinationPreset, MascotId, TripPlan } from '../../types/travel';

interface GlobeIntroScreenProps {
  presets: DestinationPreset[];
  globeMode: 'intro' | 'search' | 'exploring';
  activeMascot: MascotId;
  onChangeMode: (mode: 'intro' | 'search') => void;
  onChangeMascot: (id: MascotId) => void;
  onLaunchPreset: (preset: DestinationPreset) => void;
  onLaunchIdea: (idea: string) => void;
  savedTrips: TripPlan[];
  onOpenSavedTrip: (trip: TripPlan) => void;
  exploringTrip: TripPlan | null;
  focusTarget: { lat: number; lng: number } | null;
}

const QUICK_CHIPS = ['Japan', 'Paris', 'Bali', 'Amalfi Coast'];

export function GlobeIntroScreen({
  presets,
  globeMode,
  activeMascot,
  onChangeMode,
  onChangeMascot,
  onLaunchPreset,
  onLaunchIdea,
  savedTrips,
  onOpenSavedTrip,
  exploringTrip,
  focusTarget,
}: GlobeIntroScreenProps) {
  const [ideaInput, setIdeaInput] = useState('');
  const [hoveredPreset, setHoveredPreset] = useState<DestinationPreset | null>(null);
  const [showSavedDrawer, setShowSavedDrawer] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = ideaInput.trim();
    onLaunchIdea(trimmed || 'Japan');
  };

  const handleSurpriseMe = () => {
    const pick = presets[Math.floor(Math.random() * presets.length)];
    onLaunchPreset(pick);
  };

  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#06122E] text-white select-none">
      {/* Deep starry sky & luminous horizon glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(56, 189, 248, 0.24) 0%, rgba(11, 23, 56, 0.92) 60%, #050B1D 100%)',
        }}
      />

      {/* Interactive 3D Globe Canvas */}
      <div className="absolute inset-0 z-10">
        <InteractiveGlobe
          presets={presets}
          selectedPreset={hoveredPreset}
          focusTarget={focusTarget}
          globeMode={globeMode}
          exploringTrip={exploringTrip}
          activeMascot={activeMascot}
          savedCities={savedTrips.map((t) => t.city)}
          onSelectPreset={onLaunchPreset}
          onHoverPreset={setHoveredPreset}
        />
      </div>

      {/* Top Navigation Bar */}
      <header className="relative z-30 flex items-center justify-between px-5 pt-5 sm:px-9">
        {globeMode === 'intro' ? (
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4285F4] via-[#34A853] to-[#FBBC04] shadow-lg shadow-blue-500/25">
              <Compass className="h-5 w-5 text-white" />
            </div>
            <span className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-white">
              Wander<span className="text-[#FBBC04]">.</span>
            </span>
          </div>
        ) : globeMode === 'search' ? (
          <button
            type="button"
            onClick={() => onChangeMode('intro')}
            aria-label="Back to welcome globe"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-md transition hover:bg-white hover:text-slate-900"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
        ) : (
          <div className="flex items-center gap-2 rounded-full border border-white/25 bg-slate-900/65 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md">
            <Loader2 className="h-4 w-4 animate-spin text-sky-300" />
            <span>Exploring...</span>
          </div>
        )}

        <div className="flex items-center gap-2.5">
          {savedTrips.length > 0 && globeMode !== 'exploring' && (
            <button
              type="button"
              onClick={() => setShowSavedDrawer((v) => !v)}
              className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md transition hover:border-amber-300/60 hover:bg-white/20"
            >
              <BookmarkCheck className="h-4 w-4 text-[#FBBC04]" />
              <span>Saved ({savedTrips.length})</span>
            </button>
          )}
          {globeMode !== 'exploring' && (
            <button
              type="button"
              onClick={handleSurpriseMe}
              className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md transition hover:border-sky-300/60 hover:bg-white/20"
            >
              <Shuffle className="h-3.5 w-3.5 text-[#54C5F8]" />
              <span className="hidden sm:inline">Surprise me</span>
            </button>
          )}
        </div>
      </header>

      {/* Saved Trips Popover */}
      <AnimatePresence>
        {showSavedDrawer && savedTrips.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            className="absolute right-5 top-20 z-40 w-80 rounded-3xl border border-white/15 bg-slate-900/95 p-4 shadow-2xl backdrop-blur-xl sm:right-9"
          >
            <div className="mb-2.5 flex items-center justify-between">
              <span className="font-[family-name:var(--font-display)] text-sm font-semibold text-amber-300">
                Your Passport Adventures
              </span>
              <button
                type="button"
                onClick={() => setShowSavedDrawer(false)}
                className="text-xs text-slate-400 hover:text-white"
              >
                Close
              </button>
            </div>
            <div className="max-h-60 space-y-2 overflow-y-auto pr-1">
              {savedTrips.map((trip) => (
                <button
                  key={trip.id}
                  type="button"
                  onClick={() => {
                    setShowSavedDrawer(false);
                    onOpenSavedTrip(trip);
                  }}
                  className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-3 py-2.5 text-left transition hover:border-amber-300/50 hover:bg-white/15"
                >
                  <div>
                    <div className="flex items-center gap-1.5 text-sm font-semibold text-white">
                      <span>{trip.emoji}</span>
                      <span>{trip.title}</span>
                    </div>
                    <p className="text-[11px] text-slate-300">
                      {trip.city} · Guided by {MASCOTS[trip.activeMascot].name}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-amber-300" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PANEL 1: Intro Hero Globe ("Plan Your Next Adventure") */}
      <AnimatePresence mode="wait">
        {globeMode === 'intro' && (
          <motion.div
            key="intro-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35 }}
            className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-between px-4 pb-4 pt-20 sm:pb-6"
          >
            {/* Center Hero Title + Let's Go CTA inside Globe Halo */}
            <div className="mt-6 flex max-w-xl flex-col items-center text-center sm:mt-14">
              <div className="rounded-3xl bg-slate-950/25 px-6 py-4 backdrop-blur-[2px]">
                <h1 className="font-[family-name:var(--font-hand)] text-5xl font-bold leading-none text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.65)] sm:text-7xl">
                  Plan Your
                  <span className="block text-[#FDE68A]">Next Adventure</span>
                </h1>
                <p className="mt-2.5 text-sm font-medium text-sky-100 drop-shadow sm:text-base">
                  Turn your travel ideas into a visual journey — click a globe pin or jump right in!
                </p>

                <button
                  type="button"
                  onClick={() => onChangeMode('search')}
                  className="pointer-events-auto mt-5 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 font-[family-name:var(--font-display)] text-base font-bold text-slate-900 shadow-2xl shadow-blue-950/50 transition hover:scale-105 hover:bg-amber-100 active:scale-95"
                >
                  <span>Let’s Go</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Bottom Suited-Up Trio Squad & Guide Tooltip */}
            <div className="pointer-events-auto flex flex-col items-center gap-2">
              {hoveredPreset && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-full border border-white/25 bg-slate-900/85 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-md"
                >
                  <strong className="text-amber-300">
                    {hoveredPreset.emoji} {hoveredPreset.city}:
                  </strong>{' '}
                  {hoveredPreset.tagline}
                </motion.div>
              )}

              <div className="flex items-end gap-4">
                <MascotTrioSquad size={88} pose="wave" />
              </div>

              {/* Compact Trio Selector Pill */}
              <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-slate-900/75 px-3 py-1 backdrop-blur-md">
                <span className="text-[11px] font-medium text-slate-300">Lead Agent:</span>
                {(['sparky', 'dash', 'bugdroid'] as MascotId[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onChangeMascot(id)}
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold transition ${
                      activeMascot === id
                        ? 'bg-white text-slate-900'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {MASCOTS[id].name}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* PANEL 2: Search Overlay above Globe Horizon ("Where do you want to go?") */}
        {globeMode === 'search' && (
          <motion.div
            key="search-overlay"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center px-4 pt-14 sm:pt-20"
          >
            {/* Top Speech Bubble */}
            <div className="relative mb-5 rounded-full border border-white/40 bg-white px-6 py-3 text-slate-900 shadow-2xl">
              <div className="flex items-center gap-2 font-[family-name:var(--font-display)] text-lg font-bold sm:text-xl">
                <Search className="h-5 w-5 text-[#4285F4]" />
                <span>Where do you want to go?</span>
              </div>
            </div>

            {/* Dash + Playful Frosted Search Bar */}
            <div className="pointer-events-auto flex w-full max-w-2xl flex-col items-center gap-4 sm:flex-row">
              <div className="shrink-0">
                <MascotCharacter id="dash" size={108} pose="point" />
              </div>

              <div className="w-full flex-1">
                <form
                  onSubmit={handleSubmit}
                  className="flex w-full items-center gap-2 rounded-full border-2 border-white/50 bg-white/95 p-2 pl-5 shadow-2xl backdrop-blur-xl focus-within:border-[#4285F4] focus-within:ring-4 focus-within:ring-sky-300/30"
                >
                  <Search className="h-5 w-5 shrink-0 text-slate-400" />
                  <input
                    type="text"
                    autoFocus
                    value={ideaInput}
                    onChange={(e) => setIdeaInput(e.target.value)}
                    placeholder='Try "Japan", "Paris", or "Bali"...'
                    aria-label="Where do you want to go?"
                    className="w-full bg-transparent font-[family-name:var(--font-hand)] text-2xl font-bold text-slate-900 placeholder:font-[family-name:var(--font-display)] placeholder:text-base placeholder:font-normal placeholder:text-slate-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Search destination"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#4285F4] to-[#2563EB] text-white shadow-md transition hover:scale-105 active:scale-95"
                  >
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </form>

                {/* Quick clickable chips */}
                <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                  {QUICK_CHIPS.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => onLaunchIdea(chip)}
                      className="rounded-full border border-white/25 bg-slate-900/65 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition hover:border-amber-300 hover:bg-white hover:text-slate-900"
                    >
                      {chip}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => onLaunchIdea('4 days in Kyoto for ramen & shrines')}
                    className="rounded-full border border-amber-300/40 bg-amber-400/15 px-3.5 py-1.5 text-xs font-semibold text-amber-200 backdrop-blur-md transition hover:bg-amber-300 hover:text-slate-900"
                  >
                    “4 days in Kyoto for ramen”
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* PANEL 3: Exploring Lock ("Japan! A great choice!") */}
        {globeMode === 'exploring' && exploringTrip && (
          <motion.div
            key="exploring-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none absolute inset-0 z-20 flex items-end justify-end p-5 sm:p-10"
          >
            <motion.div
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 120, damping: 16 }}
              className="flex flex-col items-end gap-2"
            >
              <div className="rounded-3xl border border-white/40 bg-white px-5 py-3 text-center text-slate-900 shadow-2xl">
                <p className="font-[family-name:var(--font-display)] text-base font-bold sm:text-lg">
                  {exploringTrip.city}!
                </p>
                <p className="text-xs font-medium text-slate-600">A great choice!</p>
              </div>
              <MascotCharacter id="bugdroid" size={110} pose="point" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
