// Generates clearly-labelled PLACEHOLDER images (+ metadata) so the layout can be previewed.
// They are neutral tonal compositions, NOT portfolio work. Remove with: npm run placeholders:clear
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve('src/content/images');
const cats = [
  ['product-photography', 'Product Photography', '#b9a88f'],
  ['food-beverage', 'Food & Beverage', '#b98f6f'],
  ['interior-design', 'Interior Design', '#9aa08f'],
  ['architecture', 'Architecture', '#8f9aa3'],
  ['nature-landscapes', 'Nature & Landscapes', '#7f9a85'],
  ['business-corporate', 'Business & Corporate', '#8c93a8'],
  ['lifestyle-people', 'Lifestyle & People', '#b99a98'],
  ['technology-innovation', 'Technology & Innovation', '#7d90a8'],
  ['fashion-beauty', 'Fashion & Beauty', '#b08fa0'],
  ['abstract-backgrounds', 'Abstract Backgrounds', '#a58fb5'],
  ['3d-renderings', '3D Renderings', '#8fa8a8'],
  ['indian-culture-lifestyle', 'Indian Culture & Lifestyle', '#c0956a'],
];
// width x height per variant (varied ratios exercise the masonry layout)
const sizes = [[1600, 2000], [2000, 1400], [1600, 1600], [1400, 2000], [2000, 1333], [1500, 2000]];

const shade = (hex, f) => {
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(f >= 0 ? v + (255 - v) * f : v * (1 + f)))));
  return `rgb(${c})`;
};

let i = 0;
for (const [slug, title, hex] of cats) {
  const dir = path.join(root, slug);
  await mkdir(dir, { recursive: true });
  for (const n of [1, 2]) {
    const [w, h] = sizes[i++ % sizes.length];
    const name = `placeholder-${slug}-${n}`;
    const flip = n === 2;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${shade(hex, flip ? -0.25 : 0.35)}"/><stop offset="1" stop-color="${shade(hex, flip ? 0.3 : -0.3)}"/></linearGradient></defs>
      <rect width="100%" height="100%" fill="url(#g)"/>
      <circle cx="${w * (flip ? 0.7 : 0.3)}" cy="${h * 0.38}" r="${Math.min(w, h) * 0.22}" fill="#fff" opacity=".16"/>
      <rect x="${w * (flip ? 0.12 : 0.5)}" y="${h * 0.58}" width="${w * 0.38}" height="${h * 0.2}" fill="#000" opacity=".1"/>
      <rect x="${w * 0.06}" y="${h * 0.06}" width="${w * 0.88}" height="${h * 0.88}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-dasharray="14 12"/>
      <text x="50%" y="${h * 0.9}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="${Math.round(w * 0.03)}" letter-spacing="6" fill="#fff" fill-opacity=".92">PLACEHOLDER · NOT FINAL WORK</text>
    </svg>`;
    await sharp(Buffer.from(svg)).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(dir, `${name}.jpg`));
    await writeFile(
      path.join(dir, `${name}.json`),
      JSON.stringify(
        {
          title: `Placeholder — ${title} ${n}`,
          description: `Layout preview for the ${title} collection. This is a neutral placeholder, not a finished image.`,
          category: slug,
          keywords: ['placeholder', 'layout preview', title.toLowerCase()],
          image: `./${name}.jpg`,
          alt: `Neutral placeholder tile for the ${title} collection`,
          aiGenerated: false,
          featured: n === 1,
          placeholder: true,
        },
        null,
        2,
      ) + '\n',
    );
  }
}
console.log(`Created ${i} placeholder images.`);
