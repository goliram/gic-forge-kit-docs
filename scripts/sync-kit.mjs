#!/usr/bin/env node
// Copies freshly packed @gic-forge-kit tarballs into vendor/ and points package.json at them.
// Usage: npm run sync-kit -- [path-to-tarballs]   (default ../gic-forge-kit/dist-packages)
// Create the tarballs in the monorepo with: rush build && rush publish --pack --include-all --publish --release-folder dist-packages
// Once the packages are on a registry (npmjs / JFrog), replace the file: entries with versions and delete vendor/.
import { copyFileSync, readFileSync, readdirSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { execSync } from 'node:child_process';

const src = resolve(process.argv[2] ?? '../gic-forge-kit/dist-packages');
if (!existsSync(src)) {
  console.error(`✖ ${src} not found. Pack the monorepo first (see comment at the top of this script).`);
  process.exit(1);
}
const tarballs = readdirSync(src).filter((f) => /^gic-forge-kit-.*\.tgz$/.test(f));
if (!tarballs.length) {
  console.error(`✖ no gic-forge-kit-*.tgz files in ${src}`);
  process.exit(1);
}
for (const f of readdirSync('vendor')) if (f.endsWith('.tgz')) rmSync(join('vendor', f));
const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
for (const file of tarballs) {
  copyFileSync(join(src, file), join('vendor', file));
  const name = '@gic-forge-kit/' + file.replace(/^gic-forge-kit-/, '').replace(/-\d+\.\d+\.\d+.*\.tgz$/, '');
  pkg.dependencies[name] = `file:vendor/${file}`;
  console.log(`✔ ${name} → vendor/${file}`);
}
writeFileSync('package.json', JSON.stringify(pkg, null, 2) + '\n');
execSync('npm install --no-audit --no-fund', { stdio: 'inherit' });
