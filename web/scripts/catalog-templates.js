/**
 * HTML Templates for Awesome Indie Skills Directory Pages
 */
import { getHeaderHtml, getFooterHtml, getSeoMetaHtml, renderSchemaTag } from '../src/core/layout-template.js';

export const CATEGORY_LABELS = {
  'design-graphics': 'Design & Graphics',
  'web-templates': 'Web Templates',
  'dev-workflow': 'Dev Workflow',
  'testing-qa': 'Testing & QA',
  'data-analytics': 'Data & Analytics',
  'devops-deploy': 'DevOps & Deploy',
  productivity: 'Productivity'
};

const FOUC_SCRIPT = `<script>(function(){var b={paper:'#f4f3ef',expressive:'#eef4f2',graphite:'#111518'},c={paper:'light',expressive:'light',graphite:'dark'},t='paper';try{var s=localStorage.getItem('app-theme');if(s&&b[s])t=s;else if(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches)t='graphite';}catch(e){}var r=document.documentElement;r.dataset.ui=t;r.style.backgroundColor=b[t];r.style.colorScheme=c[t];})();</script>`;

export const esc = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

export function wrapPage({ title, description, path, jsonLd = [], body }) {
  const seo = getSeoMetaHtml({ title, description, path });
  const ldTags = jsonLd.map((d) => renderSchemaTag(d)).join('\n  ');
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
${seo}
  ${FOUC_SCRIPT}
  <link rel="stylesheet" href="/src/styles/main.css">
  ${ldTags}
</head>
<body>
  ${getHeaderHtml(path)}
  <main class="container">${body}</main>
  ${getFooterHtml()}
  <script type="module" src="/src/main.js"></script>
</body>
</html>
`;
}

export function renderCard(e) {
  const cat = CATEGORY_LABELS[e.category] || e.category;
  const search = [e.name, e.tagline, e.description, ...e.tags, ...e.compatibleTools].join(' ').toLowerCase();
  return `<article class="dir-card" data-entry data-type="${esc(e.type)}" data-category="${esc(e.category)}" data-tools="${esc(e.compatibleTools.join('|'))}" data-search="${esc(search)}">
  <div class="dir-card-head">
    <h2 class="dir-card-title"><a href="/skills/${esc(e.slug)}/">${esc(e.name)}</a></h2>
    <span class="dir-type-pill">${esc(e.type)}</span>
  </div>
  <p style="color:var(--color-muted);margin:0;flex:1;">${esc(e.tagline)}</p>
  <div class="dir-install">
    <code>${esc(e.install)}</code>
    <button type="button" class="dir-copy-btn" data-copy="${esc(e.install)}" aria-label="Copy install for ${esc(e.name)}">Copy</button>
  </div>
  <div class="dir-tags">
    <a class="dir-tag" href="/category/${esc(e.category)}/">${esc(cat)}</a>
    ${e.compatibleTools.map((t) => `<span class="dir-tag">${esc(t)}</span>`).join('')}
  </div>
</article>`;
}

export function renderFilterRow(label, group, items, labelFn = (x) => x) {
  const pills = items.map((v) => `<button type="button" class="pill-toggle" data-filter-group="${group}" data-filter-value="${esc(v)}" aria-pressed="false">${esc(labelFn(v))}</button>`).join('');
  return `<div class="dir-filter-row" role="group" aria-label="Filter by ${esc(label)}">
    <span class="dir-filter-label">${esc(label)}:</span>
    <button type="button" class="pill-toggle" data-filter-group="${group}" data-filter-value="" aria-pressed="true">All</button>
    ${pills}
  </div>`;
}
