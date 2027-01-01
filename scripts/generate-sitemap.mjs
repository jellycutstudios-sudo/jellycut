/**
 * Build public/sitemap.xml from the site's own data.
 *
 * Reads the slugs straight out of src/data/projects.js and src/data/posts.js so
 * every case study and post is submitted — including the localized /laws guides.
 *
 * Usage: node scripts/generate-sitemap.mjs  (also runs before npm run build)
 */

import { readFileSync, writeFileSync, statSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = join(__dirname, '..');
const projectsFile = join(rootDir, 'src', 'data', 'projects.js');
const postsFile = join(rootDir, 'src', 'data', 'posts.js');
const lawsFile = join(rootDir, 'src', 'data', 'lawsData.js');
const outputFile = join(rootDir, 'public', 'sitemap.xml');

const SITE = 'https://www.jellycutstudio.com';

function readSlugs(path) {
  const source = readFileSync(path, 'utf-8');
  const slugs = [];
  const pattern = /slug:\s*'([^']+)'/g;
  let match;
  while ((match = pattern.exec(source)) !== null) {
    if (!slugs.includes(match[1])) slugs.push(match[1]);
  }
  return slugs;
}

function lastMod(path) {
  return statSync(path).mtime.toISOString().slice(0, 10);
}

function urlEntry(loc, lastmod, changefreq, priority, alternates = []) {
  const altXml = alternates.length
    ? '\n' +
      alternates
        .map(
          (a) =>
            `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${SITE}${a.href}" />`
        )
        .join('\n')
    : '';
  return `  <url>
    <loc>${SITE}${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>${altXml}
  </url>`;
}

const projectSlugs = readSlugs(projectsFile);
const postSlugs = readSlugs(postsFile);
const projectsMod = lastMod(projectsFile);
const postsMod = lastMod(postsFile);
const lawsMod = lastMod(lawsFile);
const today = new Date().toISOString().slice(0, 10);

const lawsAlternates = [
  { hreflang: 'ml', href: '/laws' },
  { hreflang: 'en', href: '/en/laws' },
  { hreflang: 'x-default', href: '/laws' },
];

const entries = [
  urlEntry('/', today, 'weekly', '1.0'),
  urlEntry('/laws', lawsMod, 'monthly', '0.9', lawsAlternates),
  urlEntry('/en/laws', lawsMod, 'monthly', '0.9', lawsAlternates),
  urlEntry('/works', projectsMod, 'weekly', '0.9'),
  ...projectSlugs.map(slug => urlEntry(`/works/${slug}`, projectsMod, 'monthly', '0.8')),
  urlEntry('/blog', postsMod, 'weekly', '0.9'),
  ...postSlugs.map(slug => urlEntry(`/blog/${slug}`, postsMod, 'monthly', '0.8')),
  urlEntry('/about', today, 'monthly', '0.7'),
  urlEntry('/agencies', today, 'monthly', '0.9'),
  urlEntry('/contact', today, 'monthly', '0.9'),
  urlEntry('/editor', today, 'monthly', '0.5'),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;

writeFileSync(outputFile, sitemap, 'utf-8');
console.log(`✅ sitemap.xml written: ${entries.length} URLs (${projectSlugs.length} case studies, ${postSlugs.length} posts, 2 laws guides)`);
