import { motion, AnimatePresence } from 'framer-motion';
import { MascotCharacter } from '../mascots/GoogleMascots';
import { MASCOTS } from '../../data/mascots';
import type { TripPlan } from '../../types/travel';

interface ParallaxDiveTransitionProps {
  trip: TripPlan | null;
  visible: boolean;
}

export function ParallaxDiveTransition({ trip, visible }: ParallaxDiveTransitionProps) {
  if (!trip) return null;
  const mascot = MASCOTS[trip.activeMascot];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key={trip.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
        >
          {/* Layer 1: Atmospheric sky wash transitioning from cosmos to destination sky */}
          <motion.div
            initial={{ opacity: 0, scale: 1.15 }}
            animate={{ opacity: [0, 0.4, 0.96, 1], scale: [1.15, 1.05, 1] }}
            transition={{ duration: 1.5, times: [0, 0.35, 0.78, 1], ease: 'easeInOut' }}
            className="absolute inset-0"
            style={{
              background: `linear-gradient(180deg, ${trip.theme.skyTop} 0%, ${trip.theme.skyBottom} 100%)`,
            }}
          />

          {/* Layer 2: Multi-speed parting parallax cloud banks */}
          <motion.div
            initial={{ x: '-10%', y: '18%', scale: 0.85, opacity: 0 }}
            animate={{ x: ['-10%', '-72%'], y: ['18%', '8%'], scale: [0.85, 1.45], opacity: [0, 0.9, 0] }}
            transition={{ duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-[-12%] top-[14%] h-64 w-[65vw] rounded-full bg-white/80 blur-2xl"
          />
          <motion.div
            initial={{ x: '12%', y: '34%', scale: 0.85, opacity: 0 }}
            animate={{ x: ['12%', '76%'], y: ['34%', '22%'], scale: [0.85, 1.5], opacity: [0, 0.88, 0] }}
            transition={{ duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-[-14%] top-[28%] h-72 w-[65vw] rounded-full bg-white/85 blur-2xl"
          />
          <motion.div
            initial={{ y: '45%', scale: 0.7, opacity: 0 }}
            animate={{ y: ['45%', '100%'], scale: [0.7, 1.7], opacity: [0, 0.75, 0] }}
            transition={{ duration: 1.55, ease: 'easeInOut' }}
            className="absolute inset-x-0 bottom-[-10%] mx-auto h-56 w-[90vw] rounded-full bg-white/70 blur-3xl"
          />

          {/* Layer 3: Curved dashed flight trail + Flutter Dash & Active Mascot flying */}
          <svg
            viewBox="0 0 1200 600"
            className="absolute inset-0 h-full w-full opacity-75"
            preserveAspectRatio="none"
          >
            <motion.path
              d="M -60 470 Q 460 180 1260 120"
              fill="none"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="4"
              strokeDasharray="14 14"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: [0, 1, 0.4] }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
            />
          </svg>

          {/* Flying mascots swooping across */}
          <motion.div
            initial={{ x: '-15vw', y: '64vh', rotate: -14, scale: 0.75 }}
            animate={{ x: '108vw', y: '14vh', rotate: 8, scale: 1.15 }}
            transition={{ duration: 1.35, ease: [0.3, 0.08, 0.2, 1] }}
            className="absolute flex items-center gap-1"
          >
            <MascotCharacter id="dash" size={76} pose="fly" />
            {trip.activeMascot !== 'dash' && (
              <MascotCharacter id={trip.activeMascot} size={82} pose="fly" />
            )}
          </motion.div>

          {/* Center Destination Arrival Stamp */}
          <motion.div
            initial={{ opacity: 0, scale: 0.82, y: 24 }}
            animate={{ opacity: [0, 1, 1, 0], scale: [0.82, 1, 1.03, 1.08], y: [24, 0, 0, -16] }}
            transition={{ duration: 1.65, times: [0, 0.28, 0.78, 1] }}
            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
          >
            <div className="rounded-3xl border border-white/40 bg-slate-950/45 px-8 py-5 text-white shadow-2xl backdrop-blur-xl">
              <div className="text-4xl mb-1">{trip.emoji}</div>
              <p className="font-[family-name:var(--font-hand)] text-2xl text-amber-300">
                {mascot.name} is landing us in...
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-5xl">
                {trip.city}, {trip.country}
              </h2>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
