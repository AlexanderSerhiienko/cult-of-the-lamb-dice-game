import type { DieValue } from "@/features/game/core/types";
import { cx } from "@/lib/cx";

export type DieTone = "plain" | "matched" | "ghost" | "burned";
export type DieSize = "slot" | "tray" | "choice" | "art" | "mini";

type DieProps = {
  value: DieValue;
  /**
   * plain; matched = part of a multiplying pair (red pips); ghost = where the rolled die would land;
   * burned = about to be (or being) destroyed by the opponent's die.
   */
  tone?: DieTone;
  size?: DieSize;
  dimmed?: boolean;
  className?: string;
  onAnimationEnd?: () => void;
};

/* Cells of the 3x3 pip grid (row by row) that hold a pip for each face. */
const PIP_CELLS: Record<DieValue, ReadonlySet<number>> = {
  1: new Set([4]),
  2: new Set([0, 8]),
  3: new Set([0, 4, 8]),
  4: new Set([0, 2, 6, 8]),
  5: new Set([0, 2, 4, 6, 8]),
  6: new Set([0, 2, 3, 5, 6, 8]),
};

const CELLS = [0, 1, 2, 3, 4, 5, 6, 7, 8] as const;

const SIZE_CLASS: Record<DieSize, string> = {
  /* Fills its board slot. */
  slot: "size-[88%] rounded-lg border-2 p-[13%] md:size-[84%] md:rounded-[10px] md:border-[3px]",
  tray: "size-[46px] rounded-lg border-2 p-[13%] md:size-24 md:rounded-[10px] md:border-[3px]",
  /* Bot difficulty options and status pictures (invite link). */
  choice: "size-[50px] rounded-lg border-2 p-[13%] md:size-[58px] md:border-[3px]",
  /* Pictures on the result dialog and pages. */
  art: "size-11 rounded-lg border-2 p-1.5",
  mini: "size-[34px] rounded-md border-[1.5px] p-[5px]",
};

const TONE_CLASS: Record<DieTone, string> = {
  plain: "border-die-edge bg-die md:shadow-die",
  matched: "border-die-edge bg-die md:shadow-die-matched",
  ghost: "border-dashed border-red-text bg-transparent",
  burned: "-rotate-9 border-red bg-burn burn-hatch",
};

const PIP_CLASS: Record<DieTone, string> = {
  plain: "bg-pip",
  matched: "bg-red-deep",
  ghost: "bg-red-text/80",
  burned: "bg-bone/55",
};

export function Die({
  value,
  tone = "plain",
  size = "slot",
  dimmed = false,
  className,
  onAnimationEnd,
}: DieProps) {
  const pips = PIP_CELLS[value];

  return (
    <span
      role="img"
      aria-label={`Die showing ${value}`}
      onAnimationEnd={
        onAnimationEnd
          ? (event) => {
              if (event.target === event.currentTarget) {
                onAnimationEnd();
              }
            }
          : undefined
      }
      className={cx(
        "relative grid shrink-0 grid-cols-3 grid-rows-3",
        SIZE_CLASS[size],
        TONE_CLASS[tone],
        dimmed && "opacity-50",
        className,
      )}
    >
      {CELLS.map((cell) => (
        <i
          key={cell}
          className={cx(
            "block size-[74%] place-self-center rounded-[46%_54%_50%_50%/52%_48%_52%_48%]",
            pips.has(cell) && PIP_CLASS[tone],
          )}
        />
      ))}
      {tone === "burned" ? (
        <>
          <i className="absolute inset-x-[-14%] top-1/2 h-1.5 -translate-y-1/2 rotate-45 bg-red md:h-2" />
          <i className="absolute inset-x-[-14%] top-1/2 h-1.5 -translate-y-1/2 -rotate-45 bg-red md:h-2" />
        </>
      ) : null}
    </span>
  );
}

/* Same footprint as the die of that size. */
const EMPTY_SIZE_CLASS = {
  tray: "size-[46px] rounded-lg md:size-24 md:rounded-[10px]",
  choice: "size-[50px] rounded-lg md:size-[58px]",
} as const;

/** A dashed outline where a die will be: nothing rolled, or nothing played yet. */
export function EmptyDie({
  size,
  className,
}: {
  size: keyof typeof EMPTY_SIZE_CLASS;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cx("border-2 border-dashed border-line", EMPTY_SIZE_CLASS[size], className)}
    />
  );
}
