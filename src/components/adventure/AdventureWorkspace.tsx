import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Globe2,
  Bookmark,
  BookmarkCheck,
  Sparkles,
  RefreshCw,
  Plus,
  Trash2,
  Send,
  KeyRound,
  Check,
  Clock,
  Footprints,
  X,
  Compass,
  CheckCircle2,
} from 'lucide-react';
import { ParallaxHeroScene } from './ParallaxHeroScene';
import { MascotCharacter } from '../mascots/GoogleMascots';
import { MASCOTS, MASCOT_LIST } from '../../data/mascots';
import { swapStopWithMascot, buildTripFromRoughIdea, generateTripWithGemini } from '../../utils/tripEngine';
import type { MascotId, StopCategory, TimeSlot, TravelStop, TripPlan } from '../../types/travel';

interface AdventureWorkspaceProps {
  trip: TripPlan;
  isSaved: boolean;
  geminiKey: string;
  onSaveGeminiKey: (key: string) => void;
  onUpdateTrip: (updated: TripPlan) => void;
  onToggleSave: () => void;
  onOpenPostcard: () => void;
  onOpenExplore360: () => void;
  onFinishAdventure: () => void;
  onBackToGlobe: () => void;
}

const CATEGORY_STYLE: Record<StopCategory, { label: string; badge: string }> = {
  landmark: { label: 'Vista & Landmark', badge: 'bg-amber-100 text-amber-900 border-amber-200' },
  food: { label: 'Local Eats', badge: 'bg-rose-100 text-rose-900 border-rose-200' },
  'hidden-gem': { label: 'Hidden Gem', badge: 'bg-emerald-100 text-emerald-900 border-emerald-200' },
  nature: { label: 'Outdoors & Views', badge: 'bg-sky-100 text-sky-900 border-sky-200' },
  transit: { label: 'Scenic Hop', badge: 'bg-indigo-100 text-indigo-900 border-indigo-200' },
  culture: { label: 'Culture & Craft', badge: 'bg-purple-100 text-purple-900 border-purple-200' },
};

