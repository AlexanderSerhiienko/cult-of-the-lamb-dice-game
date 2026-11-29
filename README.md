<div align="center">

# Knucklebones

**A folk-horror dice duel for the browser.** Play a bot, a friend on the same device, or anyone online.

[**Play it now →**](https://cult-of-the-lamb-dice-game.vercel.app/)

<img src="docs/screenshots/gameplay.gif" alt="A local match: dice roll in the tray, land in the columns and break when the opponent mirrors them" width="720">

</div>

Knucklebones is a short game of luck and nerve: roll a die, put it in one of your three columns, stack equal dice
to multiply them, and drop a matching die across the table to smash your opponent's.

This is an independent remake of the dice game from _Cult of the Lamb_, with its own look: an ink-and-bone
"Folk-Horror Night" design drawn for this project. It is a fan project, not affiliated with or endorsed by
Massive Monster or Devolver Digital, and uses none of the original game's art or characters.

## Screenshots

|                                 Main menu                                  |                                                                At the table                                                                 |
| :------------------------------------------------------------------------: | :-----------------------------------------------------------------------------------------------------------------------------------------: |
|              ![Main menu](docs/screenshots/desktop-home.webp)              | ![Match against the bot: a target column with the ghost die and +6, a destroyed die on the bot's board](docs/screenshots/desktop-game.webp) |
|                                 **Result**                                 |                                                              **Choose a bot**                                                               |
| ![Result window after a local match](docs/screenshots/desktop-result.webp) |                           ![Three bot difficulties: Easy, Medium, Hard](docs/screenshots/desktop-difficulty.webp)                           |

On a phone the table turns into one calm column, with your die and actions at the bottom within thumb reach:

<p align="center">
  <img src="docs/screenshots/phone-home.webp" alt="Main menu on a phone" width="210">
  <img src="docs/screenshots/phone-difficulty.webp" alt="Bot difficulty on a phone" width="210">
  <img src="docs/screenshots/phone-game.webp" alt="Match on a phone" width="210">
  <img src="docs/screenshots/phone-result.webp" alt="Result on a phone" width="210">
</p>

## What you can play

- **vs Bot** with three difficulties. The bot visibly weighs its columns before it moves.
- **Local PvP**: two players pass one device.
- **Private rooms**: create a room and share a six-character code or an invite link; the friend signs in and lands in
  your room.
- **Ranked 1v1**: a public queue with MMR. The allowed rating gap widens while you wait, and after 45 seconds any
  opponent will do. Turns are timed; three timeouts lose the match.
- **Choose a bot** by mode, with match history saved for signed-in players.
- **Settings**: sound, a score preview that shows what a move would add or destroy, and Reduce motion.

## How to play

Each player has a 3×3 board. On your turn you roll one die (1–6) and place it in any column that is not full.

- **Stack to multiply.** A value that appears `n` times in one column counts `value × n × n`:
  `[4, 1, 4] = 17`, `[6, 6] = 24`, `[3, 3, 3] = 27`.
- **Mirror to destroy.** Placing a value removes every die of that value from the opponent's column opposite.
- **End.** When either board is full, the higher total wins.

## Design

The look is called **Folk-Horror Night**: bone-white ink on dark paper, one red that always means "act here", a
blackletter for names and numbers, and an old-style serif for everything else. Desktop gets the decorated version
(double page frame, hatched shadows, sunburst, bare tree); the phone stays calm with thin outlines.

The table is quietly alive: dice tumble into the tray, land with a bounce, and burst into splinters when destroyed;
totals count up; candle light flickers over the page and a crow crosses it now and then. All of it stops under
Reduce motion (the system setting or the one in the game).

Mockups for every screen and state, the theme and the rules are in
[`docs/design/folk-horror-night`](docs/design/folk-horror-night/).

## How it is built

```
Browser ──► Next.js app on Vercel ──► Postgres (Prisma)
   │          pages, auth, REST API,
   │          bot and local games run in the browser
   │
   └──────► Socket.IO service on Render
              online and ranked matches; the server owns the game state
```

- **Rules engine** (`src/features/game/core`): pure functions for scoring, placement, destruction and the bot
  for games played in the browser. Online matches run on the realtime server's own authoritative engine.
- **Web app** (`src/`): Next.js App Router, React 19, Tailwind CSS v4 with design tokens, Zustand for game state,
  NextAuth with Google sign-in.
- **Realtime service** (`realtime/`): rooms, matchmaking, turn timers and reconnects with a grace period. The
  web app signs room tokens; the realtime service checks them and reports results back through an internal API.
- **Tests**: Vitest and Testing Library for rules, stores and components; Playwright for end-to-end flows,
  including two signed-in players joining a room by invite link.

| Folder           | What lives there                                                                                                 |
| ---------------- | ---------------------------------------------------------------------------------------------------------------- |
| `src/app`        | Routes: menu, game modes, online rooms, ranked, leaderboard, settings, API                                       |
| `src/features`   | One folder per feature (game, online, ranked, leaderboard, settings, home) with its components, hooks and stores |
| `src/components` | Shared UI (buttons, panels, tabs, switches) and the hand-drawn art                                               |
| `realtime/src`   | Socket.IO server: rooms, ranked queue, game engine, auth                                                         |
| `prisma`         | Database schema and migrations                                                                                   |
| `e2e`            | Playwright tests                                                                                                 |
| `docs/design`    | Design mockups and rules                                                                                         |

**Stack:** Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Zustand · Prisma 7 · PostgreSQL · NextAuth ·
Socket.IO · Vitest · Playwright · Vercel · Render

## Roadmap

- Error reporting (Sentry)
- More players: share on Reddit and game communities

## Local Development

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a local `.env` file:

```bash
cp .env.example .env
```

Required app variables:

- `DATABASE_URL` - Postgres connection string
- `AUTH_SECRET` - random secret used by NextAuth
- `AUTH_GOOGLE_ID` - Google OAuth client ID
- `AUTH_GOOGLE_SECRET` - Google OAuth client secret
- `NEXTAUTH_URL` - app URL, usually `http://localhost:3000`
- `REALTIME_INTERNAL_SECRET` - shared secret used between web app and realtime service
- `REALTIME_JWT_SECRET` - shared JWT secret for room tokens
- `NEXT_PUBLIC_REALTIME_URL` - realtime server URL, for local dev usually `http://localhost:4001`

Realtime-only variables:

- `WEB_ORIGIN` - allowed web origin, usually `http://localhost:3000`
- `WEB_API_URL` - base URL of the Next.js app, usually `http://localhost:3000`
- `REALTIME_GRACE_PERIOD_MS` - reconnect grace period, for example `60000`

Optional production variables:

- `UPSTASH_REDIS_REST_URL` - shared Redis REST URL for distributed rate limiting
- `UPSTASH_REDIS_REST_TOKEN` - shared Redis REST token for distributed rate limiting

### 3. Sync the database schema

For local development:

```bash
npx prisma db push
```

For a migration-based workflow:

```bash
npm run prisma:migrate -- --name init
```

### 4. Start the app

Start the Next.js app:

```bash
npm run dev
```

Start the realtime server in a second terminal:

```bash
npm run realtime:dev
```

Local URLs:

- web app: [http://localhost:3000](http://localhost:3000)
- realtime server: `http://localhost:4001`

If you only want bot or local mode, the realtime server is not required. For online rooms, it is required.

## Quality Checks

Run:

```bash
npm run test
npm run lint
npm run build
```

Optional:

```bash
npm run test:coverage
npm run format
npm run format:check
npm run prisma:generate
npm run prisma:studio
```

### End-to-end tests

The Playwright tests start the Next.js app themselves and sign players in through a test-only login
(`/test-auth`, enabled only for these runs). The online tests write users and rooms to the database, so point them
at a throwaway local database, never at production:

```bash
docker run -d --name dice-e2e-pg -e POSTGRES_PASSWORD=e2e -e POSTGRES_DB=dice -p 55432:5432 postgres:16-alpine
export DATABASE_URL="postgresql://postgres:e2e@127.0.0.1:55432/dice"
npx prisma db push
NEXTAUTH_URL=http://127.0.0.1:3107 AUTH_URL=http://127.0.0.1:3107 AUTH_TRUST_HOST=1 PLAYWRIGHT_PORT=3107 \
  npm run e2e -- --trace off
```

## Production Deploy

The app is split into two deploy targets:

- `Vercel`: Next.js app, auth, database access, REST APIs
- `Render`: Socket.IO realtime server

### Why realtime is separate

Vercel Functions are not suitable as a WebSocket server, so the Socket.IO server must run as a separate long-lived service.

### Recommended free setup

- Web app: `Vercel`
- Realtime server: `Render Web Service (Free)`

`Render Free` is fine for hobby usage and testing, but it spins down after inactivity: the first online game after a
quiet period waits about 30 seconds while the server wakes up.

The live realtime service is named `cult-of-the-lamb-realtime` on Render, but its URL is
`https://cult-of-the-lamb-dice-game.onrender.com` (check `/health`). Render sets the URL when the service is first
created, so it does not follow later renames.

## Deploy the Web App on Vercel

Required Vercel environment variables:

- `DATABASE_URL`
- `AUTH_SECRET`
- `AUTH_GOOGLE_ID`
- `AUTH_GOOGLE_SECRET`
- `NEXTAUTH_URL`
- `REALTIME_INTERNAL_SECRET`
- `REALTIME_JWT_SECRET`
- `NEXT_PUBLIC_REALTIME_URL`

Important:

- `REALTIME_INTERNAL_SECRET` must exactly match the value on Render
- `REALTIME_JWT_SECRET` must exactly match the value on Render
- `NEXT_PUBLIC_REALTIME_URL` should be the Render HTTPS URL shown on the service page (today `https://cult-of-the-lamb-dice-game.onrender.com`)

## Deploy the Realtime Server on Render

1. Open [https://dashboard.render.com/](https://dashboard.render.com/)
2. Click `New +`
3. Click `Web Service`
4. Connect GitHub
5. Select this repository

Use these settings:

- `Name`: `cult-of-the-lamb-realtime`
- `Runtime`: `Node`
- `Branch`: your production branch
- `Build Command`: `npm install`
- `Start Command`: `npm run realtime:start`
- `Instance Type`: `Free`

Render environment variables:

- `NODE_ENV=production`
- `SKIP_PRISMA_GENERATE=1`
- `WEB_ORIGIN=https://your-vercel-app-domain.vercel.app`
- `WEB_API_URL=https://your-vercel-app-domain.vercel.app`
- `REALTIME_INTERNAL_SECRET=<same value as on Vercel>`
- `REALTIME_JWT_SECRET=<same value as on Vercel>`
- `REALTIME_GRACE_PERIOD_MS=60000`

Notes:

- Do not set `PORT` manually on Render
- The realtime service does not need `DATABASE_URL`
- `SKIP_PRISMA_GENERATE=1` is required so the realtime service can install dependencies without Prisma setup
- For production-grade API rate limiting, configure `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` on the web app

## Scripts

- `npm run dev` - start Next.js in development
- `npm run realtime:dev` - start the realtime server locally
- `npm run realtime:start` - start the realtime server in production mode
- `npm run test` - run tests
- `npm run e2e` - run Playwright end-to-end tests (see "End-to-end tests")
- `npm run lint` - run ESLint
- `npm run build` - generate Prisma client and build the Next.js app

## Notes

- The web app signs realtime room tokens, and the realtime service validates them
- If realtime connection fails with `invalid signature`, check that `REALTIME_JWT_SECRET` matches on Vercel and Render
- If internal realtime persistence fails, check that `REALTIME_INTERNAL_SECRET` matches on Vercel and Render
