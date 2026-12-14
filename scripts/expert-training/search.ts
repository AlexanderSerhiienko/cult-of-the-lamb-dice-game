// Shared: MLP (forward/backward/Adam), compact env, depth-limited expectimax over the net's Q values.
import { readFileSync } from "node:fs";
import type { Agent } from "./arena";
import type { Board, ColumnIndex } from "@/features/game/core/types";

export const NIN = 42,
  NOUT = 3,
  GAMMA = 0.99;
export const W_WIN = Number(process.env.W_WIN ?? 1),
  W_SCORE = Number(process.env.W_SCORE ?? 0.02),
  W_OPP = Number(process.env.W_OPP ?? 0.02);

export class MLP {
  H: number;
  W1: Float32Array;
  b1: Float32Array;
  W2: Float32Array;
  b2: Float32Array;
  W3: Float32Array;
  b3: Float32Array;
  params: Float32Array[];
  m: Float32Array[];
  v: Float32Array[];
  grads: Float32Array[];
  t = 0;
  lr = 0.001;
  h1: Float32Array;
  h2: Float32Array;
  out = new Float32Array(NOUT);
  constructor(H: number, seed?: () => number) {
    this.H = H;
    this.W1 = new Float32Array(H * NIN);
    this.b1 = new Float32Array(H);
    this.W2 = new Float32Array(H * H);
    this.b2 = new Float32Array(H);
    this.W3 = new Float32Array(NOUT * H);
    this.b3 = new Float32Array(NOUT);
    this.h1 = new Float32Array(H);
    this.h2 = new Float32Array(H);
    if (seed) {
      const init = (a: Float32Array, fan: number) => {
        for (let i = 0; i < a.length; i++) a[i] = (seed() * 2 - 1) * Math.sqrt(3 / fan);
      };
      init(this.W1, NIN);
      init(this.W2, H);
      init(this.W3, H);
    }
    this.params = [this.W1, this.b1, this.W2, this.b2, this.W3, this.b3];
    this.m = this.params.map((p) => new Float32Array(p.length));
    this.v = this.params.map((p) => new Float32Array(p.length));
    this.grads = this.params.map((p) => new Float32Array(p.length));
  }
  static load(file: string) {
    const w = JSON.parse(readFileSync(file, "utf8"));
    const n = new MLP(w.H);
    n.W1.set(w.W1);
    n.b1.set(w.b1);
    n.W2.set(w.W2);
    n.b2.set(w.b2);
    n.W3.set(w.W3);
    n.b3.set(w.b3);
    return n;
  }
  forward(x: Float32Array) {
    const H = this.H,
      { W1, b1, W2, b2, W3, b3, h1, h2, out } = this;
    for (let j = 0; j < H; j++) {
      let s = b1[j]!;
      const o = j * NIN;
      for (let i = 0; i < NIN; i++) s += W1[o + i]! * x[i]!;
      h1[j] = s > 0 ? s : 0;
    }
    for (let j = 0; j < H; j++) {
      let s = b2[j]!;
      const o = j * H;
      for (let i = 0; i < H; i++) s += W2[o + i]! * h1[i]!;
      h2[j] = s > 0 ? s : 0;
    }
    for (let j = 0; j < NOUT; j++) {
      let s = b3[j]!;
      const o = j * H;
      for (let i = 0; i < H; i++) s += W3[o + i]! * h2[i]!;
      out[j] = s;
    }
    return out;
  }
  // accumulate gradient for output errors dout (dLoss/dOut)
  backward(x: Float32Array, dout: Float32Array) {
    this.forward(x);
    const H = this.H,
      g = this.grads;
    const dh2 = new Float32Array(H),
      dh1 = new Float32Array(H);
    for (let j = 0; j < NOUT; j++) {
      const d = dout[j]!;
      if (d === 0) continue;
      g[5]![j] += d;
      for (let i = 0; i < H; i++) {
        g[4]![j * H + i] += d * this.h2[i]!;
        dh2[i] += d * this.W3[j * H + i]!;
      }
    }
    for (let j = 0; j < H; j++) {
      if (this.h2[j]! <= 0) continue;
      const d = dh2[j]!;
      g[3]![j] += d;
      const o = j * H;
      for (let i = 0; i < H; i++) {
        g[2]![o + i] += d * this.h1[i]!;
        dh1[i] += d * this.W2[o + i]!;
      }
    }
    for (let j = 0; j < H; j++) {
      if (this.h1[j]! <= 0) continue;
      const d = dh1[j]!;
      g[1]![j] += d;
      const o = j * NIN;
      for (let i = 0; i < NIN; i++) g[0]![o + i] += d * x[i]!;
    }
  }
  step(scale: number) {
    this.t++;
    const b1 = 0.9,
      b2 = 0.999,
      lr = (this.lr * Math.sqrt(1 - b2 ** this.t)) / (1 - b1 ** this.t);
    for (let k = 0; k < this.params.length; k++) {
      const p = this.params[k]!,
        g = this.grads[k]!,
        m = this.m[k]!,
        v = this.v[k]!;
      for (let i = 0; i < p.length; i++) {
        const gi = g[i]! * scale;
        m[i] = b1 * m[i]! + (1 - b1) * gi;
        v[i] = b2 * v[i]! + (1 - b2) * gi * gi;
        p[i] -= (lr * m[i]!) / (Math.sqrt(v[i]!) + 1e-8);
        g[i] = 0;
      }
    }
  }
  copyFrom(other: MLP) {
    this.params.forEach((p, k) => p.set(other.params[k]!));
  }
  toJSON() {
    const a = (x: Float32Array) => Array.from(x);
    return {
      H: this.H,
      NIN,
      NOUT,
      W1: a(this.W1),
      b1: a(this.b1),
      W2: a(this.W2),
      b2: a(this.b2),
      W3: a(this.W3),
      b3: a(this.b3),
    };
  }
}

