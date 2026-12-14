import { applyMove, getAvailableColumns, isBoardFull, scoreBoard } from "../rules";
import type { Board, ColumnIndex, DieValue } from "../types";
import { evaluateColumns } from "./expert-network";

/* The same shaping the network was trained with: winning, points gained and points taken. */
const WIN_REWARD = 1;
const SCORE_REWARD = 0.02;
const OPPONENT_LOSS_REWARD = 0.02;
const DISCOUNT = 0.99;
const DIE_VALUES: DieValue[] = [1, 2, 3, 4, 5, 6];

export type ExpertColumnInput = {
  botBoard: Board;
  playerBoard: Board;
  dieValue: DieValue;
};

type Outcome = {
  reward: number;
  finished: boolean;
  moverBoard: Board;
  otherBoard: Board;
};

function playMove(mover: Board, other: Board, column: ColumnIndex, dieValue: DieValue): Outcome {
  const { nextCurrentBoard, nextOpponentBoard } = applyMove({
    currentBoard: mover,
    opponentBoard: other,
    columnIndex: column,
    dieValue,
  });
  const moverScore = scoreBoard(nextCurrentBoard);
  const otherScore = scoreBoard(nextOpponentBoard);
  const finished = isBoardFull(nextCurrentBoard);
  const gained = moverScore - scoreBoard(mover);
  const taken = scoreBoard(other) - otherScore;
  const result = Math.sign(moverScore - otherScore);

  return {
    reward:
      gained * SCORE_REWARD + taken * OPPONENT_LOSS_REWARD + (finished ? result * WIN_REWARD : 0),
    finished,
    moverBoard: nextCurrentBoard,
    otherBoard: nextOpponentBoard,
  };
}

/** What the network expects for the side to move, averaged over the die it is about to roll. */
function positionValue(mover: Board, other: Board): number {
  const columns = getAvailableColumns(mover);
  let total = 0;

  for (const dieValue of DIE_VALUES) {
    const values = evaluateColumns(mover, other, dieValue);
    total += Math.max(...columns.map((column) => values[column]));
  }

  return total / DIE_VALUES.length;
}

/** Value of the opponent's best reply to a given die, for the opponent. */
function bestReplyValue(opponent: Board, bot: Board, dieValue: DieValue): number {
  let best = Number.NEGATIVE_INFINITY;

  for (const column of getAvailableColumns(opponent)) {
    const reply = playMove(opponent, bot, column, dieValue);
    const value = reply.finished
      ? reply.reward
      : reply.reward - DISCOUNT * positionValue(reply.otherBoard, reply.moverBoard);
    best = Math.max(best, value);
  }

  return best;
}

function columnValue(input: ExpertColumnInput, column: ColumnIndex): number {
  const move = playMove(input.botBoard, input.playerBoard, column, input.dieValue);

  if (move.finished) {
    return move.reward;
  }

  let total = 0;
  for (const dieValue of DIE_VALUES) {
    total += bestReplyValue(move.otherBoard, move.moverBoard, dieValue);
  }

  return move.reward - DISCOUNT * (total / DIE_VALUES.length);
}

/** The bot plays the column whose expected outcome is best after the player's reply to any die. */
export function chooseExpertColumn(input: ExpertColumnInput): ColumnIndex {
  const columns = getAvailableColumns(input.botBoard);
  let bestColumn = columns[0];
  let bestValue = Number.NEGATIVE_INFINITY;

  for (const column of columns) {
    const value = columnValue(input, column);

    if (value > bestValue) {
      bestValue = value;
      bestColumn = column;
    }
  }

  return bestColumn;
}
