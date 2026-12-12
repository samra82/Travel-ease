import { useRef, useState, type MouseEvent, type PointerEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  MapPin,
  PlusCircle,
} from 'lucide-react';
import { MascotCharacter } from '../mascots/GoogleMascots';
import type { TopSpot, TripPlan } from '../../types/travel';

interface WelcomeSplashProps {
  trip: TripPlan;
  onContinue: () => void;
  onSkipToPlan: () => void;
  onBackToGlobe: () => void;
}

export function WelcomeSplashStage({
  trip,
  onContinue,
  onSkipToPlan,
  onBackToGlobe,
}: WelcomeSplashProps) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setParallax({ x: nx, y: ny });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative h-screen w-full overflow-hidden bg-slate-950 select-none"
    >
      {/* Parallax Scenic Background */}
      <motion.img
        src={trip.heroImage}
        alt={trip.city}
        animate={{
          x: parallax.x * -22,
          y: parallax.y * -14,
          scale: 1.09,
        }}
        transition={{ type: 'spring', stiffness: 65, damping: 20 }}
        className="h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-slate-950/35" />

      {/* Top Navigation */}
      <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between p-5 sm:p-8">
        <button
          type="button"
          onClick={onBackToGlobe}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/85 text-slate-900 shadow-lg backdrop-blur-md transition hover:scale-105"
          aria-label="Back to globe"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={onSkipToPlan}
          className="rounded-full border border-white/40 bg-white/85 px-4 py-2 text-xs font-bold text-slate-900 shadow-lg backdrop-blur-md transition hover:bg-white"
        >
          Jump to Full Plan →
        </button>
      </div>

      {/* Center-Top Speech Banner */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="absolute inset-x-0 top-20 z-20 mx-auto max-w-md px-4 text-center sm:top-16"
      >
        <div className="rounded-3xl border border-white/70 bg-white/95 px-6 py-4 text-slate-900 shadow-2xl backdrop-blur-xl">
          <div className="flex items-center justify-center gap-2 font-[family-name:var(--font-display)] text-xl font-bold sm:text-2xl">
            <span>{trip.emoji}</span>
            <span>Welcome to {trip.city}!</span>
          </div>
          <p className="mt-1 text-sm font-medium text-slate-600">
            Let’s explore your perfect trip.
          </p>
        </div>
      </motion.div>

      {/* Bottom Sparky + Continue CTA */}
      <div className="absolute inset-x-0 bottom-6 z-20 flex flex-col items-center justify-between gap-4 px-6 sm:flex-row sm:items-end sm:px-12">
        <motion.div
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 120, damping: 16 }}
        >
          <MascotCharacter id="sparky" size={126} pose="point" />
        </motion.div>

        <motion.button
          type="button"
          onClick={onContinue}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 font-[family-name:var(--font-display)] text-base font-bold text-slate-900 shadow-2xl transition hover:bg-amber-100"
        >
          <span>Discover Top Spots</span>
          <ArrowRight className="h-5 w-5 text-[#FF8F00]" />
        </motion.button>
      </div>
    </div>
  );
}

interface DiscoverSpotsStageProps {
  trip: TripPlan;
  onExploreSpot360: (spotIndex: number) => void;
  onViewFullPlan: () => void;
  onBack: () => void;
}

