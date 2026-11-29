# Visual theme concepts — round 1 (mood exploration)

Three original directions for the dice duel, one key screen each. Every HTML file is self-contained
(CSS + inline SVG, Google Fonts only, no images, no JS) and shows on one page: the desktop game screen
(1440×900, at the very top), the portrait mobile screen (390×844) and a style strip. Opening a file in a
viewport narrower than 600 px shows the mobile screen alone.

All three mockups show the same moment so they compare directly: you rolled a 5, the middle column of
your board is the hover target (ghost die + "+5" score preview), your right column is full (disabled),
and the 5 in the opponent's middle column is being destroyed ("−5"). Dice that match inside a column
(the ones that multiply) are marked in each theme's accent.

| # | File | Screenshots |
|---|------|-------------|
| 1 | `concept-1-candlelit-ritual.html` | `concept-1-desktop.webp`, `concept-1-mobile.webp`, `concept-1-overview.webp` |
| 2 | `concept-2-folk-horror-woodcut.html` | `concept-2-desktop.webp`, `concept-2-mobile.webp`, `concept-2-overview.webp` |
| 3 | `concept-3-occult-tarot.html` | `concept-3-desktop.webp`, `concept-3-mobile.webp`, `concept-3-overview.webp` |

`*-overview.webp` is the full page (desktop + mobile + style strip).

## 1. Candlelit Ritual

**Pitch.** A dark oak altar lit by flickering tallow candles: dice are warm wax-bone cubes sitting in
carved wells, column scores are red wax seals, and the players' totals are written on a parchment ledger.
Matched dice get an aged-gold rim, a destroyed die burns to an ember with rising sparks. Warm, tactile,
the most "physical tabletop" of the three. Type: Almendra + Spectral. Mode shown: vs Bot · Hard.

**Mobile.** The two boards are stacked as two blocks of carved troughs with the turn line between them,
and the players collapse into two slim parchment strips (avatar, name, total on one line) that bracket
the boards. The rolled die sits on a gold-ringed plate in the centre of a bottom dock, with Menu on its
left and sound/settings on its right, so the die, the controls and your own columns are all in the lower
half of the screen. No candles on the phone — only the warm glow — to keep every pixel for the boards.

## 2. Folk-Horror Woodcut

**Pitch.** A printed broadsheet from an old grimoire: rag-paper background, lamp-black ink, hatched
shadows, blackletter headings and blood red as the only colour. The rolled die sits inside a woodcut sun
above a bare tree; red means "something is happening" — matched pips, the drop target, the turn chip, the
ranked timer ring, and the big red cross that strikes out a destroyed die. The only light theme, very
graphic and cheap to animate. Type: Pirata One + IM Fell English. Mode shown: Ranked · Bronze with timer.

**Mobile.** On desktop the boards sit side by side like two pages; on the phone the sheet is re-set as a
single column: opponent header rule, opponent board, a one-line "Your turn · 0:18 left" between the
boards, your board, your header rule. Score badges move to the outer edge of each board (top for the
opponent, bottom for you) so the two boards face each other across the middle. The sunburst is dropped,
but the red timer ring stays around the die in the bottom dock, between the boxed Menu button and the
sound/settings buttons.

## 3. Occult Tarot

**Pitch.** Fine gold linework on midnight indigo: every board column is a tarot card (I, II, III) with a
double gold border, the players are "The Rival" and "The Seeker", and a slowly turning seven-pointed
sigil and moon phases sit behind everything. Dice are indigo with gold pips; matched dice flip to solid
gold, a destroyed die turns rose and is cut by a streak of light. Calm, elegant and the most "premium".
Type: Cinzel + Cormorant Garamond. Mode shown: Private Room · code.

