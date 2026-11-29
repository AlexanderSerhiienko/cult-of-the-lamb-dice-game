type TurnTimerRingProps = {
  secondsLeft: number;
  totalSeconds: number;
};

const RADIUS = 46;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/** Ranked turn clock: a red arc that shrinks around the rolled die. */
export function TurnTimerRing({ secondsLeft, totalSeconds }: TurnTimerRingProps) {
  const fraction = totalSeconds > 0 ? Math.min(1, Math.max(0, secondsLeft / totalSeconds)) : 0;

  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden
      focusable="false"
      className="absolute top-1/2 left-1/2 size-[74px] -translate-1/2 lg:size-[158px]"
    >
      <circle cx="50" cy="50" r={RADIUS} fill="none" strokeWidth={4} className="stroke-bone/20" />
      <circle
        cx="50"
        cy="50"
        r={RADIUS}
        fill="none"
        strokeWidth={5}
        strokeDasharray={`${(fraction * CIRCUMFERENCE).toFixed(1)} ${CIRCUMFERENCE.toFixed(1)}`}
        transform="rotate(-90 50 50)"
        className="stroke-red transition-[stroke-dasharray] duration-1000 ease-linear"
      />
    </svg>
  );
}
