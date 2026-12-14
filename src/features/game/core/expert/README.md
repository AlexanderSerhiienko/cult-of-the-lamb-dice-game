# Expert bot

The `expert` difficulty: a small neural network that estimates how good each column is, plus a search
that tries each column, every die the player can roll, and the player's best reply, and scores the
resulting positions with the network.

- `expert-network.ts` runs the network (42 inputs, two layers of 96, 3 outputs) from `expert-weights.json`.
- `expert-search.ts` is the search; `chooseExpertColumn` is what `bot.ts` calls.
- `expert-weights.json` is generated data (4-decimal rounding), `expert-parity-fixtures.json` holds 250
  positions with the column the reference implementation picked. The test fails if the port ever
  disagrees with it, so a change to the rules or the search cannot silently change the bot.

## How it was trained

Self-play Q-learning with three rewards (winning the game, points gained, points the opponent loses),
then three rounds of distilling the 2-ply search back into the network. The training code lives outside
this repository (`knucklebones-lab`); it uses the rules and bots from this repo unchanged.

## Measured strength

Over 3000 games, alternating who moves first, against the existing bots:

| Opponent | Expert score |
| -------- | ------------ |
| Hard     | 55.3% (±1.8) |
| Medium   | about 61%    |

Search deeper than two moves did not help with this network (50.5% over 800 games for three moves).
