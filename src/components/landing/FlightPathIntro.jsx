import { useEffect, useState } from 'react';
import FlightPathGraphic from './FlightPathGraphic';

const FlightPathIntro = ({ open = false, onComplete }) => {
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    if (!open) return undefined;

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      onComplete?.();
      return undefined;
    }

    const fadeTimer = setTimeout(() => {
      setFadingOut(true);
    }, 1050);

    const doneTimer = setTimeout(() => {
      onComplete?.();
    }, 1280);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [open, onComplete]);

  const handleSkip = () => {
    setFadingOut(true);
    setTimeout(() => onComplete?.(), 120);
  };

  if (!open) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#071529]/95 backdrop-blur-sm px-6 transition-opacity duration-200 ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      role="status"
      aria-label="Flying to CareerPilot signup"
    >
      <div className="w-full max-w-2xl rounded-2xl border border-white/10 bg-[#0b1f3a] p-6 sm:p-10 shadow-2xl animate-scale-in">
        <div className="flex items-center justify-between mb-4">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-primary-400">
            <span className="h-2 w-2 rounded-full bg-primary-400" />
            CareerPilot Takeoff
          </span>
          <button
            type="button"
            onClick={handleSkip}
            className="text-xs font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            Skip →
          </button>
        </div>

        <FlightPathGraphic
          runId="launch"
          title="FLIGHT PATH"
          subtitle="FROM A TO B"
          departureLabel="DEPARTURE"
          arrivalLabel="ARRIVAL · SIGN UP"
        />
      </div>
    </div>
  );
};

export default FlightPathIntro;
