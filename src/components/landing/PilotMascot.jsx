import { useState } from 'react';

const PilotMascot = () => {
  const [greeted, setGreeted] = useState(false);

  return (
    <div className="relative flex flex-col items-center justify-center select-none">
      {/* Subtle Speech Pill */}
      <button
        type="button"
        onClick={() => setGreeted((prev) => !prev)}
        className="mb-2 inline-flex items-center gap-2 rounded-full border border-primary-500/35 bg-dark-900/90 px-3.5 py-1.5 text-xs font-medium text-dark-100 shadow-lg shadow-primary-950/40 hover:border-primary-400 transition-colors cursor-pointer"
      >
        <span className="h-2 w-2 rounded-full bg-primary-400" />
        <span>
          {greeted ? 'Ready for takeoff? Pick your career path!' : 'Welcome aboard, Future Engineer!'}
        </span>
      </button>

      {/* Pilot Doll Container */}
      <div
        onClick={() => setGreeted((prev) => !prev)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setGreeted((prev) => !prev);
          }
        }}
        aria-label="CareerPilot mascot tipping his pilot cap"
        className="relative w-56 sm:w-64 cursor-pointer group focus:outline-none"
      >
        {/* Soft Purple Aura Behind Doll */}
        <div
          className="pointer-events-none absolute inset-x-4 top-6 bottom-6 rounded-full bg-primary-500/18 blur-2xl transition-opacity duration-300 group-hover:opacity-90"
          aria-hidden="true"
        />

        <svg
          viewBox="0 0 220 275"
          className="relative z-10 w-full h-auto drop-shadow-[0_18px_28px_rgba(0,0,0,0.55)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="pilotSuitGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#26214a" />
              <stop offset="100%" stopColor="#141129" />
            </linearGradient>
            <linearGradient id="pilotCapGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#322a63" />
              <stop offset="100%" stopColor="#181433" />
            </linearGradient>
            <linearGradient id="pilotTieGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a78bfa" />
              <stop offset="100%" stopColor="#6d28d9" />
            </linearGradient>
            <linearGradient id="pilotSkinGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fad7be" />
              <stop offset="100%" stopColor="#eab794" />
            </linearGradient>
          </defs>

          {/* Ground Shadow */}
          <ellipse cx="110" cy="260" rx="58" ry="10" fill="rgba(0,0,0,0.45)" />

          {/* Legs / Shoes (Doll Proportions) */}
          <rect x="82" y="218" width="22" height="32" rx="10" fill="#141129" />
          <rect x="116" y="218" width="22" height="32" rx="10" fill="#141129" />
          <ellipse cx="93" cy="252" rx="15" ry="7" fill="#0b0918" stroke="#353252" strokeWidth="1.5" />
          <ellipse cx="127" cy="252" rx="15" ry="7" fill="#0b0918" stroke="#353252" strokeWidth="1.5" />

          {/* Left Resting Arm */}
          <g>
            <path
              d="M 68 148 C 52 158, 48 184, 58 202"
              fill="none"
              stroke="url(#pilotSuitGrad)"
              strokeWidth="18"
              strokeLinecap="round"
            />
            <circle cx="59" cy="204" r="9.5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          </g>

          {/* Torso — Pilot Captain Jacket */}
          <path
            d="M 66 144 C 66 134, 154 134, 154 144 L 158 214 C 158 224, 148 230, 136 230 L 84 230 C 72 230, 62 224, 62 214 Z"
            fill="url(#pilotSuitGrad)"
            stroke="#3d3575"
            strokeWidth="2"
          />

          {/* Shoulder Epaulettes (Purple + Gold Stripes) */}
          <rect x="64" y="136" width="22" height="9" rx="4" fill="#7c3aed" stroke="#c4b5fd" strokeWidth="1" />
          <rect x="134" y="136" width="22" height="9" rx="4" fill="#7c3aed" stroke="#c4b5fd" strokeWidth="1" />
          <line x1="69" y1="137" x2="69" y2="144" stroke="#f5f3ff" strokeWidth="1.5" />
          <line x1="74" y1="137" x2="74" y2="144" stroke="#f5f3ff" strokeWidth="1.5" />
          <line x1="146" y1="137" x2="146" y2="144" stroke="#f5f3ff" strokeWidth="1.5" />
          <line x1="151" y1="137" x2="151" y2="144" stroke="#f5f3ff" strokeWidth="1.5" />

          {/* Crisp White Dress Shirt V-Neck & Purple Tie */}
          <polygon points="94,136 126,136 110,188" fill="#ffffff" />
          <polygon points="106,142 114,142 116,178 110,188 104,178" fill="url(#pilotTieGrad)" />
          <polygon points="104,138 116,138 113,146 107,146" fill="#7c3aed" />

          {/* Jacket Buttons & Pilot Wings Emblem */}
          <circle cx="110" cy="198" r="2.8" fill="#c4b5fd" />
          <circle cx="110" cy="212" r="2.8" fill="#c4b5fd" />
          <g transform="translate(124, 158)">
            <path d="M 0 4 L 8 0 L 18 0 L 12 6 Z" fill="#a78bfa" />
            <path d="M 0 4 L -8 0 L -18 0 L -12 6 Z" fill="#a78bfa" />
            <circle cx="0" cy="4" r="3.2" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="1" />
          </g>

          {/* Neck */}
          <rect x="100" y="122" width="20" height="18" rx="8" fill="#e6ae88" />

          {/* Head + Hair + Face + Cap Group */}
          <g className="cp-pilot-head">
            {/* Ears */}
            <circle cx="68" cy="98" r="9" fill="#eab794" />
            <circle cx="152" cy="98" r="9" fill="#eab794" />

            {/* Doll Head */}
            <rect
              x="70"
              y="56"
              width="80"
              height="74"
              rx="36"
              fill="url(#pilotSkinGrad)"
              stroke="#e1a983"
              strokeWidth="1.5"
            />

            {/* Neat Hair Underneath Cap (revealed when cap opens!) */}
            <path
              d="M 70 86 C 68 58, 90 46, 112 46 C 136 46, 152 60, 150 86 C 142 74, 130 70, 112 70 C 94 70, 80 74, 70 86 Z"
              fill="#1e1b38"
            />
            <path
              d="M 86 64 C 98 54, 118 54, 132 62"
              fill="none"
              stroke="#3b3373"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Friendly Eyebrows */}
            <path d="M 86 85 Q 94 81 101 85" fill="none" stroke="#1e1b38" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M 119 85 Q 126 81 134 85" fill="none" stroke="#1e1b38" strokeWidth="2.8" strokeLinecap="round" />

            {/* Expressive Eyes + Aviator Frame */}
            <g className="cp-pilot-eyes">
              <circle cx="94" cy="97" r="5" fill="#1a1730" />
              <circle cx="126" cy="97" r="5" fill="#1a1730" />
              <circle cx="95.8" cy="95.2" r="1.7" fill="#ffffff" />
              <circle cx="127.8" cy="95.2" r="1.7" fill="#ffffff" />
            </g>

            {/* Stylish Tinted Aviator Glasses */}
            <rect x="81" y="88" width="25" height="18" rx="7" fill="rgba(124, 58, 237, 0.16)" stroke="#4c1d95" strokeWidth="2.2" />
            <rect x="114" y="88" width="25" height="18" rx="7" fill="rgba(124, 58, 237, 0.16)" stroke="#4c1d95" strokeWidth="2.2" />
            <line x1="106" y1="95" x2="114" y2="95" stroke="#4c1d95" strokeWidth="2.2" />

            {/* Soft Rosy Cheeks & Warm Smile */}
            <ellipse cx="82" cy="108" rx="6" ry="3.2" fill="rgba(244, 114, 182, 0.25)" />
            <ellipse cx="138" cy="108" rx="6" ry="3.2" fill="rgba(244, 114, 182, 0.25)" />
            <path
              d="M 99 112 Q 110 121 121 112"
              fill="none"
              stroke="#7c2d12"
              strokeWidth="2.8"
              strokeLinecap="round"
            />

            {/* Animated Pilot Captain Cap (lifts up & wears back down!) */}
            <g className="cp-pilot-cap">
              {/* Cap Crown */}
              <path
                d="M 62 66 L 74 36 C 84 26, 136 26, 146 36 L 158 66 Z"
                fill="url(#pilotCapGrad)"
                stroke="#6d28d9"
                strokeWidth="1.8"
              />
              {/* Cap Band */}
              <rect x="65" y="61" width="90" height="10" rx="4" fill="#120f26" stroke="#8b5cf6" strokeWidth="1.2" />
              {/* White & Purple Captain Crest */}
              <path d="M 100 48 L 110 42 L 120 48 L 115 54 L 105 54 Z" fill="#c4b5fd" />
              <circle cx="110" cy="49" r="3.5" fill="#ffffff" />
              {/* Glossy Cap Visor */}
              <path
                d="M 64 70 Q 110 83 156 70 Q 146 80 110 82 Q 74 80 64 70 Z"
                fill="#0b0918"
                stroke="#4c1d95"
                strokeWidth="1.2"
              />
            </g>
          </g>

          {/* Animated Right Arm Reaching Up to Open Cap & Put It Back */}
          <g className="cp-pilot-arm">
            <path
              d="M 152 154 C 168 164, 172 184, 162 202"
              fill="none"
              stroke="url(#pilotSuitGrad)"
              strokeWidth="18"
              strokeLinecap="round"
            />
            {/* Crisp White Pilot Glove */}
            <circle cx="161" cy="204" r="9.5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          </g>
        </svg>
      </div>
    </div>
  );
};

export default PilotMascot;