// ---- compact env ----
export const colSize = (b: Int8Array, c: number) => {
  let n = 0;
  for (let v = 0; v < 6; v++) n += b[c * 6 + v]!;
  return n;
};
export const score = (b: Int8Array) => {
  let s = 0;
  for (let c = 0; c < 3; c++)
    for (let v = 0; v < 6; v++) {
      const k = b[c * 6 + v]!;
      s += (v + 1) * k * k;
    }
  return s;
};
export const full = (b: Int8Array) =>
  colSize(b, 0) === 3 && colSize(b, 1) === 3 && colSize(b, 2) === 3;
export const avail = (b: Int8Array, c: number) => colSize(b, c) < 3;
export function counts(b: Board): Int8Array {
  const o = new Int8Array(18);
  for (let c = 0; c < 3; c++) for (const v of b[c]!) o[c * 6 + v - 1]!++;
  return o;
}
export function encode(me: Int8Array, opp: Int8Array, die: number, x: Float32Array) {
  for (let i = 0; i < 18; i++) {
    x[i] = me[i]! / 3;
    x[18 + i] = opp[i]! / 3;
  }
  for (let i = 0; i < 6; i++) x[36 + i] = i === die - 1 ? 1 : 0;
}
export function move(me: Int8Array, opp: Int8Array, c: number, d: number) {
  const nm = me.slice(),
    no = opp.slice();
  const mb = score(me),
    ob = score(opp);
  nm[c * 6 + d - 1]!++;
  no[c * 6 + d - 1] = 0;
  let r = W_SCORE * (score(nm) - mb) + W_OPP * (ob - score(no));
  let done = false;
  if (full(nm)) {
    done = true;
    const ms = score(nm),
      os = score(no);
    r += W_WIN * (ms > os ? 1 : ms < os ? -1 : 0);
  }
  return { r, done, nm, no };
}

// ---- search ----
export function makeSearch(net: MLP, beam: number) {
  const x = new Float32Array(NIN);
  const qv = (me: Int8Array, opp: Int8Array, die: number) => {
    encode(me, opp, die, x);
    return net.forward(x);
  };
  // value for mover when die known, `plies` real plies remaining (0 = net's own Q)
  function moverValue(me: Int8Array, opp: Int8Array, die: number, plies: number): number {
    const q = qv(me, opp, die);
    if (plies === 0) {
      let b = -1e9;
      for (let c = 0; c < 3; c++) if (avail(me, c) && q[c]! > b) b = q[c]!;
      return b;
    }
    let cols = [0, 1, 2].filter((c) => avail(me, c));
    if (cols.length > beam) {
      const qq = Array.from(q);
      cols = cols.sort((a, b) => qq[b]! - qq[a]!).slice(0, beam);
    }
    let best = -1e9;
    for (const c of cols) {
      const v = actionValue(me, opp, die, c, plies);
      if (v > best) best = v;
    }
    return best;
  }
  function actionValue(
    me: Int8Array,
    opp: Int8Array,
    die: number,
    c: number,
    plies: number,
  ): number {
    const m = move(me, opp, c, die);
    if (m.done) return m.r;
    let tot = 0;
    for (let d2 = 1; d2 <= 6; d2++) tot += moverValue(m.no, m.nm, d2, plies - 1);
    return m.r - GAMMA * (tot / 6);
  }
  // all action values at the root (root uses all columns)
  function rootValues(me: Int8Array, opp: Int8Array, die: number, plies: number): number[] {
    return [0, 1, 2].map((c) => (avail(me, c) ? actionValue(me, opp, die, c, plies) : -1e9));
  }
  const agent =
    (plies: number): Agent =>
    (meB, oppB, die) => {
      const v = rootValues(counts(meB), counts(oppB), die, plies);
      let b = -1;
      for (let c = 0; c < 3; c++) if (v[c]! > -1e8 && (b < 0 || v[c]! > v[b]!)) b = c;
      return b as ColumnIndex;
    };
  return { rootValues, agent };
}
