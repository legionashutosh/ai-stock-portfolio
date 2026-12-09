// Scans src/content/images/<category>/ for images without a .json sidecar and
// creates one with a TODO stub. Fill in the stub, then run `npm run images:validate`.
import { readdir, writeFile, access } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve('src/content/images');
const exts = new Set(['.jpg', '.jpeg', '.png', '.webp']);
const exists = (p) => access(p).then(() => true, () => false);
const titleCase = (s) => s.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()).trim();
let made = 0;

for (const d of await readdir(root, { withFileTypes: true })) {
  if (!d.isDirectory()) continue;
  for (const f of await readdir(path.join(root, d.name))) {
    const ext = path.extname(f).toLowerCase();
    if (!exts.has(ext)) continue;
    const stem = path.basename(f, path.extname(f));
    const json = path.join(root, d.name, `${stem}.json`);
    if (await exists(json)) continue;
    const meta = {
      title: titleCase(stem),
      description: 'TODO: one or two sentences describing what the image shows.',
      category: d.name,
      keywords: ['todo'],
      image: `./${f}`,
      aiGenerated: true,
      aiTool: '',
      featured: false,
      date: new Date().toISOString().slice(0, 10),
    };
    await writeFile(json, JSON.stringify(meta, null, 2) + '\n');
    console.log('created', path.relative(process.cwd(), json));
    made++;
  }
}
console.log(made ? `\n${made} stub(s) created. Edit them, then run: npm run images:validate` : 'No new images found.');
