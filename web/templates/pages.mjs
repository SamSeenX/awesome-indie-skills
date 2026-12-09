import { esc } from './layout.mjs';

export const CATEGORY_LABELS = {
  'design-graphics': 'Design & Graphics',
  'web-templates': 'Web Templates',
  'dev-workflow': 'Dev Workflow',
  'testing-qa': 'Testing & QA',
  'data-analytics': 'Data & Analytics',
  'devops-deploy': 'DevOps & Deploy',
  productivity: 'Productivity',
};

const AI_PROMPT = `I want to submit my current project to https://github.com/SamSeenX/awesome-indie-skills.
1. Inspect this project's README.md, SKILL.md (if present), package.json, and LICENSE.
2. Check that the repo is public on GitHub and has a valid LICENSE and README.md/SKILL.md.
3. Fork and clone SamSeenX/awesome-indie-skills using \`gh repo fork SamSeenX/awesome-indie-skills --clone\`.
4. Create \`entries/<slug>.json\` following the schema in PROJECT_PLAN.md.
5. Show me the exact JSON summary and ask for my confirmation before committing.
6. Run \`node scripts/validate.mjs entries/<slug>.json\`, then commit, push, and open a Pull Request with \`gh pr create\`.`;

export function renderCard(entry) {
  const searchBlob = [entry.name, entry.tagline, entry.description, ...entry.tags, ...entry.compatibleTools]
    .join(' ')
    .toLowerCase();
  const catLabel = CATEGORY_LABELS[entry.category] || entry.category;
  return `<article class="card" data-entry data-type="${esc(entry.type)}" data-category="${esc(entry.category)}" data-tools="${esc(entry.compatibleTools.join('|'))}" data-search="${esc(searchBlob)}">
  <div class="card-top">
    <h2 class="card-title"><a href="/skills/${esc(entry.slug)}/">${esc(entry.name)}</a></h2>
    <span class="pill">${esc(entry.type)}</span>
  </div>
  <p class="card-tagline">${esc(entry.tagline)}</p>
  <div class="install-box">
    <code>${esc(entry.install)}</code>
    <button class="copy-btn" type="button" data-copy="${esc(entry.install)}" aria-label="Copy install command for ${esc(entry.name)}">Copy</button>
  </div>
  <div class="tags">
    <a class="tag" href="/category/${esc(entry.category)}/">${esc(catLabel)}</a>
    ${entry.compatibleTools.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}
  </div>
</article>`;
}

export function renderHomePage(catalog) {
  const tools = [...new Set(catalog.entries.flatMap((e) => e.compatibleTools))].sort();
  const typeOpts = catalog.types.map((t) => `<option value="${esc(t)}">${esc(t)}</option>`).join('');
  const catOpts = catalog.categories
    .map((c) => `<option value="${esc(c)}">${esc(CATEGORY_LABELS[c] || c)}</option>`)
    .join('');
  const toolOpts = tools.map((t) => `<option value="${esc(t)}">${esc(t)}</option>`).join('');

  return `<section class="hero">
  <div>
    <span class="hero-badge">ZERO STAR GATE &#8226; DAY 1 FRIENDLY</span>
    <h1>Discover Indie AI Agent Skills &amp; Tools</h1>
    <p>An open, merit-based directory for AI agent skills, MCP servers, templates, and CLIs. No 500-star gate — just clean docs, a valid license, and automated CI checks.</p>
    <div class="hero-actions">
      <a class="btn btn-primary" href="/submit/">Submit Your Skill</a>
      <a class="btn btn-ghost" href="https://github.com/SamSeenX/awesome-indie-skills" target="_blank" rel="noopener">View on GitHub</a>
    </div>
  </div>
  <img class="hero-img" src="/assets/hero-banner.png" alt="Awesome Indie Skills directory overview" width="1280" height="640">
</section>
<section aria-label="Search and filters">
  <div class="controls">
    <label class="sr-only" for="search-input">Search skills</label>
    <input id="search-input" class="input" type="search" placeholder="Search skills, tags, tools...">
    <select id="filter-type" class="select" aria-label="Filter by type"><option value="">All Types</option>${typeOpts}</select>
    <select id="filter-category" class="select" aria-label="Filter by category"><option value="">All Categories</option>${catOpts}</select>
    <select id="filter-tool" class="select" aria-label="Filter by compatible tool"><option value="">All Agents</option>${toolOpts}</select>
  </div>
  <p id="results-count" class="results-meta">Showing ${catalog.entries.length} of ${catalog.entries.length} entries</p>
  <div class="grid">${catalog.entries.map(renderCard).join('')}</div>
</section>`;
}

export function renderDetailPage(entry) {
  const catLabel = CATEGORY_LABELS[entry.category] || entry.category;
  return `<p><a href="/">&larr; Back to directory</a> &#8226; <a href="/category/${esc(entry.category)}/">${esc(catLabel)}</a></p>
<article class="detail-card">
  <div class="card-top">
    <h1>${esc(entry.name)}</h1>
    <span class="pill">${esc(entry.type)}</span>
  </div>
  <p class="card-tagline">${esc(entry.tagline)}</p>
  <p>${esc(entry.description)}</p>
  <h2>Install</h2>
  <div class="install-box">
    <code>${esc(entry.install)}</code>
    <button class="copy-btn" type="button" data-copy="${esc(entry.install)}">Copy</button>
  </div>
  <h2>Details</h2>
  <div class="tags">
    <span class="tag">License: ${esc(entry.license)}</span>
    <span class="tag">Added: ${esc(entry.addedAt)}</span>
    <span class="tag">Author: @${esc(entry.author.github)}</span>
    ${entry.compatibleTools.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}
  </div>
  <div class="hero-actions" style="margin-top:1.5rem">
    <a class="btn btn-primary" href="${esc(entry.repo)}" target="_blank" rel="noopener">GitHub Repo</a>
    ${entry.homepage ? `<a class="btn btn-ghost" href="${esc(entry.homepage)}" target="_blank" rel="noopener">Homepage</a>` : ''}
  </div>
</article>`;
}

export function renderCategoryPage(category, entries) {
  const label = CATEGORY_LABELS[category] || category;
  return `<p><a href="/">&larr; Back to directory</a></p>
<h1>${esc(label)}</h1>
<p class="results-meta">${entries.length} ${entries.length === 1 ? 'entry' : 'entries'} in ${esc(label)}.</p>
<div class="grid">${entries.map(renderCard).join('')}</div>`;
}

export function renderSubmitPage() {
  return `<p><a href="/">&larr; Back to directory</a></p>
<article class="detail-card">
  <h1>Submit to Awesome Indie Skills</h1>
  <p>No minimum GitHub stars required. Paste this prompt into Antigravity, Claude Code, Codex, or Cursor to generate your <code>entries/&lt;slug&gt;.json</code> and open a PR:</p>
  <pre class="prompt-box"><code>${esc(AI_PROMPT)}</code></pre>
  <button class="btn btn-primary" type="button" data-copy="${esc(AI_PROMPT)}">Copy AI Prompt</button>
  <h2 style="margin-top:2rem">Automated Quality Gate</h2>
  <ul>
    <li>Public GitHub repository returns HTTP 200.</li>
    <li>Valid <code>LICENSE</code> and <code>README.md</code> exist at repo root.</li>
    <li>For <code>type: "skill"</code>, <code>SKILL.md</code> exists at root or <code>skills/*/SKILL.md</code>.</li>
  </ul>
</article>`;
}
