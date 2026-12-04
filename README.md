# Realms of Dominion — Alpha v0.3.1
## Foundations Reforged
Corrective release based on the audited v0.3.0 source and original v0.1–v0.3 specifications. 150 collectible cards, ten commanders, four tokens, five canonical territories, ten Grand Commander presets and four corrected Skirmish templates. Existing accounts and private rooms remain supported; guests can play locally without accounts.

### Updating the existing repository
1. Back up or branch your existing repository and export a database backup if possible. Extract this ZIP into the root of `bobj14879/realms-of-dominion`, replacing source files. **If you imported artwork previously, retain the original `public/art/pack/` files and your card `ART` mappings; re-map territory images by canonical ID.** Do not delete Supabase data or commit `.env` or credentials.
2. Commit to `main` (`Alpha v0.3.1 - Foundations Reforged`). Existing Render auto-deploy runs `npm ci && npm test`, then `npm start`.
3. Keep `NODE_VERSION=22.16.0`, `SUPABASE_URL`, `SUPABASE_SECRET_KEY` and `INVITE_CODE`. Check `/health` for `version: "0.3.1"`, `storage: "supabase"`. No SQL schema reset or new migration is required.
4. Sign in with the existing account. Existing custom decks and IDs remain untouched; their cards use corrected definitions. In Deck Forge, add the corrected starters or reaction variants if desired. Prior-rules matches are archived, not converted. Browser-local old snapshots remain at their original keys (`rod-local-v03-<user-id>`, etc.). New matches use `rod-local-v031-<user-id>`.

### Artwork is NOT fully integrated
Original art archives were listed in the project but raw-byte materialization failed. This ZIP deliberately retains placeholder SVGs. Do not mistake them for final illustrations. If you have downloaded the consolidated art archive, run from the repository root (Python 3 and Node 22 required):

```sh
python tools/import-art.py Realms_of_Dominion_Alpha_v0.5.1_Roadmap_Art_Compendium.zip --strict
npm run test:art
```
Or pass the v0.1, v0.2 and v0.3 art ZIPs in one command. `--mapping mapping.json` disambiguates exact archive member names by card ID or `territory:emberhold`, `territory:wildwood`, `territory:ironridge_mine`, `territory:ancient_crossroads`, `territory:rootspire`. The importer retains prior card mappings, copies original image bytes into `public/art/pack/`, and reports matches/missing/ambiguity in `docs/art-import-report.json`. Review images and commit mapping and image files. Commander portraits use card art. Deck covers and other UI art still need visual mapping. The strict artwork check intentionally fails in this package; the normal Render test command does not include it, so coding fixes can deploy separately.

### Local test
Node 22.16.0: `npm ci && npm test`, `npm start`, open http://localhost:3000. Choose Play locally without an account or sign in in separate browser profiles. The local server database `data/state.json` is ignored by Git. See `docs/DEVELOPMENT.md`, `docs/ROADMAP_RECONCILIATION.md` and `docs/TESTING.md` for limitations and verification.
