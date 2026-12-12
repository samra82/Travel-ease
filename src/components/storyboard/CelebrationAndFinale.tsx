import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Compass, Globe2, Heart, Plane, Share2 } from 'lucide-react';
import { MascotTrioSquad } from '../mascots/GoogleMascots';
import type { TripPlan } from '../../types/travel';

interface CelebrateAllSetStageProps {
  trip: TripPlan;
  onBackToPlan: () => void;
  onOpenPostcard: () => void;
  onGoKeepExploring: () => void;
}

export function CelebrateAllSetStage({
  trip,
  onBackToPlan,
  onOpenPostcard,
  onGoKeepExploring,
}: CelebrateAllSetStageProps) {
  return (
    <div className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-gradient-to-b from-[#60A5FA] via-[#BAE6FD] to-[#FDE68A]/50 p-6 sm:p-10 select-none">
      {/* Soft clouds */}
      <div className="pointer-events-none absolute -left-16 top-20 h-44 w-80 rounded-full bg-white/70 blur-2xl" />
      <div className="pointer-events-none absolute -right-12 top-16 h-48 w-96 rounded-full bg-white/65 blur-2xl" />

      {/* Top Back Button + Flying Plane */}
      <div className="relative z-20 flex items-center justify-between">
        <button
          type="button"
          onClick={onBackToPlan}
          aria-label="Back to full plan"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/60 bg-white/90 text-slate-900 shadow-lg transition hover:scale-105"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>

        <motion.div
          animate={{ x: [0, 12, 0], y: [0, -6, 0] }}
          transition={{ repeat: Infinity, duration: 3.5 }}
          className="flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-xs font-bold text-slate-800 shadow backdrop-blur-md"
        >
          <Plane className="h-4 w-4 text-[#4285F4]" />
          <span>{trip.city} Mission Ready</span>
        </motion.div>
      </div>

      {/* Center Celebration Speech + Trio + Checklist Card */}
      <div className="relative z-20 mx-auto flex w-full max-w-4xl flex-col items-center gap-8 text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="rounded-3xl border border-white bg-white/95 px-8 py-5 shadow-2xl"
        >
          <h2 className="flex items-center justify-center gap-2 font-[family-name:var(--font-display)] text-2xl font-bold text-slate-900 sm:text-4xl">
            <span>Your adventure is all set!</span>
            <Heart className="h-7 w-7 fill-[#EA4335] text-[#EA4335]" />
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {trip.title} ({trip.daysCount} days) is saved in your passport.
          </p>
        </motion.div>

        <div className="flex flex-col items-center justify-center gap-8 md:flex-row">
          <MascotTrioSquad size={112} pose="celebrate" />

          <div className="w-72 space-y-3 rounded-3xl border-2 border-white bg-white/95 p-5 text-left shadow-2xl">
            {[
              { label: 'Trip Saved', sub: 'Pinned to your passport' },
              { label: 'Offline Access', sub: 'Curated stops ready anytime' },
              { label: 'Share with Friends', sub: 'Export as an illustrated postcard' },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#34A853]" />
                <div>
                  <p className="font-[family-name:var(--font-display)] text-sm font-bold text-slate-900">
                    {item.label}
                  </p>
                  <p className="text-[11px] text-slate-500">{item.sub}</p>
                </div>
              </div>
            ))}

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={onOpenPostcard}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-slate-900 py-2.5 text-xs font-bold text-white transition hover:bg-blue-600"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>Postcard</span>
              </button>
              <button
                type="button"
                onClick={onGoKeepExploring}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#FBBC04] py-2.5 text-xs font-bold text-slate-900 transition hover:bg-amber-300"
              >
                <span>Finish →</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="h-4" />
    </div>
  );
}

interface KeepExploringFinaleProps {
  onStartNewAdventure: () => void;
  onBackToPlan: () => void;
}

export function KeepExploringFinaleStage({
  onStartNewAdventure,
  onBackToPlan,
}: KeepExploringFinaleProps) {
  return (
    <div className="relative flex h-screen w-full flex-col items-center justify-between overflow-hidden bg-[#06122E] text-white select-none">
      {/* Dreamy World Horizon Artwork */}
      <img
        src="/scenes/world-horizon.jpg"
        alt="World Horizon"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#06122E]/65 via-transparent to-[#06122E]/40" />

      {/* Header */}
      <header className="relative z-20 flex w-full items-center justify-between px-6 pt-6 sm:px-10">
        <div className="flex items-center gap-2">
          <Compass className="h-5 w-5 text-[#FBBC04]" />
          <span className="font-[family-name:var(--font-display)] text-lg font-bold">
            Wander<span className="text-[#FBBC04]">.</span>
          </span>
        </div>

        <button
          type="button"
          onClick={onBackToPlan}
          className="rounded-full border border-white/30 bg-slate-900/60 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-md hover:bg-white hover:text-slate-900"
        >
          Back to Trip Plan
        </button>
      </header>

      {/* Center Brush-Script Message */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-20 flex flex-col items-center px-6 text-center"
      >
        <h2 className="font-[family-name:var(--font-hand)] text-6xl font-bold text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.65)] sm:text-7xl">
          Keep Exploring
        </h2>
        <p className="mt-2 text-base font-medium text-sky-100 sm:text-lg">
          The world is waiting...
        </p>

        <button
          type="button"
          onClick={onStartNewAdventure}
          className="mt-6 flex items-center gap-2 rounded-full bg-white px-7 py-3 font-[family-name:var(--font-display)] text-sm font-bold text-slate-900 shadow-2xl transition hover:scale-105 hover:bg-amber-100"
        >
          <Globe2 className="h-4 w-4 text-[#4285F4]" />
          <span>Explore Another Destination</span>
        </button>
      </motion.div>

      {/* Trio Sitting on Globe Horizon Looking Out */}
      <div className="relative z-20 pb-4">
        <MascotTrioSquad size={108} pose="back" />
      </div>
    </div>
  );
}
