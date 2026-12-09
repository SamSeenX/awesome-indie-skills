/**
 * Catalog Directory Generator for Awesome Indie Skills (skills.samseen.dev)
 * Reads ../data/catalog.json and generates /, /skills/<slug>/, /category/<cat>/, and /submit/.
 */
import fs from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { SITE_URL } from './site-config.js';
import { getBreadcrumbSchema } from '../src/core/layout-template.js';
import { CATEGORY_LABELS, esc, wrapPage, renderCard, renderFilterRow } from './catalog-templates.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const WEB_DIR = resolve(__dirname, '..');
const CATALOG_PATH = resolve(WEB_DIR, '..', 'data', 'catalog.json');

const AI_PROMPT = `I want to submit my current project to https://github.com/SamSeenX/awesome-indie-skills.
1. Inspect this project's README.md, SKILL.md (if present), package.json, and LICENSE.
2. Check that the repo is public on GitHub and has a valid LICENSE and README.md/SKILL.md.
3. Fork and clone SamSeenX/awesome-indie-skills using \`gh repo fork SamSeenX/awesome-indie-skills --clone\`.
4. Create \`entries/<slug>.json\` following the schema in PROJECT_PLAN.md.
5. Show me the exact JSON summary and ask for my confirmation before committing.
6. Run \`node scripts/validate.mjs entries/<slug>.json\`, then commit, push, and open a Pull Request with \`gh pr create\`.`;

function writeOut(relPath, html) {
  const dest = resolve(WEB_DIR, relPath);
  fs.mkdirSync(dirname(dest), { recursive: true });
  fs.writeFileSync(dest, html, 'utf8');
}

