const SITE_URL = 'https://skills.samseen.dev';
const SITE_NAME = 'Awesome Indie Skills';

export function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderLayout({ title, description, canonicalPath, jsonLd, content }) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} — Zero-Star-Gate AI Skills Directory`;
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;
  const ogImage = `${SITE_URL}/assets/og-thumbnail.png`;
  const ldScript = jsonLd
    ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`
    : '';

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${esc(canonicalUrl)}">
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-icon.png">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${SITE_NAME}">
  <meta property="og:title" content="${esc(fullTitle)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(canonicalUrl)}">
  <meta property="og:image" content="${ogImage}">
  <meta property="og:image:width" content="256">
  <meta property="og:image:height" content="256">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="${esc(fullTitle)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${ogImage}">
  <link rel="stylesheet" href="/styles/tokens.css">
  <link rel="stylesheet" href="/styles/layout.css">
  ${ldScript}
</head>
<body>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="/">
        <img src="/assets/favicon-32.png" alt="" width="28" height="28">
        <span>Awesome Indie Skills</span>
      </a>
      <nav class="nav-links" aria-label="Primary">
        <a class="nav-link" href="/">Directory</a>
        <a class="nav-link" href="/submit/">Submit</a>
        <a class="btn btn-primary" href="https://github.com/SamSeenX/awesome-indie-skills" target="_blank" rel="noopener">GitHub</a>
      </nav>
    </div>
  </header>
  <main class="container">${content}</main>
  <footer class="site-footer">
    <div class="container footer-inner">
      <span>Zero Star Gate &#8226; Public Repo + License + Docs</span>
      <span>Built with Vanilla JS/CSS &#8226; <a href="/sitemap.xml">Sitemap</a></span>
    </div>
  </footer>
  <script type="module" src="/js/app.js"></script>
</body>
</html>
`;
}
