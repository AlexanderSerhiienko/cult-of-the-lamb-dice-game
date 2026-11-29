import { scoreColumn } from "@/features/game/core/rules";
import type { Column, DieValue } from "@/features/game/core/types";

export type PlacementPreview = {
  /** Points the column gains when the die lands in it. */
  gain: number;
  /** Points the mirrored opponent column loses to destroyed dice. */
  loss: number;
};

/** What placing `value` into `column` would do, given the opponent's mirrored column. */
export function previewPlacement(
  column: Column,
  opponentColumn: Column,
  value: DieValue,
): PlacementPreview {
  const gain = scoreColumn([...column, value]) - scoreColumn(column);
  const loss =
    scoreColumn(opponentColumn) - scoreColumn(opponentColumn.filter((die) => die !== value));

  return { gain, loss };
}
