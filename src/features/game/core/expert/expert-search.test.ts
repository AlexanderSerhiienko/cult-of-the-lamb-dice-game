import { describe, expect, it } from "vitest";
import {
  applyMove,
  createEmptyBoard,
  determineResult,
  getAvailableColumns,
  isGameOver,
  rollDie,
} from "../rules";
import { chooseBotColumn } from "../bot";
import { BOT_DIFFICULTY, GAME_RESULT } from "../types";
import type { Board, BotDifficulty, DieValue } from "../types";
import { chooseExpertColumn } from "./expert-search";
import parityFixtures from "./expert-parity-fixtures.json";

type ParityFixture = { bot: Board; player: Board; die: DieValue; expected: number };

const fixtures = parityFixtures as ParityFixture[];

function createSeededRandom(seed: number): () => number {
  let state = seed;

  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = Math.imul(state ^ (state >>> 15), state | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

/** Plays one game with the expert moving first or second; returns its score: 1 win, 0.5 draw, 0 loss. */
function playExpertGame(opponent: BotDifficulty, expertFirst: boolean, random: () => number) {
  let expert = createEmptyBoard();
  let rival = createEmptyBoard();
  let expertToMove = expertFirst;

  for (;;) {
    const dieValue = rollDie(random);
    const mover = expertToMove ? expert : rival;
    const other = expertToMove ? rival : expert;
    const column = expertToMove
      ? chooseExpertColumn({ botBoard: mover, playerBoard: other, dieValue })
      : chooseBotColumn({
          botBoard: mover,
          playerBoard: other,
          dieValue,
          difficulty: opponent,
          random,
        });
    const { nextCurrentBoard, nextOpponentBoard } = applyMove({
      currentBoard: mover,
      opponentBoard: other,
      columnIndex: column,
      dieValue,
    });

    expert = expertToMove ? nextCurrentBoard : nextOpponentBoard;
    rival = expertToMove ? nextOpponentBoard : nextCurrentBoard;

    if (isGameOver({ player: rival, bot: expert })) {
      const result = determineResult(expert, rival);
      return result === GAME_RESULT.WIN ? 1 : result === GAME_RESULT.DRAW ? 0.5 : 0;
    }

    expertToMove = !expertToMove;
  }
}

describe("chooseExpertColumn", () => {
  it("never picks a full column", () => {
    for (const { bot, player, die } of fixtures) {
      const column = chooseExpertColumn({ botBoard: bot, playerBoard: player, dieValue: die });

      expect(getAvailableColumns(bot)).toContain(column);
    }
  });

  it("makes the same choices as the reference search the network was trained and measured with", () => {
    const mismatches = fixtures.filter(
      ({ bot, player, die, expected }) =>
        chooseExpertColumn({ botBoard: bot, playerBoard: player, dieValue: die }) !== expected,
    );

    expect(mismatches).toEqual([]);
  });

  it("is selected by the expert difficulty", () => {
    const { bot, player, die } = fixtures[0];

    expect(
      chooseBotColumn({
        botBoard: bot,
        playerBoard: player,
        dieValue: die,
        difficulty: BOT_DIFFICULTY.EXPERT,
      }),
    ).toBe(chooseExpertColumn({ botBoard: bot, playerBoard: player, dieValue: die }));
  });

  it("beats the easy bot clearly over a seeded series", () => {
    const random = createSeededRandom(42);
    const games = 60;
    let score = 0;

    for (let game = 0; game < games; game += 1) {
      score += playExpertGame(BOT_DIFFICULTY.EASY, game % 2 === 0, random);
    }

    expect(score / games).toBeGreaterThan(0.6);
  });
});
