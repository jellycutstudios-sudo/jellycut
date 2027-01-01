/**
 * Per-route SEO and social metadata.
 *
 * One source of truth for title, description, canonical URL and OG/Twitter
 * tags, so a shared case study or blog post previews as itself instead of the
 * generic homepage card.
 */

import { studio } from '../data/studio';

// Lightweight metadata mirror kept out of the main bundle (avoids importing full lawsData.js copy on /)
const LAWS_SEO = {
  publishedDate: '2027-01-01',
  modifiedDate: '2027-01-01',
  canonicalMl: 'https://www.jellycutstudio.com/laws',
  canonicalEn: 'https://www.jellycutstudio.com/en/laws',
  about: [
    'Attention', 'Relevance', 'Emotion', 'Friction', 'Urgency', 'Identity',
    'Contrast', 'Repetition', 'Association', 'Value', 'Loss Aversion',
  ],
  ml: {
    seoTitle: '11 Marketing Laws — നല്ല ഓഫറുണ്ടായിട്ടും സെയിൽസ് ഇല്ലേ? | Jellycut Studios',
    seoDescription:
      'നല്ല പ്രോഡക്റ്റും ഓഫറും ഉണ്ടായിട്ടും സെയിൽസ് കുറയുന്നോ? ചായ കുടിച്ച് സംസാരിക്കുന്ന പോലെ ലളിതമായ മലയാളത്തിൽ 11 Marketing Laws, ഉദാഹരണങ്ങൾ, ചെക്ക്‌ലിസ്റ്റ്.',
    canonical: 'https://www.jellycutstudio.com/laws',
    ogImage: '/og-laws-ml.jpg',
    ogLocale: 'ml_IN',
    htmlLang: 'ml',
    breadcrumbHome: 'ഹോം',
    breadcrumbCurrent: '11 Marketing Laws',
    headline: 'നല്ല ഓഫറുണ്ട്. എന്നിട്ടും സെയിൽസ് ഇല്ലേ? നിങ്ങൾ അറിഞ്ഞിരിക്കേണ്ട 11 Marketing Laws.',
  },
  en: {
    seoTitle: '11 Laws of Marketing: A Practical Guide | Jellycut Studios',
    seoDescription:
      'Learn 11 practical marketing principles with relatable examples and a free interactive checklist for business owners, founders and creators.',
    canonical: 'https://www.jellycutstudio.com/en/laws',
    ogImage: '/og-laws-en.jpg',
    ogLocale: 'en_US',
    htmlLang: 'en',
    breadcrumbHome: 'Home',
    breadcrumbCurrent: '11 Laws of Marketing',
    headline: 'Good offer. Still not selling? 11 Laws of Marketing You Should Know.',
  },
};

const SITE_URL = studio.siteUrl;

const PROJECT_SLUG_ALIASES = {
  'showaiter-plus-halwa-branding': ['showaiter', 'showaiter-plus', 'showaiter-halwa', 'showaiter-branding'],
  'asty-construction-branding': ['asty', 'asty-construction', 'asty-constructions', 'asty-branding'],
  'feesync-website': ['feesync', 'feesync-fintech-identity', 'feesync-saas', 'feesync-app'],
  'skylight-travel-website': ['skylight-tourism', 'skylight-tourism-website', 'skylight-travel'],
};

export function findProject(projects, slug) {
  if (!slug) return null;
  return (
    projects.find(project => {
      if (project.slug === slug) return true;
      const aliases = PROJECT_SLUG_ALIASES[project.slug] || [];
      return aliases.includes(slug);
    }) || null
  );
}

export function findPost(posts, slug) {
  if (!slug) return null;
  return posts.find(post => post.slug === slug) || null;
}

