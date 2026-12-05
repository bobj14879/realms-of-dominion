# Realms of Dominion — Alpha v0.10.2
## The Grand Library · artwork folder reorganization
Continues v0.10.0 without changing game rules. Includes 430 collectible definitions, 42 commanders, 13 tokens, 4 alternate faces, 80 preset decks (44 Grand Commander, 36 Skirmish), eight colors, 14 alliances and two maps. See `docs/RELEASE_AUDIT_v0.10.0.md` for coverage and limitations. This is a testable alpha, not a completed compliance certification.

### Update your existing GitHub repository
1. Back up your repository and database. Extract the ZIP at the root of `bobj14879/realms-of-dominion`, replacing corresponding source files. See `docs/ARTWORK_LAYOUT.md` for the safe replacement procedure, especially if you previously imported original art. Remove obsolete flat placeholder files; uploading replacements alone does not delete old GitHub paths.
2. Commit all updated files to `main`. Render runs `npm ci && npm test` then `npm start` automatically when auto-deploy is enabled.
3. Keep existing environment variables: `NODE_VERSION=22.16.0`, `SUPABASE_URL`, `SUPABASE_SECRET_KEY` (or `SUPABASE_SERVICE_ROLE_KEY`), `INVITE_CODE`. **Do not reset `rod_state`, recreate accounts, or replace your database.** No new SQL migration is required for the current JSON state adapter.
4. Check `/health` for `version: "0.10.2"` and `storage: "supabase"` on the hosted site. Sign in and add new presets in Deck Forge. Choose Grand Commander (100) or Skirmish (30), select either map, then create/join a lobby. Both players ready; host starts. Local guest play remains available. Existing v0.10.0 matches and local save keys remain compatible: the gameplay ruleset is still 0.10.0. Earlier incompatible rulesets retain their existing archive behavior.
5. If necessary, revert the GitHub commit to roll back code. Export a DB backup before upgrading: v0.10 match snapshots are not compatible with old engines. Old snapshots remain in storage. Do not roll back by deleting database rows.

### Artwork — incomplete; original ZIPs required
The original art archives could not be materialized from the project library. The distributed ZIP uses existing symbolic placeholders plus new explicitly labelled placeholder SVGs. It does not contain the actual painted illustrations. Run the importer with the cumulative v0.10 compendium (or supply individual original packs):

```sh
python tools/import-art.py path/to/Realms_of_Dominion_Alpha_v0.10.0_Art_Compendium.zip --strict
npm run test:art
```

Use actual downloaded filenames. The importer matches stable IDs, stores images in versioned `public/art/sets/` parts, and writes `src/art-map.js` and `docs/art-import-report.json`. Manual mapping JSON can resolve ambiguity. It checks 443 card/token mappings, four alternate faces and nine unique territory names. Deck covers, symbols, UI frames and other visual integration remain outstanding. `npm run test:art` intentionally fails until mapped art exists; it is not part of the coding build gate.

### Run locally
Node 22+ and optional Python 3 (art importer only). Copy `.env.example` to `.env` or leave it absent for local file storage; never commit secrets.

```sh
npm ci
npm test
npm start
```

Open `http://localhost:3000`. Select Guest for local matches or create a username/password account. Local server state defaults to `data/state.json`. On Render configure Supabase (existing `supabase.sql` creates the original storage table without replacing existing rows). Passwords are salted and hashed with scrypt; sessions are server-owned. Existing HTTP polling is retained instead of a breaking Socket.IO / Supabase Auth migration.

### New library tools
Open Grand Library from the hub for the searchable catalog, commander archive, deck analytics, suggestions, comparison, hand simulation and rules codex. Use Deck Forge for custom decks, draft storage, JSON/text import/export and unlisted snapshot sharing. Practice starts a local match without recording account results. Shared links are bearer links: anyone with a link may see the sanitized snapshot until revoked.

### Verification
`npm ci && npm test` on Node 22.16.0 passes 319 tests: all 316 v0.10.0 tests and three artwork layout / compatibility tests. Synthetic artwork import and legacy migration were also checked separately. The HTTP integration test additionally checks frozen share snapshots, cross-account denial, restart persistence and revocation. HTTP integration tests verify the new app version and asset serving. The separate art gate fails because no original art was accessible. Browser navigation was blocked by the environment; complete browser matches, live Render/Supabase and balance remain unverified. Read the release audit before deploying.

### v0.10.2 UI artwork
Both v0.5.0 and v0.10.0 now ship actual SVG interface fallback assets in their own release folders. The original art compendium is not bundled. See `docs/UI_ART_FALLBACKS.json` and `docs/ARTWORK_LAYOUT.md`.
