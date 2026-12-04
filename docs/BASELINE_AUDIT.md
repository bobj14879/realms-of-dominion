# Realms of Dominion — Alpha v0.1–v0.3 verification audit

**Verdict: incomplete roadmap compliance.** All three supplied source packages build and pass their bundled test suites. This verifies the behavior asserted by those tests, not complete roadmap compliance. The cumulative v0.3 package has all 150 collectible IDs, four tokens and 14 deck templates, but retains an incorrect v0.1 catalog and several rules divergences. The supplied builds contain only placeholder artwork.

## Scope and evidence

Read the actual 12-page First Battlefield, 9-page Rules Engine and 11-page Rise of Commanders roadmap documents from the project Library. Extracted all three release ZIPs, checked archive integrity, inspected source and tests, transcribed the printed card costs and stats, compared all 150 definitions in v0.3, checked prior IDs and numeric drift, reran `npm ci && npm test` and `node --check` using Node 22.16.0, and executed additional isolated engine probes. No release ZIP, repository, database or live deployment was modified. Tests use temporary local data. The original art ZIPs could be located in Library metadata, but materialization was denied; no claim is made about their actual individual image coverage. A later v0.5.1 art reconciliation report is readable but its archive is also unavailable.

| Release | Catalog | Commanders | Tokens | Packaged art | Bundled tests |
|---|---:|---:|---:|---:|---:|
| 0.1.0 | 40 | 2 | 0 | 40 placeholder SVGs | 9/9 |
| 0.2.0 | 70 | 2 | 4 | 74 placeholder SVGs | 16/16 |
| 0.3.0 | 150 | 10 | 4 | 154 placeholder SVGs | 107/107 |

All prior card IDs are preserved and their total cost/base stats have not changed between releases. All three ZIPs pass archive integrity checks; JavaScript syntax checks pass. The current `src/art-map.js` has empty card and territory mappings. No PNG/JPEG/WebP images are packaged. The asset test checks existence, not the illustration's correctness. Browser smoke attempted on the actual v0.3 package: Chromium returned `ERR_BLOCKED_BY_ADMINISTRATOR`; complete UI matches, live Render/Supabase operation and playtest balance are unverified.

## v0.1 roadmap audit (12 pages)

| Requirement | Finding | Evidence |
|---|---|---|
| Node project, version, GitHub/Render | Implemented/configured | package/lock, render.yaml, health endpoint; deployment not independently verified |
| 40 unique cards, Red/Green/neutral, 8 reserved identities | Count met; catalog inaccurate | src/cards.js; 25/40 numeric discrepancies, 13 renamed IDs, additional effects differ |
| 2 starter decks with 16 colored, 10 basics, 3 neutral and commander | Partial | Actual decks 16 colored, 9 basics, 4 neutral; names differ |
| 40 health, 7 opening cards, singleton | Implemented | createGame, validateDeck |
| Random first player, free mulligan, seven-card hand limit | Incomplete | Host first/no mulligan in v0.1; v0.3 adds random first player and mulligans; hand limit still absent |
| Nine phases | Partial | v0.1 skips Second Development; v0.2 adds it, Preparation/Production/Draw remain atomic |
| Colored and generic payments | Partial | Single mana pool works for currently legal mono-color decks but no independent colored payment plan |
| Five named territories and equal capital access | Incorrect layout | Roadmap: Emberhold, Rootspire, Wildwood, Ironridge Mine, Ancient Crossroads; code: Western/Eastern Citadel and three linear frontiers |
| Distinct production bonuses | Incorrect | Roadmap: two resource territories and one optional draw/discard; code: all three frontiers generate mana |
| Contested income, uninterrupted two-checkpoint capture | Partial | v0.1 income counts ownership even when contested; corrected in v0.2/v0.3; capture checkpoints implemented |
| Capital-only deployment; adjacency and retreat | Partial | Old creatures deploy at owned territories; movement uses index distance; cannot move out of contested tiles; enemy capital prohibited |
| Attack from opposing capital; direct creature combat | Partial/incorrect | Attack from approach instead of capital; ranged exception not in roadmap |
| Defender assignment, multiple blockers, damage order | Incomplete | v0.1 immediate attacks/Guardian target restriction; v0.2+ one interceptor, no multiple-blocker damage division |
| Damage cleanup and permanent growth | Partial | v0.1 persistent damage; temporary cleanup fixed in v0.2; original growth spells/abilities not correct |
| Command zone, once-per-match casting, exact commander abilities | Partial | Command zone exists; Kael and Thalara effects do not match; recast appropriately deferred in v0.1 |
| Local play and privacy | Missing in v0.1, partial by v0.3 | Online-only v0.1; local pass-and-play added v0.2, still requires signed-in user in browser |
| Card inspector, UI feedback, deck/library, rules | Partial | Core screens exist; dedicated settings/patch notes and complete original UI requirements missing; browser test blocked |
| Save/reload, accounts, online rooms | Implemented early | Added at user's request, ahead of v0.5 roadmap; local HTTP restart tests pass; Supabase live unverified |
| Full documentation | Partial | Original package has README, DEVELOPMENT and CHANGELOG only, not all 14 requested files |

