# Knucklebones — Folk-Horror Night screen set

Static mockups of every screen in the approved theme (master: `../concepts/concept-2c-folk-horror-night-mobile.html`).
Each HTML file shows the desktop frame (1440×900) and the phone frame (390×844 portrait) for every state of
that screen. All files share `theme.css` (tokens + components); there is no JavaScript. Fonts come from
Google Fonts, so the files need network access to render correctly.

Screenshots: `NN-desktop.webp` / `NN-mobile.webp`, or `NN-<state>-desktop.webp` / `NN-<state>-mobile.webp` for
multi-state screens (Playwright, device scale factor 1, animations frozen; stored as WebP to keep the repo small).

## Screens

| # | File | States (screenshot prefix) |
|---|------|----------------------------|
| 01 | `01-main-menu-signed-out.html` | `01` |
| 02 | `02-main-menu-signed-in.html` (with return-to-active-match banner) | `02` |
| 03 | `03-bot-difficulty.html` | `03` |
| 04 | `04-game-your-turn.html` (ranked, the master state) | `04` |
| 05 | `05-game-opponent-turn.html` (bot thinking) | `05` |
| 06 | `06-game-local-pvp.html` (Player 2 to move) | `06` |
| 07 | `07-result.html` | `07-win`, `07-loss`, `07-draw` |
| 08 | `08-ranked-result.html` (MMR change + rank progress) | `08` |
| 09 | `09-online-entry.html` | `09-signed-in`, `09-signed-out` |
| 10 | `10-invite-link.html` | `10-signed-out`, `10-joining`, `10-error`, `10-broken` |
| 11 | `11-room-lobby.html` | `11-waiting`, `11-ready`, `11-starting` |
| 12 | `12-online-game-connection.html` | `12-connecting`, `12-reconnecting`, `12-opponent-disconnected`, `12-opponent-left` |
| 13 | `13-ranked-home.html` | `13-home`, `13-searching`, `13-waking` |
| 14 | `14-leaderboard.html` | `14-list`, `14-empty` |
| 15 | `15-settings.html` | `15` |

## Rules of the theme

- **Desktop** carries the decoration: double page frame, hatched offset shadows behind blocks and buttons,
  dashed slot outlines, the sunburst and the bare tree.
- **Phone** stays calm: one thin outline per block, no offset shadows, no frame. Pirata One only for big
  names and numbers (player names, totals, column scores, screen titles, rank names); everything else,
  including buttons, is IM Fell English.
- **State cues are the same on both sizes.**
  - Drop target: red outline + ghost die + red score with `+N`.
  - Full / disabled (columns, buttons, panels): light diagonal bone hatching; dice under it at 50 %.
  - Matched dice (the ones that multiply): red pips.
  - Destroyed die: tilted, red-hatched, struck with a red cross; `−N` beside the column score.
  - "Place here" is a mouse-hover hint on desktop only. Never render it on touch devices.
- **Red is the only colour** and always means "act here / this is happening": primary button, target,
  turn line, timer, selected card, the signed-in player's leaderboard row.
- **Phone safe areas:** 47 px at the top (status bar) and 34 px at the bottom (home indicator) are kept free.
  Primary actions sit at the bottom of the screen.
- Short labels never wrap (`white-space: nowrap` on the screen root; only elements with `.wrap` may wrap).

## Design tokens (`theme.css`, `:root`)

| Token | Value | Use |
|-------|-------|-----|
| `--soot` | `#14110e` | page ground |
| `--pit` | `#090706` | vignette edge, modal scrim base |
| `--plate` | `#1d1814` | raised surfaces: columns, panels, buttons |
| `--bone` | `#ece3cc` | linework, primary text |
| `--bone-2` | `#d6cdb6` | secondary text |
| `--ash` | `#a39a88` | disabled text, losing total |
| `--line` / `--line-dim` | bone at 45 % / 30 % | hairlines, disabled outlines |
| `--die` | `#f3ead3` | die face |
| `--pip` | `#16120e` | pips |
| `--red` | `#d12a2e` | fills and outlines |
| `--red-text` | `#f2564f` | red text on dark (small sizes) |
| `--red-deep` | `#b3161b` | red on bone (matched pips) |
| `--lite` | `#fff6e2` | text on red |
| `--disp` | Pirata One | display |
| `--body` | IM Fell English (regular only) | everything else |
| `--hatch` | −45° bone lines, 8 px step | disabled cue |
| `--hatch-shadow` / `--hatch-red` | 45° lines, 5 px step | desktop-only offset shadow (normal / selected) |
| `--grain` | inline SVG `feTurbulence` | paper grain on the ground |

Type scale: `.h1` 64 / 46 px (desktop / phone), `.h2` 40 / 32, `.h3` 30 / 24, body 17, `.lead` 19 / 17,
`.small` 15. Game: player name 34 / 22, total 60 / 38, column score 24 / 25.
Sizes: desktop slot 118 px, phone slot 60 px (die ≈ 53 px); buttons 52 / 50 px high; icon buttons 44 px.

## Components

