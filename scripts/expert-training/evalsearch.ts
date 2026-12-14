// node evalsearch.js weights.json plies beam games [opponents...]
import { match, repoBot } from "./arena";
import { MLP, makeSearch } from "./search";
const [file, plies, beam, games, ...opps] = process.argv.slice(2);
const s = makeSearch(MLP.load(file!), Number(beam));
for (const o of opps.length ? opps : ["medium", "hard"]) {
  const t0 = Date.now();
  const r = match(s.agent(Number(plies)), repoBot(o as never), Number(games), 99);
  console.log(
    `${file} plies=${plies} beam=${beam} vs ${o}: ${(r.score * 100).toFixed(1)}% ±${(r.se * 196).toFixed(1)}  (W${r.w} D${r.d} L${r.l}) first ${(r.aWinWhenFirst * 100).toFixed(0)}% second ${(r.aWinWhenSecond * 100).toFixed(0)}%  ${((Date.now() - t0) / 1000).toFixed(0)}s`,
  );
}