### Original card identity and effect divergences

These examples are not balance tweaks authorized by the roadmap; they are differences from its proposed canonical definitions. Preserve IDs when fixing them. The 150-row numeric appendix covers all IDs; a numeric match is not proof of effect compliance.

| ID | Roadmap | Current v0.3 code |
|---|---|---|
| R001 | 1R, 2/2 Haste | R, 2/1 Haste |
| R002 | 1/1, summon ping local enemy creature | 1/2, ping enemy capital |
| R003 | 3/1 Haste | 3/2 Haste |
| R004 | 2R, 3/3 Guardian | 1R, 2/3 Guardian |
| R005 | +1 attack when attacking | No effect |
| R006 | On summon deal 1 to local enemy | Ranged attack |
| R007 | 5/3 | 5/4 |
| R008 | 5/4, summon deal 2 to local enemy | 4/4 Haste |
| R009 | 8/6 Haste | 7/7 capital ping on summon |
| R010 | R, deal 2 to enemy creature | 2 total, deal 3 to creature or capital |
| R011 | +3 attack | +2 attack |
| R012 | 2 damage to every creature in territory | Enemy creatures only |
| R013 | 1R, immediate eligible extra move | R, readies creature and gives extra move |
| R014 | 2R, 4 damage to enemy creature | 4 total, 5 damage to creature or capital |
| R015 | War Drums enchantment, attacking bonus | Relic with attacking bonus |
| R016 | Burning Banner, +1 attack at controlled non-capitals | Production capital damage |
| R017 | Emberstone | Name retained; v0.2 exhaust model |
| R018 | Kael buffs another local attacker once per turn | Deals 1 capital damage on own attack |
| G001 | 1/2 | 1/3 |
| G002 | 1G, 2/2 Haste | G, 1/2 Haste |
| G003 | 2/3 | 3/2 |
| G004 | 2G, 2/5 Guardian | 1G, 1/5 Guardian |
| G005 | 2G, 1/3, exhaust for mana | 2G, 2/3; exhaust correct since v0.2 |
| G006 | 3G, 4/5 | 2G, 3/4 |
| G007 | 4GG, 5/7 Guardian | 4 total, 3/6 Guardian |
| G008 | 5GG, 8/8 | 5 total, 6/5 |
| G009 | 4GG, 4/4, +1/+1 at own End | 7 total, 6/8, Preparation heal 2 |
| G010 | Natural Growth, permanent +1/+1 | Root Snare, restrict movement |
| G011 | Healing Rain, heal player 5 | Nature’s Embrace, heal 4 to unit or player |
| G012 | Root Bind, restrict movement next turn | Wild Growth, gain resource |
| G013 | Nature’s Strength, +3/+3 this turn | Thorn Volley, 3 damage |
| G014 | Renewed Earth, basic search to field exhausted | Forest Awakening, increase all friendly health |
| G015 | Grove’s Blessing, +0/+1 at controlled frontiers | Grove Totem, heal capital each Production |
| G016 | Heart of the Forest, 3G, extra G production | Heart of the Wild, 3 total, extra mana |
| G017 | Verdant Spring | Groveheart |
| G018 | Thalara, the Rootmother; permanent local +1/+1 at End | Rootwarden; heal local ally 2 |
| N001 | Wandering Mercenary | Frontier Mercenary |
| N002 | Expedition Supplies, cost 2, draw one | Watchtower Sentinel, cost 3, 2/4 Guardian |
| N003 | Iron Sentinel, cost 3, 2/4 Guardian | Supply Caravan, cost 2, draw two |
| N004 | Traveler’s Compass, exhaust for extra movement | Dominion Standard, extra production |

