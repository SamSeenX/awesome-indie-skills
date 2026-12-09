# Submit with AI (`SUBMIT_WITH_AI.md`)

Want to list your AI agent skill, MCP server, template, or CLI on **Awesome Indie Skills** ([skills.samseen.dev](https://skills.samseen.dev))?

**Zero Star Gate:** You do not need 500 GitHub stars. As long as your repository is public, has a valid `LICENSE`, `README.md` (and `SKILL.md` for skills), and passes schema validation, your PR can be merged on Day 1.

---

## Copy-Paste AI Submission Prompt

Open your project in **Antigravity**, **Claude Code**, **Codex**, or **Cursor**, and paste this prompt:

```text
I want to submit my current project to https://github.com/SamSeenX/awesome-indie-skills.
1. Inspect this project's README.md, SKILL.md (if present), package.json, and LICENSE.
2. Check that the repo is public on GitHub and has a valid LICENSE and README.md/SKILL.md.
3. Fork and clone SamSeenX/awesome-indie-skills using `gh repo fork SamSeenX/awesome-indie-skills --clone`.
4. Create `entries/<slug>.json` following the schema in PROJECT_PLAN.md and schemas/entry.schema.json.
5. Show me the exact JSON summary and ask for my confirmation before committing.
6. Run `node scripts/validate.mjs entries/<slug>.json`, then commit, push, and open a Pull Request with `gh pr create`.
```

---

## Manual Checklist

1. Create a single file: `entries/<your-slug>.json` (do **not** edit `README.md` or `data/catalog.json`).
2. Follow [`schemas/entry.schema.json`](./schemas/entry.schema.json):
   - `type`: `skill` | `mcp` | `template` | `cli`
   - `category`: `design-graphics` | `web-templates` | `dev-workflow` | `testing-qa` | `data-analytics` | `devops-deploy` | `productivity`
   - `tagline`: <= 110 characters
   - `description`: <= 280 characters
3. Run `node scripts/validate.mjs entries/<your-slug>.json` locally.
4. Open a Pull Request — CI will automatically run the quality gate.
