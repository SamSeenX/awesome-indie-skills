# Awesome Indie Skills ([skills.samseen.dev](https://skills.samseen.dev))

> An open, **zero-star-gate** curated directory of AI agent skills, MCP servers, templates, and developer CLIs.

No 500-star gate. Ship your tool on Day 1 — if it is public, licensed, documented, and passes automated CI checks, it belongs here.

- **Web Directory:** [skills.samseen.dev](https://skills.samseen.dev)
- **Submit with Your AI Agent:** [SUBMIT_WITH_AI.md](./SUBMIT_WITH_AI.md)
- **Architecture & Schema:** [PROJECT_PLAN.md](./PROJECT_PLAN.md)

---

## Directory (17 Entries)

| Tool | Type | Category | Install | Summary | Author |
| --- | --- | --- | --- | --- | --- |
| [**Callstack Agent Skills**](https://github.com/callstackincubator/agent-skills) | `skill` | Dev Workflow | `npx skills add callstackincubator/agent-skills` | Agent-optimized React Native performance and architecture skills. | [@callstackincubator](https://github.com/callstackincubator) |
| [**Caveman**](https://github.com/JuliusBrussee/caveman) | `skill` | Productivity | `npx skills add JuliusBrussee/caveman` | Ultra-compressed communication skill that cuts AI token usage by ~75%. | [@JuliusBrussee](https://github.com/JuliusBrussee) |
| [**Cloudflare Skills**](https://github.com/cloudflare/skills) | `skill` | DevOps & Deploy | `npx skills add cloudflare/skills` | Official agent skills for building on Cloudflare Workers, D1, and Wrangler. | [@cloudflare](https://github.com/cloudflare) |
| [**Context7 MCP**](https://github.com/upstash/context7-mcp) | `mcp` | Dev Workflow | `npx -y @upstash/context7-mcp` | Up-to-date library documentation MCP server for AI coding agents. | [@upstash](https://github.com/upstash) |
| [**Firecrawl MCP**](https://github.com/firecrawl/firecrawl-mcp-server) | `mcp` | Data & Analytics | `npx -y firecrawl-mcp` | Web scraping, crawling, and structured data extraction MCP server. | [@firecrawl](https://github.com/firecrawl) |
| [**GitHub MCP Server**](https://github.com/github/github-mcp-server) | `mcp` | Dev Workflow | `docker run -i --rm ghcr.io/github/github-mcp-server` | Official GitHub MCP server for repos, issues, PRs, and code search. | [@github](https://github.com/github) |
| [**gstack**](https://github.com/garrytan/gstack) | `skill` | Testing & QA | `npx skills add garrytan/gstack` | Fast headless browser QA, code review, and safety guardrails for AI agents. | [@garrytan](https://github.com/garrytan) |
| [**Imp-CLI**](https://github.com/SamSeenX/Imp-CLI) | `cli` | Design & Graphics | `git clone https://github.com/SamSeenX/Imp-CLI.git` | Streamline web image compression and asset optimization from the terminal. | [@SamSeenX](https://github.com/SamSeenX) |
| [**Playwright MCP**](https://github.com/microsoft/playwright-mcp) | `mcp` | Testing & QA | `npx -y @playwright/mcp@latest` | Official Playwright MCP server for browser automation and E2E testing. | [@microsoft](https://github.com/microsoft) |
| [**Sentry MCP**](https://github.com/getsentry/sentry-mcp) | `mcp` | Testing & QA | `npx -y @sentry/mcp-server` | Inspect Sentry issues, stack traces, and performance data from AI agents. | [@getsentry](https://github.com/getsentry) |
| [**Vanilla SSG by SamSeen**](https://github.com/SamSeenX/Vanilla-SSG-by-SamSeen) | `template` | Web Templates | `git clone https://github.com/SamSeenX/Vanilla-SSG-by-SamSeen.git` | AI-friendly Vanilla JS static site generator template for fast, SEO-ready websites. | [@SamSeenX](https://github.com/SamSeenX) |
| [**Stripe Agent Toolkit**](https://github.com/stripe/agent-toolkit) | `skill` | Dev Workflow | `npx skills add stripe/agent-toolkit` | Official Stripe skills and toolkit for building AI-powered payment workflows. | [@stripe](https://github.com/stripe) |
| [**Supabase MCP**](https://github.com/supabase-community/supabase-mcp) | `mcp` | Data & Analytics | `npx -y @supabase/mcp-server-supabase` | Connect Supabase databases, SQL queries, migrations, and logs to AI agents. | [@supabase-community](https://github.com/supabase-community) |
| [**Superpowers**](https://github.com/obra/superpowers) | `skill` | Dev Workflow | `npx skills add obra/superpowers` | Agentic skills framework for TDD, planning, and structured dev workflows. | [@obra](https://github.com/obra) |
| [**Vanilla CMS**](https://github.com/SamSeenX/Vanilla-CMS) | `template` | Web Templates | `git clone https://github.com/SamSeenX/Vanilla-CMS.git` | Zero-bloat Vanilla JS/CSS content management template for static sites. | [@SamSeenX](https://github.com/SamSeenX) |
| [**VSLineCounter**](https://github.com/SamSeenX/VSLineCounter) | `cli` | Productivity | `git clone https://github.com/SamSeenX/VSLineCounter.git` | Fast line-count utility for enforcing modular file-size limits. | [@SamSeenX](https://github.com/SamSeenX) |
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
