# Development notes — v0.3.1
The v0.3.0 source is the baseline; the original three roadmap documents and audit define the corrections. Existing account/online functionality intentionally predates planned v0.5. Stable card IDs, existing account/deck IDs and database envelope schema 1 are preserved; do not silently change rules within a live match.

## Architecture
- `src/cards.js`: canonical 150 collectible definitions, four token templates, eight reserved resource identities, two formats, exact preset recipes and symmetric territory routes. `src/art-map.js`: stable asset lookup. The two implemented colors use one mono-color mana pool; no multicolor payment planner yet.
- `src/game.js`: deterministic shared engine. `act` mutates a draft; server/local client clone and commit only on success. `view` masks deck order, opposing hand and private choices. `src/server.js`: auth, room revisions and deck validation. `src/store.js`: serialized atomic writes with Supabase revision comparison. `public/app.js`: UI, account/guest deck storage, room polling, local privacy.
- New game ruleset `0.3.1`, match schema 3; database schema 1 unchanged. Older matches read-only archived; preserve old local storage keys.

## Remaining limitations
- Original artwork inaccessible; `npm run test:art` separately flags missing imports. It cannot verify image semantics. Other UI assets/deck covers not fully integrated.
- Generalized artifact identity, ownership/control transfer, player-level prevention, recovery from exile/discard, multicolor identity/payment, event-driven replay, complete delayed-trigger/event batching, and every optional effect are not full production implementations. Zone transitions are engine helpers; no current card has exile/bounce/tuck. Legendary artifact duplicates use a keep-existing/keep-new choice, not independent persistent object IDs.
- Interactive APNAP trigger ordering and target choices are implemented for grouped triggers; ordering is bottom-first within each controller. Combat damage assigns lethal in chosen order, remaining to final target; the UI lets a player prioritize an individual blocker/attacker, not manually allocate arbitrary amounts. Some response and trigger edge cases remain untested. Conservative auto-pass stops if a potential action exists; local device handoff is never skipped.
- All 150 card costs and base stats checked against independently transcribed audit fixture. All 80 v0.3 additions have cast/cost/resolution smoke coverage, but not every positive/negative ability interaction. Full manual balance and live Render/Supabase deployment require actual playtesting. See reconciliation and test reports.

## v0.7.0 cumulative supplement
See `RELEASE_AUDIT_v0.7.0.md`, `COLOR_IDENTITIES.md`, `ONLINE_PROTOCOL.md`, `expansion-catalog.json`, `src/cards.js`, `src/game.js`, `tests/expansion.test.js` and the current README. This supplement supersedes earlier release counts and deployment version; older sections describe historical baseline. Both formats and both maps are supported; ruleset 0.7.0 archives incompatible earlier matches.
