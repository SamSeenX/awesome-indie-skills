# Awesome Indie Skills ([skills.samseen.dev](https://skills.samseen.dev))

> An open, **zero-star-gate** curated directory of AI agent skills, MCP servers, templates, and developer CLIs.

No 500-star gate. Ship your tool on Day 1 — if it is public, licensed, documented, and passes automated CI checks, it belongs here.

- **Web Directory:** [skills.samseen.dev](https://skills.samseen.dev)
- **Submit with Your AI Agent:** [SUBMIT_WITH_AI.md](./SUBMIT_WITH_AI.md)
- **Architecture & Schema:** [PROJECT_PLAN.md](./PROJECT_PLAN.md)

---

## Directory (2 Entries)

| Tool | Type | Category | Install | Summary | Author |
| --- | --- | --- | --- | --- | --- |
| [**Vanilla SSG by SamSeen**](https://github.com/SamSeenX/Vanilla-SSG-by-SamSeen) | `template` | Web Templates | `git clone https://github.com/SamSeenX/Vanilla-SSG-by-SamSeen.git` | AI-friendly Vanilla JS static site generator template for fast, SEO-ready websites. | [@SamSeenX](https://github.com/SamSeenX) |
| [**ZenIMG**](https://github.com/SamSeenX/ZenIMG) | `skill` | Design & Graphics | `npx skills add SamSeenX/ZenIMG` | Generate icons, diagrams, infographics, and hero banners via SVG-to-PNG. | [@SamSeenX](https://github.com/SamSeenX) |

---

## Submit Your Project (Zero Star Gate)

Do **not** edit `README.md` or `data/catalog.json` directly — both are auto-generated on merge to `main`.

### Option A: Submit with AI (Recommended)
Copy the prompt from **[SUBMIT_WITH_AI.md](./SUBMIT_WITH_AI.md)** into Antigravity, Claude Code, Codex, or Cursor. Your agent will inspect your repo, generate `entries/<slug>.json`, run validation, and open a PR after your confirmation.

### Option B: Manual PR
1. Fork `SamSeenX/awesome-indie-skills`.
2. Add one file: `entries/<slug>.json` matching [`schemas/entry.schema.json`](./schemas/entry.schema.json).
3. Run `node scripts/validate.mjs entries/<slug>.json`.
4. Open a Pull Request.

### Automated Quality Gate
Every PR runs `node scripts/validate.mjs` to verify:
1. Valid JSON matching `schemas/entry.schema.json` and unique `slug` / `repo`.
2. Public GitHub repository returns HTTP 200.
3. `LICENSE` (or `LICENSE.md`) and `README.md` exist in the repo.
4. `SKILL.md` exists for `type: "skill"` entries.
