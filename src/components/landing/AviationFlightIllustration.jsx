import { Compass } from 'lucide-react';

const FLIGHT_PATH = 'M 52 214 C 138 118, 260 226, 368 122 C 425 68, 474 62, 520 68';
const SPACE_EXIT_PATH = 'M 520 68 C 556 72, 592 48, 636 -14';
const PLANE_MOTION_PATH =
  'M 14 244 Q 32 230, 52 214 C 138 118, 260 226, 368 122 C 425 68, 474 62, 520 68 C 556 72, 592 48, 636 -14';

const BEYOND_RIPPLES = [
  { cx: 520, cy: 68, color: '#A3E635', start: 0.64, peak: 0.72, end: 0.93, maxScale: 6.2, strokeWidth: 1.8 },
  { cx: 520, cy: 68, color: '#38BDF8', start: 0.68, peak: 0.76, end: 0.96, maxScale: 8.2, strokeWidth: 1.5 },
  { cx: 544, cy: 64, color: '#A3E635', start: 0.72, peak: 0.80, end: 0.98, maxScale: 7.0, strokeWidth: 1.4 },
  { cx: 562, cy: 50, color: '#38BDF8', start: 0.76, peak: 0.84, end: 0.99, maxScale: 6.4, strokeWidth: 1.2 },
];

const BEYOND_WAVE_TRAILS = [
  {
    id: 'upper',
    d: 'M 520 68 Q 542 40, 562 48 T 604 16',
    stroke: 'url(#aviationWaveLimeStroke)',
    start: 0.65,
    peak: 0.76,
    end: 0.96,
    width: 2.2,
  },
  {
    id: 'center',
    d: 'M 520 68 Q 546 66, 568 54 T 612 34',
    stroke: 'url(#aviationWaveBlueStroke)',
    start: 0.67,
    peak: 0.79,
    end: 0.97,
    width: 2,
  },
  {
    id: 'lower',
    d: 'M 520 68 Q 548 90, 572 74 T 614 54',
    stroke: 'url(#aviationWaveBlueStroke)',
    start: 0.69,
    peak: 0.81,
    end: 0.98,
    width: 1.8,
  },
];

const WAYPOINTS = [
  { x: 52, y: 214, label: 'Baseline', step: '01', delay: '0s' },
  { x: 188, y: 162, label: 'Skills', step: '02', delay: '0.55s' },
  { x: 356, y: 132, label: 'Projects', step: '03', delay: '1.1s' },
  { x: 520, y: 68, label: 'Launch', step: '04', delay: '1.65s', final: true },
];

