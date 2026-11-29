import { describe, expect, it } from "vitest";
import { getResultCopy } from "@/features/game/result-copy";

describe("getResultCopy", () => {
  it("describes a win against the bot", () => {
    expect(
      getResultCopy({ result: "win", myScore: 66, opponentScore: 35, opponentName: "the bot" }),
    ).toEqual({
      outcome: "win",
      title: "Victory",
      summary: "You outscored the bot by 31.",
    });
  });

  it("describes a loss with the opponent first", () => {
    expect(
      getResultCopy({ result: "loss", myScore: 35, opponentScore: 66, opponentName: "the bot" }),
    ).toEqual({
      outcome: "loss",
      title: "Defeat",
      summary: "The bot outscored you by 31.",
    });
  });

  it("describes a draw", () => {
    expect(
      getResultCopy({ result: "draw", myScore: 66, opponentScore: 66, opponentName: "Thornwick" }),
    ).toEqual({
      outcome: "draw",
      title: "Draw",
      summary: "Both boards scored 66.",
    });
  });

  it("names both players in a local game", () => {
    expect(
      getResultCopy({
        result: "loss",
        myScore: 20,
        opponentScore: 41,
        opponentName: "Player 2",
        local: { myName: "Player 1" },
      }),
    ).toEqual({
      outcome: "win",
      title: "Player 2 wins",
      summary: "Player 2 outscored Player 1 by 21.",
    });
  });
});
