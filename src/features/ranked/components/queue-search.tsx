import { DieInSun } from "@/features/game/components/die-in-sun";
import { formatClock } from "@/hooks/use-elapsed-seconds";

/** The spinning sun and how long the search has been running. */
export function QueueSearch({ elapsedSeconds }: { elapsedSeconds: number }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3.5 text-center">
      <DieInSun value={5} spinning size="lg" />
      <p role="status" className="text-[17px] text-bone-2 italic md:text-[19px]">
        Searching for a nearby opponent...
      </p>
      {/* Visual only: a clock read out every second would drown the status line. */}
      <b aria-hidden className="font-disp text-5xl leading-none font-normal tabular-nums">
        {formatClock(elapsedSeconds)}
      </b>
    </div>
  );
}
