#!/usr/bin/env node
/**
 * Downloads every product / event image referenced in site-content.ts from the
 * brand's current media library into public/media, so the site can be served
 * without depending on the old WordPress host.
 *
 *   npm run media:sync
 *
 * Afterwards set MEDIA_BASE in src/app/core/config.ts to '/media'.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = 'https://v7-benefits.com/wp-content/uploads';
const source = await readFile(join(root, 'src/app/core/data/site-content.ts'), 'utf8');
const paths = [...new Set([...source.matchAll(/media\('([^']+)'\)/g)].map((m) => m[1]))];

let ok = 0;
for (const path of paths) {
  const target = join(root, 'public/media', path);
  try {
    const res = await fetch(`${BASE}/${path}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, Buffer.from(await res.arrayBuffer()));
    ok++;
    console.log(`✓ ${path}`);
  } catch (err) {
    console.error(`✗ ${path}: ${err.message}`);
  }
}
console.log(`\n${ok}/${paths.length} files saved to public/media`);
process.exitCode = ok === paths.length ? 0 : 1;
