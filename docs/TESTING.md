# Testing — v0.3.1

## v0.10.0
316 coding tests pass (including expanded HTTP snapshot sharing test); see test-results-v0.10.0.txt. Original art gate remains failing by design until files are imported. Full browser/balance tests not completed.

Run `npm ci && npm test` on Node 22.16.0. Existing regression tests were corrected where they encoded incorrect v0.1 values/map. New `roadmap.test.js` checks independent numeric fixture for all 150 IDs, original names/printed costs, exact presets, adjacency/deployment/movement, original spells/commander abilities, economy, hand limits, multi-blocker combat, commander zone transitions, legendary artifact choices, private search and stale action, public events and conservative auto-pass. The 80 v0.3 smoke cases still test cast, cost rejection, resolution. HTTP test uses temporary file storage and checks login, room actions, private hands and restart. Passing tests do not imply all abilities exhaustively tested or balanced.

`npm run test:art` is a separate gate and deliberately fails with placeholders. Run it after importing original artwork. Inspect original image mapping manually. Full manual matches, live Supabase/Render and balance remain separate release gates.

Actual build: 130/130 tests passed with Node 22.16.0. JavaScript and importer syntax checks passed. A Chromium smoke test was attempted against the local server but navigation returned `ERR_BLOCKED_BY_ADMINISTRATOR` before page load. UI functionality is therefore source-reviewed, not browser-certified. `npm run test:art` returned exit 1 because the original archives were inaccessible and no imported mappings are included. See `art-coverage-v0.3.1.json`.

## v0.7.0 cumulative supplement
See `RELEASE_AUDIT_v0.7.0.md`, `COLOR_IDENTITIES.md`, `ONLINE_PROTOCOL.md`, `expansion-catalog.json`, `src/cards.js`, `src/game.js`, `tests/expansion.test.js` and the current README. This supplement supersedes earlier release counts and deployment version; older sections describe historical baseline. Both formats and both maps are supported; ruleset 0.7.0 archives incompatible earlier matches.
