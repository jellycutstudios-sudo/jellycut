/**
 * Generate dedicated 1200x630 editorial Open Graph images for /laws and /en/laws.
 * Uses sharp + clean SVG poster composition in the Jellycut Playbook palette.
 *
 * Usage: node scripts/generate-laws-og.mjs
 */

import sharp from 'sharp';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const publicDir = join(__dirname, '..', 'public');

function buildPosterSvg({ editionLabel, titleLine1, titleLine2, subtitle, badge }) {
  return `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.2" fill="rgba(23,23,23,0.06)" />
    </pattern>
  </defs>

  <!-- Warm ivory base -->
  <rect width="1200" height="630" fill="#F7F5EE" />
  <rect width="1200" height="630" fill="url(#dots)" />

  <!-- Subtle editorial framing -->
  <rect x="44" y="44" width="1112" height="542" rx="16" fill="#FFFFFF" stroke="rgba(23,23,23,0.14)" stroke-width="1.5" />

  <!-- Right architectural accent column -->
  <rect x="820" y="44" width="336" height="542" rx="16" fill="#DCE8CF" />
  <rect x="820" y="44" width="24" height="542" fill="#DCE8CF" />
  <line x1="820" y1="44" x2="820" y2="586" stroke="rgba(23,23,23,0.14)" stroke-width="1.5" />

  <!-- Giant editorial numeral 11 -->
  <text x="988" y="346" font-family="Georgia, 'Times New Roman', serif" font-size="232" font-weight="400" fill="#171717" text-anchor="middle" letter-spacing="-8">11</text>
  <rect x="896" y="384" width="184" height="44" rx="22" fill="#E45C32" />
  <text x="988" y="412" font-family="ui-monospace, Menlo, monospace" font-size="15" font-weight="700" fill="#FFFFFF" text-anchor="middle" letter-spacing="2.2">${badge}</text>

  <!-- Mini diagram marks inside right column -->
  <g transform="translate(888, 108)">
    <rect x="0" y="0" width="58" height="8" rx="4" fill="#171717" />
    <rect x="70" y="0" width="34" height="8" rx="4" fill="#E45C32" />
    <rect x="116" y="0" width="84" height="8" rx="4" fill="rgba(23,23,23,0.18)" />
  </g>
  <g transform="translate(876, 488)">
    <circle cx="24" cy="0" r="14" fill="#FFFFFF" stroke="#171717" stroke-width="1.6" />
    <circle cx="24" cy="0" r="4.5" fill="#E45C32" />
    <line x1="42" y1="0" x2="96" y2="0" stroke="#171717" stroke-width="1.6" />
    <circle cx="112" cy="0" r="14" fill="#FFFFFF" stroke="#171717" stroke-width="1.6" />
    <line x1="130" y1="0" x2="184" y2="0" stroke="#171717" stroke-width="1.6" />
    <circle cx="200" cy="0" r="14" fill="#171717" />
    <path d="M194 0 l4 4 l8 -8" stroke="#DCE8CF" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round" />
  </g>

  <!-- Top eyebrow -->
  <rect x="100" y="102" width="10" height="10" rx="5" fill="#E45C32" />
  <text x="122" y="112" font-family="ui-monospace, Menlo, monospace" font-size="14" font-weight="700" fill="#E45C32" letter-spacing="2.4">THE JELLYCUT PLAYBOOK / 01</text>

  <!-- Main headline -->
  <text x="100" y="250" font-family="Georgia, 'Times New Roman', serif" font-size="78" font-weight="400" fill="#171717" letter-spacing="-2">${titleLine1}</text>
  <text x="100" y="336" font-family="Georgia, 'Times New Roman', serif" font-size="78" font-weight="400" fill="#171717" letter-spacing="-2">${titleLine2}</text>

  <!-- Subtitle -->
  <text x="100" y="408" font-family="-apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif" font-size="25" font-weight="400" fill="#626262">${subtitle}</text>

  <!-- Footer rule + metadata -->
  <line x1="100" y1="494" x2="764" y2="494" stroke="rgba(23,23,23,0.14)" stroke-width="1.5" />
  <text x="100" y="534" font-family="-apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif" font-size="21" font-weight="700" fill="#171717">Jellycut Studios</text>
  <text x="278" y="534" font-family="ui-monospace, Menlo, monospace" font-size="14" fill="#626262" letter-spacing="1.4">${editionLabel}</text>
</svg>`;
}

async function generate() {
  const mlSvg = buildPosterSvg({
    editionLabel: '·  MALAYALAM EDITION  ·  FREE GUIDE',
    titleLine1: '11 Laws of',
    titleLine2: 'Marketing.',
    subtitle: 'Malayalam guide + real examples + checklist',
    badge: 'MALAYALAM',
  });

  const enSvg = buildPosterSvg({
    editionLabel: '·  ENGLISH EDITION  ·  FREE GUIDE',
    titleLine1: '11 Laws of',
    titleLine2: 'Marketing.',
    subtitle: 'Practical principles, examples &amp; checklist',
    badge: 'PLAYBOOK',
  });

  await sharp(Buffer.from(mlSvg))
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile(join(publicDir, 'og-laws-ml.jpg'));

  await sharp(Buffer.from(enSvg))
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile(join(publicDir, 'og-laws-en.jpg'));

  console.log('✅ Generated public/og-laws-ml.jpg and public/og-laws-en.jpg');
}

generate().catch((err) => {
  console.error(err);
  process.exit(1);
});
