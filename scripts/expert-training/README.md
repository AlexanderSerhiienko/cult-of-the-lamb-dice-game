# Expert bot training

Everything that produced `src/features/game/core/expert/expert-weights.json`: a self-play trainer, a
search-distillation step, tools to measure strength and to export the weights. It uses the game's own
rules and bots (`src/features/game/core`), so the numbers are measured against the real Easy, Medium and
Hard bots.

The scripts are TypeScript run through esbuild (there is no extra dependency). From the repository root:

```bash
run() { npx esbuild scripts/expert-training/$1.ts --bundle --platform=node --format=cjs --outfile=.expert-training/$1.js --log-level=warning && node .expert-training/$1.js "${@:2}"; }

run baseline 20000                       # how the repo bots do against each other
STEPS=1500000 run train                  # self-play Q-learning, ~10 min; writes best-weights.json
run distill .expert-training/best-weights.json   # 3 rounds of distilling the 2-ply search into the network
run evalsearch .expert-training/dist-r3.json 2 3 3000 hard   # weights, plies, beam, games, opponent
run tournament 0 1 1500                  # round robin of the versions (part, parts, games)
run export-weights .expert-training/dist-r3.json             # rounds the weights and writes expert-weights.json
run gen-fixtures                         # the 250 reference decisions the test compares against
```

Weights, fixtures and logs go to `.expert-training/` (git-ignored); set `EXPERT_OUT` to change it.
Copy `expert-weights.json` and `expert-parity-fixtures.json` into `src/features/game/core/expert/` to ship them.

## What is here

| File                                            | Role                                                                          |
| ----------------------------------------------- | ----------------------------------------------------------------------------- |
| `search.ts`                                     | The network, a compact copy of the rules, and the search used in training     |
| `train.ts`                                      | Self-play with rewards for winning, points gained and points taken            |
| `distill.ts`                                    | Trains the network to match the 2-ply search's action values                  |
| `arena.ts`                                      | Plays two bots against each other with the real rules, alternating first move |
| `evalsearch.ts`, `tournament.ts`, `baseline.ts` | Measuring strength                                                            |
| `export-weights.ts`, `gen-fixtures.ts`          | Produce the files that ship with the app                                      |

The search here works on dice counts for speed. The app's `expert-search.ts` is the same search on the real
`Board` type; the parity test in the app fails if they ever disagree.

## Results these scripts gave

Network alone: 46–47% against Hard. With the 2-ply search: 54–55%. After distillation and the search: 55.3%
(3000 games, ±1.8). Three plies with a beam of two: 50.5% (800 games), so deeper search did not help this network.