function main() {
  const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
  const tools = [...new Set(catalog.entries.flatMap((e) => e.compatibleTools))].sort();

  const homeBody = `<section class="hero" style="padding: 2.5rem 0 1.5rem;">
  <span class="dir-type-pill">Zero Star Gate &#8226; Day 1 Friendly</span>
  <h1 style="margin-top:0.75rem;">Discover Indie AI Agent Skills &amp; Tools</h1>
  <p style="color:var(--color-muted);max-width:44rem;">Open, merit-based directory for AI agent skills, MCP servers, templates, and CLIs. Public repo, valid license, and automated CI checks — no 500-star gate.</p>
  <div style="display:flex;gap:0.75rem;flex-wrap:wrap;justify-content:center;margin-top:1.25rem;">
    <a href="/submit/" class="btn btn-primary">Submit Your Skill</a>
    <a href="https://github.com/SamSeenX/awesome-indie-skills" class="btn btn-secondary" target="_blank" rel="noopener noreferrer">View on GitHub</a>
  </div>
</section>
<section aria-label="Directory">
  <div class="dir-controls">
    <input id="dir-search" class="dir-search" type="search" placeholder="Search skills, tags, or agents..." aria-label="Search skills">
    <div class="dir-filters-bar">
      ${renderFilterRow('Type', 'type', catalog.types)}
      ${renderFilterRow('Category', 'category', catalog.categories, (c) => CATEGORY_LABELS[c] || c)}
      ${renderFilterRow('Agent', 'tool', tools)}
    </div>
  </div>
  <p id="dir-count" style="color:var(--color-muted);font-size:0.9rem;margin-bottom:1rem;">Showing ${catalog.entries.length} of ${catalog.entries.length} entries</p>
  <div class="dir-grid">${catalog.entries.map(renderCard).join('')}</div>
</section>`;

  writeOut('index.html', wrapPage({
    title: 'Awesome Indie Skills — Zero-Star-Gate AI Skills Directory',
    description: 'Open, merit-based directory of AI agent skills, MCP servers, templates, and developer CLIs.',
    path: '/',
    body: homeBody
  }));

  writeOut('submit/index.html', wrapPage({
    title: 'Submit Your Skill | Awesome Indie Skills',
    description: 'Submit your AI agent skill, MCP server, template, or CLI with zero star gate.',
    path: '/submit/',
    jsonLd: [getBreadcrumbSchema([{ name: 'Directory', url: '/' }, { name: 'Submit', url: '/submit/' }])],
    body: `<section class="page-header"><p><a href="/">&larr; Back to Directory</a></p><h1>Submit to Awesome Indie Skills</h1></section>
<div class="prose">
  <p>No minimum GitHub stars required. Paste this prompt into Antigravity, Claude Code, Codex, or Cursor:</p>
  <pre><code>${esc(AI_PROMPT)}</code></pre>
  <p><button type="button" class="btn btn-primary" data-copy="${esc(AI_PROMPT)}">Copy AI Prompt</button></p>
  <h2>Automated Quality Gate</h2>
  <ul>
    <li>Public GitHub repository returns HTTP 200.</li>
    <li>Valid <code>LICENSE</code> and <code>README.md</code> exist at repo root.</li>
    <li>For <code>type: "skill"</code>, <code>SKILL.md</code> exists at root or <code>skills/*/SKILL.md</code>.</li>
  </ul>
</div>`
  }));

  for (const e of catalog.entries) {
    const path = `/skills/${e.slug}/`;
    const cat = CATEGORY_LABELS[e.category] || e.category;
    const appSchema = {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: e.name,
      description: e.description,
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Cross-platform',
      url: `${SITE_URL}${path}`,
      codeRepository: e.repo,
      license: e.license,
      author: { '@type': 'Person', name: e.author.name }
    };
    writeOut(`skills/${e.slug}/index.html`, wrapPage({
      title: `${e.name} | Awesome Indie Skills`,
      description: e.tagline,
      path,
      jsonLd: [appSchema, getBreadcrumbSchema([{ name: 'Directory', url: '/' }, { name: cat, url: `/category/${e.category}/` }, { name: e.name, url: path }])],
      body: `<section class="page-header">
  <p><a href="/">&larr; Back to Directory</a> &bull; <a href="/category/${esc(e.category)}/">${esc(cat)}</a></p>
  <div style="display:flex;gap:0.75rem;align-items:center;margin-top:0.5rem;"><h1>${esc(e.name)}</h1><span class="dir-type-pill">${esc(e.type)}</span></div>
  <p style="color:var(--color-muted);">${esc(e.tagline)}</p>
</section>
<div class="prose">
  <p>${esc(e.description)}</p>
  <h2>Install</h2>
  <div class="dir-install"><code>${esc(e.install)}</code><button type="button" class="dir-copy-btn" data-copy="${esc(e.install)}">Copy</button></div>
  <h2>Compatibility &amp; Metadata</h2>
  <div class="dir-tags" style="margin:0.75rem 0 1.5rem;">
    <span class="dir-tag">License: ${esc(e.license)}</span>
    <span class="dir-tag">Added: ${esc(e.addedAt)}</span>
    <span class="dir-tag">Author: @${esc(e.author.github)}</span>
    ${e.compatibleTools.map((t) => `<span class="dir-tag">${esc(t)}</span>`).join('')}
  </div>
  <p style="display:flex;gap:0.75rem;flex-wrap:wrap;">
    <a href="${esc(e.repo)}" class="btn btn-primary" target="_blank" rel="noopener noreferrer">GitHub Repo</a>
    ${e.homepage ? `<a href="${esc(e.homepage)}" class="btn btn-secondary" target="_blank" rel="noopener noreferrer">Homepage</a>` : ''}
  </p>
</div>`
    }));
  }

  for (const cat of catalog.categories) {
    const items = catalog.entries.filter((e) => e.category === cat);
    const label = CATEGORY_LABELS[cat] || cat;
    const path = `/category/${cat}/`;
    writeOut(`category/${cat}/index.html`, wrapPage({
      title: `${label} | Awesome Indie Skills`,
      description: `Browse indie AI skills and tools in ${label}.`,
      path,
      jsonLd: [getBreadcrumbSchema([{ name: 'Directory', url: '/' }, { name: label, url: path }])],
      body: `<section class="page-header"><p><a href="/">&larr; Back to Directory</a></p><h1>${esc(label)}</h1><p style="color:var(--color-muted);">${items.length} ${items.length === 1 ? 'entry' : 'entries'}</p></section>
<div class="dir-grid">${items.map(renderCard).join('')}</div>`
    }));
  }

  console.log(`[Catalog Pages] Generated ${catalog.entries.length} skill pages and ${catalog.categories.length} category pages`);
}

main();
