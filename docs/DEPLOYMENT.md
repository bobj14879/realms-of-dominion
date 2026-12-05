# Deployment v0.3.1

## v0.10.0
Use the existing Render `npm ci && npm test` / `npm start` commands and Node 22.16.0. Back up Supabase before updating; do not reset the JSON state row. Older ruleset matches are archived. Health reports v0.10.0. Live deployment not tested.

Existing Render service: keep `main`, Node 22.16.0, build `npm ci && npm test`, start `npm start`, health `/health`, auto deploy on commit. Keep `SUPABASE_URL`, `SUPABASE_SECRET_KEY` (or legacy service-role key), `INVITE_CODE`. Never commit keys. Same database and single Render instance. Do not reset `rod_state`. To create a new deployment, create Supabase project, run included non-destructive `supabase.sql`, enable Data API/public schema; create Render Blueprint with `render.yaml` and fill env vars. A 404 at startup usually means project URL/schema/table issue; check Supabase URL and SQL. No live cloud credentials used in tests. Confirm health, register/sign in, create matching-format room and finish match after deployment. Keep old art map if earlier assets already imported.

## v0.7.0 cumulative supplement
See `RELEASE_AUDIT_v0.7.0.md`, `COLOR_IDENTITIES.md`, `ONLINE_PROTOCOL.md`, `expansion-catalog.json`, `src/cards.js`, `src/game.js`, `tests/expansion.test.js` and the current README. This supplement supersedes earlier release counts and deployment version; older sections describe historical baseline. Both formats and both maps are supported; ruleset 0.7.0 archives incompatible earlier matches.

## v0.10.1
Asset-only patch. Same Render build/start commands, no database migration. `/health` reports 0.10.1 while match ruleset remains 0.10.0. Follow `ARTWORK_LAYOUT.md` to remove obsolete flat files and migrate any existing originals before committing.
