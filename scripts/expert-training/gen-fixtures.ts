import { outPath } from "./paths";
import { writeFileSync } from "node:fs";
import { mulberry32 } from "./arena";
import { MLP, makeSearch } from "./search";
import {
  applyMove,
  getAvailableColumns,
  isGameOver,
  createEmptyBoard,
  rollDie,
} from "@/features/game/core/rules";
import type { Board } from "@/features/game/core/types";
const rnd = mulberry32(2026);
const agent = makeSearch(MLP.load(outPath("rounded-weights.json")), 3).agent(2);
const out: { bot: Board; player: Board; die: number; expected: number }[] = [];
while (out.length < 250) {
  let me = createEmptyBoard(),
    opp = createEmptyBoard();
  for (let ply = 0; ply < 30; ply++) {
    const die = rollDie(rnd);
    const cols = getAvailableColumns(me);
    if (cols.length === 0) break;
    if (rnd() < 0.18)
      out.push({
        bot: JSON.parse(JSON.stringify(me)),
        player: JSON.parse(JSON.stringify(opp)),
        die,
        expected: agent(me, opp, die, rnd),
      });
    const c = cols[Math.floor(rnd() * cols.length)]!;
    const r = applyMove({ currentBoard: me, opponentBoard: opp, columnIndex: c, dieValue: die });
    if (isGameOver({ player: r.nextOpponentBoard, bot: r.nextCurrentBoard })) break;
    me = r.nextOpponentBoard;
    opp = r.nextCurrentBoard;
  }
}
writeFileSync(
  process.argv[2] ?? outPath("expert-parity-fixtures.json"),
  JSON.stringify(out.slice(0, 250)),
);
const cnt = [0, 0, 0];
out.slice(0, 250).forEach((o) => cnt[o.expected]!++);
console.log("fixtures", out.length, "decision spread", cnt.join("/"));
