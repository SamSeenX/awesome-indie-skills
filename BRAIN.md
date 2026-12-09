# Project Brain: awesome-indie-skills (`skills.samseen.dev`)

## Architecture
- **Data Pipeline (`/entries`, `/schemas`, `/scripts`, `/data`):** Zero-dependency Node.js ESM scripts validate individual `entries/<slug>.json` files against `schemas/entry.schema.json` + live GitHub API checks (`LICENSE`, `README.md`, `SKILL.md`), then compile `data/catalog.json` and `README.md`.
- **Web Showcase (`/web`):** Built directly on `SamSeenX/Vanilla-SSG-by-SamSeen` (`ssg.samseen.dev`) using its 3-style theme contract (`paper` | `expressive` | `graphite` in `web/src/styles/tokens.css`), `theme-manager.js`, `UI_UX_PLAYBOOK.md` design system, and Vite + Smart Asset Inliner.
- **Directory Generator (`web/scripts/generate-catalog-pages.js`):** Compiles `data/catalog.json` into `/`, `/skills/<slug>/`, `/category/<category>/`, and `/submit/` before VanillaSSG's sitemap, layout sync, SEO meta sync, and Vite build.

## Key Decisions
- Conflict-free PRs: contributors only add `entries/<slug>.json`.
- Zero star gate: quality is enforced via automated CI (`validate-pr.yml`) rather than GitHub star counts.
- `main` holds integrated source; `deploy` branch triggers Cloudflare Pages (`npm run build` -> `web/dist`).