const AviationFlightIllustration = ({ activeTrackTitle = null }) => {
  return (
    <div className="relative rounded-2xl border border-dark-700 bg-dark-900 p-5 sm:p-6 overflow-hidden">
      {/* Subtle coordinate grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 80% 22%, rgba(56, 189, 248, 0.25), transparent 55%), linear-gradient(to right, rgba(148, 163, 184, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.14) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 36px 36px, 36px 36px',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-primary-400">
          <Compass className="w-4 h-4" aria-hidden="true" />
          <span>Control Tower · Flight Path</span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-dark-700 bg-dark-950/80 px-2.5 py-1 text-[11px] font-mono text-dark-300">
          <span className="h-1.5 w-1.5 rounded-full bg-lime-400 cp-waypoint-blink" />
          4 Waypoints
        </span>
      </div>

      {/* Minimal Aviation Flight Path SVG */}
      <div className="relative z-10 cp-aircraft-float">
        <svg
          viewBox="0 0 580 265"
          className="w-full h-auto overflow-hidden rounded-xl"
          role="img"
          aria-label="Minimal aviation flight path connecting Baseline, Skills, Projects, and Career Launch"
        >
          <defs>
            <path id="hero-aviation-motion-path" d={PLANE_MOTION_PATH} />
            <linearGradient id="aviationGlowStroke" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
              <stop offset="65%" stopColor="#38BDF8" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#A3E635" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="aviationSpaceFadeStroke" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#A3E635" stopOpacity="0.55" />
              <stop offset="70%" stopColor="#38BDF8" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="aviationWaveLimeStroke" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#A3E635" stopOpacity="0.85" />
              <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="aviationWaveBlueStroke" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.75" />
              <stop offset="65%" stopColor="#A3E635" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </linearGradient>
            <filter id="softRouteGlow" x="-15%" y="-15%" width="130%" height="130%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle radar arcs */}
          <circle cx="520" cy="68" r="46" fill="none" stroke="rgba(163, 230, 53, 0.14)" strokeWidth="1" />
          <circle cx="520" cy="68" r="82" fill="none" stroke="rgba(56, 189, 248, 0.1)" strokeWidth="1" strokeDasharray="4 6" />

          {/* Glowing curved flight trajectory */}
          <path
            d={FLIGHT_PATH}
            fill="none"
            stroke="url(#aviationGlowStroke)"
            strokeWidth="2.5"
            strokeDasharray="7 7"
            strokeLinecap="round"
            filter="url(#softRouteGlow)"
          />

          {/* Subtle ascent trail continuing beyond Launch into open space */}
          <path
            d={SPACE_EXIT_PATH}
            fill="none"
            stroke="url(#aviationSpaceFadeStroke)"
            strokeWidth="2"
            strokeDasharray="5 8"
            strokeLinecap="round"
          />

          {/* Flowing wake waves & expanding ripples triggered after the arrow passes WP-04 */}
          <g aria-hidden="true">
            {BEYOND_WAVE_TRAILS.map((wave) => (
              <path
                key={wave.id}
                d={wave.d}
                fill="none"
                stroke={wave.stroke}
                strokeWidth={wave.width}
                strokeLinecap="round"
                strokeDasharray="140"
                strokeDashoffset="140"
                opacity="0"
                filter="url(#softRouteGlow)"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  dur="9s"
                  repeatCount="indefinite"
                  keyTimes={`0; ${wave.start}; ${wave.peak}; ${wave.end}; 1`}
                  values="140; 140; 25; 0; 140"
                />
                <animate
                  attributeName="opacity"
                  dur="9s"
                  repeatCount="indefinite"
                  keyTimes={`0; ${wave.start}; ${wave.peak}; ${wave.end}; 1`}
                  values="0; 0; 0.9; 0; 0"
                />
              </path>
            ))}

            {BEYOND_RIPPLES.map((ripple, idx) => (
              <g key={idx} transform={`translate(${ripple.cx}, ${ripple.cy})`}>
                <circle
                  r="10"
                  fill="none"
                  stroke={ripple.color}
                  strokeWidth={ripple.strokeWidth}
                  opacity="0"
                >
                  <animateTransform
                    attributeName="transform"
                    type="scale"
                    dur="9s"
                    repeatCount="indefinite"
                    keyTimes={`0; ${ripple.start}; ${ripple.end}; 1`}
                    values={`0.6; 0.6; ${ripple.maxScale}; 0.6`}
                  />
                  <animate
                    attributeName="opacity"
                    dur="9s"
                    repeatCount="indefinite"
                    keyTimes={`0; ${ripple.start}; ${ripple.peak}; ${ripple.end}; 1`}
                    values="0; 0; 0.72; 0; 0"
                  />
                </circle>
              </g>
            ))}
          </g>

          {/* Blinking Navigation Waypoints */}
          {WAYPOINTS.map((wp) => (
            <g key={wp.label} transform={`translate(${wp.x}, ${wp.y})`}>
              {/* Expanding sonar blink ring */}
              <circle
                r="10"
                fill="none"
                stroke={wp.final ? '#A3E635' : '#38BDF8'}
                strokeWidth="1.4"
                className="cp-waypoint-beacon"
                style={{ animationDelay: wp.delay }}
              />
              {/* Breathing glow halo */}
              <circle
                r="10"
                fill={wp.final ? 'rgba(163, 230, 53, 0.22)' : 'rgba(56, 189, 248, 0.22)'}
                className="cp-waypoint-pulse"
                style={{ animationDelay: wp.delay }}
              />
              {/* Blinking beacon core */}
              <circle
                r="4.5"
                fill={wp.final ? '#A3E635' : '#38BDF8'}
                stroke="#0B1220"
                strokeWidth="1.5"
                className="cp-waypoint-blink"
                style={{ animationDelay: wp.delay }}
              />
              <text
                x="0"
                y="24"
                textAnchor="middle"
                fill="currentColor"
                className="text-dark-200"
                fontSize="11"
                fontWeight="600"
                fontFamily="Inter, sans-serif"
              >
                {wp.label}
              </text>
              <text
                x="0"
                y="37"
                textAnchor="middle"
                fill="currentColor"
                className="text-dark-400"
                fontSize="9.5"
                fontFamily="JetBrains Mono, monospace"
              >
                WP-{wp.step}
              </text>
            </g>
          ))}

          {/* Sleek Paper Plane: glides across route, ascends slowly into space past Launch, then returns to Baseline */}
          <g>
            <animateMotion
              dur="9s"
              repeatCount="indefinite"
              rotate="auto"
              keyTimes="0; 0.07; 0.65; 0.92; 0.95; 0.98; 1"
              keyPoints="0; 0.07; 0.78; 1; 1; 0; 0"
              calcMode="spline"
              keySplines="0.25 0.1 0.25 1; 0.42 0 0.58 1; 0.16 0.65 0.35 1; 0 0 1 1; 0 0 1 1; 0 0 1 1"
            >
              <mpath href="#hero-aviation-motion-path" />
            </animateMotion>

            <animate
              attributeName="opacity"
              dur="9s"
              repeatCount="indefinite"
              keyTimes="0; 0.06; 0.79; 0.91; 0.99; 1"
              values="0; 1; 1; 0; 0; 0"
            />

            <g>
              <animateTransform
                attributeName="transform"
                type="scale"
                dur="9s"
                repeatCount="indefinite"
                keyTimes="0; 0.07; 0.68; 0.92; 1"
                values="0.88; 1; 1; 0.72; 0.88"
              />
              <path
                d="M 15 0 L -11 -9 L -6 -1 L -11 0 L -6 1 L -11 9 Z"
                fill="var(--color-dark-100)"
                stroke="var(--cp-blue)"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            </g>
          </g>
        </svg>
      </div>

      {/* Telemetry Footer */}
      <div className="relative z-10 mt-3 pt-3 border-t border-dark-700/80 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-dark-400">
          Active Route:{' '}
          <strong className="text-dark-100 font-medium">
            {activeTrackTitle || 'Assessment → Roadmap → Career Launch'}
          </strong>
        </span>
        <span className="font-mono text-[11px] text-lime-400">
          ON COURSE
        </span>
      </div>
    </div>
  );
};

export default AviationFlightIllustration;
