import { cp, mkdir, readdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const webDir = path.join(root, 'www');
const excludedDirs = new Set(['.git', 'node_modules', 'www', 'android', 'ios', 'supabase', 'scripts']);
const allowedRootFiles = new Set(['.htaccess', '_headers', '_redirects', 'favicon.ico', 'robots.txt', 'manifest.webmanifest']);

await rm(webDir, { recursive: true, force: true });
await mkdir(webDir, { recursive: true });

async function copyWebTree(src, dest, isRoot = false) {
  for (const entry of await readdir(src, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    if (entry.isDirectory()) {
      if (isRoot && excludedDirs.has(entry.name)) continue;
      await copyWebTree(path.join(src, entry.name), path.join(dest, entry.name), false);
      continue;
    }
    const ext = path.extname(entry.name).toLowerCase();
    const isWebAsset = ['.html', '.css', '.js', '.mjs', '.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg', '.ico', '.woff', '.woff2', '.ttf', '.json', '.webmanifest'].includes(ext);
    if (isWebAsset || (isRoot && allowedRootFiles.has(entry.name))) {
      await cp(path.join(src, entry.name), path.join(dest, entry.name));
    }
  }
}

await copyWebTree(root, webDir, true);
console.log('Web assets prepared in ./www');
