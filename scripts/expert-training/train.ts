// Self-play Q-learning (negamax targets) for Knucklebones.
// Rewards: winning the game, points gained, points the opponent loses (see move() in search.ts).
import { writeFileSync } from "node:fs";
import type { ColumnIndex } from "@/features/game/core/types";
import { match, mulberry32, repoBot, type Agent } from "./arena";
import { outPath } from "./paths";
import { avail, counts, encode, GAMMA, MLP, move, NIN } from "./search";

const HIDDEN = Number(process.env.H ?? 96);
const TOTAL_STEPS = Number(process.env.STEPS ?? 600000);
const LEARNING_RATE = Number(process.env.LR ?? 0.001);
const BATCH = 128;
const TRAIN_EVERY = 8;
const TARGET_EVERY = 2000;
const EVAL_EVERY = 50000;
const BUFFER = 200000;
const GAMES_IN_PARALLEL = 32;
const TARGET_CLIP = 3;

const rnd = mulberry32(12345);
const rollDie = () => 1 + Math.floor(rnd() * 6);
const availableMask = (board: Int8Array) =>
  [0, 1, 2].reduce((mask, column) => (avail(board, column) ? mask | (1 << column) : mask), 0);

function bestAvailable(values: Float32Array, mask: number): number {
  let best = -1;
  for (let column = 0; column < 3; column++) {
    if (mask & (1 << column) && (best < 0 || values[column]! > values[best]!)) best = column;
  }
  return best;
}

const net = new MLP(HIDDEN, rnd);
net.lr = LEARNING_RATE;
const targetNet = new MLP(HIDDEN);
targetNet.copyFrom(net);

const netAgent = (network: MLP): Agent => {
  const input = new Float32Array(NIN);
  return (meBoard, oppBoard, die) => {
    const me = counts(meBoard);
    encode(me, counts(oppBoard), die, input);
    return bestAvailable(network.forward(input), availableMask(me)) as ColumnIndex;
  };
};

// Replay buffer of (state, action, reward, done, next state, next state's available columns).
const states = new Float32Array(BUFFER * NIN);
const nextStates = new Float32Array(BUFFER * NIN);
const actions = new Uint8Array(BUFFER);
const rewards = new Float32Array(BUFFER);
const dones = new Uint8Array(BUFFER);
const nextMasks = new Uint8Array(BUFFER);
let stored = 0;
let writeAt = 0;

type Game = { me: Int8Array; opp: Int8Array; die: number };
const newGame = (): Game => ({ me: new Int8Array(18), opp: new Int8Array(18), die: rollDie() });
const games = Array.from({ length: GAMES_IN_PARALLEL }, newGame);
const input = new Float32Array(NIN);
const dout = new Float32Array(3);

function trainBatch(): number {
  let loss = 0;
  for (let k = 0; k < BATCH; k++) {
    const i = Math.floor(rnd() * stored);
    let target = rewards[i]!;
    if (!dones[i]) {
      const next = targetNet.forward(nextStates.subarray(i * NIN, (i + 1) * NIN));
      target -= GAMMA * next[bestAvailable(next, nextMasks[i]!)]!;
    }
    target = Math.max(-TARGET_CLIP, Math.min(TARGET_CLIP, target));
    const state = states.subarray(i * NIN, (i + 1) * NIN);
    const error = net.forward(state)[actions[i]!]! - target;
    dout.fill(0);
    dout[actions[i]!] = error;
    net.backward(state, dout);
    loss += 0.5 * error * error;
  }
  net.step(1 / BATCH);
  return loss / BATCH;
}

let steps = 0;
let gamesDone = 0;
let lossSum = 0;
let lossCount = 0;
let bestHard = -1;
const startedAt = Date.now();
const seconds = () => ((Date.now() - startedAt) / 1000).toFixed(0);

console.log(`start: hidden=${HIDDEN} steps=${TOTAL_STEPS}`);
while (steps < TOTAL_STEPS) {
  const epsilon = Math.max(0.03, 0.3 * (1 - steps / (TOTAL_STEPS * 0.6)));
  for (const game of games) {
    const mask = availableMask(game.me);
    let action: number;
    if (rnd() < epsilon) {
      const open = [0, 1, 2].filter((column) => mask & (1 << column));
      action = open[Math.floor(rnd() * open.length)]!;
    } else {
      encode(game.me, game.opp, game.die, input);
      action = bestAvailable(net.forward(input), mask);
    }

    const played = move(game.me, game.opp, action, game.die);
    const nextDie = rollDie();
    encode(game.me, game.opp, game.die, states.subarray(writeAt * NIN, (writeAt + 1) * NIN));
    // The next state is the opponent's view: its board first, then ours.
    encode(played.no, played.nm, nextDie, nextStates.subarray(writeAt * NIN, (writeAt + 1) * NIN));
    actions[writeAt] = action;
    rewards[writeAt] = played.r;
    dones[writeAt] = played.done ? 1 : 0;
    nextMasks[writeAt] = availableMask(played.no);
    writeAt = (writeAt + 1) % BUFFER;
    stored = Math.min(stored + 1, BUFFER);
    steps++;

    if (played.done) {
      gamesDone++;
      Object.assign(game, newGame());
    } else {
      game.me = played.no;
      game.opp = played.nm;
      game.die = nextDie;
    }

    if (stored > 5000 && steps % TRAIN_EVERY === 0) {
      lossSum += trainBatch();
      lossCount++;
    }
    if (steps % TARGET_EVERY === 0) targetNet.copyFrom(net);
    if (steps % 10000 === 0) {
      const loss = (lossSum / Math.max(1, lossCount)).toFixed(4);
      console.log(
        `  step ${steps}  games ${gamesDone}  loss ${loss}  epsilon ${epsilon.toFixed(2)}  ${seconds()}s`,
      );
      lossSum = 0;
      lossCount = 0;
    }
    if (steps % EVAL_EVERY === 0) {
      const agent = netAgent(net);
      const vsMedium = match(agent, repoBot("medium"), 400, 5);
      const vsHard = match(agent, repoBot("hard"), 400, 6);
      const margin = (vsHard.se * 196).toFixed(1);
      console.log(
        `EVAL @${steps}: vs medium ${(vsMedium.score * 100).toFixed(1)}%  vs HARD ${(vsHard.score * 100).toFixed(1)}% (±${margin})`,
      );
      if (vsHard.score > bestHard) {
        bestHard = vsHard.score;
        writeFileSync(outPath("best-weights.json"), JSON.stringify(net.toJSON()));
        console.log("  saved best");
      }
    }
    if (steps >= TOTAL_STEPS) break;
  }
}
writeFileSync(outPath("last-weights.json"), JSON.stringify(net.toJSON()));
console.log(`done in ${seconds()}s, best vs hard ${(bestHard * 100).toFixed(1)}%`);
