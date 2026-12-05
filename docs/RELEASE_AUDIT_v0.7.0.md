# Cumulative release reconciliation — v0.7.0

Sources: Alpha v0.4.0 Kingdoms and Conquest (9 pages), v0.5.0 The Online Foundation (8 pages), v0.6.0 Sanctum and Arcanum (10 pages), v0.7.0 Hollow and Beyond (11 pages), and actual v0.3.1 code. `expansion-catalog.json` records the 150 new definitions transcribed from the outlines (ID, name, type, cost, stats, effect, text, rarity, metadata). No IDs were recycled.

| Release | Cards | Commanders | Tokens | Presets | Maps |
|---|---:|---:|---:|---:|---:|
| v0.3.1 base | 150 | 10 | 4 | 14 | 1 |
| v0.4 | 180 | 10 | 4 | 16 | 2 |
| v0.5 | 180 | 10 | 4 | 16 | 2 |
| v0.6 | 240 | 16 | 7 | 28 | 2 |
| v0.7 | 300 | 22 | 10 | 40 | 2 |

## v0.4 — Kingdoms and Conquest
Implemented: 30 card definitions (12 structures), selectable Frontier and Borderlands; 9-region canonical Frontier adjacency; 2/3 capital slots, 1 ordinary slot, 0 Nexus slots; structure stack placement, demolition, persistent damage, repair, prevention, capture destruction; three capital paths, forward deployment and fallback, siege targeting/blocking, natural/structure resource cap +2, corruption-compatible production, Dominion claim after capture triggers, reset on interruption; two conquest presets using deterministic lowest-ID removal. Capital index 0 and 4 and earlier stable art IDs were retained for compatibility. Frontier route list rather than exact artistic map is used. Production source selection is automatic (all sources generate same mono-color resource); separate optional production choices and triggers have not undergone exhaustive timing verification. Some entry/block/damage ordering remains simplified; generalized typed permanent IDs are not complete. No full balance playtest.

## v0.5 — Online Foundation
Implemented/retained: username/password accounts, invite code, hashed passwords, sessions, server-owned shared engine, protected per-player view, 30 saved decks, deck revision validation when supplied, private 8-character hex rooms, ready flags, host start, pregame leave/close and expiration, matching-format decks and map, one-active-current-rules match check on lobby start, idempotent action ID hash and replay response (current view rather than exact original acknowledgement), optimistic room version and atomic state adapter, restart resume, local guest, no-contest archive for old matches, match history and win/loss/draw counts. Older rooms/decks/accounts retain their stored schema. Do not expose private match state via Supabase.

Deliberate infrastructure compatibility decision: retained existing native Node HTTP endpoints, polling, and JSON `rod_state` adapter with scrypt auth, instead of introducing Express/Socket.IO, Supabase Auth email verification/recovery, normalized relational schema and entitlement tables. Full account deletion/profile administration, timers/timeout adjudication, moderation, richer presence, revisioned drafts, dedicated catalog publication, complete action logs, exact prior acknowledgements, and advanced lobby reconfiguration remain incomplete. This is for a small private friend group, not a production-scale security certification. Live hosted environment not tested.

## v0.6 — Sanctum and Arcanum
Implemented: 60 printed definitions, six commanders, White/Blue basics and symbols, three token templates, six Grand and six Skirmish recipes, Sanctuary targeting check at commitment/resolution, player and creature shields, healing triggers, counter spell targeting (including countering counters and commanders), bounce with commander zone choice, private top-deck reorder, draw, new structures and token/commander hooks. Resource amounts are mono-color aggregate, with printed colored costs represented in the data; general multicolor source allocation remains future work. Shields aggregate remaining amount rather than ordered source records; not every partial multi-target case or static/trigger timing is fully certified. Private inspect prompts are sequential top-card selection rather than drag-and-drop. No full matchup playtest.

## v0.7 — Hollow and Beyond
Implemented: 60 printed definitions, six commanders, two basics, three token templates, twelve presets; sacrifice/life costs, drain, resurrection, Gravecast alternate casting and exile replacement, corruption 0–3 with suppression/cleansing, phase-out/phase-in, teleport, permanent and temporary exile, durable next-Preparation schedule, related triggers, HUD and discard/exile controls. Phased units stored separately to exclude from occupancy and targeting. Temporary exile has individual return records; other discard/hand/permanent zone entries are not fully generalized. Some effects that ask players to select a territory or a discard target on a triggered ability instead choose a deterministic eligible target (e.g. Rotwood Stalker, Blight Altar, Lord of the Crypt, Riftway Stalker); Voidward Spire currently automatically selects a friendly creature rather than offering a decline. Exact target-count/partial-target handling and scheduled-state edge cases still need refinement. The existing v0.2 and v0.3 remaining advanced timing/identity issues are not all closed. No broad balance playtest.

## Testing and art
- `npm ci && npm test`: 304/304 passing on Node v22.16.0. 130 adapted prior regression tests (original 150 numerical comparison retained, new total assertions updated), 24 expansion scenarios, and 150 new definition cast/insufficient-cost/resolution checks. The latter are smoke tests, not exhaustive positive/negative tests for each ability. HTTP scenario includes actual local server restart and persistence, ready/start, idempotence, deck revisions, result history.
- Browser test: Chromium/Playwright navigation to localhost returned `ERR_BLOCKED_BY_ADMINISTRATOR`; interactive visual/manual testing not verified. JavaScript syntax and local HTTP integration pass. Live Render and Supabase not tested.
- `npm run test:art`: 0/310 original card/token art mappings and 0/9 territory mappings in this ZIP. Actual archive materialization denied; no original paintings integrated. Placeholders are not completion of the artwork requirement. The importer and separate strict validator include all new IDs. Deck cover, frame, map artwork and icon work remains.
- Version package/lock, server health, catalog and ruleset: 0.7.0. Old matches are archived rather than silently upgraded. No schema reset.

## Release status
A cumulative playable code build with partial roadmap compliance, not all acceptance gates satisfied. Prioritize actual artwork import, visual two-account testing on both maps, full ability-by-ability verification, then outstanding rules and infrastructure before expanding to 0.8.
