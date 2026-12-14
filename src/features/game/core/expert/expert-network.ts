import type { Board, DieValue } from "../types";
import expertWeights from "./expert-weights.json";

type ExpertWeights = {
  hidden: number;
  w1: number[];
  b1: number[];
  w2: number[];
  b2: number[];
  w3: number[];
  b3: number[];
};

const DIE_FACES = 6;
const COLUMNS = 3;
/** Per-column dice counts (0..3) for the bot's board and the player's board, then the die as one-hot. */
const BOARD_FEATURES = COLUMNS * DIE_FACES;
const INPUT_SIZE = BOARD_FEATURES * 2 + DIE_FACES;
const MAX_DICE_PER_COLUMN = 3;

const weights: ExpertWeights = expertWeights;

const w1 = Float32Array.from(weights.w1);
const b1 = Float32Array.from(weights.b1);
const w2 = Float32Array.from(weights.w2);
const b2 = Float32Array.from(weights.b2);
const w3 = Float32Array.from(weights.w3);
const b3 = Float32Array.from(weights.b3);

const input = new Float32Array(INPUT_SIZE);
const firstHidden = new Float32Array(weights.hidden);
const secondHidden = new Float32Array(weights.hidden);
const outputs = new Float32Array(COLUMNS);

function encodeBoard(board: Board, offset: number): void {
  for (let column = 0; column < COLUMNS; column += 1) {
    for (const value of board[column]) {
      input[offset + column * DIE_FACES + value - 1] += 1 / MAX_DICE_PER_COLUMN;
    }
  }
}

function encodePosition(mover: Board, other: Board, dieValue: DieValue): void {
  input.fill(0);
  encodeBoard(mover, 0);
  encodeBoard(other, BOARD_FEATURES);
  input[BOARD_FEATURES * 2 + dieValue - 1] = 1;
}

function applyLayer(
  source: Float32Array,
  matrix: Float32Array,
  bias: Float32Array,
  target: Float32Array,
  activate: boolean,
): void {
  const width = source.length;

  for (let row = 0; row < target.length; row += 1) {
    let sum = bias[row];
    const offset = row * width;

    for (let column = 0; column < width; column += 1) {
      sum += matrix[offset + column] * source[column];
    }

    target[row] = activate && sum < 0 ? 0 : sum;
  }
}

/**
 * Expected return of putting the die into each column, from the mover's point of view.
 * The returned array is a shared buffer: read it before the next call.
 */
export function evaluateColumns(mover: Board, other: Board, dieValue: DieValue): Float32Array {
  encodePosition(mover, other, dieValue);
  applyLayer(input, w1, b1, firstHidden, true);
  applyLayer(firstHidden, w2, b2, secondHidden, true);
  applyLayer(secondHidden, w3, b3, outputs, false);
  return outputs;
}
