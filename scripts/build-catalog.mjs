import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const ENTRIES_DIR = path.join(ROOT, 'entries');
const CATALOG_PATH = path.join(ROOT, 'data', 'catalog.json');
const README_PATH = path.join(ROOT, 'README.md');

const CATEGORY_LABELS = {
  'design-graphics': 'Design & Graphics',
  'web-templates': 'Web Templates',
  'dev-workflow': 'Dev Workflow',
  'testing-qa': 'Testing & QA',
  'data-analytics': 'Data & Analytics',
  'devops-deploy': 'DevOps & Deploy',
  productivity: 'Productivity',
};

function escapeCell(text) {
  return String(text).replace(/\|/g, '\\|').replace(/\n/g, ' ').trim();
}

function buildReadme(entries) {
  const rows = entries.map((e) => {
    const nameLink = `[**${escapeCell(e.name)}**](${e.repo})`;
    const cat = CATEGORY_LABELS[e.category] || e.category;
    const author = `[@${e.author.github}](https://github.com/${e.author.github})`;
    return `| ${nameLink} | \`${e.type}\` | ${cat} | \`${escapeCell(e.install)}\` | ${escapeCell(e.tagline)} | ${author} |`;
  });

  return `# Awesome Indie Skills ([skills.samseen.dev](https://skills.samseen.dev))

> An open, **zero-star-gate** curated directory of AI agent skills, MCP servers, templates, and developer CLIs.

No 500-star gate. Ship your tool on Day 1 — if it is public, licensed, documented, and passes automated CI checks, it belongs here.

- **Web Directory:** [skills.samseen.dev](https://skills.samseen.dev)
- **Submit with Your AI Agent:** [SUBMIT_WITH_AI.md](./SUBMIT_WITH_AI.md)
- **Architecture & Schema:** [PROJECT_PLAN.md](./PROJECT_PLAN.md)

---

## Directory (${entries.length} ${entries.length === 1 ? 'Entry' : 'Entries'})

| Tool | Type | Category | Install | Summary | Author |
| --- | --- | --- | --- | --- | --- |
${rows.join('\n')}

---

## Submit Your Project (Zero Star Gate)

Do **not** edit \`README.md\` or \`data/catalog.json\` directly — both are auto-generated on merge to \`main\`.

### Option A: Submit with AI (Recommended)
Copy the prompt from **[SUBMIT_WITH_AI.md](./SUBMIT_WITH_AI.md)** into Antigravity, Claude Code, Codex, or Cursor. Your agent will inspect your repo, generate \`entries/<slug>.json\`, run validation, and open a PR after your confirmation.

### Option B: Manual PR
1. Fork \`SamSeenX/awesome-indie-skills\`.
2. Add one file: \`entries/<slug>.json\` matching [\`schemas/entry.schema.json\`](./schemas/entry.schema.json).
3. Run \`node scripts/validate.mjs entries/<slug>.json\`.
4. Open a Pull Request.

### Automated Quality Gate
Every PR runs \`node scripts/validate.mjs\` to verify:
1. Valid JSON matching \`schemas/entry.schema.json\` and unique \`slug\` / \`repo\`.
2. Public GitHub repository returns HTTP 200.
3. \`LICENSE\` (or \`LICENSE.md\`) and \`README.md\` exist in the repo.
4. \`SKILL.md\` exists for \`type: "skill"\` entries.
`;
}

async function main() {
  const files = (await fs.readdir(ENTRIES_DIR)).filter((f) => f.endsWith('.json')).sort();
  const entries = [];
  for (const file of files) {
    const raw = await fs.readFile(path.join(ENTRIES_DIR, file), 'utf8');
    entries.push(JSON.parse(raw));
  }

  entries.sort((a, b) => b.addedAt.localeCompare(a.addedAt) || a.slug.localeCompare(b.slug));

  const categories = [...new Set(entries.map((e) => e.category))].sort();
  const types = [...new Set(entries.map((e) => e.type))].sort();

  const catalog = {
    generatedAt: new Date().toISOString().slice(0, 10),
    count: entries.length,
    categories,
    types,
    entries,
  };

  await fs.mkdir(path.dirname(CATALOG_PATH), { recursive: true });
  await fs.writeFile(CATALOG_PATH, `${JSON.stringify(catalog, null, 2)}\n`, 'utf8');
  await fs.writeFile(README_PATH, buildReadme(entries), 'utf8');

  console.log(`Built data/catalog.json and README.md with ${entries.length} entries.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
