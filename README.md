# Realms of Dominion — Alpha v0.7.0
## Hollow and Beyond · cumulative v0.4–v0.7 release
Built from the actual v0.3.1 Foundations Reforged source. Includes all 300 collectible definitions (150 previous + 30 from v0.4 + 60 from v0.6 + 60 from v0.7), 22 commanders, 10 tokens, 40 legal preset decks and two battlefields. Existing accounts, private matches, deck IDs, and Render/Supabase configuration are retained. See `docs/RELEASE_AUDIT_v0.7.0.md` for implementation coverage and outstanding roadmap items. This is a playtest build, not a certification of complete roadmap compliance.

### Update your existing GitHub repository
1. Back up your repository and database. Extract the ZIP at the root of `bobj14879/realms-of-dominion`, replacing corresponding source files. If you already imported art, preserve `public/art/pack/` and your existing mappings in `src/art-map.js` (merge with this release's mapping, not replace original assets with placeholders).
2. Commit all updated files to `main`. Render runs `npm ci && npm test` then `npm start` automatically when auto-deploy is enabled.
3. Keep existing environment variables: `NODE_VERSION=22.16.0`, `SUPABASE_URL`, `SUPABASE_SECRET_KEY` (or `SUPABASE_SERVICE_ROLE_KEY`), `INVITE_CODE`. **Do not reset `rod_state`, recreate accounts, or replace your database.** No new SQL migration is required for the current JSON state adapter.
4. Check `/health` for `version: "0.7.0"` and `storage: "supabase"` on the hosted site. Sign in and add new presets in Deck Forge. Choose Grand Commander (100) or Skirmish (30), select either map, then create/join a lobby. Both players ready; host starts. Local guest play remains available. Older-rule online snapshots are archived; owners may mark unfinished older matches no-contest. Local v0.3.1 snapshots remain at their old keys; start a new v0.7 match.
5. If necessary, revert the GitHub commit to roll back code. Export a DB backup before upgrading: v0.7 match snapshots are not compatible with old engines. Old snapshots remain in storage. Do not roll back by deleting database rows.

### Artwork — incomplete; original ZIPs required
The original art archives could not be materialized from the project library. The distributed ZIP uses existing symbolic placeholders plus new explicitly labelled placeholder SVGs. It does not contain the actual painted illustrations. Run the importer with the consolidated compendium and the v0.6 and v0.7 packs if available (or supply the individual original packs instead):

```sh
python tools/import-art.py path/to/compendium.zip path/to/v06-art.zip path/to/v07-art.zip --strict
npm run test:art
```

Use actual downloaded filenames. The importer matches stable IDs, stores images in `public/art/pack/`, and writes `src/art-map.js` and `docs/art-import-report.json`. Manual mapping JSON can resolve ambiguity. It checks 310 card/token mappings and nine unique territory names. Deck covers, symbols, UI frames and other visual integration remain outstanding. `npm run test:art` intentionally fails until mapped art exists; it is not part of the coding build gate.

### Run locally
Node 22+ and optional Python 3 (art importer only). Copy `.env.example` to `.env` or leave it absent for local file storage; never commit secrets.

```sh
npm ci
npm test
npm start
```

Open `http://localhost:3000`. Select Guest for local matches or create a username/password account. Local server state defaults to `data/state.json`. On Render configure Supabase (existing `supabase.sql` creates the original storage table without replacing existing rows). Passwords are salted and hashed with scrypt; sessions are server-owned. Existing HTTP polling is retained instead of a breaking Socket.IO / Supabase Auth migration.

### Verification
`npm ci && npm test` on Node 22.16.0 passes 304 tests. The suite includes the prior 130 regressions, 24 expansion scenarios, and 150 individual new-card cast/resolve checks. HTTP integration exercises account creation, private lobby ready/start, priority, duplicate IDs, restart recovery, deck revisions and match results. These are not exhaustive effect or balance tests. Browser navigation to localhost was blocked by the environment, and live Render/Supabase were not exercised. See the audit for specific remaining gaps.
