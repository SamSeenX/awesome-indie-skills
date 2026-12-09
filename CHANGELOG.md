# Changelog

## [1.2.0] - 2026-12-09
### Added
- Curated 15 additional verified entries across all 4 types (`skill`, `mcp`, `template`, `cli`) and all 7 categories, bringing the directory to 17 total entries.

## [1.1.0] - 2026-12-09
### Fixed
- Replaced custom `web/` SSG with the official `SamSeenX/Vanilla-SSG-by-SamSeen` template (`tokens.css` 3-style theme contract, `theme-manager.js`, `UI_UX_PLAYBOOK.md`, Vite + Smart Asset Inliner).
- Added `web/scripts/generate-catalog-pages.js`, `web/src/core/directory-filter.js`, and `web/src/styles/directory.css` to wire `data/catalog.json` into VanillaSSG with segmented pill filters and zero-FOUC theming.
- Added root `package.json`, `BRAIN.md`, `CHANGELOG.md`, `RULES.md`, and `SCOPE.md`.

## [1.0.0] - 2026-12-09
### Added
- Phase 1 data pipeline (`schemas/entry.schema.json`, `scripts/validate.mjs`, `scripts/build-catalog.mjs`, `SUBMIT_WITH_AI.md`, GitHub Actions workflows).
- Seed entries: `entries/zenimg.json` and `entries/ssg-samseen.json`.
