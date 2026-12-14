// Headless arena: pits bots against each other using the game's own rules and bots.
import {
  applyMove,
  isGameOver,
  rollDie,
  scoreBoard,
  createEmptyBoard,
} from "@/features/game/core/rules";
import { chooseBotColumn } from "@/features/game/core/bot";
import type { Board, ColumnIndex, DieValue } from "@/features/game/core/types";

export type Agent = (me: Board, opp: Board, die: DieValue, rnd: () => number) => ColumnIndex;
export const repoBot =
  (difficulty: "easy" | "medium" | "hard"): Agent =>
  (me, opp, die, rnd) =>
    chooseBotColumn({ botBoard: me, playerBoard: opp, dieValue: die, difficulty, random: rnd });

export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// returns +1 if A wins, 0 draw, -1 if B wins (A moves first iff aFirst)
export function playGame(A: Agent, B: Agent, aFirst: boolean, rnd: () => number): number {
  let boardA = createEmptyBoard(),
    boardB = createEmptyBoard();
  let aTurn = aFirst;
  for (;;) {
    const die = rollDie(rnd);
    if (aTurn) {
      const c = A(boardA, boardB, die, rnd);
      const r = applyMove({
        currentBoard: boardA,
        opponentBoard: boardB,
        columnIndex: c,
        dieValue: die,
      });
      boardA = r.nextCurrentBoard;
      boardB = r.nextOpponentBoard;
    } else {
      const c = B(boardB, boardA, die, rnd);
      const r = applyMove({
        currentBoard: boardB,
        opponentBoard: boardA,
        columnIndex: c,
        dieValue: die,
      });
      boardB = r.nextCurrentBoard;
      boardA = r.nextOpponentBoard;
    }
    if (isGameOver({ player: boardA, bot: boardB })) break;
    aTurn = !aTurn;
  }
  const a = scoreBoard(boardA),
    b = scoreBoard(boardB);
  return a > b ? 1 : a < b ? -1 : 0;
}

export function match(A: Agent, B: Agent, games: number, seed = 1) {
  const rnd = mulberry32(seed);
  let w = 0,
    d = 0,
    l = 0,
    firstW = 0,
    firstN = 0,
    secondW = 0,
    secondN = 0;
  for (let g = 0; g < games; g++) {
    const aFirst = g % 2 === 0;
    const r = playGame(A, B, aFirst, rnd);
    if (r > 0) w++;
    else if (r === 0) d++;
    else l++;
    if (aFirst) {
      firstN++;
      if (r > 0) firstW++;
    } else {
      secondN++;
      if (r > 0) secondW++;
    }
  }
  const score = (w + d / 2) / games;
  const se = Math.sqrt(Math.max(score * (1 - score), 1e-9) / games);
  return {
    games,
    w,
    d,
    l,
    score,
    se,
    aWinWhenFirst: firstW / firstN,
    aWinWhenSecond: secondW / secondN,
  };
}
