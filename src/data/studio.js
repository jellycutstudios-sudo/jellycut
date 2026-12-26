/**
 * Jellycut Studios — one place for commercial settings.
 *
 * Everything the funnel needs to quote, invoice and book lives here: pricing
 * tiers, wholesale rates for agencies, contact details, the booking link and
 * the deposit policy. Payment links start empty: when a Stripe link (or any
 * checkout link) exists for a tier, add it and the inquiry flow will offer a
 * 50% deposit instead of "we'll send you a link".
 */

export const studio = {
  siteUrl: 'https://www.jellycutstudio.com',

  contact: {
    email: 'team@jellycutstudio.com',
    whatsapp: '919400025062',
    phone: '+91 9400 018008',
    location: 'Kooriyad, Kerala, India',
    postalAddress: 'Jellycut Studios, Kooriyad, Kerala, India',
  },

  // Booking link for the 15-minute async brief call
  bookingUrl: 'https://cal.com/jellycut/15min',

  // Deposit taken on acceptance, refunded if the first draft misses the brief
  depositPercent: 50,

  // Pricing — the single source of truth for the estimator and all site copy
  services: [
    {
      id: 'video',
      label: 'AI Video Ad',
      basePrice: 299,
      scopes: [
        { id: 'single', label: 'Single Video (MP4 in 3 Formats)', price: 299, delivery: '48 Hours' },
        { id: 'pack', label: '3-Video Campaign Pack (MP4)', price: 749, delivery: '3-4 Days' },
      ],
    },
    {
      id: 'brand',
      label: 'Brand Identity',
      basePrice: 899,
      scopes: [
        { id: 'lite', label: 'Logo + Color Palette', price: 899, delivery: '2-3 Days' },
        { id: 'full', label: 'Full Brand Guidelines & Assets', price: 1900, delivery: '5-7 Days' },
      ],
    },
    {
      id: 'web',
      label: 'Cinematic Website',
      basePrice: 1500,
      scopes: [
        { id: 'landing', label: 'High-Converting Landing Page', price: 1500, delivery: '3-5 Days' },
        { id: 'multi', label: 'Multi-Page CMS Website', price: 3200, delivery: '1-2 Weeks' },
      ],
    },
    {
      id: 'app',
      label: 'Web App Development',
      basePrice: 2500,
      scopes: [
        { id: 'mvp', label: 'Interactive MVP / Starter Prototype', price: 2500, delivery: '1-2 Weeks' },
        { id: 'scale', label: 'Full Production Web App (Quoted on Spec)', price: null, delivery: '2-4 Weeks' },
      ],
    },
  ],

  // Conditional rush premium for the priority 48-hour lane
  rushMultiplier: 1.4,

  // Wholesale rate card for agencies — 55-65% of list, resale stays theirs
  wholesale: [
    { service: 'AI Video Ad', list: 299, wholesale: 179, note: 'Single 15s spot, 3 formats' },
    { service: '3-Video Campaign Pack', list: 749, wholesale: 449, note: '3 spots + hook pack' },
    { service: 'Brand Identity (Lite)', list: 899, wholesale: 549, note: 'Logo + palette' },
    { service: 'Brand Identity (Full)', list: 1900, wholesale: 1140, note: 'Guidelines + assets' },
    { service: 'Landing Page', list: 1500, wholesale: 900, note: 'Design + build' },
    { service: 'Multi-Page Website', list: 3200, wholesale: 1920, note: 'CMS + build' },
  ],

  // Checkout links per tier. Empty string = "we'll send a link after the brief".
  paymentLinks: {
    'video-single': '',
    'video-pack': '',
    'brand-lite': '',
    'brand-full': '',
    'web-landing': '',
    'web-multi': '',
    'app-mvp': '',
    'app-scale': '',
  },
};

/**
 * Deposit link for a tier, or null when no checkout link exists yet.
 */
export function depositUrl(serviceId, scopeId) {
  const key = `${serviceId}-${scopeId}`;
  const url = studio.paymentLinks[key];
  return url ? url.trim() : null;
}

/**
 * Deposit amount for a price, rounded to the nearest dollar.
 */
export function depositAmount(price) {
  if (!price) return null;
  return Math.round((price * studio.depositPercent) / 100);
}

export function rushPrice(price) {
  if (!price) return null;
  return Math.round(price * studio.rushMultiplier);
}

export function whatsappLink(text) {
  return `https://wa.me/${studio.contact.whatsapp}?text=${encodeURIComponent(text)}`;
}