function routeMeta(route, projects, posts) {
  const base = {
    title: 'Jellycut Studios — AI Video Ads, Brand Identity & Websites | Kerala & GCC',
    description:
      'Jellycut Studios is a creative and web studio based in Kerala, India. We make AI video ads, brand identities, websites, and web apps for brands across India, the GCC, US, UK, Australia, and Canada.',
    path: '/',
    image: '/og-image.jpg',
    type: 'website',
    noindex: false,
  };

  if (route === '/laws' || route === '/laws/' || route === '/en/laws' || route === '/en/laws/') {
    const lang = route.startsWith('/en/laws') ? 'en' : 'ml';
    const copy = LAWS_SEO[lang];
    return {
      ...base,
      title: copy.seoTitle,
      description: copy.seoDescription,
      path: lang === 'en' ? '/en/laws' : '/laws',
      image: copy.ogImage,
      type: 'article',
      ogLocale: copy.ogLocale,
      lawsCopy: copy,
      alternates: [
        { hreflang: 'ml', href: LAWS_SEO.canonicalMl },
        { hreflang: 'en', href: LAWS_SEO.canonicalEn },
        { hreflang: 'x-default', href: LAWS_SEO.canonicalMl },
      ],
    };
  }

  if (route === '/works') {
    return {
      ...base,
      title: 'Portfolio & Case Studies — AI Video Ads, Branding & Web | Jellycut Studios',
      description:
        "Browse Jellycut Studios' portfolio — AI video ads, brand identities, bilingual websites, and web apps for clients across India, the GCC, and worldwide.",
      path: '/works',
    };
  }

  if (route.startsWith('/works/') || route.startsWith('/project/')) {
    const slug = route.startsWith('/works/') ? route.slice(7) : route.slice(9);
    const project = findProject(projects, slug);
    if (!project) return { ...base, title: 'Page not found | Jellycut Studios', path: route, noindex: true };

    return {
      ...base,
      title: `${project.title} — Case Study | Jellycut Studios`,
      description: project.description,
      path: `/works/${project.slug}`,
      image: project.image || base.image,
      type: 'article',
      project,
    };
  }

  if (route === '/blog') {
    return {
      ...base,
      title: 'Creative Engineering Blog — Video Ads, CGI & UI Strategy | Jellycut Studios',
      description:
        "Read Jellycut Studios' insights on AI video ads, 3D CGI product rendering, local UGC marketing, and performance-focused branding strategies for global startups.",
      path: '/blog',
    };
  }

  if (route.startsWith('/blog/')) {
    const post = findPost(posts, route.slice(6));
    if (!post) return { ...base, title: 'Page not found | Jellycut Studios', path: route, noindex: true };

    return {
      ...base,
      title: `${post.title} | Jellycut Studios Blog`,
      description: post.summary,
      path: `/blog/${post.slug}`,
      image: post.image || base.image,
      type: 'article',
    };
  }

  if (route === '/about') {
    return {
      ...base,
      title: 'About Jellycut Studios — Creative & Web Studio from Kerala, India',
      description:
        'Jellycut Studios combines AI-assisted speed with human creative direction. Based in Kerala, India, working with brands across India, the GCC, and worldwide.',
      path: '/about',
    };
  }

  if (route === '/agencies' || route === '/white-label') {
    return {
      ...base,
      title: 'Agency Partnerships & White-Label Creative Production | Jellycut Studios',
      description:
        'Your creative production partner, behind the scenes. Websites, web apps, branding, and AI-powered advertising for marketing and creative agencies.',
      path: '/agencies',
    };
  }

  if (route === '/contact') {
    return {
      ...base,
      title: 'Start a Project — Email-First Creative Brief | Jellycut Studios',
      description:
        'Start your project with Jellycut Studios in 15 minutes. Submit your brief online and get your first draft within 48–72 hours.',
      path: '/contact',
    };
  }

  if (route === '/editor' || route === '/video-editor') {
    return {
      ...base,
      title: 'Jellycut Studio Tools — Format Conversion & Video Upscaling',
      description:
        'Convert and upscale video in your browser with Jellycut Studio Tools. Client-side processing, no uploads, free to use.',
      path: '/editor',
    };
  }

  if (route === '/unsubscribe' || route === '/admin/outreach' || route === '/outreach' || route === '/plan' || route === '/admin/plan') {
    return {
      ...base,
      title: 'Jellycut Studios',
      path: route,
      noindex: true,
    };
  }

  return base;
}