export function DiscoverSpotsStage({
  trip,
  onExploreSpot360,
  onViewFullPlan,
  onBack,
}: DiscoverSpotsStageProps) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-slate-900 flex flex-col justify-between p-5 sm:p-10 select-none">
      {/* Blurred scenic destination backdrop */}
      <img
        src={trip.heroImage}
        alt={trip.city}
        className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover blur-sm brightness-90"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/45 via-slate-900/20 to-slate-950/60" />

      {/* Top Bar */}
      <div className="relative z-20 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/90 text-slate-900 shadow-lg transition hover:scale-105"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>

        <div className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/95 px-5 py-2.5 text-slate-900 shadow-xl">
          <PlusCircle className="h-4 w-4 text-[#4285F4]" />
          <span className="font-[family-name:var(--font-display)] text-sm font-bold sm:text-base">
            Discover top spots in {trip.city}
          </span>
        </div>

        <div className="w-10" />
      </div>

      {/* 3 Illustrated Spot Cards + Dash Guide */}
      <div className="relative z-20 mx-auto my-8 flex w-full max-w-5xl flex-col items-center gap-6 lg:flex-row lg:items-end">
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
          {trip.topSpots.map((spot: TopSpot, idx: number) => (
            <motion.button
              key={spot.id}
              type="button"
              onClick={() => onExploreSpot360(idx)}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              className="group overflow-hidden rounded-3xl border-2 border-white/80 bg-white/95 text-left shadow-2xl backdrop-blur-md transition"
            >
              <div className="relative h-56 w-full overflow-hidden sm:h-64">
                <img
                  src={spot.imageUrl}
                  alt={spot.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
                <span className="absolute right-3 top-3 rounded-full bg-slate-950/65 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-md">
                  360° View
                </span>
              </div>
              <div className="flex items-center justify-between px-4 py-3.5">
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-slate-900">
                    {spot.title}
                  </h3>
                  <p className="text-xs text-slate-500">{spot.subtitle}</p>
                </div>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition group-hover:bg-[#4285F4] group-hover:text-white">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Dash cheering on the right */}
        <div className="hidden shrink-0 lg:block">
          <MascotCharacter id="dash" size={126} pose="point" />
        </div>
      </div>

      {/* Bottom View Full Plan CTA */}
      <div className="relative z-20 flex flex-wrap items-center justify-center gap-3 pb-2">
        <button
          type="button"
          onClick={onViewFullPlan}
          className="flex items-center gap-2 rounded-full bg-white px-8 py-3.5 font-[family-name:var(--font-display)] text-base font-bold text-slate-900 shadow-2xl transition hover:scale-105 hover:bg-amber-100"
        >
          <span>View Full Plan</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

interface Explore360StageProps {
  trip: TripPlan;
  initialSpotIndex?: number;
  onBackToDiscover: () => void;
  onViewFullPlan: () => void;
}

export function Explore360Stage({
  trip,
  initialSpotIndex = 0,
  onBackToDiscover,
  onViewFullPlan,
}: Explore360StageProps) {
  const [spotIdx, setSpotIdx] = useState(
    Math.min(initialSpotIndex, Math.max(0, trip.topSpots.length - 1)),
  );
  const [panOffset, setPanOffset] = useState(0); // -160 .. +160 px
  const draggingRef = useRef({ active: false, startX: 0, startPan: 0 });

  const spots = trip.topSpots;
  const activeSpot = spots[spotIdx] ?? spots[0];
  const imgSrc = activeSpot?.panoramaUrl || activeSpot?.imageUrl || trip.panoramaImage;

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = { active: true, startX: e.clientX, startPan: panOffset };
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current.active) return;
    const dx = e.clientX - draggingRef.current.startX;
    setPanOffset(Math.max(-180, Math.min(180, draggingRef.current.startPan + dx * 0.6)));
  };

  const handlePointerUp = () => {
    draggingRef.current.active = false;
  };

  const nextSpot = () => {
    setSpotIdx((i) => (i + 1) % spots.length);
    setPanOffset(0);
  };

  const prevSpot = () => {
    setSpotIdx((i) => (i - 1 + spots.length) % spots.length);
    setPanOffset(0);
  };

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      className="relative h-screen w-full cursor-grab overflow-hidden bg-slate-950 active:cursor-grabbing select-none"
    >
      {/* Wide Interactive Panning Panorama Image */}
      <motion.img
        key={activeSpot?.id || imgSrc}
        src={imgSrc}
        alt={activeSpot?.title || trip.city}
        animate={{ x: panOffset, scale: 1.24 }}
        transition={{ type: 'spring', stiffness: 90, damping: 22 }}
        className="pointer-events-none h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/35" />

      {/* Top Left Location Pill + Handwritten Callout */}
      <div className="absolute inset-x-0 top-5 z-20 flex items-start justify-between px-5 sm:px-9">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBackToDiscover}
            aria-label="Back to spots"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/90 text-slate-900 shadow-lg transition hover:scale-105"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2 rounded-full border border-white/40 bg-white/95 px-4 py-2 text-slate-900 shadow-xl">
            <MapPin className="h-4 w-4 text-[#EA4335]" />
            <span className="font-[family-name:var(--font-display)] text-sm font-bold">
              {activeSpot?.locationBadge || `${trip.city}, ${trip.country}`}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onViewFullPlan}
          className="rounded-full bg-white px-5 py-2.5 font-[family-name:var(--font-display)] text-xs font-bold text-slate-900 shadow-xl transition hover:bg-amber-100 sm:text-sm"
        >
          View Full Plan →
        </button>
      </div>

      {/* Handwritten "Explore in 360°!" */}
      <div className="pointer-events-none absolute right-8 top-24 z-20 rotate-[-6deg] text-right sm:right-16">
        <p className="font-[family-name:var(--font-hand)] text-4xl font-bold leading-none text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] sm:text-5xl">
          Explore
          <span className="block text-[#FDE68A]">in 360°!</span>
        </p>
        <p className="mt-1 text-xs font-medium text-sky-200">Drag horizontally to look around</p>
      </div>

      {/* Bottom Controls: 360° Badge + Spot Carousel Switcher + Dash Back-View Explorer */}
      <div className="absolute inset-x-0 bottom-5 z-20 flex items-end justify-between px-5 sm:px-10">
        {/* 360° Dial */}
        <div className="flex flex-col items-center gap-1">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-white/60 bg-slate-900/70 text-white shadow-xl backdrop-blur-md">
            <div className="text-center leading-none">
              <Compass className="mx-auto h-4 w-4 text-sky-300" />
              <span className="text-[11px] font-extrabold">360°</span>
            </div>
          </div>
          <span className="text-[10px] font-semibold text-white/80">
            {Math.round(panOffset / 2)}°
          </span>
        </div>

        {/* Center Spot Switcher */}
        <div className="flex flex-col items-center gap-2">
          <div className="rounded-2xl border border-white/20 bg-slate-950/65 px-4 py-1.5 text-center text-white backdrop-blur-md">
            <p className="font-[family-name:var(--font-display)] text-sm font-bold">
              {activeSpot?.title}
            </p>
            <p className="text-[11px] text-slate-200">{activeSpot?.description}</p>
          </div>
          <div className="flex items-center gap-3 rounded-full bg-slate-950/55 px-3 py-1.5 backdrop-blur-md">
            <button
              type="button"
              onClick={prevSpot}
              aria-label="Previous 360 spot"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-slate-900 hover:bg-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-1.5">
              {spots.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setSpotIdx(idx);
                    setPanOffset(0);
                  }}
                  aria-label={`Select ${s.title}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === spotIdx ? 'w-6 bg-white' : 'w-2 bg-white/45'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={nextSpot}
              aria-label="Next 360 spot"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-slate-900 hover:bg-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Dash standing from behind with backpack */}
        <div className="pointer-events-none hidden sm:block">
          <MascotCharacter id="dash" size={116} pose="back" />
        </div>
      </div>
    </div>
  );
}
