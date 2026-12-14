import { outPath } from "./paths";
// Convert trained weights to the repo format (camelCase, 4-decimal rounding) + a lab-compatible rounded copy.
import { readFileSync, writeFileSync } from "node:fs";
const w = JSON.parse(readFileSync(process.argv[2]!, "utf8"));
const r = (a: number[]) => a.map((v: number) => Math.round(v * 1e4) / 1e4);
writeFileSync(
  outPath("rounded-weights.json"),
  JSON.stringify({
    H: w.H,
    NIN: w.NIN,
    NOUT: w.NOUT,
    W1: r(w.W1),
    b1: r(w.b1),
    W2: r(w.W2),
    b2: r(w.b2),
    W3: r(w.W3),
    b3: r(w.b3),
  }),
);
writeFileSync(
  process.argv[3] ?? outPath("expert-weights.json"),
  JSON.stringify({
    hidden: w.H,
    w1: r(w.W1),
    b1: r(w.b1),
    w2: r(w.W2),
    b2: r(w.b2),
    w3: r(w.W3),
    b3: r(w.b3),
  }),
);
console.log("ok", w.H);
