# TRACE — The Hidden Pattern

TRACE is a daily deduction game for Reddit Interactive Posts, built with Reddit's official Devvit React starter, React, Hono, TypeScript, Vite, and Devvit Redis. The client never receives answer positions until the daily challenge is complete; Redis is the authority for attempts, scores, streaks, and leaderboard state.

## Local setup

Use Node 22 or newer. The checked-in starter uses Devvit 0.15.4 packages and the installed CLI was 0.15.6 during implementation.

```bash
npm install
npm run test:types
npm run lint
npm run test:unit
npm run build
```

Authenticate once, then playtest in a Reddit development subreddit:

```bash
npm run login
devvit playtest
```

The first playtest flow asks for the subreddit and creates a temporary post. Open the inline post to see the splash view, then enter the expanded game view. Test with two Reddit accounts to verify shared daily puzzle data and separate Redis progress.

## Upload and launch

```bash
npm run deploy
npm run launch
```

`deploy` type-checks, lints, runs unit tests, builds the Devvit bundle, and uploads it. `launch` publishes the uploaded version for Reddit review. Use a test subreddit before launch. Moderator menu action “Create TRACE daily puzzle” creates another Interactive Post.

## Architecture

`src/client` contains the splash and game entrypoints. `src/server/routes/api.ts` contains the `/api/init`, `/api/guess`, `/api/hint`, `/api/stats`, and `/api/leaderboard` handlers. `src/server/core/storage.ts` contains Redis reads/writes and streak/leaderboard updates. `src/shared/puzzles.ts` contains curated verified puzzles and validation; `src/shared/scoring.ts` contains the five-attempt score curve and selection validation.

All daily identity uses `YYYY-MM-DD` derived from `new Date().toISOString().slice(0, 10)` on the server. Player keys include the authenticated Reddit user identity, so refreshes cannot reset progress and one user cannot score on behalf of another. The server rejects completed challenges, duplicate guesses, malformed indices, and guesses after the fifth attempt.

## Troubleshooting

If `devvit playtest` cannot open the post, verify `npm run build` succeeds and that `devvit.json` points to `dist/client` and `dist/server/index.cjs`. If Redis calls fail, confirm the app has `permissions.redis: true` and that the playtest install was upgraded after configuration changes. If daily state looks stale during development, use a different test account or wait for the UTC date boundary; do not clear Redis in production because completed challenges are intentionally immutable.

The initial release uses a finite curated puzzle set and cycles it by UTC date. Add new verified entries to `PUZZLES` before launch to expand the daily calendar. Run `npm run test:unit` after editing puzzle data.