## v0.2 roadmap audit (9 pages)

| Requirement | Finding |
|---|---|
| 30 new collectible definitions, four tokens | All IDs and total costs/base stats match; 70 total definitions; original 40 discrepancies remain |
| LIFO stack, priority, consecutive passes and empty-stack windows | Core implemented and covered by focused tests |
| Development gating and off-turn reactions/mana | Implemented; mono-color aggregate pool instead of generalized colored payment |
| Atomic costs, failed targets, no refund | Core validated in tests; engine mutates draft, rollback depends on caller; full multi-target semantics incomplete |
| Source identity and target revalidation | Partial; creature instance IDs used, source/zone system not generalized; not every effect rechecks locality and eligibility |
| Activated, triggered, static, delayed abilities | Core implemented; deterministic APNAP grouping, no user-controlled trigger ordering; limited optional/mandatory choice support in v0.2 |
| Combat checkpoints | Present, but attacks declared individually, some triggers resolve before all attacks declared; full defenders/damage assignment missing |
| Capture response window | Verified with bundled tests; opponent occupation prevents income; interrupted claim cannot be restored retroactively |
| Damage shields, counters, temporary modifiers, expiry | Implemented for covered examples; generalized layered/static recalculation and per-card semantics need targeted tests |
| Four token templates, death effects and disappearance | Covered by tests for templates, Spark expiry, Matron death; token identities stable within battlefield |
| Two new variant decks, exact original starter preservation | Variants validate but inherit nine basics rather than required ten |
| Pass-and-play privacy, stack display, targeting and resource HUD | Implemented in source; browser unverified; automatic passing absent |
| General structured event registry and bounded loop adjudication | Partial; text logs and hook functions rather than complete event stream; state-check loop cap only |
| Save compatibility and documentation | Old matches read-only archived; local state keys versioned; required standalone documentation incomplete |

## v0.3 roadmap audit (11 pages)

| Requirement | Finding |
|---|---|
| 150 cards, 10 commanders, four tokens, 5 territories | Counts verified; 80 new definitions present, their costs/base stats match roadmap; terrain differs from v0.1 outline |
| 99+1 and 29+1 formats | Verified; singleton basics exception, off-color and extra commander rejection; identity derived from card color only, not arbitrary colored activation/text requirements |
| Ten exact 100-card recipes, 38 basics/46 colored/15 neutral/commander | Verified by source and bundled tests; four original/variant decks valid but have wrong resource composition |
| Random start and London-style mulligan | Implemented and tested with private decision, free redraw and bottom card; seven-card end-of-turn hand limit missing |
| Tax, cost reduction and successful cast commitment | Core implemented and focused tests pass; one mono-color pool; generalized cost modifiers not available |
| Death/discard return choice, decline and recast | Implemented and tested; owner choice and stable commander identity; generalized exile, hand/deck replacement and discard recovery absent |
| Combat-only commander damage at 21, draw if simultaneous defeat | Implemented in current approach-assault model; no generalized control-change or player prevention attribution; true capital occupation rule missing |
| Legendary choice | Creature duplicates handled and tested; no generalized legendary artifact instance handling |
| 80 new cards have proper effect handlers | All have cast/cost/reach-resolution smoke tests; many ability interactions not individually asserted (summon, attack, static, activated, targeting, choice and failure cases); do not certify full rules accuracy |
| New token/counter trigger loops | Elaria, Varek, Sylva focused tests pass; exact simultaneous event batching, trigger ordering, token territory choice and general loop handling incomplete |
| Search, loot, resource generation | Implemented core; search auto-selects available basics without optional fail-to-find; incomplete generalized choices |
| Deck editor, sample draw, import/export, rename/duplicate/delete | Source contains controls; local-only custom deck flow not present (server account deck editor and preset-based local mode); browser unverified |
| Commander HUD, privacy, log and inspection | Core source present; browser unverified; persistent full commander portrait and complete timing/target hints need review; header still says THE RULES ENGINE |
| Match migration | Old snapshots retained as archives; legacy decks tagged Skirmish in profile without changing cards; no new database schema required |
| Version/deployment | package, lock, catalog and match ruleset 0.3.0; stale release header; deployment configuration retained; live deployment not verified |
| Acceptance and balance | 107 bundled tests passed; no complete manual matchup matrix, exhaustive per-card positive/negative behavioral tests or live Render verification |

