/**
 * Post-build static prerenderer for /laws (Malayalam) and /en/laws (English).
 *
 * Writes dist/laws/index.html and dist/en/laws/index.html with:
 *   - Language-specific <html lang>, title, meta description, canonical, hreflang, OG/Twitter cards
 *   - Valid Article + Organization + BreadcrumbList JSON-LD
 *   - Complete readable semantic HTML inside #root so non-JS crawlers, AI engines,
 *     and Instagram/WhatsApp DM link previews receive 100% of the resource instantly.
 *   - The exact Vite-built JS/CSS bundles so React mounts cleanly on top.
 */

import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { LAWS_COPY, LAWS_META, LAWS_REFERENCES } from '../src/data/lawsData.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = join(__dirname, '..');
const distDir = join(rootDir, 'dist');
const SITE_URL = 'https://www.jellycutstudio.com';

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function extractViteAssets(distIndexHtml) {
  const scripts = [...distIndexHtml.matchAll(/<script[^>]*type="module"[^>]*><\/script>/g)].map((m) => m[0]);
  const links = [
    ...distIndexHtml.matchAll(/<link[^>]*rel="(?:stylesheet|modulepreload)"[^>]*>/g),
  ].map((m) => m[0]);
  return { scripts, links };
}

function buildJsonLd(copy) {
  const imageUrl = `${SITE_URL}${copy.ogImage}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'Jellycut Studios',
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/fav.png`,
        email: 'team@jellycutstudio.com',
        foundingLocation: {
          '@type': 'Place',
          name: 'Kooriyad, Kerala, India',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: copy.breadcrumbHome,
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: copy.breadcrumbCurrent,
            item: copy.canonical,
          },
        ],
      },
      {
        '@type': 'Article',
        headline: copy.hero.h1,
        description: copy.seoDescription,
        inLanguage: copy.htmlLang,
        datePublished: LAWS_META.publishedDate,
        dateModified: LAWS_META.modifiedDate,
        mainEntityOfPage: copy.canonical,
        image: imageUrl,
        author: {
          '@id': `${SITE_URL}/#organization`,
        },
        publisher: {
          '@id': `${SITE_URL}/#organization`,
        },
        isAccessibleForFree: true,
        about: copy.laws.map((l) => l.term),
      },
    ],
  };
}

function buildSemanticFallback(copy) {
  const indexLinks = copy.laws
    .map((l) => `<li><a href="#law-${l.slug}">${l.num}. ${esc(l.term)} — ${esc(l.headline)}</a></li>`)
    .join('\n          ');

  const lawSections = copy.laws
    .map(
      (l) => `
      <section id="law-${l.slug}">
        <h2>${l.num}. ${esc(l.term)} — ${esc(l.headline)}</h2>
        <p>${esc(l.explanation)}</p>
        <p><strong>${esc(copy.labels.example)}:</strong> ${esc(l.example)}</p>
        <p><strong>${esc(copy.labels.mistake)}:</strong> ${esc(l.mistake)}</p>
        <p><strong>${esc(copy.labels.action)}:</strong> ${esc(l.action)}</p>
      </section>`
    )
    .join('\n');

  const checklistHtml = copy.checklist.items
    .map((item, i) => `<li>${String(i + 1).padStart(2, '0')}. ${esc(item)}</li>`)
    .join('\n          ');

  const faqHtml = copy.faq.items
    .map(
      (f) => `
        <details>
          <summary>${esc(f.q)}</summary>
          <p>${esc(f.a)}</p>
        </details>`
    )
    .join('\n');

  const refsHtml = LAWS_REFERENCES.map(
    (r) =>
      `<li><a href="${esc(r.url)}">${esc(r.title)}</a> — ${esc(r.publisher)}. ${esc(r.note[copy.lang])}</li>`
  ).join('\n          ');

  return `
    <article style="max-width:720px;margin:0 auto;padding:24px;font-family:'Noto Sans Malayalam',system-ui,sans-serif;line-height:1.7;color:#171717;background:#F7F5EE;">
      <header>
        <p><a href="/">Jellycut Studios</a> · <a href="${copy.nav.switchToHref}">${esc(copy.nav.switchToLabel)}</a></p>
        <h1>${esc(copy.hero.h1)}</h1>
        <p>${esc(copy.hero.hookLine1)} ${esc(copy.hero.hookLine2)}</p>
        <p>${esc(copy.hero.description)}</p>
      </header>
      <section id="quick-answer">
        <h2>${esc(copy.quickAnswer.heading)}</h2>
        <p>${esc(copy.quickAnswer.body)}</p>
        <p><em>${esc(copy.quickAnswer.disclaimer)}</em></p>
        <ol>
          ${indexLinks}
        </ol>
      </section>
      ${lawSections}
      <section id="checklist">
        <h2>${esc(copy.checklist.heading)}</h2>
        <p>${esc(copy.checklist.description)}</p>
        <ul>
          ${checklistHtml}
        </ul>
        <p><em>${esc(copy.checklist.disclaimer)}</em></p>
      </section>
      <section id="faq">
        <h2>${esc(copy.faq.heading)}</h2>
        ${faqHtml}
      </section>
      <section id="references">
        <h2>${esc(copy.references.heading)}</h2>
        <ul>
          ${refsHtml}
        </ul>
      </section>
      <footer>
        <p><a href="/contact">${esc(copy.conversion.primaryCta)}</a> · <a href="/works">${esc(copy.conversion.secondaryCta)}</a></p>
      </footer>
    </article>`;
}