**Mobile.** The desktop layout is one vertical axis (rival's cards, die, your cards) with the player
cards on the diagonal; on the phone the player cards flatten into thin gold-bordered bars at the top and
bottom and the six column-cards keep the axis. The roman numerals are hidden and the score moves into a
small circle at the outer end of each card to save height; the selected card lifts toward the centre.
The die sits in a glowing ring in the bottom dock with Menu and sound/settings as round buttons beside it.

## 2b. Folk-Horror Night (dark variant of concept 2)

Files: `concept-2b-folk-horror-night.html`, `concept-2b-desktop.webp`, `concept-2b-mobile.webp`,
`concept-2b-overview.webp`. The original concept 2 files are untouched.

**Pitch.** The same broadsheet printed in reverse: a soot-black ground with a faint warm paper grain,
all linework, hatching, the sunburst and the bare tree in bone white, blood red still the only colour.
Layout, typefaces (Pirata One + IM Fell English), game moment and the mobile arrangement are identical
to concept 2.

**Choices.** Dice stay bone-faced with dark pips, so they are the brightest objects on the page and
matched pips stay clearly red; column plates are a slightly lifted black with bone outlines and bone
hatched shadows. Score badges and the mode banner invert to bone with dark numerals. The red is a step
brighter (#D12A2E, and #F2564F for small red text) to hold contrast on dark. A full column is a dashed
outline with dimmed dice, an ash badge and a bone "Full" stamp; the destroyed die turns dark with red
hatching under the red cross.

## 2c. Folk-Horror Night — calmer mobile

Files: `concept-2c-folk-horror-night-mobile.html` — now the master file for this theme — with
`concept-2c-desktop.webp` and `concept-2c-mobile.webp`. The 2b files are untouched.

**What changed on the phone.** Removed the double page frame, the dashed slot outlines, the hatched
column shadows, the offset shadows on dice and buttons, the blood drops and the "Place here" / "Full"
stamps. A column is now one thin bone outline; the target is a red outline with the ghost die. The full
column is dimmed and carries light diagonal hatching — the one place the engraving texture is kept. The sunburst is back around the die in the bottom dock, with the red timer ring
inside it, and Menu became a back-arrow icon button. Dice grew from about 51 px to 56 px.

**Second pass.** The timer is shown once: the turn line between the boards is just "Your turn", and the
ring around the die has a small "0:18" at its foot so it reads as a countdown. The sub-labels under the
player names went from 12.5 px to 16 px in a brighter bone, still secondary to the name.

**Third pass — states match across sizes.** On the 2c desktop the full column now uses the phone's cue
(dimmed dice under light diagonal bone hatching, no "Full" stamp) and the target column is a red outline
with the ghost die and a red "2 +5". "Place here" is a mouse-hover hint only: the desktop mockup shows it
with a pointer over the target column, the style strip says so, and phones never show it. The desktop
keeps its frame, sunburst, tree and hatched shadows. On the phone the whole dock (ring, "0:18", buttons)
now ends 34 px above the bottom edge, with a home indicator drawn in the mockup to stand in for
`env(safe-area-inset-bottom)`; slots went from 64 to 62 px to pay for it.

**Type.** Pirata One is kept for the player names, the two totals and the column score numerals;
the mode label, the turn line, sub-labels and the +5 / −5 are IM Fell English. The column scores were
tried in IM Fell English first, but its old-style numerals read poorly at that size ("17" looks like
"I7"), so they stay in Pirata — say if they should be switched anyway. The tree watermark was left out.

## Shared mobile rules (all three)

- Fixed 390×844, no scrolling: mode label → opponent bar → opponent board → turn line → own board →
  own bar → dock.
- Opponent dice fill toward the centre, own dice fill from the centre, so matching columns meet in the
  middle and destruction is easy to read.
- Slots are 61–64 px, the dock buttons 42–44 px; all short labels are `white-space: nowrap`.

## Not done in this round

Only the game screen is designed. Main menu, difficulty picker, room join, ranked/leaderboard, settings,
disconnect banner and result modal appear only as small hints in each style strip.
