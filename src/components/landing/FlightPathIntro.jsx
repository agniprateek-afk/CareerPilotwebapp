import { useEffect, useState } from 'react';
import FlightPathGraphic from './FlightPathGraphic';

const FlightPathIntro = ({
  open = false,
  onComplete,
  subtitle = 'DEPARTURE TO SIGN IN',
  arrivalLabel = 'ARRIVAL · SIGN IN',
}) => {
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    if (!open) return undefined;

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      onComplete?.();
      return undefined;
    }

    const fadeTimer = setTimeout(() => {
      setFadingOut(true);
    }, 1080);

    const doneTimer = setTimeout(() => {
      onComplete?.();
    }, 1300);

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
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#0b1220]/95 backdrop-blur-sm px-6 transition-opacity duration-200 ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      role="status"
      aria-label={`Navigating flight to ${arrivalLabel}`}
    >
      <div className="w-full max-w-2xl rounded-2xl border border-primary-400/25 bg-[#162338] p-6 sm:p-10 shadow-2xl animate-scale-in">
        <div className="flex items-center justify-between mb-4">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-primary-400">
            <span className="h-2 w-2 rounded-full bg-lime-400" />
            CareerPilot Flight Dispatch
          </span>
          <button
            type="button"
            onClick={handleSkip}
            className="text-xs font-medium text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            Skip →
          </button>
        </div>

        <FlightPathGraphic
          runId={`launch-${arrivalLabel}`}
          title="FLIGHT PATH"
          subtitle={subtitle}
          departureLabel="DEPARTURE"
          arrivalLabel={arrivalLabel}
        />
      </div>
    </div>
  );
};

export default FlightPathIntro;
