import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Copy, Check, Printer } from 'lucide-react';
import { MascotCharacter } from '../mascots/GoogleMascots';
import { MASCOTS } from '../../data/mascots';
import type { TripPlan } from '../../types/travel';

interface TripPostcardModalProps {
  trip: TripPlan;
  open: boolean;
  onClose: () => void;
}

export function TripPostcardModal({ trip, open, onClose }: TripPostcardModalProps) {
  const [copied, setCopied] = useState(false);
  const mascot = MASCOTS[trip.activeMascot];

  const buildPlainSummary = () => {
    const lines = [
      `${trip.emoji} ${trip.title} — ${trip.city}, ${trip.country}`,
      `Guided by ${mascot.name}`,
      '',
      ...trip.days.map(
        (d) =>
          `Day ${d.dayNumber}: ${d.themeTitle}\n` +
          d.stops.map((s) => `  • [${s.timeSlot}] ${s.title} (${s.neighborhood})`).join('\n'),
      ),
    ];
    return lines.join('\n');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildPlainSummary());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Travel Postcard"
            initial={{ scale: 0.92, y: 16, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 16, opacity: 0 }}
            className="relative w-full max-w-2xl overflow-hidden rounded-[2rem] border-4 border-white bg-[#FAF7F2] shadow-2xl"
          >
            {/* Postcard Header Strip */}
            <div
              className="relative flex items-center justify-between gap-4 px-6 py-5 pr-12 text-white"
              style={{
                background: `linear-gradient(120deg, ${trip.theme.skyTop} 0%, ${trip.theme.hillMid} 100%)`,
              }}
            >
              <div>
                <span className="inline-block rounded-full border border-white/30 bg-white/15 px-3 py-0.5 text-[10px] font-bold uppercase tracking-widest">
                  Air Mail · Travel Postcard
                </span>
                <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold sm:text-3xl">
                  {trip.emoji} {trip.title}
                </h3>
                <p className="font-[family-name:var(--font-hand)] text-xl text-amber-200">
                  {trip.city}, {trip.country}
                </p>
              </div>

              {/* Postage Stamp with Mascot */}
              <div className="flex shrink-0 flex-col items-center rounded-2xl border-2 border-dashed border-white/60 bg-white/90 p-2 text-slate-900 shadow-lg">
                <MascotCharacter id={trip.activeMascot} size={52} pose="celebrate" />
                <span className="font-[family-name:var(--font-hand)] text-sm font-bold text-blue-700">
                  {mascot.name}
                </span>
              </div>

              <button
                type="button"
                aria-label="Close postcard"
                onClick={onClose}
                className="no-print absolute right-3 top-3 rounded-full bg-black/30 p-1.5 text-white hover:bg-black/50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Postcard Body */}
            <div className="max-h-[56vh] space-y-4 overflow-y-auto p-6">
              {trip.days.map((day) => (
                <div key={day.dayNumber} className="rounded-2xl border border-slate-200 bg-white p-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-[family-name:var(--font-display)] text-base font-bold text-slate-900">
                      Day {day.dayNumber}: {day.themeTitle}
                    </h4>
                    <span className="text-xs font-medium text-slate-400">
                      {day.stops.length} stops
                    </span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {day.stops.map((stop, idx) => (
                      <span
                        key={stop.id}
                        className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
                      >
                        <span className="font-bold text-blue-600">{idx + 1}.</span>
                        <span>{stop.title}</span>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Footer Actions */}
            <div className="no-print flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white px-6 py-4">
              <p className="font-[family-name:var(--font-hand)] text-lg font-bold text-slate-500">
                “{trip.localPhrase.phrase}” — {trip.localPhrase.meaning}
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? 'Copied!' : 'Copy Itinerary'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="flex items-center gap-1.5 rounded-full bg-[#4285F4] px-4 py-2 text-xs font-semibold text-white hover:bg-blue-600"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print Postcard</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
