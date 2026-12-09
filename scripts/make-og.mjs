// Regenerates public/og-default.png (1200x630). Edit the text, then: node scripts/make-og.mjs
import sharp from 'sharp';
const name = process.argv[2] || 'AI Stock Photography';
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="100%" height="100%" fill="#141311"/>
<rect x="60" y="60" width="1080" height="510" fill="none" stroke="#c9a873" stroke-width="2"/>
<circle cx="600" cy="250" r="14" fill="#c9a873"/>
<text x="600" y="360" text-anchor="middle" font-family="Georgia, serif" font-size="68" fill="#f1ede4">${name}</text>
<text x="600" y="420" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" letter-spacing="6" fill="#bdb8ac">ORIGINAL AI-GENERATED IMAGERY</text></svg>`;
await sharp(Buffer.from(svg)).png().toFile('public/og-default.png');