## Art audit

- v0.1 game: 40 symbolic SVG placeholders, no raster art or territory art.
- v0.2 game: 74 SVG placeholders (70 collectible + 4 tokens), `ART` and `TERRITORY_ART` empty.
- v0.3 game: 154 SVG placeholders (150 collectible + 4 tokens), `ART` and `TERRITORY_ART` empty. No original board, territory paintings, deck covers, bespoke icons, UI panels or card frames imported.
- Separate original art pack records exist (v0.1 Art Pack and Complete Card Set, v0.2 Art Pack, v0.3 Art Pack). Their bytes could not be materialized. Presence in Library is not equivalent to integration in the game. The later v0.5.1 Roadmap Art Audit claims 40+30+80 mapped official definitions for these versions, with 18+12+23 painted and 22+18+57 vector illustrations; this is reported coverage, not independently verified archive content. It is a promising consolidated source if uploaded directly.
- The importer copies image assets and maps by ID/name. It only wires card/token and territory paths; UI artwork requires further explicit rendering integration. Review all matches for canonical identity and visual correctness, especially original IDs whose game names are wrong.

## Suggested corrective release: v0.3.1 — Roadmap Reconciliation

1. Freeze feature expansion until the original canonical 40 definitions, exact starter lists and five-territory map are restored. Preserve user deck IDs and accounts; document that cards with same IDs will have corrected effects. Archive prior matches instead of silently switching rules mid-match.
2. Correct deployment/capital occupation rules, defender assignments, movement, territory economy, original spells and commanders, hand limit, and full phase/choice handling. Add tests that assert the roadmap rather than earlier reconstructed behavior.
3. Finish v0.2 priority options, APNAP ordering, full target validation, damage division and structured events. Finish v0.3 zone replacements, search choices, legendary handling and full behavioral tests.
4. Import actual art by canonical IDs (150 cards, four tokens, five territories), review mappings and connect other art to the UI. Require non-placeholder mappings in an acceptance test; don't mistake file count for final art.
5. Run browser and complete local/online matches; test new/old deck formats, commander mirrors, captures, reaction chains and migration. Verify on actual Render/Supabase environment. Preserve current database and auto-deploy configuration.
6. Update all requested rules, card/effect/keyword registries, territory, format, game state, architecture, database, testing, deployment and change documentation. Mark remaining gaps explicitly.

## Reproduction: additional engine probes (v0.3)

The following probes deliberately use isolated state fixtures to exercise individual behaviors, not full balance simulations. Results are evidence of current behavior, not all passing acceptance tests.

```text
Catalog and deck counts: {"version":"0.3.0","cards":150,"tokens":4,"commanders":10,"starterBasics":[9,9],"variantBasics":[9,9],"grand":[100,100,100,100,100,100,100,100,100,100],"territories":["Western Citadel","Ashen Crossing","The Crossroads","Verdant Pass","Eastern Citadel"]}
Firebolt damage and target: {"opponentHealth":37,"cost":2}
No hand limit at End: {"hand":9,"turn":2}
Old unit deploys on controlled frontier: 1
New unit deploys at capital from same requested tile: 0
Enemy capital entry prohibited: "rejected: Illegal movement."
Adjacent capital attack allowed: {"unit":"audit3","target":"capital","tile":3,"blocked":false,"blocker":null}
Grove Matron death trigger from source gone: ["T003","T003"]
Ordinary defender cannot volunteer to block: "rejected: Choose a ready local Guardian and an eligible attack."
Tactical Withdrawal does not consume movement: {"tile":0,"ready":false,"moves":0}
Missing expectedStateVersion accepted by direct engine: 1
Opponent hand and deck masked: {"opponentHand":7,"opponentDeck":22}
```

