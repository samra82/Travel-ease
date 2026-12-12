import { useRef, useState, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { MascotCharacter } from '../mascots/GoogleMascots';
import { MASCOTS } from '../../data/mascots';
import type { DestinationTheme, MascotId, SilhouetteType, TravelStop } from '../../types/travel';

interface ParallaxHeroSceneProps {
  city: string;
  country: string;
  emoji: string;
  theme: DestinationTheme;
  stops: TravelStop[];
  activeStopId: string | null;
  activeMascot: MascotId;
  onSelectStop: (stopId: string) => void;
}

function SkylineSilhouette({ type, color }: { type: SilhouetteType; color: string }) {
  if (type === 'temples') {
    return (
      <svg viewBox="0 0 1200 220" className="h-full w-full" preserveAspectRatio="none">
        <path
          d="M0 220 L0 165 L95 165 L125 130 L155 165 L230 165 L230 125 L210 125 L255 95 L300 125 L280 125 L280 142 L262 142 L298 115 L334 142 L316 142 L316 165 L460 165 L475 110 L490 110 L490 95 L465 95 L465 82 L555 82 L555 95 L530 95 L530 110 L545 110 L560 165 L750 165 L790 115 L830 165 L905 165 L905 118 L885 118 L930 82 L975 118 L955 118 L955 165 L1200 165 L1200 220 Z"
          fill={color}
        />
      </svg>
    );
  }
  if (type === 'coastal') {
    return (
      <svg viewBox="0 0 1200 220" className="h-full w-full" preserveAspectRatio="none">
        <path
          d="M0 220 L0 120 Q120 75 240 135 Q330 175 430 148 L430 118 L480 118 L480 148 L530 148 L530 105 L585 95 L615 112 L615 155 Q770 170 910 105 Q1040 50 1200 115 L1200 220 Z"
          fill={color}
        />
      </svg>
    );
  }
  if (type === 'nordic') {
    return (
      <svg viewBox="0 0 1200 220" className="h-full w-full" preserveAspectRatio="none">
        <path
          d="M0 220 L0 150 L110 78 L210 145 L320 55 L440 155 L550 92 L660 148 L780 42 L910 152 L1020 82 L1130 142 L1200 108 L1200 220 Z"
          fill={color}
        />
      </svg>
    );
  }
  if (type === 'desert') {
    return (
      <svg viewBox="0 0 1200 220" className="h-full w-full" preserveAspectRatio="none">
        <path
          d="M0 220 L0 155 Q180 120 350 158 L390 158 L390 112 Q420 78 450 112 L450 158 L520 158 L520 88 L560 88 L560 158 Q740 110 920 155 Q1060 125 1200 150 L1200 220 Z"
          fill={color}
        />
      </svg>
    );
  }
  if (type === 'neon') {
    return (
      <svg viewBox="0 0 1200 220" className="h-full w-full" preserveAspectRatio="none">
        <path
          d="M0 220 L0 155 L60 155 L60 95 L120 95 L120 155 L175 155 L175 68 L235 68 L235 155 L320 155 L320 105 L380 105 L380 155 L520 155 L545 45 L555 24 L565 45 L590 155 L690 155 L690 80 L760 80 L760 155 L850 155 L850 62 L915 62 L915 155 L1010 155 L1010 102 L1085 102 L1085 155 L1200 155 L1200 220 Z"
          fill={color}
        />
      </svg>
    );
  }
  if (type === 'europe') {
    return (
      <svg viewBox="0 0 1200 220" className="h-full w-full" preserveAspectRatio="none">
        <path
          d="M0 220 L0 152 L80 152 L80 115 L145 115 L145 152 L240 152 L270 105 L300 152 L420 152 L420 110 Q460 72 500 110 L500 152 L660 152 L690 48 L705 26 L720 48 L750 152 L880 152 L880 112 L960 112 L960 152 L1050 152 L1085 95 L1120 152 L1200 152 L1200 220 Z"
          fill={color}
        />
      </svg>
    );
  }
  // mountains default
  return (
    <svg viewBox="0 0 1200 220" className="h-full w-full" preserveAspectRatio="none">
      <path
        d="M0 220 L0 140 L140 68 L270 142 L430 48 L600 150 L740 72 L890 145 L1040 58 L1200 135 L1200 220 Z"
        fill={color}
      />
    </svg>
  );
}

export function ParallaxHeroScene({
  city,
  country,
  emoji,
  theme,
  stops,
  activeStopId,
  activeMascot,
  onSelectStop,
}: ParallaxHeroSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const activeStop = stops.find((s) => s.id === activeStopId) ?? stops[0] ?? null;

  // Click-to-focus horizontal pan shift (-12% to +12%) based on selected stop's sceneX
  const stopPanX = activeStop ? (50 - activeStop.sceneX) * 0.28 : 0;
  const stopPanY = activeStop ? (55 - activeStop.sceneY) * 0.14 : 0;
  const focusScale = activeStop ? 1.04 : 1;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1..1
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointer({ x: nx, y: ny });
  };

  const handleMouseLeave = () => setPointer({ x: 0, y: 0 });

  // Build SVG route line connecting stops
  const routePoints = stops
    .map((s) => `${s.sceneX * 10},${s.sceneY * 3.2}`)
    .join(' ');

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative h-[300px] w-full overflow-hidden rounded-[2rem] border border-slate-900/10 shadow-xl sm:h-[340px]"
      style={{
        background: `linear-gradient(180deg, ${theme.skyTop} 0%, ${theme.skyBottom} 100%)`,
      }}
    >
      {/* Layer 1 (Deepest): Sun / Moon & Drifting Clouds */}
      <motion.div
        animate={{
          x: pointer.x * -10 + stopPanX * 0.25,
          y: pointer.y * -6 + stopPanY * 0.2,
        }}
        transition={{ type: 'spring', stiffness: 70, damping: 18 }}
        className="pointer-events-none absolute inset-0"
      >
        <div
          className="absolute right-[14%] top-[14%] h-24 w-24 rounded-full opacity-90 blur-[1px]"
          style={{
            backgroundColor: theme.sunColor,
            boxShadow: `0 0 65px ${theme.sunColor}`,
          }}
        />
        <div className="absolute left-[12%] top-[16%] h-10 w-36 rounded-full bg-white/30 blur-md" />
        <div className="absolute left-[46%] top-[10%] h-8 w-28 rounded-full bg-white/25 blur-md" />
      </motion.div>

      {/* Layer 2 (Far Hills): Slowest parallax speed */}
      <motion.div
        animate={{
          x: pointer.x * -18 + stopPanX * 0.45,
          y: pointer.y * -8 + stopPanY * 0.3,
          scale: focusScale,
        }}
        transition={{ type: 'spring', stiffness: 65, damping: 18 }}
        className="pointer-events-none absolute inset-x-[-8%] bottom-[16%] h-40 opacity-65"
      >
        <svg viewBox="0 0 1200 180" className="h-full w-full" preserveAspectRatio="none">
          <path
            d="M0 180 L0 110 Q180 40 360 95 Q540 150 740 72 Q940 5 1200 95 L1200 180 Z"
            fill={theme.hillFar}
          />
        </svg>
      </motion.div>

      {/* Layer 3 (Mid Silhouette): Iconic destination architecture/terrain */}
      <motion.div
        animate={{
          x: pointer.x * -28 + stopPanX * 0.78,
          y: pointer.y * -10 + stopPanY * 0.45,
          scale: focusScale,
        }}
        transition={{ type: 'spring', stiffness: 65, damping: 18 }}
        className="pointer-events-none absolute inset-x-[-10%] bottom-0 h-52 opacity-90"
      >
        <SkylineSilhouette type={theme.silhouette} color={theme.hillMid} />
      </motion.div>

      {/* Layer 4 (Interactive Route Map & Stop Pins): Fastest foreground parallax */}
      <motion.div
        animate={{
          x: pointer.x * -36 + stopPanX,
          y: pointer.y * -12 + stopPanY * 0.65,
          scale: focusScale,
        }}
        transition={{ type: 'spring', stiffness: 75, damping: 18 }}
        className="absolute inset-0"
      >
        {/* Dashed route connecting today's stops */}
        {stops.length > 1 && (
          <svg viewBox="0 0 1000 320" className="pointer-events-none absolute inset-0 h-full w-full" preserveAspectRatio="none">
            <polyline
              points={routePoints}
              fill="none"
              stroke="rgba(255,255,255,0.75)"
              strokeWidth="3.5"
              strokeDasharray="10 8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-dash-flow"
            />
          </svg>
        )}

        {/* Clickable Stop Pins directly inside the Parallax Canvas */}
        {stops.map((stop, idx) => {
          const isActive = activeStop?.id === stop.id;
          const clampedX = Math.max(16, Math.min(82, stop.sceneX));
          const clampedY = Math.max(36, Math.min(74, stop.sceneY));
          return (
            <button
              key={stop.id}
              type="button"
              onClick={() => onSelectStop(stop.id)}
              style={{ left: `${clampedX}%`, top: `${clampedY}%` }}
              className={`group absolute -translate-x-1/2 -translate-y-1/2 transition-transform duration-200 focus:outline-none ${
                isActive ? 'z-20 scale-110' : 'z-10 hover:scale-105'
              }`}
            >
              <div
                className={`flex items-center gap-1.5 rounded-full border-2 px-2.5 py-1 text-xs font-bold shadow-lg transition-all ${
                  isActive
                    ? 'border-white bg-[#FBBC04] text-slate-900'
                    : 'border-white/80 bg-slate-900/75 text-white backdrop-blur-md group-hover:bg-white group-hover:text-slate-900'
                }`}
              >
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white/90 text-[10px] font-extrabold text-slate-900">
                  {idx + 1}
                </span>
                <span className="hidden max-w-[96px] truncate font-[family-name:var(--font-display)] sm:inline md:max-w-[125px]">
                  {stop.title}
                </span>
                <MapPin className="h-3 w-3 sm:hidden" />
              </div>
            </button>
          );
        })}

        {/* Animated Google Mascot hopping right beside the selected stop */}
        {activeStop && (
          <motion.div
            animate={{
              left: `${Math.min(88, Math.max(18, activeStop.sceneX) + 4)}%`,
              top: `${Math.max(22, Math.min(72, activeStop.sceneY) - 16)}%`,
            }}
            transition={{ type: 'spring', stiffness: 120, damping: 16 }}
            className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-1/2"
          >
            <MascotCharacter id={activeMascot} size={58} pose="point" />
          </motion.div>
        )}
      </motion.div>

      {/* Top-Left Destination Banner */}
      <div className="pointer-events-none absolute left-5 top-5 z-20 flex items-center gap-2.5 rounded-2xl border border-white/25 bg-slate-950/45 px-4 py-2 text-white backdrop-blur-md">
        <span className="text-2xl">{emoji}</span>
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-lg font-bold leading-tight sm:text-xl">
            {city}, {country}
          </h2>
          <p className="text-[11px] text-white/85">
            Move cursor or click any pin to glide across the scene
          </p>
        </div>
      </div>

      {/* Bottom-Left Active Mascot Quick Speech */}
      {activeStop && (
        <motion.div
          key={activeStop.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="pointer-events-none absolute bottom-3 left-4 right-4 z-20 flex items-center justify-between gap-3 rounded-2xl border border-white/30 bg-white/90 px-4 py-2 text-slate-900 shadow-lg backdrop-blur-md sm:right-auto sm:max-w-lg"
        >
          <p className="text-xs leading-snug">
            <strong className="font-[family-name:var(--font-display)] text-blue-700">
              {MASCOTS[activeMascot].name} on {activeStop.title}:
            </strong>{' '}
            {activeStop.mascotTip}
          </p>
        </motion.div>
      )}
    </div>
  );
}
