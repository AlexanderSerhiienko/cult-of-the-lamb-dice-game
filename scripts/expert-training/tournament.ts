import { outPath } from "./paths";
// node tournament.js part parts games
import { match, repoBot, type Agent } from "./arena";
import { MLP, makeSearch, encode, avail, NIN, counts } from "./search";
import type { ColumnIndex } from "@/features/game/core/types";
const [part, parts, games] = process.argv.slice(2).map(Number) as [number, number, number];
function greedyOf(net: MLP): Agent {
  const x = new Float32Array(NIN);
  return (meB, oppB, die) => {
    const me = counts(meB),
      opp = counts(oppB);
    encode(me, opp, die, x);
    const q = net.forward(x);
    let b = -1;
    for (let c = 0; c < 3; c++) if (avail(me, c) && (b < 0 || q[c]! > q[b]!)) b = c;
    return b as ColumnIndex;
  };
}
const best = MLP.load(outPath("best-weights.json")),
  d3 = MLP.load(outPath("dist-r3.json"));
const agents: [string, Agent][] = [
  ["medium", repoBot("medium")],
  ["hard", repoBot("hard")],
  ["net(best)", greedyOf(best)],
  ["net(best)+2ply", makeSearch(best, 3).agent(2)],
  ["net(distilled)", greedyOf(d3)],
  ["net(distilled)+2ply", makeSearch(d3, 3).agent(2)],
];
let k = 0;
for (let i = 0; i < agents.length; i++)
  for (let j = i + 1; j < agents.length; j++) {
    if (k++ % parts !== part) continue;
    const t0 = Date.now();
    const r = match(agents[i]![1], agents[j]![1], games, 2024 + i * 10 + j);
    console.log(
      `${agents[i]![0]} vs ${agents[j]![0]}: ${(r.score * 100).toFixed(1)}% ±${(r.se * 196).toFixed(1)}  (${((Date.now() - t0) / 1000).toFixed(0)}s)`,
    );
  }