## Complete numeric catalog comparison

Roadmap costs converted to total mana; A/H is base attack/health, 0/0 denotes noncreature. This comparison does not certify colored components, keywords, types, names, or effect behavior. Expected values transcribed from roadmap tables; numeric results are 15/40 original, 30/30 v0.2 additions and 80/80 v0.3 additions.

| Release | ID | Current name | Expected cost/A/H | Actual cost/A/H | Numeric match |
|---|---|---|---|---|---|
| 0.1 | G001 | Mossling | 1/1/2 | 1/1/3 | NO |
| 0.1 | G002 | Grove Scout | 2/2/2 | 1/1/2 | NO |
| 0.1 | G003 | Thornback Wolf | 2/2/3 | 2/3/2 | NO |
| 0.1 | G004 | Barkhide Guardian | 3/2/5 | 2/1/5 | NO |
| 0.1 | G005 | Wildwood Druid | 3/1/3 | 3/2/3 | NO |
| 0.1 | G006 | Ironroot Beast | 4/4/5 | 3/3/4 | NO |
| 0.1 | G007 | Ancient Treant | 6/5/7 | 4/3/6 | NO |
| 0.1 | G008 | Verdant Wurm | 7/8/8 | 5/6/5 | NO |
| 0.1 | G009 | Bloomscale Hydra | 6/4/4 | 7/6/8 | NO |
| 0.1 | G010 | Root Snare | 1/0/0 | 2/0/0 | NO |
| 0.1 | G011 | Nature’s Embrace | 2/0/0 | 2/0/0 | Yes |
| 0.1 | G012 | Wild Growth | 2/0/0 | 2/0/0 | Yes |
| 0.1 | G013 | Thorn Volley | 3/0/0 | 3/0/0 | Yes |
| 0.1 | G014 | Forest Awakening | 3/0/0 | 4/0/0 | NO |
| 0.1 | G015 | Grove Totem | 3/0/0 | 3/0/0 | Yes |
| 0.1 | G016 | Heart of the Wild | 4/0/0 | 3/0/0 | NO |
| 0.1 | G017 | Groveheart | 0/0/0 | 0/0/0 | Yes |
| 0.1 | G018 | Thalara, the Rootwarden | 5/3/6 | 5/3/6 | Yes |
| 0.1 | N001 | Frontier Mercenary | 2/2/2 | 2/2/2 | Yes |
| 0.1 | N002 | Watchtower Sentinel | 2/0/0 | 3/2/4 | NO |
| 0.1 | N003 | Supply Caravan | 3/2/4 | 2/0/0 | NO |
| 0.1 | N004 | Dominion Standard | 2/0/0 | 3/0/0 | NO |
| 0.1 | R001 | Ember Raider | 2/2/2 | 1/2/1 | NO |
| 0.1 | R002 | Cinder Imp | 1/1/1 | 1/1/2 | NO |
| 0.1 | R003 | Ashfang Hound | 2/3/1 | 2/3/2 | NO |
| 0.1 | R004 | Flameguard | 3/3/3 | 2/2/3 | NO |
| 0.1 | R005 | Warborn Berserker | 3/4/2 | 3/4/2 | Yes |
| 0.1 | R006 | Scorch Archer | 3/2/3 | 3/2/3 | Yes |
| 0.1 | R007 | Magma Brute | 4/5/3 | 4/5/4 | NO |
| 0.1 | R008 | Emberwing Drake | 5/5/4 | 5/4/4 | NO |
| 0.1 | R009 | Inferno Colossus | 7/8/6 | 7/7/7 | NO |
| 0.1 | R010 | Firebolt | 1/0/0 | 2/0/0 | NO |
| 0.1 | R011 | Flame Surge | 2/0/0 | 2/0/0 | Yes |
| 0.1 | R012 | Scorched Earth | 4/0/0 | 4/0/0 | Yes |
| 0.1 | R013 | Forced March | 2/0/0 | 1/0/0 | NO |
| 0.1 | R014 | Incinerate | 3/0/0 | 4/0/0 | NO |
| 0.1 | R015 | War Drums | 3/0/0 | 3/0/0 | Yes |
| 0.1 | R016 | Burning Banner | 3/0/0 | 3/0/0 | Yes |
| 0.1 | R017 | Emberstone | 0/0/0 | 0/0/0 | Yes |
| 0.1 | R018 | Kael, the Ember Tyrant | 5/5/4 | 5/5/4 | Yes |
| 0.2 | G019 | Barkskin | 1/0/0 | 1/0/0 | Yes |
| 0.2 | G020 | Rooted Resolve | 2/0/0 | 2/0/0 | Yes |
| 0.2 | G021 | Thornlash | 2/0/0 | 2/0/0 | Yes |
| 0.2 | G022 | Wild Renewal | 2/0/0 | 2/0/0 | Yes |
| 0.2 | G023 | Seedkeeper | 2/1/2 | 2/1/2 | Yes |
| 0.2 | G024 | Grove Matron | 4/2/4 | 4/2/4 | Yes |
| 0.2 | G025 | Briar Tender | 3/1/3 | 3/1/3 | Yes |
| 0.2 | G026 | Territorial Bloom | 3/0/0 | 3/0/0 | Yes |
| 0.2 | G027 | Living Canopy | 3/0/0 | 3/0/0 | Yes |
| 0.2 | G028 | Verdant Muster | 3/0/0 | 3/0/0 | Yes |
| 0.2 | G029 | Primal Challenge | 3/0/0 | 3/0/0 | Yes |
| 0.2 | G030 | Ancient Grovekeeper | 6/4/6 | 6/4/6 | Yes |
| 0.2 | N005 | Emergency Rations | 1/0/0 | 1/0/0 | Yes |
| 0.2 | N006 | Field Medic | 2/1/2 | 2/1/2 | Yes |
| 0.2 | N007 | Militia Veteran | 3/3/2 | 3/3/2 | Yes |
| 0.2 | N008 | Construct Kit | 3/0/0 | 3/0/0 | Yes |
| 0.2 | N009 | Signal Horn | 2/0/0 | 2/0/0 | Yes |
| 0.2 | N010 | Tactical Withdrawal | 2/0/0 | 2/0/0 | Yes |
| 0.2 | R019 | Cinder Reflex | 1/0/0 | 1/0/0 | Yes |
| 0.2 | R020 | Reckless Fury | 2/0/0 | 2/0/0 | Yes |
| 0.2 | R021 | Ashen Reprisal | 3/0/0 | 3/0/0 | Yes |
| 0.2 | R022 | Ember Shield | 2/0/0 | 2/0/0 | Yes |
| 0.2 | R023 | Sparkcaller | 3/2/2 | 3/2/2 | Yes |
| 0.2 | R024 | Cinder Captain | 4/3/3 | 4/3/3 | Yes |
| 0.2 | R025 | Pyre Adept | 2/1/3 | 2/1/3 | Yes |
| 0.2 | R026 | Bloodfire Raider | 3/3/2 | 3/3/2 | Yes |
| 0.2 | R027 | Furnace Standard | 3/0/0 | 3/0/0 | Yes |
| 0.2 | R028 | Flashpoint | 3/0/0 | 3/0/0 | Yes |
| 0.2 | R029 | Fuel the Flame | 1/0/0 | 1/0/0 | Yes |
| 0.2 | R030 | Blazing Vanguard | 5/4/3 | 5/4/3 | Yes |
| 0.3 | G031 | Seedling Tender | 1/1/2 | 1/1/2 | Yes |
| 0.3 | G032 | Fernpath Scout | 2/2/2 | 2/2/2 | Yes |
| 0.3 | G033 | Rootwall Defender | 2/1/4 | 2/1/4 | Yes |
| 0.3 | G034 | Mossback Elk | 3/3/3 | 3/3/3 | Yes |
| 0.3 | G035 | Sapling Shepherd | 3/2/3 | 3/2/3 | Yes |
| 0.3 | G036 | Oakheart Forager | 3/2/2 | 3/2/2 | Yes |
| 0.3 | G037 | Thornbark Sentinel | 4/3/5 | 4/3/5 | Yes |
| 0.3 | G038 | Wildseed Oracle | 3/2/2 | 3/2/2 | Yes |
| 0.3 | G039 | Rootweave Shaper | 4/2/4 | 4/2/4 | Yes |
| 0.3 | G040 | Elder of the Canopy | 5/4/5 | 5/4/5 | Yes |
| 0.3 | G041 | Verdant Mammoth | 6/6/7 | 6/6/7 | Yes |
| 0.3 | G042 | Grovebound Stag | 4/3/4 | 4/3/4 | Yes |
| 0.3 | G043 | Brambleguard | 3/2/4 | 3/2/4 | Yes |
| 0.3 | G044 | Deepwood Giant | 6/6/6 | 6/6/6 | Yes |
| 0.3 | G045 | Bloomhorn Beast | 4/3/3 | 4/3/3 | Yes |
| 0.3 | G046 | Rapid Bloom | 1/0/0 | 1/0/0 | Yes |
| 0.3 | G047 | Sheltering Vines | 2/0/0 | 2/0/0 | Yes |
| 0.3 | G048 | Nature’s Respite | 2/0/0 | 2/0/0 | Yes |
| 0.3 | G049 | Seedfall | 2/0/0 | 2/0/0 | Yes |
| 0.3 | G050 | Rooted Ambush | 3/0/0 | 3/0/0 | Yes |
| 0.3 | G051 | Bounty of the Land | 4/0/0 | 4/0/0 | Yes |
| 0.3 | G052 | Primal Growth | 3/0/0 | 3/0/0 | Yes |
| 0.3 | G053 | Thorn Duel | 3/0/0 | 3/0/0 | Yes |
| 0.3 | G054 | Renewing Canopy | 3/0/0 | 3/0/0 | Yes |
| 0.3 | G055 | Wildwood Migration | 3/0/0 | 3/0/0 | Yes |
| 0.3 | G056 | Grove Communion | 4/0/0 | 4/0/0 | Yes |
| 0.3 | G057 | Blooming Frontier | 3/0/0 | 3/0/0 | Yes |
| 0.3 | G058 | Rootstone Totem | 3/0/0 | 3/0/0 | Yes |
| 0.3 | G059 | Verdant Heartwood | 4/0/0 | 4/0/0 | Yes |
| 0.3 | G060 | Guardian’s Oath | 4/0/0 | 4/0/0 | Yes |
| 0.3 | G061 | Elaria, Keeper of Seeds | 4/2/4 | 4/2/4 | Yes |
| 0.3 | G062 | Brannik, the Deeproot | 5/3/5 | 5/3/5 | Yes |
| 0.3 | G063 | Sylva, the Evergrowing | 4/2/4 | 4/2/4 | Yes |
| 0.3 | G064 | Orun, Shield of the Wild | 5/3/7 | 5/3/7 | Yes |
| 0.3 | N011 | Frontier Sellsword | 2/2/2 | 2/2/2 | Yes |
| 0.3 | N012 | Mapkeeper | 2/1/3 | 2/1/3 | Yes |
| 0.3 | N013 | Borderland Guard | 3/2/5 | 3/2/5 | Yes |
| 0.3 | N014 | Ironframe Golem | 4/4/4 | 4/4/4 | Yes |
| 0.3 | N015 | Supply Caravan | 3/0/0 | 3/0/0 | Yes |
| 0.3 | N016 | Field Barricade | 2/0/0 | 2/0/0 | Yes |
| 0.3 | N017 | Scouting Orders | 1/0/0 | 1/0/0 | Yes |
| 0.3 | N018 | Expedition Charter | 3/0/0 | 3/0/0 | Yes |
| 0.3 | N019 | Reinforcement Kit | 3/0/0 | 3/0/0 | Yes |
| 0.3 | N020 | Banner of the Vanguard | 3/0/0 | 3/0/0 | Yes |
| 0.3 | N021 | Commander’s Reserve | 3/0/0 | 3/0/0 | Yes |
| 0.3 | N022 | Safe Passage | 2/0/0 | 2/0/0 | Yes |
| 0.3 | R031 | Ashfield Recruit | 1/1/2 | 1/1/2 | Yes |
| 0.3 | R032 | Coalblade Duelist | 2/2/2 | 2/2/2 | Yes |
| 0.3 | R033 | Cinder Courier | 2/2/1 | 2/2/1 | Yes |
| 0.3 | R034 | Flamefront Veteran | 3/3/2 | 3/3/2 | Yes |
| 0.3 | R035 | Ember Sapper | 3/2/2 | 3/2/2 | Yes |
| 0.3 | R036 | Ash Legion Drummer | 3/2/3 | 3/2/3 | Yes |
| 0.3 | R037 | Charhound Packmaster | 4/3/3 | 4/3/3 | Yes |
| 0.3 | R038 | Molten Scavenger | 3/2/3 | 3/2/3 | Yes |
| 0.3 | R039 | Borderfire Scout | 2/2/1 | 2/2/1 | Yes |
| 0.3 | R040 | Pyreblade Champion | 5/4/4 | 5/4/4 | Yes |
| 0.3 | R041 | Furnace Behemoth | 6/7/5 | 6/7/5 | Yes |
| 0.3 | R042 | Ashen Bulwark | 4/3/5 | 4/3/5 | Yes |
| 0.3 | R043 | Flare Adept | 2/1/2 | 2/1/2 | Yes |
| 0.3 | R044 | Crimson Trailblazer | 4/3/3 | 4/3/3 | Yes |
| 0.3 | R045 | Emberfall Giant | 6/6/5 | 6/6/5 | Yes |
| 0.3 | R046 | Ignite | 1/0/0 | 1/0/0 | Yes |
| 0.3 | R047 | Desperate Flare | 1/0/0 | 1/0/0 | Yes |
| 0.3 | R048 | Searing Interruption | 3/0/0 | 3/0/0 | Yes |
| 0.3 | R049 | Ashen Rally | 3/0/0 | 3/0/0 | Yes |
| 0.3 | R050 | Scorching Volley | 4/0/0 | 4/0/0 | Yes |
| 0.3 | R051 | Last Spark | 1/0/0 | 1/0/0 | Yes |
| 0.3 | R052 | Fires of Resolve | 2/0/0 | 2/0/0 | Yes |
| 0.3 | R053 | Crimson Bargain | 2/0/0 | 2/0/0 | Yes |
| 0.3 | R054 | Blazing Advance | 3/0/0 | 3/0/0 | Yes |
| 0.3 | R055 | Ember Ambush | 3/0/0 | 3/0/0 | Yes |
| 0.3 | R056 | Warfront Anthem | 4/0/0 | 4/0/0 | Yes |
| 0.3 | R057 | Pyre Covenant | 3/0/0 | 3/0/0 | Yes |
| 0.3 | R058 | Marshal’s Standard | 4/0/0 | 4/0/0 | Yes |
| 0.3 | R059 | Cinder Reservoir | 3/0/0 | 3/0/0 | Yes |
| 0.3 | R060 | Flamebound Sigil | 3/0/0 | 3/0/0 | Yes |
| 0.3 | R061 | Varek, Ash Legion Marshal | 4/3/4 | 4/3/4 | Yes |
| 0.3 | R062 | Seryn, the Living Flame | 4/3/3 | 4/3/3 | Yes |
| 0.3 | R063 | Drom, Breaker of Borders | 5/4/5 | 5/4/5 | Yes |
| 0.3 | R064 | Azhara, the Crimson Fang | 6/6/5 | 6/6/5 | Yes |

## Test run summaries

### v0.1.0
```text
  ...
1..9
# tests 9
# suites 0
# pass 9
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 481.179889
```

### v0.2.0
```text
  ...
1..16
# tests 16
# suites 0
# pass 16
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 479.793541
```

### v0.3.0
```text
  ...
1..107
# tests 107
# suites 0
# pass 107
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 554.691414
```
