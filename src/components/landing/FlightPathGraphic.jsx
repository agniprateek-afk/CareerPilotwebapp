const FLIGHT_CURVE = 'M 84 176 C 190 74, 330 226, 554 78';

const PinMarker = ({ x, y, label, highlight = false }) => (
  <g transform={`translate(${x}, ${y})`}>
    <path
      d="M 0 -30 C -10 -30, -18 -22, -18 -12 C -18 -2, 0 12, 0 12 C 0 12, 18 -2, 18 -12 C 18 -22, 10 -30, 0 -30 Z"
      fill={highlight ? '#a3e635' : '#38bdf8'}
      className={highlight ? 'cp-arrival-pin' : ''}
    />
    <circle cx="0" cy="-12" r="5.5" fill="#0b1220" />
    <text
      x="0"
      y="34"
      textAnchor="middle"
      fill={highlight ? '#bef264' : '#cbd5e1'}
      fontSize="11"
      fontWeight="600"
      letterSpacing="1.6"
      fontFamily="Inter, sans-serif"
    >
      {label}
    </text>
  </g>
);

const FlightPathGraphic = ({
  runId = 1,
  title = 'FLIGHT PATH',
  subtitle = 'FROM POINT A TO POINT B',
  departureLabel = 'DEPARTURE',
  arrivalLabel = 'ARRIVAL',
  compact = false,
}) => {
  const maskId = `flight-reveal-${runId}`;
  const curveId = `flight-curve-${runId}`;
  const gradId = `flight-grad-${runId}`;

  return (
    <div className="relative w-full select-none">
      <div className={compact ? 'mb-1' : 'mb-2'}>
        <h2
          className={`font-display font-extrabold tracking-tight text-slate-100 ${
            compact ? 'text-lg sm:text-xl' : 'text-2xl sm:text-3xl'
          }`}
        >
          {title}
        </h2>
        <p
          className={`font-mono font-semibold tracking-wider text-primary-400 ${
            compact ? 'text-xs' : 'text-sm'
          }`}
        >
          {subtitle}
        </p>
      </div>

      <svg
        key={runId}
        viewBox="0 0 640 230"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="Animated airplane flying along a curved flight path from departure to arrival"
      >
        <defs>
          <path id={curveId} d={FLIGHT_CURVE} />
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#a3e635" />
          </linearGradient>
          <mask id={maskId}>
            <path
              d={FLIGHT_CURVE}
              fill="none"
              stroke="#ffffff"
              strokeWidth="12"
              strokeLinecap="round"
              className="cp-flight-mask"
            />
          </mask>
        </defs>

        {/* Faint base dashed track */}
        <path
          d={FLIGHT_CURVE}
          fill="none"
          stroke="rgba(56,189,248,0.18)"
          strokeWidth="3.5"
          strokeDasharray="10 10"
          strokeLinecap="round"
        />

        {/* Midpoint navigation waypoint */}
        <circle cx="316" cy="148" r="4" fill="#38bdf8" opacity="0.65" />

        {/* Progressively revealed Aviation Blue -> Lime dashed flight trail */}
        <path
          d={FLIGHT_CURVE}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="4.5"
          strokeDasharray="12 10"
          strokeLinecap="round"
          mask={`url(#${maskId})`}
        />

        {/* Departure & Arrival Pins */}
        <PinMarker x={84} y={176} label={departureLabel} />
        <PinMarker x={554} y={78} label={arrivalLabel} highlight />

        {/* Airplane moving smoothly along the exact curved path */}
        <g>
          <animateMotion
            dur="0.95s"
            begin="0.05s"
            repeatCount="1"
            fill="freeze"
            rotate="auto"
            keyPoints="0;1"
            keyTimes="0;1"
            calcMode="spline"
            keySplines="0.22 1 0.36 1"
          >
            <mpath href={`#${curveId}`} />
          </animateMotion>

          <path
            d="M 18 0 C 18 -2.3, 12.5 -3.6, 4.5 -3.6 L -3.5 -17 L -8 -17 L -3 -3.6 L -12 -3.6 L -15 -8.5 L -18.5 -8.5 L -15.5 0 L -18.5 8.5 L -15 8.5 L -12 3.6 L -3 3.6 L -8 17 L -3.5 17 L 4.5 3.6 C 12.5 3.6, 18 2.3, 18 0 Z"
            fill="#f1f5f9"
            stroke="#a3e635"
            strokeWidth="1"
          />
        </g>
      </svg>
    </div>
  );
};

export default FlightPathGraphic;
