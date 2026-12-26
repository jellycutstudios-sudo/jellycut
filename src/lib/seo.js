/**
 * Per-route SEO and social metadata.
 *
 * One source of truth for title, description, canonical URL and OG/Twitter
 * tags, so a shared case study or blog post previews as itself instead of the
 * generic homepage card.
 */

import { studio } from '../data/studio';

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
  setProperty('og:locale', 'en_US');

  setMeta('name', 'twitter:card', 'summary_large_image');
  setMeta('name', 'twitter:title', meta.title);
  setMeta('name', 'twitter:description', meta.description);
  setMeta('name', 'twitter:image', image);

  setMeta('name', 'robots', meta.noindex ? 'noindex,nofollow' : 'index, follow');

  // Dynamic CreativeWork JSON-LD for case study SEO & AEO
  const schemaId = 'jc-route-jsonld';
  const existing = document.getElementById(schemaId);
  if (meta.project) {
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
