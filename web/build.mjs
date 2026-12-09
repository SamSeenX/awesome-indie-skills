import { execSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
execSync('node scripts/build-catalog.mjs && npm --prefix web ci && npm --prefix web run build', {
  cwd: rootDir,
  stdio: 'inherit'
});