function renderHtml(copy, assets) {
  const imageUrl = `${SITE_URL}${copy.ogImage}`;
  const jsonLd = JSON.stringify(buildJsonLd(copy));
  const altLang = copy.lang === 'ml' ? 'en' : 'ml';
  const fontsLink =
    'https://fonts.googleapis.com/css2?family=Noto+Sans+Malayalam:wght@400;500;600;700&display=swap';

  return `<!doctype html>
<html lang="${copy.htmlLang}">
  <head>
    <meta charset="UTF-8" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="preload" href="/fonts/inter-tight-latin.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="preload" href="/fonts/instrument-serif-latin.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="stylesheet" href="${fontsLink}" />
    <link rel="icon" type="image/png" href="/fav.png" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <title>${esc(copy.seoTitle)}</title>
    <meta name="description" content="${esc(copy.seoDescription)}" />
    <meta name="author" content="Jellycut Studios" />
    <link rel="canonical" href="${copy.canonical}" />
    <link rel="alternate" hreflang="ml" href="${LAWS_META.canonicalMl}" />
    <link rel="alternate" hreflang="en" href="${LAWS_META.canonicalEn}" />
    <link rel="alternate" hreflang="x-default" href="${LAWS_META.canonicalMl}" />
    <meta name="robots" content="index, follow" />

    <meta property="og:type" content="article" />
    <meta property="og:url" content="${copy.canonical}" />
    <meta property="og:title" content="${esc(copy.seoTitle)}" />
    <meta property="og:description" content="${esc(copy.seoDescription)}" />
    <meta property="og:image" content="${imageUrl}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:site_name" content="Jellycut Studios" />
    <meta property="og:locale" content="${copy.ogLocale}" />
    <meta property="og:locale:alternate" content="${altLang === 'ml' ? 'ml_IN' : 'en_US'}" />
    <meta property="article:published_time" content="${LAWS_META.publishedDate}" />
    <meta property="article:modified_time" content="${LAWS_META.modifiedDate}" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="@jellycutstudios" />
    <meta name="twitter:title" content="${esc(copy.seoTitle)}" />
    <meta name="twitter:description" content="${esc(copy.seoDescription)}" />
    <meta name="twitter:image" content="${imageUrl}" />

    <script type="application/ld+json">${jsonLd}</script>
    ${assets.links.join('\n    ')}
  </head>
  <body class="bg-[#F7F5EE] text-[#171717]">
    <div id="root">${buildSemanticFallback(copy)}</div>
    ${assets.scripts.join('\n    ')}
  </body>
</html>
`;
}

const distIndexHtml = readFileSync(join(distDir, 'index.html'), 'utf-8');
const assets = extractViteAssets(distIndexHtml);

const mlOutDir = join(distDir, 'laws');
const enOutDir = join(distDir, 'en', 'laws');
mkdirSync(mlOutDir, { recursive: true });
mkdirSync(enOutDir, { recursive: true });

writeFileSync(join(mlOutDir, 'index.html'), renderHtml(LAWS_COPY.ml, assets), 'utf-8');
writeFileSync(join(enOutDir, 'index.html'), renderHtml(LAWS_COPY.en, assets), 'utf-8');

console.log('✅ Prerendered static HTML: dist/laws/index.html (ml) & dist/en/laws/index.html (en)');
