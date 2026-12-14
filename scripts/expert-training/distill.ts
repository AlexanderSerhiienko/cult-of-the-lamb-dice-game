import { outPath } from "./paths";
// Search-distillation: self-play with 2-ply search policy; train the net's Q to match the searched action values.
import { writeFileSync } from "node:fs";
import { match, repoBot, mulberry32, type Agent } from "./arena";
import { MLP, makeSearch, encode, move, avail, NIN, counts } from "./search";
import type { ColumnIndex } from "@/features/game/core/types";

const ROUNDS = Number(process.env.ROUNDS ?? 3),
  PER = Number(process.env.PER ?? 20000),
  TRAIN_STEPS = Number(process.env.TRAIN_STEPS ?? 4000),
  BATCH = 128;
const rnd = mulberry32(777);
const net = MLP.load(process.argv[2] ?? outPath("best-weights.json"));
net.lr = 0.0005;
const search = makeSearch(net, 3);
const xs: Float32Array[] = [],
  ts: Float32Array[] = [],
  ms: Uint8Array[] = [];
const x = new Float32Array(NIN);
const greedy: Agent = (meB, oppB, die) => {
  const me = counts(meB),
    opp = counts(oppB);
  encode(me, opp, die, x);
  const q = net.forward(x);
  let b = -1;
  for (let c = 0; c < 3; c++) if (avail(me, c) && (b < 0 || q[c]! > q[b]!)) b = c;
  return b as ColumnIndex;
};
const t0 = Date.now();
const T = () => `${((Date.now() - t0) / 1000).toFixed(0)}s`;
console.log(`distill: rounds=${ROUNDS} per=${PER} trainSteps=${TRAIN_STEPS}`);
for (let round = 1; round <= ROUNDS; round++) {
  let n = 0;
  while (n < PER) {
    let me = new Int8Array(18),
      opp = new Int8Array(18);
    for (;;) {
      const die = 1 + Math.floor(rnd() * 6);
      const v = search.rootValues(me, opp, die, 2);
      const xv = new Float32Array(NIN);
      encode(me, opp, die, xv);
      const tv = new Float32Array(3),
        mk = new Uint8Array(3);
      for (let c = 0; c < 3; c++)
        if (v[c]! > -1e8) {
          tv[c] = Math.max(-3, Math.min(3, v[c]!));
          mk[c] = 1;
        }
      xs.push(xv);
      ts.push(tv);
      ms.push(mk);
      n++;
      let a = -1;
      if (rnd() < 0.1) {
        const av = [0, 1, 2].filter((c) => mk[c]);
        a = av[Math.floor(rnd() * av.length)]!;
      } else for (let c = 0; c < 3; c++) if (mk[c] && (a < 0 || v[c]! > v[a]!)) a = c;
      const m = move(me, opp, a, die);
      if (m.done) break;
      me = m.no;
      opp = m.nm;
    }
    if (n % 5000 < 40)
      console.log(`  round ${round}: collected ${n}/${PER} (dataset ${xs.length})  ${T()}`);
  }
  // train
  const dout = new Float32Array(3);
  let loss = 0,
    lc = 0;
  for (let s = 0; s < TRAIN_STEPS; s++) {
    for (let k = 0; k < BATCH; k++) {
      const i = Math.floor(rnd() * xs.length);
      const o = net.forward(xs[i]!);
      let l = 0;
      for (let c = 0; c < 3; c++) {
        dout[c] = ms[i]![c] ? o[c]! - ts[i]![c]! : 0;
        l += dout[c]! * dout[c]!;
      }
      net.backward(xs[i]!, dout);
      loss += l / 2;
      lc++;
    }
    net.step(1 / BATCH);
  }
  writeFileSync(outPath(`dist-r${round}.json`), JSON.stringify(net.toJSON()));
  const rg = match(greedy, repoBot("hard"), 600, 11),
    r2 = match(search.agent(2), repoBot("hard"), 400, 12);
  console.log(
    `ROUND ${round} done (${T()}): train loss ${(loss / lc).toFixed(4)} | net alone vs HARD ${(rg.score * 100).toFixed(1)}% ±${(rg.se * 196).toFixed(1)} | net+2ply vs HARD ${(r2.score * 100).toFixed(1)}% ±${(r2.se * 196).toFixed(1)}`,
  );
}
console.log("done");
