// Small white marks for the agent card avatars (16×16).

const svgProps = {
  width: 16,
  height: 16,
  viewBox: "0 0 16 16",
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** Curved wave / ribbon. */
export function WaveIcon() {
  return (
    <svg {...svgProps} strokeWidth={1.6}>
      <path d="M2 10c2-4 4-4 6 0s4 4 6 0" />
      <path d="M2 6.5c2-3 4-3 6 0" opacity={0.7} />
    </svg>
  );
}

/** Multi-ray sparkle. */
export function SparkleIcon() {
  return (
    <svg {...svgProps} strokeWidth={1.6}>
      <path d="M8 1.5v13M1.5 8h13M3.4 3.4l9.2 9.2M12.6 3.4l-9.2 9.2" />
    </svg>
  );
}

/** Lowercase "d" with a droplet-like bowl. */
export function DropletDIcon() {
  return (
    <svg {...svgProps} strokeWidth={1.7}>
      <circle cx="7" cy="10" r="3.5" />
      <path d="M10.5 10V2.5" />
    </svg>
  );
}

/** Rounded-square robot face. */
export function RobotIcon() {
  return (
    <svg {...svgProps} strokeWidth={1.5}>
      <rect x="2.5" y="4" width="11" height="9" rx="2.5" />
      <path d="M8 4V2" />
      <circle cx="6" cy="8.5" r="0.75" fill="currentColor" stroke="none" />
      <circle cx="10" cy="8.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}
