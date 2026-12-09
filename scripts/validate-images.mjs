// Quick sanity check before publishing: finds TODO stubs, missing files,
// bad categories, duplicate names and images without metadata.
import { readdir, readFile, access } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve('src/content/images');
const cats = new Set((await readFile('src/config/categories.ts', 'utf8')).match(/slug: '([^']+)'/g).map((s) => s.slice(7, -1)));
const exts = new Set(['.jpg', '.jpeg', '.png', '.webp']);
const problems = [];
const seen = new Map();
let ok = 0;

for (const d of await readdir(root, { withFileTypes: true })) {
  if (!d.isDirectory()) continue;
  if (!cats.has(d.name)) problems.push(`Folder "${d.name}" is not a known category slug`);
  const files = await readdir(path.join(root, d.name));
  for (const f of files) {
    const stem = path.basename(f, path.extname(f));
    const ext = path.extname(f).toLowerCase();
    if (exts.has(ext) && !files.includes(`${stem}.json`)) problems.push(`${d.name}/${f}: no .json metadata (run npm run images:new)`);
    if (ext !== '.json') continue;
    if (seen.has(stem)) problems.push(`Duplicate name "${stem}" in ${d.name} and ${seen.get(stem)}`);
    seen.set(stem, d.name);
    let m;
    try { m = JSON.parse(await readFile(path.join(root, d.name, f), 'utf8')); } catch { problems.push(`${d.name}/${f}: invalid JSON`); continue; }
    const tag = `${d.name}/${f}`;
    if (m.placeholder) continue;
    if (/todo/i.test(m.description || '') || (m.keywords || []).includes('todo')) problems.push(`${tag}: still has TODO text`);
    if (m.category !== d.name) problems.push(`${tag}: category "${m.category}" does not match folder`);
    if (!m.keywords?.length || m.keywords.length < 5) problems.push(`${tag}: add at least 5 keywords (stock platforms like 20-40)`);
    await access(path.join(root, d.name, m.image || 'x')).catch(() => problems.push(`${tag}: image file "${m.image}" not found`));
    ok++;
  }
}
console.log(`${ok} real image(s) checked.`);
if (problems.length) { console.log('\nProblems:\n - ' + problems.join('\n - ')); process.exit(1); }
console.log('All good.');
