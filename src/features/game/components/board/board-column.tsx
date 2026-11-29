import type { Column, ColumnIndex, DieValue } from "@/features/game/core/types";
import { scoreColumn } from "@/features/game/core/rules";
import { BoardSlot } from "@/features/game/components/board/board-slot";
import { ColumnScore } from "@/features/game/components/board/column-score";
import type { BoardSide } from "@/features/game/components/board/game-board";
import type { SlotAnimations } from "@/features/game/hooks/use-board-slot-animations";
import { cx } from "@/lib/cx";

/** none; target = where the rolled die would land; full = no room on the board that is placing. */
export type ColumnCue = "none" | "target" | "full";

type BoardColumnProps = {
  columnIndex: ColumnIndex;
  boardTitle: string;
  dice: Column;
  side: BoardSide;
  cue: ColumnCue;
  canSelect: boolean;
  /** Target column: the rolled die and the points it adds. */
  ghost: { value: DieValue; gain: number | null } | null;
  /** Opponent's mirrored column under threat: dice of this value burn, losing this many points. */
  doom: { value: DieValue; loss: number } | null;
  /** A thinking opponent is looking at this column. */
  isScanned?: boolean;
  animations: SlotAnimations;
  onSelect: (columnIndex: ColumnIndex) => void;
  onPreview: (columnIndex: ColumnIndex | null) => void;
};

const SLOT_INDEXES = [0, 1, 2] as const;

const CUE_CLASS: Record<ColumnCue, string> = {
  none: "border-line-calm md:border-bone",
  target: "border-red md:inset-ring-1 md:inset-ring-red md:hatch-shadow-red",
  full: "border-line-dim hatch-cover md:hatch-shadow-faded",
};

/* The top board on phones and tablets fills toward the middle of the screen. */
const DIRECTION_CLASS: Record<BoardSide, string> = {
  top: "flex-col-reverse lg:flex-col",
  bottom: "flex-col",
};

export function BoardColumn({
  columnIndex,
  boardTitle,
  dice,
  side,
  cue,
  canSelect,
  ghost,
  doom,
  isScanned = false,
  animations,
  onSelect,
  onPreview,
}: BoardColumnProps) {
  const valueCounts = dice.reduce<Map<DieValue, number>>(
    (counts, value) => counts.set(value, (counts.get(value) ?? 0) + 1),
    new Map(),
  );

  return (
    <button
      type="button"
      disabled={!canSelect}
      aria-label={`${boardTitle} column ${columnIndex + 1}`}
      onClick={() => onSelect(columnIndex)}
      onPointerEnter={(event) => {
        if (canSelect && event.pointerType === "mouse") {
          onPreview(columnIndex);
        }
      }}
      onPointerLeave={() => onPreview(null)}
      onFocus={(event) => {
        // Keyboard focus previews; a tap that focuses the column does not.
        if (canSelect && event.currentTarget.matches(":focus-visible")) {
          onPreview(columnIndex);
        }
      }}
      onBlur={() => onPreview(null)}
      className={cx(
        "relative flex items-center gap-2 border-[1.5px] bg-plate-calm p-(--col-pad) transition-colors md:border-2 md:bg-linear-to-b md:from-column-top md:to-plate-calm md:hatch-shadow lg:pb-3.5",
        DIRECTION_CLASS[side],
        CUE_CLASS[cue],
        canSelect ? "cursor-pointer md:hover:from-plate-raised" : "cursor-default",
      )}
    >
      <span className={cx("flex gap-(--slot-gap)", DIRECTION_CLASS[side])}>
        {SLOT_INDEXES.map((slotIndex) => {
          const value = dice[slotIndex];
          const slotKey = `${columnIndex}-${slotIndex}`;
          const isBurning = value !== undefined && doom?.value === value;
          const isMatched = value !== undefined && (valueCounts.get(value) ?? 0) > 1;

          return (
            <BoardSlot
              key={slotIndex}
              slotKey={slotKey}
              value={value}
              tone={isBurning ? "burned" : isMatched ? "matched" : "plain"}
              dimmed={cue === "full"}
              ghostValue={ghost && slotIndex === dice.length ? ghost.value : null}
              isImpact={Boolean(animations.impactSlots[slotKey])}
              removedValue={
                animations.removedSlots[slotKey] ? animations.removedValues[slotKey] : undefined
              }
              onImpactEnd={animations.clearImpactSlot}
              onRemovedEnd={animations.clearRemovedSlot}
            />
          );
        })}
      </span>
      <ColumnScore
        score={scoreColumn(dice)}
        tone={cue === "target" ? "target" : cue === "full" ? "muted" : "normal"}
        gain={ghost?.gain}
        loss={doom?.loss}
      />
      {isScanned ? (
        <span
          aria-hidden
          className="animate-column-scan pointer-events-none absolute inset-0 bg-linear-to-b from-red/0 via-red/20 to-red/0"
        />
      ) : null}
      {cue === "target" ? (
        <span className="absolute -bottom-[15px] left-1/2 z-[3] hidden h-6 -translate-x-1/2 items-center border-2 border-red bg-soot px-2.5 text-[11px] leading-none tracking-[0.13em] whitespace-nowrap text-red-text uppercase pointer-fine:flex">
          Place here
        </span>
      ) : null}
    </button>
  );
}
