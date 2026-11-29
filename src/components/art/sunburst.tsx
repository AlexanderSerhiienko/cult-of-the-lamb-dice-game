import { cx } from "@/lib/cx";

type SunburstProps = {
  /** Faded rays: nothing is rolled right now. */
  faded?: boolean;
  /** Slow rotation while searching or joining (stops under reduced motion). */
  spinning?: boolean;
  /** A barely visible turn, so the idle sun is not frozen (stops under reduced motion). */
  drifting?: boolean;
  className?: string;
};

const RAY_COUNT = 40;
const CENTER = 130;
const INNER_RADIUS = 88;
const LONG_RADIUS = 126;
const SHORT_RADIUS = 108;

const RAYS = Array.from({ length: RAY_COUNT }, (_, index) => {
  const angle = (index / RAY_COUNT) * Math.PI * 2;
  const outer = index % 2 === 0 ? LONG_RADIUS : SHORT_RADIUS;
  const point = (radius: number) =>
    `${(CENTER + Math.cos(angle) * radius).toFixed(1)} ${(CENTER + Math.sin(angle) * radius).toFixed(1)}`;
  return `M${point(INNER_RADIUS)}L${point(outer)}`;
});

/** Alternating long and short rays around a die (viewBox 260x260, rays start at 88). */
export function Sunburst({
  faded = false,
  spinning = false,
  drifting = false,
  className,
}: SunburstProps) {
  return (
    <svg
      viewBox="0 0 260 260"
      aria-hidden
      focusable="false"
      className={cx(
        "absolute inset-0 size-full",
        faded && "opacity-30",
        spinning && "animate-spin-slow motion-reduce:animate-none",
        drifting && !spinning && "animate-spin-drift motion-reduce:animate-none",
        className,
      )}
    >
      <g strokeWidth={2.6} strokeLinecap="round" className="stroke-bone">
        {RAYS.map((ray) => (
          <path key={ray} d={ray} />
        ))}
      </g>
    </svg>
  );
}
