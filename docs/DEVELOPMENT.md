# Developer handoff — v0.1.0
## Module ownership
| File | Responsibility |
|---|---|
| `src/cards.js` | Stable card IDs R001–R018/G001–G018/N001–N004; color identities, stats, effects, art path, deck validation, territory names, release version. |
| `src/game.js` | Pure-ish authoritative match engine. `createGame`, `act`, `view`; receives a cloned state during a transaction. Rules/effects are centralized. |
| `src/store.js` | Single-instance write queue, JSON local fallback and Supabase REST snapshot compare-and-swap. Mutations commit atomically or are rejected. |
| `src/server.js` | HTTP API, session cookies, scrypt password hashing, lobby, room membership, authorization, static files. |
| `public/app.js` | Browser UI, account, catalog, editor, match selection and polling. It never decides rules. |
| `public/style.css` | Responsive dark fantasy UI. |
| `public/art/` | One SVG placeholder per card, named after stable card ID. |
| `supabase.sql` | Initial database schema and least-exposed table grants. |
| `tests/` | Rule unit tests and two-account API/restart integration test. |

## Art integration
Original art pack files were not accessible. This repository includes distinct symbolic SVG placeholders named by card ID. Replace each asset with its corresponding original image (do not map by visual guess). To use PNG/WebP, copy files to `public/art/R001.webp` etc. and set each card's `art` property in `src/cards.js` to that path, or change the `add` function if every card uses the same extension. Browser renders art in a consistent cropped frame, with live name/cost/stats/rules separate from illustration. Never embed baked card text in an image intended as illustration. Add real territory/banner artwork as separate assets in future patches.

## Rule choices made for this reconstructed alpha
- Two-player linear battlefield: capital, three adjacent frontiers, capital. Host acts first. A single resource pool represents a commander's color; neutral cards can be paid with it. Basic resources are an explicit singleton exception. A player may deploy at any uncontested owned territory. Only an approach tile can assault the enemy capital; clear all enemy defenders there and at the capital first.
- Preparation/Production are automatic; Development, Mobilization, Combat, Dominion and End are explicit. Damage persists; retaliation is simultaneous. Units can move and attack once when ready; Haste allows acting on arrival. Movement out of contested tiles is forbidden. Guardian blocks attacks on other units in its territory, not spell targeting. Ranged attacks can target one tile away. Relics are persistent; removal is not in this set. Captured tiles retain ownership while vacant. Capture progress is interrupted immediately if contested or vacated. Win by capital destruction, opponent deck exhaustion or concession.
- Commander is once per match; no tax or recast in alpha. The deck includes 29 library cards plus commander. Starter list is all legal unique nonbasic cards plus basic resources up to 29. With a small pool, deck customization is limited to omitting nonbasics in favor of basics.
- No AI, email recovery, guest accounts, ranked matchmaking, mulligan, chat, spectators, four-player mode, or production hardening. Accounts use a username and hashed password; sessions expire after seven days. Registration can require a shared code. Match history is stored but there is no cleanup/archival UI yet. No extra security beyond the baseline (not audited).

## Data model and future migration
The `rod_state` row is `{id, revision, payload}`. Payload schema 1 contains `users` keyed by UUID, `sessions` keyed by SHA-256 token hash, `rooms` keyed by 8-character hex code. Users hold salt/password hash/decks, rooms hold member deck snapshots and active game, sessions contain user and expiry. Each accepted mutation clones, validates, persists, then publishes state. The revision condition prevents lost writes; a conflict reloads and rejects the action. Only one app instance is supported; polling reads in-memory snapshots and do not call Supabase. For larger deployments, normalize tables into users/decks/matches/actions, implement row-level revisions and transactional SQL, and move auth to a dedicated provider if needed.

## API contract
`GET /api/meta`, `GET /api/me`, `POST /api/register`, `/api/login`, `/api/logout`, `/api/password`, `/api/decks`, `/api/decks/delete`, `GET /api/rooms`, `GET /api/rooms/:code`, `POST /api/rooms/create`, `/api/rooms/join`, `/api/rooms/action`. POSTs require JSON. Action carries `{code,version,action}`; the server rejects stale room revisions, invalid phases and non-member access. User identity comes only from session cookie. Public game view replaces opposing hand/decks with counts. Do not expose store payload to the client.

## Release checklist
1. Bump three version values consistently; keep stable IDs.
2. Add tests for all new engine effects and verify past saved schema.
3. Run `npm ci && npm test`, then smoke-test two independent browsers locally.
4. Commit to main; verify Render deploy and `/health` reports expected version and Supabase storage.
5. Reopen an existing match and verify two players can take turns. Never delete the database to resolve an application bug.

## Known verification limits
Local tests exercise engine, HTTP session/account flows and file-backed restart recovery. Cloud operation depends on user's actual Supabase project configuration, secret and Render settings; neither was accessible for live validation. The reconstructed balance has not been playtested extensively. Artwork is not the original pack. Rules can be revised against the original document once supplied.

Browser smoke test was attempted in the development sandbox, but Chromium navigation to the local server was blocked by the environment (ERR_BLOCKED_BY_ADMINISTRATOR). The HTTP integration test passed; manual browser playtesting remains required.
