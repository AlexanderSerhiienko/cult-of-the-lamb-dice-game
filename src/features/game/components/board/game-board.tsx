import type { Board, ColumnIndex, DieValue } from "@/features/game/core/types";
import { BoardColumn, type ColumnCue } from "@/features/game/components/board/board-column";
import { useBoardSlotAnimations } from "@/features/game/hooks/use-board-slot-animations";
import { cx } from "@/lib/cx";

/** Where the board sits on a phone: the opponent's on top, yours at the bottom. */
export type BoardSide = "top" | "bottom";

export type BoardPlacement = {
  /** Columns the rolled die may go into. */
  selectableColumns: ColumnIndex[];
  rolledDie: DieValue;
  /** Hovered or focused column, with the points it would add. */
  /** `gain` is null when the "Score preview" setting is off: the ghost die shows without +N. */
  preview: { column: ColumnIndex; gain: number | null } | null;
  onSelect: (columnIndex: ColumnIndex) => void;
  onPreview: (columnIndex: ColumnIndex | null) => void;
};

type GameBoardProps = {
  title: string;
  board: Board;
  side: BoardSide;
  /** Set on the board that receives the rolled die this turn. */
  placement: BoardPlacement | null;
  /** Set on the other board while a placement is previewed: dice that would be destroyed. */
  doom: { column: ColumnIndex; value: DieValue; loss: number } | null;
  /** Column being weighed by a thinking opponent; drawn as a soft red sweep. */
  scanColumn?: ColumnIndex | null;
  className?: string;
};

const COLUMN_INDEXES = [0, 1, 2] as const;
const COLUMN_CAPACITY = 3;

function noop() {}

export function GameBoard({
  title,
  board,
  side,
  placement,
  doom,
  scanColumn = null,
  className,
}: GameBoardProps) {
  const animations = useBoardSlotAnimations(board);

  return (
    <div
      role="group"
      aria-label={title}
      className={cx("grid grid-cols-[repeat(3,auto)] justify-center gap-(--col-gap)", className)}
    >
      {COLUMN_INDEXES.map((columnIndex) => {
        const dice = board[columnIndex];
        const isTarget = placement?.preview?.column === columnIndex;
        const cue: ColumnCue = !placement
          ? "none"
          : dice.length >= COLUMN_CAPACITY
            ? "full"
            : isTarget
              ? "target"
              : "none";

        return (
          <BoardColumn
            key={columnIndex}
            columnIndex={columnIndex}
            boardTitle={title}
            dice={dice}
            side={side}
            cue={cue}
            canSelect={placement?.selectableColumns.includes(columnIndex) ?? false}
            ghost={
              isTarget && placement?.preview
                ? { value: placement.rolledDie, gain: placement.preview.gain }
                : null
            }
            doom={doom?.column === columnIndex ? { value: doom.value, loss: doom.loss } : null}
            isScanned={scanColumn === columnIndex}
            animations={animations}
            onSelect={placement?.onSelect ?? noop}
            onPreview={placement?.onPreview ?? noop}
          />
        );
      })}
    </div>
  );
}
