import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const ENTRIES_DIR = path.join(ROOT, 'entries');
const SCHEMA_PATH = path.join(ROOT, 'schemas', 'entry.schema.json');

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const REPO_RE = /^https:\/\/github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+?)\/?$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const GH_USER_RE = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/;

function validateSchema(entry, filePath, schema) {
  const errors = [];
  const expectedFile = `${entry.slug}.json`;
  if (path.basename(filePath) !== expectedFile) {
    errors.push(`Filename must match "<slug>.json" (expected ${expectedFile})`);
  }
  for (const key of schema.required) {
    if (entry[key] === undefined || entry[key] === null) errors.push(`Missing required field: ${key}`);
  }
  const allowedKeys = new Set(Object.keys(schema.properties));
  for (const key of Object.keys(entry)) {
    if (!allowedKeys.has(key)) errors.push(`Unknown field: ${key}`);
  }
  if (typeof entry.slug !== 'string' || !SLUG_RE.test(entry.slug) || entry.slug.length < 2 || entry.slug.length > 64) {
    errors.push('Invalid "slug": use lowercase alphanumeric words separated by hyphens (2-64 chars)');
  }
  if (typeof entry.name !== 'string' || entry.name.length < 1 || entry.name.length > 60) {
    errors.push('Invalid "name": must be 1-60 chars');
  }
  if (typeof entry.tagline !== 'string' || entry.tagline.length < 10 || entry.tagline.length > 110) {
    errors.push('Invalid "tagline": must be 10-110 chars');
  }
  if (typeof entry.description !== 'string' || entry.description.length < 20 || entry.description.length > 280) {
    errors.push('Invalid "description": must be 20-280 chars');
  }
  if (!schema.properties.type.enum.includes(entry.type)) {
    errors.push(`Invalid "type": must be one of ${schema.properties.type.enum.join(', ')}`);
  }
  if (!schema.properties.category.enum.includes(entry.category)) {
    errors.push(`Invalid "category": must be one of ${schema.properties.category.enum.join(', ')}`);
  }
  if (typeof entry.repo !== 'string' || !REPO_RE.test(entry.repo)) {
    errors.push('Invalid "repo": must be a public GitHub URL (https://github.com/owner/repo)');
  }
  if (entry.homepage !== undefined && (typeof entry.homepage !== 'string' || !/^https?:\/\//.test(entry.homepage))) {
    errors.push('Invalid "homepage": must start with http:// or https://');
  }
  if (typeof entry.install !== 'string' || entry.install.length < 3 || entry.install.length > 160) {
    errors.push('Invalid "install": must be 3-160 chars');
  }
  if (!Array.isArray(entry.compatibleTools) || entry.compatibleTools.length < 1) {
    errors.push('Invalid "compatibleTools": must be a non-empty array of strings');
  }
  if (!Array.isArray(entry.tags) || entry.tags.length < 1 || entry.tags.some((t) => !SLUG_RE.test(t))) {
    errors.push('Invalid "tags": must be a non-empty array of lowercase hyphenated tags');
  }
  if (typeof entry.license !== 'string' || entry.license.length < 1) {
    errors.push('Invalid "license": must be a non-empty string');
  }
  if (!entry.author || typeof entry.author.name !== 'string' || !GH_USER_RE.test(entry.author.github || '')) {
    errors.push('Invalid "author": requires { name, github } with a valid GitHub username');
  }
  if (typeof entry.addedAt !== 'string' || !DATE_RE.test(entry.addedAt)) {
    errors.push('Invalid "addedAt": must be YYYY-MM-DD');
  }
  return errors;
}

async function ghFetch(url) {
  const headers = { 'User-Agent': 'awesome-indie-skills-validator', Accept: 'application/vnd.github+json' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return fetch(url, { headers });
}

async function validateLiveRepo(entry) {
  const match = entry.repo.match(REPO_RE);
  if (!match) return ['Invalid GitHub repo URL'];
  const [, owner, repo] = match;
  const errors = [];
  const repoRes = await ghFetch(`https://api.github.com/repos/${owner}/${repo}`);
  if (!repoRes.ok) return [`GitHub repo check failed (${repoRes.status}) for ${entry.repo}`];
  const repoData = await repoRes.json();
  if (repoData.private) errors.push('Repository must be public');

  const treeRes = await ghFetch(`https://api.github.com/repos/${owner}/${repo}/git/trees/${repoData.default_branch}?recursive=1`);
  if (!treeRes.ok) return [`Unable to read repository tree (${treeRes.status}) for ${entry.repo}`];
  const { tree = [] } = await treeRes.json();
  const paths = tree.map((item) => item.path);

  const hasLicense = paths.some((p) => /^license(\.md|\.txt)?$/i.test(p)) || Boolean(repoData.license?.key);
  if (!hasLicense) errors.push('Missing LICENSE or LICENSE.md in repository root');

  const hasReadme = paths.some((p) => /^readme\.md$/i.test(p));
  if (!hasReadme) errors.push('Missing README.md in repository root');

  if (entry.type === 'skill') {
    const hasSkillMd = paths.some((p) => p === 'SKILL.md' || /^skills\/[^/]+\/SKILL\.md$/.test(p));
    if (!hasSkillMd) errors.push('Skill entries must contain SKILL.md (root or skills/*/SKILL.md)');
  }
  return errors;
}

async function main() {
  const args = process.argv.slice(2);
  const offline = args.includes('--offline');
  const targets = args.filter((a) => !a.startsWith('--'));
  const schema = JSON.parse(await fs.readFile(SCHEMA_PATH, 'utf8'));

  const allFiles = (await fs.readdir(ENTRIES_DIR))
    .filter((f) => f.endsWith('.json'))
    .map((f) => path.join(ENTRIES_DIR, f));

  const seenSlugs = new Map();
  const seenRepos = new Map();
  const parsedAll = new Map();

  for (const file of allFiles) {
    const raw = await fs.readFile(file, 'utf8');
    const data = JSON.parse(raw);
    parsedAll.set(path.resolve(file), data);
    if (data.slug) {
      seenSlugs.set(data.slug, [...(seenSlugs.get(data.slug) || []), path.basename(file)]);
    }
    if (data.repo) {
      const norm = data.repo.toLowerCase().replace(/\/+$/, '');
      seenRepos.set(norm, [...(seenRepos.get(norm) || []), path.basename(file)]);
    }
  }

  const filesToCheck = targets.length > 0 ? targets.map((t) => path.resolve(t)) : allFiles.map((f) => path.resolve(f));
  let hasFailure = false;

  for (const file of filesToCheck) {
    const entry = parsedAll.get(file) ?? JSON.parse(await fs.readFile(file, 'utf8'));
    const errors = validateSchema(entry, file, schema);
    if ((seenSlugs.get(entry.slug) || []).length > 1) {
      errors.push(`Duplicate slug "${entry.slug}" in: ${seenSlugs.get(entry.slug).join(', ')}`);
    }
    const normRepo = (entry.repo || '').toLowerCase().replace(/\/+$/, '');
    if ((seenRepos.get(normRepo) || []).length > 1) {
      errors.push(`Duplicate repo "${entry.repo}" in: ${seenRepos.get(normRepo).join(', ')}`);
    }
    if (!offline && errors.length === 0) {
      errors.push(...(await validateLiveRepo(entry)));
    }
    if (errors.length > 0) {
      hasFailure = true;
      console.error(`FAIL ${path.relative(ROOT, file)}:\n  - ${errors.join('\n  - ')}`);
    } else {
      console.log(`PASS ${path.relative(ROOT, file)}${offline ? ' (offline)' : ''}`);
    }
  }

  process.exit(hasFailure ? 1 : 0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
