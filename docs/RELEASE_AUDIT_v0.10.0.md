# v0.10.0 cumulative release audit

## Inputs and scope
Built on the distributed v0.7.0 Hollow and Beyond GitHub ZIP, preserving the preceding source rather than rewriting the application. Reviewed the Foundry and Tideborn (v0.8), Multicolor Alliance (v0.9), and Grand Library (v0.10) roadmap documents. Original cumulative art archive was located in the project library, but retrieval of its bytes was denied. The new assets are placeholders, not the original illustrations.

## Verified catalog and core tests
- 430 collectible IDs: 300 previous + 60 Orange/Teal + 70 alliance/neutral cards. 42 commanders, 13 tokens, four alternate faces. 80 legal presets (44 Grand, 36 Skirmish); prior presets retained. 14 pairs. No new cards in v0.10.
- Original preset/deck IDs are preserved. New presets include the specified alliance deck membership and mono-color expansion recipes.
- Equipment attachment and bonuses, supply BFS, transformation, Formation, relocation, dual resources, strict/hybrid payment solver, and deck identity subset checks have targeted scenarios. These do not certify every new printed ability or every interaction.
- Library search, draft shape, codec, analytics, seeded simulation, share permissions and frozen snapshot tested.
- `npm ci && npm test` passes 316/316 on Node 22.16.0. See test-results-v0.10.0.txt.
- Local health endpoint works. Browser navigation blocked by the environment; no end-to-end visual certification. Live Render and Supabase deployment not performed.

## Implementation gaps (not complete roadmap compliance)
- Several card-specific triggers and compound/optional choices remain incomplete; examples include Pyre of the Fallen (M008), Mirelle (M033), Nhalos (M053), Zerath (M041), Celestian (M029), Aurelix's prevention (M037), and Wayfarer Harness (N037). New catalog entries are not evidence that all abilities work. New-card text is abbreviated in places. No exhaustive 130-card behavioral test matrix.
- Some legacy resource effects use the default commander color. Production selection is simplified and does not completely distinguish fixed-color from flexible-color income; a full manual atomic source-selection payment interface remains outstanding. Advanced trigger sequencing, target/zone identity, damage-prevention edge cases and other earlier audit limitations remain.
- Equipment is keyed by card ID in controller relic state; generalized permanent instance identity and control-change handling need further work. Transform face and relocation behavior have focused rather than exhaustive tests.
- Library tools include filters, catalog pagination, favorites/wishlist, draft editing, undo/redo, folder/tag/note metadata, deck comparison, recommendations, hand simulation and portable deck import/export. Full folder CRUD, 750ms draft autosave, all keyboard/mobile accessibility acceptance criteria, exact recommendation scoring across all card tags, import resolution dialog and performance benchmarks are not certified. Practice is manual isolated local play, not a complete debug editor or eight guided scenario fixtures. Codex is an initial set of articles, not an exhaustive verified encyclopedia.
- Existing username/password, HTTP polling, serialized JSON state storage and current Render configuration retained deliberately. Supabase Auth, Socket.IO, normalized relational migrations and full version-pinned matchmaking remain deferred. Earlier active matches are archived rather than silently migrated. Current user records are preserved by design; production migration not tested.
- Original art coverage: 0/443 mapped card/token illustrations, 0/4 mapped alternate faces, 0/9 mapped territories. Placeholders and the importer are supplied. Interface backgrounds, icon assets, deck covers and visual polish remain incomplete. Import the cumulative v0.10 art archive locally and run `npm run test:art`. That separate command intentionally fails on this ZIP; the deployment build only runs code tests. Preserve existing imported art when replacing files.

## Rollout
Back up GitHub and Supabase first. Replace source files in existing repo, preserve `.env` and imported artwork, commit to main. No destructive migration. Check `/health` and verify both friends can sign in and load decks, open a local match and create/join a fresh online match. Roll back the commit if needed; do not reset `rod_state`. Back up snapshots before switching rulesets.
