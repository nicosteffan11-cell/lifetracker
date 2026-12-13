// Erzeugt alle App-Icons aus einem SVG (Indigo→Violett, weißes Sparkle als Pfad).
import sharp from 'sharp';
import { writeFileSync, mkdirSync } from 'node:fs';

mkdirSync('icons', { recursive: true });

// 4-zackiger Stern, zentriert auf (256,256); zusätzlich zwei kleine Sterne
const star = (cx, cy, r, k = 0.22) => {
  const i = r * k;
  return `M${cx} ${cy - r} C${cx + i} ${cy - i} ${cx + i} ${cy - i} ${cx + r} ${cy} ` +
    `C${cx + i} ${cy + i} ${cx + i} ${cy + i} ${cx} ${cy + r} ` +
    `C${cx - i} ${cy + i} ${cx - i} ${cy + i} ${cx - r} ${cy} ` +
    `C${cx - i} ${cy - i} ${cx - i} ${cy - i} ${cx} ${cy - r}Z`;
};

// scale < 1 verkleinert das Motiv (für maskable: Safe Zone ~80 %)
const svg = ({ rounded, scale }) => `
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#6366f1"/>
      <stop offset="1" stop-color="#8b5cf6"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" ${rounded ? 'rx="112"' : ''} fill="url(#g)"/>
  <g transform="translate(256 256) scale(${scale}) translate(-256 -256)" fill="#fff">
    <path d="${star(240, 266, 150)}"/>
    <path d="${star(386, 140, 52)}"/>
    <path d="${star(150, 120, 34)}" opacity="0.9"/>
  </g>
</svg>`;

const regular = svg({ rounded: true, scale: 1 });
const full = svg({ rounded: false, scale: 0.8 });
writeFileSync('icons/icon.svg', regular.trim());

const out = [
  ['icons/icon-512.png', regular, 512],
  ['icons/icon-192.png', regular, 192],
  ['icons/icon-maskable-512.png', full, 512],
];
for (const [file, s, size] of out) {
  await sharp(Buffer.from(s)).resize(size, size).png().toFile(file);
}
// iOS rundet selbst ab und füllt Transparenz schwarz → vollflächig, ohne Rundung
await sharp(Buffer.from(svg({ rounded: false, scale: 1 }))).resize(180, 180).png().toFile('icons/apple-touch-icon.png');
console.log('Icons erzeugt.');
