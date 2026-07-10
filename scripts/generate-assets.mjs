/**
 * Generates branded raster assets from SVG using sharp (already a dependency):
 *   - public/og-image.jpg      1200×630  (Open Graph / Twitter card)
 *   - public/apple-touch-icon.png  180×180
 *   - public/icon-192.png / icon-512.png  (web manifest)
 *
 * On-brand, exact text, zero fabrication. Re-run after editing the templates:
 *   node scripts/generate-assets.mjs
 */
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pub = join(root, 'public');

// --- Icons from the existing logo mark ---
const logo = await readFile(join(pub, 'logo.svg'));
await sharp(logo, { density: 400 }).resize(180, 180).png().toFile(join(pub, 'apple-touch-icon.png'));
await sharp(logo, { density: 400 }).resize(192, 192).png().toFile(join(pub, 'icon-192.png'));
await sharp(logo, { density: 400 }).resize(512, 512).png().toFile(join(pub, 'icon-512.png'));

// --- Open Graph image ---
const mark = `
  <rect x="0" y="0" width="512" height="512" rx="116" fill="#1b2c57"/>
  <circle cx="256" cy="256" r="146" fill="none" stroke="#f5a524" stroke-width="26"/>
  <circle cx="256" cy="256" r="44" fill="#f5a524"/>
  <g stroke="#f5a524" stroke-width="26" stroke-linecap="round">
    <path d="M256 122v92"/><path d="M140 202l78 45"/><path d="M372 202l-78 45"/>
    <path d="M176 378l44-76"/><path d="M336 378l-44-76"/>
  </g>`;

const font = `-apple-system, 'Helvetica Neue', Helvetica, Arial, sans-serif`;

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#16234c"/>
      <stop offset="1" stop-color="#0a1230"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.85" cy="0.1" r="0.6">
      <stop offset="0" stop-color="#f5a524" stop-opacity="0.20"/>
      <stop offset="1" stop-color="#f5a524" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>

  <!-- large faint wheel watermark, right side -->
  <g transform="translate(870,150)" opacity="0.10">
    <circle cx="180" cy="180" r="176" fill="none" stroke="#ffffff" stroke-width="14"/>
    <circle cx="180" cy="180" r="52" fill="#ffffff"/>
    <g stroke="#ffffff" stroke-width="14" stroke-linecap="round">
      <path d="M180 20v100"/><path d="M42 100l96 55"/><path d="M318 100l-96 55"/>
      <path d="M92 300l58-100"/><path d="M268 300l-58-100"/>
    </g>
  </g>

  <g transform="translate(90,86) scale(0.2)">${mark}</g>
  <text x="212" y="120" font-family="${font}" font-size="40" font-weight="700" fill="#ffffff">Unique Driving School</text>
  <text x="212" y="162" font-family="${font}" font-size="22" font-weight="700" fill="#f5a524" letter-spacing="1.5">NYS-LICENSED · DMV #11949</text>

  <text x="90" y="300" font-family="${font}" font-size="72" font-weight="800" fill="#ffffff">Learn to drive —</text>
  <text x="90" y="384" font-family="${font}" font-size="72" font-weight="800" fill="#ffffff">in <tspan fill="#f5a524">your language</tspan>.</text>

  <text x="90" y="452" font-family="${font}" font-size="27" font-weight="500" fill="#c6d0e6">Woodside · Jackson Heights · Elmhurst, Queens NY</text>
  <text x="90" y="492" font-family="${font}" font-size="24" font-weight="500" fill="#c6d0e6">English · Hindi · Urdu · Nepali · Bengali · Dzongkha · Tibetan</text>

  <rect x="90" y="536" width="360" height="60" rx="30" fill="#f5a524"/>
  <text x="270" y="575" font-family="${font}" font-size="28" font-weight="800" fill="#1a1205" text-anchor="middle">Call (347) 882-9062</text>
  <text x="478" y="575" font-family="${font}" font-size="22" font-weight="600" fill="#c6d0e6">Open 7 days · 9 AM – 9 PM</text>
</svg>`;

await sharp(Buffer.from(og)).jpeg({ quality: 82, mozjpeg: true }).toFile(join(pub, 'og-image.jpg'));

console.log('Generated: og-image.jpg, apple-touch-icon.png, icon-192.png, icon-512.png');
