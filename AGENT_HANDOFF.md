# Agent Handoff: awesome-indie-skills (`skills.samseen.dev`)

Read this file first before doing any work in this repository. It contains the full backstory, product vision, architecture decisions, and step-by-step execution plan so you can start building immediately without re-asking the user for context.

---

## 1. The Story & Why This Project Exists

SamSeen (`SamSeenX`) built:
1. **`ZenIMG`** (`https://github.com/SamSeenX/ZenIMG`): A zero-dependency, cross-platform Agent Skill (`SKILL.md`) that generates crisp icons, infographics, architecture diagrams, OG thumbnails, and hero banners using SVG + local PNG rasterization (`svg2png.mjs`), with 9 built-in visual styles.
2. **`ssg.samseen.dev`**: An AI-friendly static site generator template for building fast, SEO-ready websites.

When looking to list `ZenIMG` on existing "Awesome Agent Skills" repositories (`VoltAgent/awesome-agent-skills`, `JackyST0/awesome-agent-skills`, `sickn33/agentic-awesome-skills`), we hit a common indie-developer roadblock:
- Major lists enforce a **512-star gate** (`JackyST0`) or reject brand-new tools ("not accepted until mature").
- New developers have no friendly, merit-based directory to showcase genuinely useful AI skills, MCP servers, and agent templates on Day 1.

**The Mission of `awesome-indie-skills`:**
Build an open, **zero-star-gate** curated directory (GitHub repo `SamSeenX/awesome-indie-skills`) paired with a fast, SEO-optimized showcase website at **`skills.samseen.dev`** (built using `ssg.samseen.dev` and graphics generated with `ZenIMG`).

---

## 2. Core Principles (Non-Negotiable)

1. **Zero Star Gate, Strict Quality Gate:** Any indie developer can submit a Day-1 project (0 stars required), **provided** automated CI verifies:
   - Public GitHub repository returns HTTP 200
   - Valid `LICENSE` file exists
   - Usable `SKILL.md` or `README.md` exists
   - Entry JSON passes schema validation
2. **Conflict-Free Submissions (`entries/<slug>.json`):**
   - Contributors (or their AI agents) NEVER edit a giant shared `README.md` or `catalog.json` directly.
   - Each submission adds **one small file**: `entries/<slug>.json`.
   - On merge to `main`, a build script merges all `entries/*.json` into `data/catalog.json` (for the web UI) and regenerates `README.md` automatically.
3. **AI-Assisted PR Submission (`SUBMIT_WITH_AI.md`):**
   - Provide a copy-paste prompt right in the repo so any developer can ask their own AI agent (Antigravity, Claude Code, Codex, Cursor) to inspect their repo, fork `SamSeenX/awesome-indie-skills`, create `entries/<slug>.json`, run validation, and open a PR automatically (after confirming the JSON summary with the developer).
4. **SEO-First Web Directory (`skills.samseen.dev`):**
   - Built with `ssg.samseen.dev` (Vanilla JS/CSS, fast static HTML, zero bloat, 200-line per code file limit).
   - Every listed tool gets its own dedicated detail page (`/skills/<slug>/`) with `SoftwareApplication` JSON-LD, copy-paste install command, category pages, `sitemap.xml`, and compact 256x256 OpenGraph thumbnails (`twitter:card` = `summary`, PNG under 300 KB, generated with `ZenIMG`).

---

## 3. Seed Entries to Include at Launch

Start the directory with SamSeen's own projects as the first entries so the catalog and web UI have real data from Day 1:
1. **`zenimg`** (`https://github.com/SamSeenX/ZenIMG`): Universal SVG-to-PNG Agent Skill (`npx skills add SamSeenX/ZenIMG`).
2. **`ssg-samseen`** (`https://ssg.samseen.dev` / GitHub repo): Static site generator template for AI agents.

---

## 4. Recommended First Steps for the Next Agent

1. **Confirm workspace & tooling:** Ask the user where the `ssg.samseen.dev` template lives locally if you should scaffold the web UI from it directly.
2. **Phase 1 (Repo & Data Pipeline):**
   - Create `schemas/entry.schema.json` (or JS validator in `scripts/validate.mjs`).
   - Create `scripts/build-catalog.mjs` to compile `entries/*.json` -> `data/catalog.json` + generated `README.md`.
   - Add `entries/zenimg.json` (and `entries/ssg-samseen.json`).
   - Add `SUBMIT_WITH_AI.md` with the copy-paste AI submission prompt + `.github/workflows/validate-pr.yml`.
3. **Phase 2 (Web Showcase for `skills.samseen.dev`):**
   - Scaffold the static site using `ssg.samseen.dev` consuming `data/catalog.json`.
   - Generate hero banner, category icons, and 256x256 OG thumbnails using the global `zenimg` skill.
   - Add search/filter by category and compatible agent (`Antigravity`, `Claude Code`, `Codex`, `Cursor`), plus per-tool SEO pages and `sitemap.xml`.
4. **Phase 3 (Publish & Deploy):**
   - Set up GitHub repo `SamSeenX/awesome-indie-skills`, configure `main` + `deploy` branches (Cloudflare Pages for `skills.samseen.dev`), and verify CI + live site.

See [PROJECT_PLAN.md](./PROJECT_PLAN.md) for the full technical specification, JSON schema, and AI submission prompt.
