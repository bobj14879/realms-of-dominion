# Adding cards

## v0.8/v0.9 cards
`src/alliance-catalog.js` stores new catalog rows and cost/identity/face/equipment metadata. `src/cards.js` joins the catalog and art mappings. Add explicit effect handlers to the engine and specific behavior tests. Alternate face uses ID-B for artwork only, never deck membership.

Stable ranges: R001–R064, G001–G064, N001–N022, generated T001–T004. 80 new cards: R031–064 (34), G031–064 (34), N011–022 (12). `add()` defines ID, name, type, total cost, power/HP, registered ability, text, rarity; attach `printedCost`, `coloredCost`, `legendary`, `versionIntroduced`. Definitions derive identity from printed mono-color. Keep existing IDs unchanged. Add target filter and effect/event hook if new ability. Test payment and valid/invalid targets at commitment and resolution; use unique battlefield entry identity. No arbitrary executable card scripts. Art `public/art/<id>.svg` is fallback, `src/art-map.js` can replace with imported artwork. Update deck recipes only deliberately.

## v0.7.0 cumulative supplement
See `RELEASE_AUDIT_v0.7.0.md`, `COLOR_IDENTITIES.md`, `ONLINE_PROTOCOL.md`, `expansion-catalog.json`, `src/cards.js`, `src/game.js`, `tests/expansion.test.js` and the current README. This supplement supersedes earlier release counts and deployment version; older sections describe historical baseline. Both formats and both maps are supported; ruleset 0.7.0 archives incompatible earlier matches.
