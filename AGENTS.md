# Working on this repo

Knucklebones dice duel: Next.js app (`src/`) on Vercel and a Socket.IO realtime service
(`realtime/`) on Render. Setup, environment and deploy are in `README.md`.

## Quality bar

Work here has to be finished, not just working. Before calling anything done:

- **Components, not copies.** If markup or styling appears twice, it becomes a component
  (`src/components/ui/` for generic pieces, `src/features/<feature>/components/` for feature pieces).
  A component does one job, takes typed props and has no knowledge of routes or stores it does not need.
- **Logic out of markup.** Data loading, timers, sockets and store wiring live in hooks
  (`src/features/<feature>/hooks/`) or view models; page and component files stay presentational.
- **No hacks.** No magic offsets to nudge things into place, no `!important`, no one-off colours or
  font sizes, no copy-pasted class strings, no `any`, no commented-out code. If the clean fix is larger,
  do the clean fix.
- **One source for the theme.** Colours, fonts, spacing and shared effects come from the tokens in
  `src/app/globals.css` (exposed to Tailwind via `@theme`). Never hard-code a hex value or a font in a
  component. New visual patterns get a token or a shared component first.
- **Keep behaviour.** A visual change must not change game rules, API calls or user-facing strings unless
  that is the task. Tests and e2e selectors rely on button labels and roles.
- **Format and lint.** Prettier (`npm run format`) and ESLint (`npm run lint`) must pass, as must
  `npm test`. Run e2e against a throwaway Postgres (README, "End-to-end tests"), never against the
  `DATABASE_URL` in `.env`, which may be production.

## Design system: Folk-Horror Night

The approved design lives in `docs/design/folk-horror-night/` (static mockups for every screen and state,
screenshots, `theme.css`, and a README with the rules). Build from it; do not invent new styles.

- **Desktop is decorated, phone is calm.** Desktop gets the double page frame, hatched offset shadows,
  dashed slots, sunburst and tree. Phone gets one thin outline per block and nothing else.
  One breakpoint (`md`) separates them. The game screen alone also switches layout at `lg`, where the
  two boards fit side by side with the die tray between them (`.game-table` in `globals.css`).
- **Fonts.** Pirata One for big names and numbers (screen titles, player names, totals, scores, rank names);
  IM Fell English for everything else, including buttons on the phone. Room codes use Courier Prime
  (`font-code`): codes must be read and typed character by character, and the blackletter is ambiguous.
  **No italic anywhere.** The mockups set hints and descriptions in IM Fell italic, but it is hard to read on
  screen, so all text stays upright; quiet text is told apart by colour (`text-bone-2`) and size only.
  Do not use `<i>` or `<em>` for text (browsers slant them); use `<span>`.
- **Red is the only colour** and always means "act here / this is happening": primary button, drop target,
  turn line, timer, selected card, your leaderboard row.
- **State cues are the same on both sizes.** Target = red outline + ghost die + `+N`. Full or disabled =
  bone hatching. Matched dice = red pips. Destroyed die = red cross + `-N`.
  "Place here" is a hover hint for mouse users only.
- **Phones.** Respect safe areas (`env(safe-area-inset-*)`), keep primary actions at the bottom,
  no page scroll on the game screen.

## Checking UI work

Every visual change is checked in a real browser at desktop (1440x900) and phone (390x844) sizes and
compared with the matching mockup screenshot in `docs/design/folk-horror-night/`:

- things that should be centred are centred; edges and baselines line up;
- short labels (buttons, chips, tabs, menu items) never wrap; nothing clips or overflows;
- no horizontal scroll; text stays readable against its background;
- hover, focus and disabled states look intentional.

Fix what looks wrong before finishing. Headless browsers run with `--mute-audio`.

## Git

Commit in small, self-contained steps with plain messages. Never add `Co-Authored-By` trailers,
"Generated with" lines or any other AI attribution to commits, pull requests or tags.
