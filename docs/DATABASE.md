# Database

## v0.10 additive state
Existing user records gain optional cardPreferences and deck metadata. Top-level shares holds hashed token keys and sanitized snapshots; no destructive migration. Existing JSON adapter remains; relational tables from roadmap not installed.

`public.rod_state` stores `id=alpha`, revision and JSON payload with schema 1, users, sessions and rooms. No v0.3.1 SQL migration. Password hashes/salts and session token hashes are server-only. Server compares revision before committing. Back up the payload before release; never run destructive initialization. New matches use rulesetVersion 0.3.1; previous snapshots remain in database and are read-only. Old personal decks are not overwritten. Local guest decks and v031 match snapshots live in browser localStorage.

## v0.7.0 cumulative supplement
See `RELEASE_AUDIT_v0.7.0.md`, `COLOR_IDENTITIES.md`, `ONLINE_PROTOCOL.md`, `expansion-catalog.json`, `src/cards.js`, `src/game.js`, `tests/expansion.test.js` and the current README. This supplement supersedes earlier release counts and deployment version; older sections describe historical baseline. Both formats and both maps are supported; ruleset 0.7.0 archives incompatible earlier matches.
