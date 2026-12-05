# Artwork layout — v0.10.2

## Folder structure

All collectible and generated-token IDs are assigned to the version in which they were introduced. `src/art-layout.js` is the stable path registry; never reshuffle existing IDs when introducing a new set. Transformation faces remain in their originating set. Each numbered part holds at most 40 IDs, with separate `placeholders/` and `originals/` directories. The usual maximum is 80 images per part including both variants. Unmatched images such as UI assets, icons and deck covers are preserved in `extras/part-NN/` folders, each with at most 80 direct files, with provenance in `docs/art-extras-manifest.json`. Territory images have their own set-specific folders. Sets with no card additions now have dedicated UI fallback artwork in semantic backgrounds, banners, icons, indicators and panels folders. Imported originals still require the original packs.

```
public/art/sets/
  v0.1.0/part-01/placeholders/R001.svg
  v0.1.0/part-01/originals/R001.webp  # when imported
  v0.3.0/part-01/placeholders/...
  v0.3.0/part-02/placeholders/...
  v0.8.0/part-01/placeholders/TE006-B.svg
  v0.10.0/backgrounds/library_hub.svg
  v0.10.0/indicators/selected.svg
  v0.5.0/backgrounds/online_hub.svg
  v0.10.0/extras/part-01/...  # when imported
```

| Set | Fallback images | Parts |
|---|---:|---:|
| 0.1.0 | 40 | 1 |
| 0.2.0 | 34 | 1 |
| 0.3.0 | 80 | 2 |
| 0.4.0 | 30 | 1 |
| 0.6.0 | 63 | 2 |
| 0.7.0 | 63 | 2 |
| 0.8.0 | 67 | 2 |
| 0.9.0 | 70 | 2 |
| Total | 447 | 13 |

## Upgrade an existing GitHub checkout

Back up the existing repository first. Extract the replacement ZIP into the repository root. Git tracks deletions as well as additions, but overwriting files by itself does not remove the old flat files.

If you have **not** imported originals, replace the old `public/art/` directory with the new one (do not merge flat artwork), then copy the rest of the package. If uploading from a GitHub checkout, use `git add -A` so old paths are removed in the same commit. For browser uploads, remove the obsolete flat files and upload the new numbered parts in separate batches if necessary.

If you **have** imported originals, back up `src/art-map.js` and `public/art/` before extracting. Overlay the new package but restore your previous `src/art-map.js` and any previously imported images if overwritten. Run the migration from the repository root:

```sh
python tools/import-art.py --migrate-existing
npm ci && npm test
```

Migration copies recognized existing mappings into the appropriate original folders, saves unmatched old images in sharded extras, updates the map and removes old flat/pack images after copying. Back up your old artwork first. Non-image files are not removed. If any mapping references an absent file, reimport the archive. To import the original artwork compendium afterward:

```sh
python tools/import-art.py Realms_of_Dominion_Alpha_v0.10.0_Art_Compendium.zip --strict
npm run test:art
```

Use the actual archive filename/path. `--strict` requires all 456 known illustration targets (430 collectibles, 13 tokens, 4 alternate faces and 9 territories); it does not certify visual accuracy or full UI asset integration. A folder with 100 or more direct files fails both the importer and the automated folder check. Unmapped extra images stay in the archive's release set where identifiable; otherwise they go under `shared`.

## Verification and compatibility

The patch changes application/package version to 0.10.2 but intentionally leaves `RULESET_VERSION` at 0.10.0. Existing game snapshots, decks, accounts, and Supabase storage are unchanged. Tile art is now read from the current map catalog when building a view. New paths are verified by automated tests, and old flat placeholder URLs redirect to their replacements. Original artwork is not bundled because the baseline ZIP included symbolic placeholders only; a synthetic import with 170 unmatched images and a legacy mapping was tested twice, reaching a maximum of 80 direct files in an extras folder. No live Render deployment or browser visual playtest was performed.

## Interface fallback assets
The v0.5 and v0.10 set folders contain new symbolic SVG fallback artwork. `UI_ART_FALLBACKS.json` lists every asset. CSS uses the library, archive, workshop, codex, practice, account and hub backgrounds, tab icons and selected-card indicator. Other icons are available for future UI wiring; they do not imply an action is legal. No original painted environments or full indicator pack were recovered.
