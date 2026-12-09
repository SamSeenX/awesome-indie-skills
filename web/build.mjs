import fs from 'node:fs/promises';
import path from 'node:path';
import { renderLayout } from './templates/layout.mjs';
import {
  CATEGORY_LABELS,
  renderCategoryPage,
  renderDetailPage,
  renderHomePage,
  renderSubmitPage,
} from './templates/pages.mjs';

const ROOT = process.cwd();
const CATALOG_PATH = path.join(ROOT, 'data', 'catalog.json');
const SRC_DIR = path.join(ROOT, 'web', 'src');
const DIST_DIR = path.join(ROOT, 'web', 'dist');
const SITE_URL = 'https://skills.samseen.dev';

async function writePage(relPath, html) {
  const fullPath = path.join(DIST_DIR, relPath);
  await fs.mkdir(path.dirname(fullPath), { recursive: true });
  await fs.writeFile(fullPath, html, 'utf8');
}

async function copyStaticAssets() {
  for (const sub of ['styles', 'js', 'assets']) {
    const src = path.join(SRC_DIR, sub);
    const dest = path.join(DIST_DIR, sub);
    await fs.mkdir(dest, { recursive: true });
    const files = await fs.readdir(src);
    for (const file of files) {
      if (file.endsWith('.svg')) continue;
      await fs.copyFile(path.join(src, file), path.join(dest, file));
    }
  }
}

function buildSitemap(urls, today) {
  const items = urls
    .map((u) => `  <url><loc>${SITE_URL}${u}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</urlset>\n`;
}

async function main() {
  const catalog = JSON.parse(await fs.readFile(CATALOG_PATH, 'utf8'));
  await fs.rm(DIST_DIR, { recursive: true, force: true });
  await copyStaticAssets();

  const urls = ['/'];
  await writePage(
    'index.html',
    renderLayout({
      title: '',
      description: 'Open, zero-star-gate directory of AI agent skills, MCP servers, templates, and developer CLIs.',
      canonicalPath: '/',
      content: renderHomePage(catalog),
    })
  );

  await writePage(
    'submit/index.html',
    renderLayout({
      title: 'Submit Your Skill',
      description: 'Submit your AI agent skill, MCP server, template, or CLI with zero star gate.',
      canonicalPath: '/submit/',
      content: renderSubmitPage(),
    })
  );
  urls.push('/submit/');

  for (const entry of catalog.entries) {
    const pagePath = `/skills/${entry.slug}/`;
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: entry.name,
      description: entry.description,
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Cross-platform',
      url: `${SITE_URL}${pagePath}`,
      codeRepository: entry.repo,
      license: entry.license,
      author: { '@type': 'Person', name: entry.author.name },
    };
    await writePage(
      `skills/${entry.slug}/index.html`,
      renderLayout({
        title: entry.name,
        description: entry.tagline,
        canonicalPath: pagePath,
        jsonLd,
        content: renderDetailPage(entry),
      })
    );
    urls.push(pagePath);
  }

  for (const cat of catalog.categories) {
    const items = catalog.entries.filter((e) => e.category === cat);
    const label = CATEGORY_LABELS[cat] || cat;
    const catPath = `/category/${cat}/`;
    await writePage(
      `category/${cat}/index.html`,
      renderLayout({
        title: label,
        description: `Browse indie AI skills and tools in ${label}.`,
        canonicalPath: catPath,
        content: renderCategoryPage(cat, items),
      })
    );
    urls.push(catPath);
  }

  const today = new Date().toISOString().slice(0, 10);
  await writePage('sitemap.xml', buildSitemap(urls, today));
  await writePage('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`);

  console.log(`Built ${urls.length} pages into web/dist/`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