| Component | Classes | Notes |
|-----------|---------|-------|
| Button | `.btn`, `.pri`, `.sm`, `.dis`, `.quiet` | primary = red fill; disabled = hatching; `.quiet` = text link. Icon button: `.ib`, with label `.ib.txt` (desktop "Menu"). |
| Badge / chip | `.chip`, `.chip.line`, `.rank` + `.bar`, `.strikes` | `.chip` red ("Your turn"), `.line` outlined ("You", "Sign in required", "Proposed"). `.strikes` = three diamonds, red when used (ranked timeouts). |
| Die | `.die` + `.m` matched, `.ghost` preview, `.burn` destroyed, `.dim`; `.sz` with `--d` for a fixed size | nine `<i>` cells, `.p` marks a pip. |
| Column / board | `.board.opp` / `.board.me`, `.col` + `.target`, `.full`, `.hover`; `.slot`, `.badge`, `.pv`, `.delta`, `.tag` | on the phone both boards fill toward the centre (`column-reverse` on the top board). |
| Die tray | `.tray`, `.rolled` (+ `.idle`), `.burst`, `.ring`, `.timer` | sunburst rays; red ring only in ranked; `.idle` fades the rays, an empty dashed slot replaces the die. |
| Player bar | `.player`, `.av` (+ `.fill`), `.who`, `.name`, `.sub`, `.total` | filled avatar = you (or the active player in Local PvP). |
| Banner | `.banner` | bone outline, red left edge; optional `<b>` countdown and a small button. |
| Modal | `.scrim` + `.modal`, `.score`, `.mmr`, `.acts` | result and "opponent left"; the screen behind is dimmed. |
| Tabs | `.tabs`, `.tab`, `.on` | active tab is bone-filled. |
| Toggle | `.tog`, `.on` | on = red knob right + the word "On"; never colour alone. |
| List row | `.row`, `.mrow` (phone menu), `.lb` (desktop table row), `.lbp` (phone leaderboard row), `.ladder` | highlighted row = red outline. |
| Panel / card | `.panel` (+ `.dis`), `.card` (+ `.sel`) | desktop gets the hatched shadow via `::before`. |
| Code input | `.code` with six `<i>`; `.cur` = caret cell | room code, 6 characters. |

## Notes for the build (Next.js + Tailwind)

1. **Tokens.** Copy the `:root` variables into `globals.css` and expose them in the Tailwind theme
   (`colors.soot`, `colors.bone`, `colors.red.DEFAULT` …; `fontFamily.disp`, `fontFamily.body`). Load the two
   fonts with `next/font/google` (Pirata One 400; IM Fell English 400) instead of the `<link>`.
2. **Desktop vs phone is not just scaling.** The split is "decorated" vs "calm". Use one breakpoint
   (the mockups assume phone < 600 px) and a small set of utilities for the decorated layer
   (frame, hatched shadow, dashed slots, offset button shadows), e.g. `md:` variants or a `data-deco` attribute.
   In `theme.css` every such rule is prefixed `.desk` and every calm override `.phone`.
3. **Hatching, grain and shadows are pure CSS** (`repeating-linear-gradient`, an inline SVG data URI). No images.
   The sunburst, ring, tree, icons and pointer are inline SVG; the tree is generated once and can be saved as
   a static SVG component.
4. **Safe areas.** Replace the fixed 47 / 34 px paddings with
   `padding-top: max(12px, env(safe-area-inset-top))` and `padding-bottom: max(12px, env(safe-area-inset-bottom))`,
   and set `viewport-fit=cover`. The status bar and home indicator drawn in the mockups are not part of the UI.
5. **Hover hint.** Render "Place here" only under `@media (hover: hover) and (pointer: fine)`.
   The red outline, ghost die and `+N` are the real cue on every device.
6. **Timer ring.** An SVG circle with `stroke-dasharray`; 15 s per ranked turn. The numeric value sits at the
   foot of the ring. The turn line must not repeat it.
7. **Phone game layout** is a flex column with `justify-content: space-between`:
   mode line / banner → opponent bar → opponent board → turn line → own board → own bar → dock.
   On the opponent's turn the opponent's die appears in their bar and the dock shows an empty slot.
8. **Banners in a game** replace the mode label (desktop top centre, phone top line), so the layout never jumps.
9. **Leaderboard on the phone** is a list, not a table: two-line rows, win rate on the right, scrolling inside
   the panel with a fade at the bottom.
10. **Animation** (not in the mockups, suggested): sunburst slow rotation while searching or joining, ghost die
    pulse, destroyed die flashes and fades. Respect `prefers-reduced-motion`.
11. **Accessibility.** Dice carry `aria-label` with their value; strikes carry "N of 3 timeouts"; toggles need
    `role="switch"`. Contrast: bone on soot 14.7:1, `--bone-2` on plate 11.1:1, `--ash` on plate 6.3:1, `--red-text` on soot 5.6:1, `--lite` on `--red` 4.8:1.

## Open points to confirm with the owner

- **Copy that is proposed, not from the product:** the tagline, bot difficulty descriptions, invite-page
  headings ("You are invited", "Room unavailable", "Broken link"), lobby helper lines, "No games yet",
  "Paused until you are back online", the rank rules sentence.
- **Settings:** only "Sound effects" exists. "Reduce motion" and "Score preview" are marked Proposed.
- **Ranked result** uses "Find match" as the primary action instead of "Rematch".
- **Broken invite link** offers a "Main menu" button (not in the product strings).
- **Local PvP on a phone:** Player 2 plays the top board from the same side of the device. A rotated top half
  for face-to-face play was not designed.
- **Timeout messages** ("Move auto-placed after timeout", "Opponent timed out. Auto-move applied") are not
  drawn as their own state; they should use the same `.banner` as the connection messages in screen 12.
- **Master state correction:** in the approved mockup your left column held three dice (so it was actually full).
  Here it holds two 4s (score 16, total 45) so that only the right column is full. The ranked timer shows 0:11.

## Change after launch: no italic

The mockups use IM Fell English italic for leads, hints and descriptions. On screen it proved hard to read,
so the app sets all text upright and separates quiet text by colour and size. The mockup files keep the
italic as drawn; the app is the reference for this rule.
