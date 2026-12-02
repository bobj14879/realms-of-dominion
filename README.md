# Realms of Dominion — Alpha v0.1.0
## The First Battlefield
A private, browser-based, two-player trading card game with territory control. HTML/CSS/JavaScript frontend, Node.js 22 server, Supabase Postgres persistence through its Data API. No external npm dependencies.

### What is included
- 40 playable definitions (18 Red, 18 Green, 4 neutral), including two commanders, basic resources, units, spells and relics; 40 replaceable SVG placeholder illustrations.
- 30-card decks including commander, singleton except repeatable basic resources; two starters included with every account. Searchable catalog and saved custom deck editor.
- 40 capital health, seven-card opening hand, resource production, five territories, two-stage uninterrupted capture, movement, combat, capital attacks, win/loss and concession.
- Username/password registration, sign-in/out, optional shared invite code, password change, persistent sessions, private two-player room codes, match history and resume. No email/password reset in this release.
- Server-owned match state, hidden opposing hand and deck order, turn/phase/target validation and revision checking.
- GitHub → Render automatic deployments; version check in browser; persistent Supabase database. Single server instance only.

### Quick local start
Install Node.js 22 (22.16.0 tested). From this folder:
```sh
npm ci
npm test
npm start
```
Visit http://localhost:3000. Use two browser profiles or a private window to register two independent users, then create and join a room. The local-only `data/state.json` file survives local restarts; do not commit it. To customize local port or registration code, copy `.env.example` to `.env` and edit. If Supabase credentials are set, cloud storage is used instead. The server refuses local storage when running on Render.

### One-time online deployment
1. Create a new **private GitHub repository** called `realms-of-dominion` with branch `main`. Extract the ZIP, then upload its contents (not a nested folder) so `package.json`, `render.yaml`, and `supabase.sql` are at the repository root. Never commit `.env` or database keys.
2. Create a Supabase project on the free plan. In **SQL Editor** open a new query, paste the entire `supabase.sql` from this repository and run it. It creates and seeds `public.rod_state`, enables RLS and grants server access only. Keep the Data API enabled.
3. In Supabase project settings / API keys, copy the project URL (https://YOUR_PROJECT_REF.supabase.co) and a **secret** `sb_secret_...` key. A legacy `service_role` key also works if available; do not use the publishable/anon key. Never give the secret to players.
4. In Render, create a **Blueprint** connected to the GitHub repository and branch `main`. Render reads `render.yaml`. Enter `SUPABASE_URL`, `SUPABASE_SECRET_KEY` and a shared `INVITE_CODE` of your choosing. If using a manual Web Service instead, choose Node runtime, free instance, `npm ci && npm test` build command, `npm start` start command, `/health` health check, branch `main`, and **Auto-Deploy: On Commit**. Add the same environment variables and `NODE_VERSION=22.16.0`.
5. After the build, visit the Render URL. `/health` should report `storage: "supabase"`, `version: "0.1.0"`. Register two accounts, create a match, and share its eight-character code. Keep the shared invite code within your group.

Render and Supabase free tiers can have cold starts, quotas and inactivity limits; no guaranteed uptime. Do not turn on a second Render instance: alpha storage is a single durable snapshot with revision checking, designed for a small group. No actual cloud deployment or cloud credentials were available during development.

### Every future update
Commit updated files to the same `main` branch, increment `package.json`, `package-lock.json`, and `VERSION` in `src/cards.js` together (vX.X.X in UI). Render automatically builds, runs tests, and deploys. The client polls `/health` every 30 seconds for a new version and offers a reload. Do not reset Supabase or rerun destructive SQL. Database setup is idempotent. Existing matches contain schema 1; implement migrations before changing that contract. Never reuse a card ID or remove a definition referenced by saved matches. For changes affecting existing matches, either preserve rules compatibility or implement a versioned match engine. See `docs/DEVELOPMENT.md`.

### Source and scope notes
The project roadmap specifies eight colors overall, with only Red and Green playable for v0.1.0, 40 cards, 2 commanders, 5 territories, 30-card singleton decks, 40 capital health, 7-card opening hand, 1 resource play and 1 draw per turn. Recovered turn phases and capture timing are preserved. The original roadmap DOCX and prior art ZIP were not accessible; missing card stats, Green spell/relic/resource names, neutral names, territory names and some detailed rules were reconstructed rather than verified. SVGs are symbolic placeholders, not the previous original illustrations. `docs/DEVELOPMENT.md` explains replacement. No full 30-update implementation is implied: future colors, four-player Commander, persistent collection progression, matchmaking, and commander recasting remain future work.

### Reference links
- https://render.com/docs/blueprint-spec
- https://render.com/docs/deploys
- https://supabase.com/docs/guides/api
- https://supabase.com/docs/guides/getting-started/api-keys
