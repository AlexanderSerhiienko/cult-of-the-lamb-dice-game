// Pits the repo bots against each other: node baseline.js [games]
import { match, repoBot } from "./arena";

{
  const n = Number(process.argv[2] ?? 2000);
  const pairs: [string, string][] = [
    ["hard", "medium"],
    ["hard", "easy"],
    ["medium", "easy"],
  ];
  for (const [a, b] of pairs) {
    const t0 = Date.now();
    const r = match(repoBot(a as never), repoBot(b as never), n, 42);
    console.log(
      `${a} vs ${b}: score ${(r.score * 100).toFixed(1)}% ±${(r.se * 196).toFixed(1)}  (W${r.w} D${r.d} L${r.l})  first ${(r.aWinWhenFirst * 100).toFixed(0)}% second ${(r.aWinWhenSecond * 100).toFixed(0)}%  ${((Date.now() - t0) / 1000).toFixed(1)}s`,
    );
  }
}
