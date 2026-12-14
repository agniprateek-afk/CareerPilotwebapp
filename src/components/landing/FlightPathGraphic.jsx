const FLIGHT_CURVE = 'M 84 176 C 190 74, 330 226, 554 78';

const PinMarker = ({ x, y, label, highlight = false }) => (
  <g transform={`translate(${x}, ${y})`}>
    <path
      d="M 0 -30 C -10 -30, -18 -22, -18 -12 C -18 -2, 0 12, 0 12 C 0 12, 18 -2, 18 -12 C 18 -22, 10 -30, 0 -30 Z"
      fill={highlight ? '#a3e635' : '#ffffff'}
      className={highlight ? 'cp-arrival-pin' : ''}
    />
    <circle cx="0" cy="-12" r="6" fill="#09090b" />
    <text
      x="0"
      y="34"
      textAnchor="middle"
      fill={highlight ? '#bef264' : '#d4d4d8'}
      fontSize="11"
      fontWeight="600"
      letterSpacing="1.6"
      fontFamily="Plus Jakarta Sans, sans-serif"
    >
      {label}
    </text>
  </g>
);

const FlightPathGraphic = ({
  runId = 1,
  title = 'FLIGHT PATH',
  subtitle = 'FROM A TO B',
  departureLabel = 'DEPARTURE',
  arrivalLabel = 'ARRIVAL',
  compact = false,
}) => {
  const maskId = `flight-reveal-${runId}`;
  const curveId = `flight-curve-${runId}`;

  return (
    <div className="relative w-full select-none">
      <div className={compact ? 'mb-1' : 'mb-2'}>
        <h2
          className={`font-display font-extrabold tracking-tight text-white ${
            compact ? 'text-lg sm:text-xl' : 'text-2xl sm:text-3xl'
          }`}
        >
          {title}
        </h2>
        <p
          className={`font-mono font-semibold tracking-wider text-amber-400 ${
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
        aria-label="Animated airplane flying fast along a curved flight path from departure to arrival"
      >
        <defs>
          <path id={curveId} d={FLIGHT_CURVE} />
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
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="4"
          strokeDasharray="10 10"
          strokeLinecap="round"
        />

        {/* Fast progressively revealed orange dashed flight trail */}
        <path
          d={FLIGHT_CURVE}
          fill="none"
          stroke="#fb923c"
          strokeWidth="4.5"
          strokeDasharray="12 10"
          strokeLinecap="round"
          mask={`url(#${maskId})`}
        />

        {/* Departure & Arrival Pins */}
        <PinMarker x={84} y={176} label={departureLabel} />
        <PinMarker x={554} y={78} label={arrivalLabel} highlight />

        {/* Fast Plane moving along the exact curved path */}
        <g>
          <animateMotion
            dur="0.9s"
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
            d="M 16 0 C 16 -2.2, 11 -3.4, 4 -3.4 L -3 -16 L -7 -16 L -2.5 -3.4 L -11 -3.4 L -14 -8 L -17 -8 L -14.5 0 L -17 8 L -14 8 L -11 3.4 L -2.5 3.4 L -7 16 L -3 16 L 4 3.4 C 11 3.4, 16 2.2, 16 0 Z"
            fill="#ffffff"
            stroke="#a3e635"
            strokeWidth="0.9"
          />
        </g>
      </svg>
    </div>
  );
};

export default FlightPathGraphic;