export function AdventureWorkspace({
  trip,
  isSaved,
  geminiKey,
  onSaveGeminiKey,
  onUpdateTrip,
  onToggleSave,
  onOpenPostcard,
  onOpenExplore360,
  onFinishAdventure,
  onBackToGlobe,
}: AdventureWorkspaceProps) {
  const [selectedDayNum, setSelectedDayNum] = useState(1);
  const currentDay = trip.days.find((d) => d.dayNumber === selectedDayNum) ?? trip.days[0];

  const [activeStopId, setActiveStopId] = useState<string | null>(
    currentDay?.stops[0]?.id ?? null,
  );
  const [checkedPacking, setCheckedPacking] = useState<Record<number, boolean>>({});
  const [showAddStop, setShowAddStop] = useState(false);
  const [newStopTitle, setNewStopTitle] = useState('');
  const [newStopSlot, setNewStopSlot] = useState<TimeSlot>('Afternoon');
  const [newStopNote, setNewStopNote] = useState('');

  const [showAiModal, setShowAiModal] = useState(false);
  const [tempKey, setTempKey] = useState(geminiKey);
  const [remixPrompt, setRemixPrompt] = useState('');
  const [isRemixing, setIsRemixing] = useState(false);
  const [remixError, setRemixError] = useState('');

  const handleSelectDay = (dayNumber: number) => {
    setSelectedDayNum(dayNumber);
    const dayObj = trip.days.find((d) => d.dayNumber === dayNumber);
    setActiveStopId(dayObj?.stops[0]?.id ?? null);
  };

  const handleChangeMascot = (id: MascotId) => {
    onUpdateTrip({ ...trip, activeMascot: id });
  };

  const handleSwapStop = (stopId: string) => {
    const nextDays = trip.days.map((d) => {
      if (d.dayNumber !== currentDay.dayNumber) return d;
      return {
        ...d,
        stops: d.stops.map((s) =>
          s.id === stopId ? swapStopWithMascot(s, trip.activeMascot) : s,
        ),
      };
    });
    onUpdateTrip({ ...trip, days: nextDays });
    setActiveStopId(stopId);
  };

  const handleDeleteStop = (stopId: string) => {
    const nextDays = trip.days.map((d) => {
      if (d.dayNumber !== currentDay.dayNumber) return d;
      return {
        ...d,
        stops: d.stops.filter((s) => s.id !== stopId),
      };
    });
    onUpdateTrip({ ...trip, days: nextDays });
  };

  const handleAddStop = (e: FormEvent) => {
    e.preventDefault();
    if (!newStopTitle.trim()) return;
    const newStop: TravelStop = {
      id: `custom-${Date.now()}`,
      title: newStopTitle.trim(),
      timeSlot: newStopSlot,
      duration: '1.5h',
      category: 'hidden-gem',
      description: newStopNote.trim() || `Custom wander stop added to ${trip.city}.`,
      mascotTip: `${MASCOTS[trip.activeMascot].name} saved this spot in your route!`,
      recommendedBy: trip.activeMascot,
      transitNote: 'Flexible neighborhood hop',
      sceneX: Math.min(86, 20 + currentDay.stops.length * 19),
      sceneY: 54,
      neighborhood: trip.city,
    };

    const nextDays = trip.days.map((d) => {
      if (d.dayNumber !== currentDay.dayNumber) return d;
      return { ...d, stops: [...d.stops, newStop] };
    });
    onUpdateTrip({ ...trip, days: nextDays });
    setActiveStopId(newStop.id);
    setNewStopTitle('');
    setNewStopNote('');
    setShowAddStop(false);
  };

  const handleQuickVibeRemix = (vibeInstruction: string) => {
    const combinedPrompt = `${trip.daysCount} days in ${trip.city} ${vibeInstruction}`;
    const remixed = buildTripFromRoughIdea(combinedPrompt, trip.activeMascot);
    onUpdateTrip({
      ...remixed,
      id: trip.id,
      createdAt: trip.createdAt,
    });
    setSelectedDayNum(1);
    setActiveStopId(remixed.days[0]?.stops[0]?.id ?? null);
  };

  const handleFullRemixSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const prompt = remixPrompt.trim();
    if (!prompt) return;
    setRemixError('');
    setIsRemixing(true);
    try {
      const fullPrompt = `${prompt} in ${trip.city} (${trip.daysCount} days)`;
      const updated = geminiKey
        ? await generateTripWithGemini(fullPrompt, geminiKey, trip.activeMascot)
        : buildTripFromRoughIdea(fullPrompt, trip.activeMascot);
      onUpdateTrip({ ...updated, id: trip.id, createdAt: trip.createdAt });
      setSelectedDayNum(1);
      setActiveStopId(updated.days[0]?.stops[0]?.id ?? null);
      setRemixPrompt('');
    } catch (err) {
      setRemixError(err instanceof Error ? err.message : 'Remix failed—using smart offline engine.');
      const fallback = buildTripFromRoughIdea(`${prompt} in ${trip.city}`, trip.activeMascot);
      onUpdateTrip({ ...fallback, id: trip.id, createdAt: trip.createdAt });
    } finally {
      setIsRemixing(false);
    }
  };

  return (
    <div className="paper-grain min-h-screen w-full pb-16 text-slate-900">
      {/* Sticky Top Action Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-900/10 bg-[#FAF7F2]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToGlobe}
              className="flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-blue-400 hover:text-blue-600"
            >
              <Globe2 className="h-4 w-4 text-[#4285F4]" />
              <span>Globe</span>
            </button>

            <input
              type="text"
              value={trip.title}
              onChange={(e) => onUpdateTrip({ ...trip, title: e.target.value })}
              aria-label="Trip title"
              className="w-48 rounded-xl border border-transparent bg-transparent px-2 py-1 font-[family-name:var(--font-display)] text-lg font-bold text-slate-900 transition hover:border-slate-300 focus:border-blue-400 focus:bg-white focus:outline-none sm:w-72 sm:text-xl"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowAiModal(true)}
              className={`flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold transition ${
                geminiKey
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
              }`}
            >
              <KeyRound className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{geminiKey ? 'Gemini AI On' : 'Gemini Key'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenExplore360}
              className="flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3.5 py-2 text-xs font-semibold text-sky-800 shadow-sm transition hover:border-sky-400 hover:bg-sky-100"
            >
              <Compass className="h-4 w-4 text-[#4285F4]" />
              <span>360° View</span>
            </button>

            <button
              type="button"
              onClick={onToggleSave}
              className={`flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold shadow-sm transition ${
                isSaved
                  ? 'border-amber-300 bg-amber-100 text-amber-900'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-amber-300'
              }`}
            >
              {isSaved ? <BookmarkCheck className="h-4 w-4 text-amber-600" /> : <Bookmark className="h-4 w-4" />}
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenPostcard}
              className="flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 py-2 font-[family-name:var(--font-display)] text-xs font-semibold text-slate-800 shadow-sm transition hover:border-slate-400"
            >
              <Send className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Postcard</span>
            </button>

            <button
              type="button"
              onClick={onFinishAdventure}
              className="flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 font-[family-name:var(--font-display)] text-xs font-semibold text-white shadow-md transition hover:bg-emerald-600"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>All Set!</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto mt-5 max-w-6xl space-y-6 px-4 sm:px-6">
        {/* Multi-Layer Parallax Hero Scene */}
        <ParallaxHeroScene
          city={trip.city}
          country={trip.country}
          emoji={trip.emoji}
          theme={trip.theme}
          stops={currentDay?.stops ?? []}
          activeStopId={activeStopId}
          activeMascot={trip.activeMascot}
          onSelectStop={setActiveStopId}
        />

        {/* Day Selector + Effortless Vibe Chips */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {trip.days.map((day) => {
              const active = day.dayNumber === currentDay.dayNumber;
              return (
                <button
                  key={day.dayNumber}
                  type="button"
                  onClick={() => handleSelectDay(day.dayNumber)}
                  className={`rounded-full px-4 py-2 font-[family-name:var(--font-display)] text-sm font-semibold transition ${
                    active
                      ? 'bg-[#4285F4] text-white shadow-md shadow-blue-500/20'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-blue-300'
                  }`}
                >
                  Day {day.dayNumber}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-semibold text-slate-500">Vibe tweak:</span>
            {[
              { label: '🍜 More Foodie', query: 'foodie street food cafés' },
              { label: '🌿 Slower Pace', query: 'chill slow cozy walks' },
              { label: '🦕 Hidden Gems', query: 'offbeat hidden gems nature' },
            ].map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() => handleQuickVibeRemix(chip.query)}
                className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-amber-400 hover:bg-amber-50"
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main 2-Column Adventure Split */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 8 Columns: Visual Day Storyline */}
          <div className="space-y-4 lg:col-span-8">
            <div className="rounded-3xl border border-slate-900/10 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-[family-name:var(--font-hand)] text-xl font-bold text-blue-600">
                    Day {currentDay.dayNumber} Adventure
                  </p>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-slate-900">
                    {currentDay.themeTitle}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddStop((v) => !v)}
                  className="flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-400 hover:bg-blue-50"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Stop</span>
                </button>
              </div>
              <p className="mt-1 text-sm text-slate-600">{currentDay.summary}</p>

              {/* Inline Add Custom Stop Form */}
              <AnimatePresence>
                {showAddStop && (
                  <motion.form
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    onSubmit={handleAddStop}
                    className="mt-4 overflow-hidden rounded-2xl border border-blue-200 bg-blue-50/70 p-4"
                  >
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <input
                        type="text"
                        value={newStopTitle}
                        onChange={(e) => setNewStopTitle(e.target.value)}
                        placeholder="Place or activity name..."
                        className="sm:col-span-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:border-blue-400 focus:outline-none"
                      />
                      <select
                        value={newStopSlot}
                        onChange={(e) => setNewStopSlot(e.target.value as TimeSlot)}
                        className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:border-blue-400 focus:outline-none"
                      >
                        <option value="Morning">Morning</option>
                        <option value="Afternoon">Afternoon</option>
                        <option value="Golden Hour">Golden Hour</option>
                        <option value="Evening">Evening</option>
                      </select>
                    </div>
                    <div className="mt-2.5 flex items-center gap-2">
                      <input
                        type="text"
                        value={newStopNote}
                        onChange={(e) => setNewStopNote(e.target.value)}
                        placeholder="Quick note (optional)..."
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:border-blue-400 focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="shrink-0 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                      >
                        Add
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            {/* Stop Timeline Cards */}
            <div className="space-y-3">
              {currentDay.stops.map((stop, idx) => {
                const isSelected = activeStopId === stop.id;
                const catStyle = CATEGORY_STYLE[stop.category] ?? CATEGORY_STYLE.landmark;
                const stopMascot = MASCOTS[stop.recommendedBy] ?? MASCOTS[trip.activeMascot];

                return (
                  <div key={stop.id}>
                    {idx > 0 && (
                      <div className="my-1.5 flex items-center gap-2 pl-6 text-xs font-medium text-slate-500">
                        <div className="h-5 w-0.5 border-l-2 border-dashed border-slate-300" />
                        <Footprints className="h-3.5 w-3.5 text-[#4285F4]" />
                        <span>{stop.transitNote}</span>
                      </div>
                    )}

                    <motion.div
                      layout
                      onClick={() => setActiveStopId(stop.id)}
                      className={`group cursor-pointer rounded-3xl border-2 bg-white p-5 transition-all ${
                        isSelected
                          ? 'border-[#4285F4] shadow-lg shadow-blue-500/10'
                          : 'border-transparent shadow-sm hover:border-slate-200'
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <span
                            className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-[family-name:var(--font-display)] text-sm font-bold ${
                              isSelected
                                ? 'bg-[#FBBC04] text-slate-900'
                                : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {idx + 1}
                          </span>

                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                                {stop.timeSlot}
                              </span>
                              <span
                                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${catStyle.badge}`}
                              >
                                {catStyle.label}
                              </span>
                              <span className="flex items-center gap-1 text-xs text-slate-400">
                                <Clock className="h-3 w-3" />
                                {stop.duration}
                              </span>
                            </div>

                            <h4 className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-slate-900">
                              {stop.title}
                            </h4>
                            <p className="mt-1 text-sm leading-relaxed text-slate-600">
                              {stop.description}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSwapStop(stop.id);
                            }}
                            title={`Ask ${MASCOTS[trip.activeMascot].name} for a fresh alternative`}
                            className="flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-amber-400 hover:bg-amber-50"
                          >
                            <RefreshCw className="h-3 w-3" />
                            <span>Remix</span>
                          </button>

                          {currentDay.stops.length > 1 && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteStop(stop.id);
                              }}
                              aria-label="Remove stop"
                              className="rounded-full p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Mascot Tip Callout */}
                      <div
                        className="mt-3.5 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-xs"
                        style={{ backgroundColor: stopMascot.bgTint }}
                      >
                        <MascotCharacter id={stopMascot.id} size={34} pose="idle" className="shrink-0" />
                        <p className="text-slate-800">
                          <strong className="font-[family-name:var(--font-display)]">
                            {stopMascot.name}’s Tip:
                          </strong>{' '}
                          {stop.mascotTip}
                        </p>
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right 4 Columns: Mascot Companion Panel & Essentials */}
          <aside className="space-y-5 lg:col-span-4">
            {/* Active Mascot Guide Switcher */}
            <div className="rounded-3xl border border-slate-900/10 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <MascotCharacter id={trip.activeMascot} size={64} pose="wave" />
                <div>
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                      MASCOTS[trip.activeMascot].badgeColor
                    }`}
                  >
                    Active Guide
                  </span>
                  <h4 className="mt-0.5 font-[family-name:var(--font-display)] text-lg font-bold">
                    {MASCOTS[trip.activeMascot].name}
                  </h4>
                  <p className="text-xs text-slate-500">{MASCOTS[trip.activeMascot].role}</p>
                </div>
              </div>

              <p className="mt-3 rounded-2xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-700">
                “{MASCOTS[trip.activeMascot].tagline}. Click any mascot below to change who guides your scene!”
              </p>

              <div className="mt-3 grid grid-cols-3 gap-1.5 sm:grid-cols-6">
                {MASCOT_LIST.map((m) => {
                  const active = m.id === trip.activeMascot;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => handleChangeMascot(m.id)}
                      title={m.name}
                      className={`flex flex-col items-center rounded-2xl border p-1.5 transition ${
                        active
                          ? 'border-blue-500 bg-blue-50 shadow-sm'
                          : 'border-slate-100 hover:border-slate-300'
                      }`}
                    >
                      <MascotCharacter id={m.id} size={36} pose={active ? 'celebrate' : 'idle'} />
                      <span className="mt-0.5 text-[10px] font-semibold text-slate-700 truncate max-w-full">
                        {m.name.split(' ').pop()}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Prompt / AI Remix Box */}
            <form
              onSubmit={handleFullRemixSubmit}
              className="rounded-3xl border border-slate-900/10 bg-gradient-to-br from-slate-900 to-slate-800 p-5 text-white shadow-md"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#FBBC04]" />
                <h4 className="font-[family-name:var(--font-display)] text-sm font-bold">
                  Rewrite the Adventure
                </h4>
              </div>
              <p className="mt-1 text-xs text-slate-300">
                Describe a tweak in plain words and watch the route reshape.
              </p>
              <input
                type="text"
                value={remixPrompt}
                onChange={(e) => setRemixPrompt(e.target.value)}
                placeholder="e.g. rainy day cafés & indie bookstores"
                className="mt-3 w-full rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs text-white placeholder:text-slate-400 focus:border-[#FBBC04] focus:outline-none"
              />
              {remixError && <p className="mt-1.5 text-[11px] text-amber-300">{remixError}</p>}
              <button
                type="submit"
                disabled={isRemixing}
                className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#FBBC04] py-2 font-[family-name:var(--font-display)] text-xs font-bold text-slate-900 transition hover:bg-amber-300 disabled:opacity-60"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{isRemixing ? 'Reimagining...' : 'Remix Adventure'}</span>
              </button>
            </form>

            {/* Packing & Local Phrase Card */}
            <div className="rounded-3xl border border-slate-900/10 bg-white p-5 shadow-sm">
              <h4 className="font-[family-name:var(--font-display)] text-base font-bold text-slate-900">
                Bugdroid’s Packing List
              </h4>
              <ul className="mt-3 space-y-2">
                {trip.packingTips.map((tip, idx) => {
                  const done = !!checkedPacking[idx];
                  return (
                    <li key={tip}>
                      <button
                        type="button"
                        onClick={() =>
                          setCheckedPacking((prev) => ({ ...prev, [idx]: !prev[idx] }))
                        }
                        className="flex w-full items-start gap-2.5 text-left text-xs text-slate-700"
                      >
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition ${
                            done
                              ? 'border-emerald-500 bg-emerald-500 text-white'
                              : 'border-slate-300 bg-white'
                          }`}
                        >
                          {done && <Check className="h-3 w-3" />}
                        </span>
                        <span className={done ? 'line-through text-slate-400' : ''}>{tip}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-3.5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-amber-800">
                  Local Phrase Stamp
                </p>
                <p className="mt-0.5 font-[family-name:var(--font-hand)] text-2xl font-bold text-slate-900">
                  “{trip.localPhrase.phrase}”
                </p>
                <p className="text-xs text-slate-600">{trip.localPhrase.meaning}</p>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Optional Gemini API Key Settings Modal */}
      <AnimatePresence>
        {showAiModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold">
                  Optional Gemini Live AI
                </h3>
                <button
                  type="button"
                  onClick={() => setShowAiModal(false)}
                  className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Wander works completely offline out of the box. If you’d like live AI-crafted itineraries for any niche city or request worldwide, paste a Gemini API key (stored only in your browser’s local storage).
              </p>
              <input
                type="password"
                value={tempKey}
                onChange={(e) => setTempKey(e.target.value)}
                placeholder="AIza..."
                className="mt-4 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
              />
              <div className="mt-4 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setTempKey('');
                    onSaveGeminiKey('');
                    setShowAiModal(false);
                  }}
                  className="rounded-xl px-3 py-2 text-xs font-semibold text-slate-500 hover:bg-slate-100"
                >
                  Clear Key
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onSaveGeminiKey(tempKey.trim());
                    setShowAiModal(false);
                  }}
                  className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  Save Settings
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
