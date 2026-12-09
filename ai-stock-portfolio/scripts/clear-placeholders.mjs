// Deletes every placeholder image + metadata (files whose name starts with "placeholder-").
import { readdir, rm } from 'node:fs/promises';
import path from 'node:path';
const root = path.resolve('src/content/images');
let n = 0;
for (const d of await readdir(root, { withFileTypes: true })) {
  if (!d.isDirectory()) continue;
  for (const f of await readdir(path.join(root, d.name))) {
    if (f.startsWith('placeholder-')) { await rm(path.join(root, d.name, f)); n++; }
  }
}
console.log(`Removed ${n} placeholder files.`);
