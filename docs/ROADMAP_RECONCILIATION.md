# Roadmap reconciliation — v0.3.1

| Audit area | Corrective implementation | Remaining gap |
|---|---|---|
| v0.1 original 40 cards | Restore roadmap IDs, names, costs, base stats and effects; numeric fixture covers all 150 | Not every interaction exhaustively tested |
| Original starter decks | 16 colored supports, 10 basics, 3 exact neutrals plus commander; corrected variants | Existing personal decks intentionally not rewritten; add corrected templates |
| Map | Emberhold/Rootspire and Wildwood/Ironridge Mine/Ancient Crossroads; symmetric routes, capital occupation, two-checkpoint capture | Exact visual map art unimported |
| Economy | Wildwood/Ironridge +1 mana; Crossroads optional private loot; uncontested bonus only | Mono-color pool, not multicolor payment |
| Combat | Attack batch before blockers, normal capital blockers and Guardian interception, selected priority order and simultaneous damage | Manual exact damage allocation and all edge cases not verified |
| Card effects | Firebolt, Incinerate, Scorched Earth, Forced March, growth/healing/snare, resource search, banners, original commander triggers, Compass | Further per-effect regression coverage warranted |
| Turn/UI | Seven-card cleanup choice; settings, patch notes, guest mode, corrected map display, optional auto-pass | Manual full browser matches and balance unverified unless stated in test report |
| v0.2 | APNAP grouped trigger ordering, target revalidation, attack/block response windows, limited structured public event stream | Full event registry/replay, simultaneous trigger nuances and all targeting filters not finished |
| v0.3 | Commander discard/exile and hand/deck replacement helpers, tax and identity; legendary artifact keep decision; optional basic search | No current exile/bounce/tuck cards; generalized artifact instance IDs and control transfer not included |
| Persistence | Existing DB envelope, accounts, decks, sessions and room snapshots retained; previous rulesets archived | Live Supabase requires existing configuration |
| Art | Import by canonical IDs, separate strict path checker, preserve placeholders | Original art pack inaccessible. All original illustration mappings and other UI assets require integration |

The roadmap specifications were proposed designs. The fixes prioritize the exact original printed rules over earlier reconstructed values. Grand Commander totals and ID recipes remain unchanged. All prior user decks keep their IDs and contents, even when their named original template no longer matches the corrected template. No silent balance tweaks intended. Both capitals connect to each of the three frontiers; frontiers do not directly connect to each other. This is the interpretation of the audit diagram.
