# Changelog

## v0.10.2 — Interface set folders

- Add v0.5 and v0.10 vector UI fallback assets, wire backgrounds and library tab icons, retain original card artwork paths and v0.10.0 ruleset.
- Original art archive still unavailable.

## v0.10.1 — Artwork organization
- Move all 447 fallback images to release-set folders, with at most 40 IDs per part. Imported illustrations use separate originals subfolders; extras are sharded at 80 files.
- Route card and alternate-face art through stable `src/art-layout.js`. Old flat SVG URLs redirect to the moved placeholders.
- Update import, strict coverage verification and optional legacy-art migration. Preserve the gameplay ruleset and save keys at v0.10.0; no database migration.
- All 319 automated tests pass. Synthetic imports verified with 170 extras and a legacy mapped image; original artwork archives were not included in the input package.

## v0.10.0 — The Grand Library
- Cumulative v0.8/v0.9 expansions: 130 new cards, 20 commanders, three tokens, four alternate faces, 40 additional presets.
- Equipment, supply links, transform, Formation, mobile structures, hybrid/dual resources, multicolor identity.
- Grand Library, deck drafts/analytics, search, opening hands, import/export, unlisted shares, codex and local practice.
- 316 coding tests pass; original artwork and some roadmap effects remain incomplete. See release audit.


## v0.3.1 — Foundations Reforged
- Restored exact core card catalog and corrected starter/variant decks.
- Canonical territory routes, economy, capital deployment and assault; original abilities and seven-card cleanup.
- Added grouped trigger ordering, multi-blocker damage order, owner search and commander zone decisions, public event IDs.
- Added local guest play, settings, patch notes and conservative priority passing.
- Retained account data and old snapshots; no SQL reset. Art archive inaccessible; strict importer/checker provided. See reconciliation report.

v0.3.0 — The Rise of Commanders
- Added R031–R064, G031–G064, N011–N022; 150 collectible cards and four token templates. Original 70 IDs and effects preserved except timing integration. Mythic new commanders and printed colored costs.
- Grand Commander (100) and Skirmish (30), ten exact Grand deck recipes, mulligans, commander tax, owner return choices, commander combat damage threshold, legendary creature choice, Second Development.
- Added resource artifacts, token/counter/reaction/capture/attack/block trigger hooks, static modifiers, private discard choices and targeted trigger selections, new spells and abilities.
- Updated browser HUD, deck editor, presets, sample draw, JSON import/export, room format validation, archive labeling and local save key. Existing accounts/decks and Supabase row remain; new accounts have four starters.
- Added card-level cast smoke tests plus focused rules tests. Original artwork unavailable in build workspace; generated placeholders and updated importer. Browser navigation blocked; no cloud deployment or balance playtest performed.
## v0.2.0 — The Rules Engine
70 cards, four tokens, stack, priority, reactions, resource exhaustion, shields/counters, combat windows, capture interruption, local play and account multiplayer.
## v0.1.0 — The First Battlefield
40 cards, first two commanders, territory-based combat, accounts, persistent rooms and Render setup.

## Alpha v0.7.0 — Hollow and Beyond (cumulative v0.4–0.7)
- v0.4: 30 definitions, Kingdom Frontier, structures, capital paths, siege, forward deployment, Dominion, two conquest decks.
- v0.5: private ready lobbies, host start, revision checks, duplicate action IDs and match record, preserving existing accounts/persistence.
- v0.6: White/Blue, 60 definitions, six commanders, three tokens, 12 decks; counterspells, Sanctuary, shields, bounce, inspect/reorder.
- v0.7: Black/Purple, 60 definitions, six commanders, three tokens, 12 decks; sacrifice, drain, resurrection, Gravecast, corruption, exile, phasing, teleport and scheduler.
- 300 collectible definitions, 22 commanders, 10 tokens, 40 presets, 304 passing automated tests. Art import still pending. See RELEASE_AUDIT_v0.7.0 for partial implementation and verification status.