function setMeta(attr, key, content) {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function setProperty(property, content) {
  let tag = document.head.querySelector(`meta[property="${property}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('property', property);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

/**
 * Apply the metadata for a route: title, description, canonical and social cards.
 */
export function applySeoForRoute(route, projects, posts) {
  const mainRoute = (route || '/').split('?')[0];
  const meta = routeMeta(mainRoute, projects, posts);
  const url = `${SITE_URL}${meta.path === '/' ? '/' : meta.path}`;
  const image = `${SITE_URL}${meta.image}`;

  document.title = meta.title;

  setMeta('name', 'description', meta.description);

  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', url);

  setProperty('og:type', meta.type);
  setProperty('og:url', url);
  setProperty('og:title', meta.title);
  setProperty('og:description', meta.description);
  setProperty('og:image', image);
  setProperty('og:site_name', 'Jellycut Studios');
  setProperty('og:locale', meta.ogLocale || 'en_US');

  // Manage reciprocal hreflang alternates for localized routes (/laws <-> /en/laws)
  document.head.querySelectorAll('link[data-jc-hreflang]').forEach((el) => el.remove());
  if (meta.alternates) {
    meta.alternates.forEach(({ hreflang, href }) => {
      const link = document.createElement('link');
      link.rel = 'alternate';
      link.setAttribute('hreflang', hreflang);
      link.setAttribute('href', href);
      link.setAttribute('data-jc-hreflang', 'true');
      document.head.appendChild(link);
    });
  }

  setMeta('name', 'twitter:card', 'summary_large_image');
  setMeta('name', 'twitter:title', meta.title);
  setMeta('name', 'twitter:description', meta.description);
  setMeta('name', 'twitter:image', image);

  setMeta('name', 'robots', meta.noindex ? 'noindex,nofollow' : 'index, follow');

  // Dynamic JSON-LD for case studies & playbook SEO/AEO
  const schemaId = 'jc-route-jsonld';
  const existing = document.getElementById(schemaId);
  if (meta.lawsCopy) {
    const copy = meta.lawsCopy;
    const schema = {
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
            { '@type': 'ListItem', position: 1, name: copy.breadcrumbHome, item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: copy.breadcrumbCurrent, item: copy.canonical },
          ],
        },
        {
          '@type': 'Article',
          headline: copy.headline,
          description: copy.seoDescription,
          inLanguage: copy.htmlLang,
          datePublished: LAWS_SEO.publishedDate,
          dateModified: LAWS_SEO.modifiedDate,
          mainEntityOfPage: copy.canonical,
          image,
          author: { '@id': `${SITE_URL}/#organization` },
          publisher: { '@id': `${SITE_URL}/#organization` },
          isAccessibleForFree: true,
          about: LAWS_SEO.about,
        },
      ],
    };
    const script = existing || document.createElement('script');
    script.id = schemaId;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schema);
    if (!existing) document.head.appendChild(script);
  } else if (meta.project) {
    const p = meta.project;
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: p.title,
      description: p.description,
      url,
      image,
      genre: p.category,
      creator: {
        '@type': 'Organization',
        name: 'Jellycut Studios',
        url: SITE_URL,
      },
      ...(p.projectUrl ? { mainEntityOfPage: p.projectUrl } : {}),
      ...(p.techStack?.length
        ? { keywords: p.techStack.map((t) => t.label).join(', ') }
        : {}),
    };
    const script = existing || document.createElement('script');
    script.id = schemaId;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schema);
    if (!existing) document.head.appendChild(script);
  } else if (existing) {
    existing.remove();
  }
}
