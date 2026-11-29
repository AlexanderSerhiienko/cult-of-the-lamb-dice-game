import { describe, expect, it } from "vitest";
import { previewPlacement } from "@/features/game/core/preview";

describe("previewPlacement", () => {
  it("counts the gain of a plain die", () => {
    expect(previewPlacement([2], [], 5)).toEqual({ gain: 5, loss: 0 });
  });

  it("counts the multiplied gain of a matching die", () => {
    // [4, 4] scores 16; [4, 4, 4] scores 36.
    expect(previewPlacement([4, 4], [], 4)).toEqual({ gain: 20, loss: 0 });
  });

  it("counts what the opponent loses to destroyed dice", () => {
    // Opponent [3, 5] scores 8; without the 5 it scores 3.
    expect(previewPlacement([2], [3, 5], 5)).toEqual({ gain: 5, loss: 5 });
  });

  it("counts every destroyed copy", () => {
    // Opponent [6, 6] scores 24 and loses everything.
    expect(previewPlacement([], [6, 6], 6)).toEqual({ gain: 6, loss: 24 });
  });
});
