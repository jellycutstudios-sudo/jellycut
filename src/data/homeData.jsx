/**
 * homeData.jsx — Static content for the Home page.
 * Pricing values pull from src/data/studio.js (single source of truth).
 */
import { studio } from './studio';

const priceFor = (id) => {
  const svc = studio.services.find((s) => s.id === id);
  return svc?.basePrice ? `From $${svc.basePrice.toLocaleString()}` : 'Custom quote';
};

// ─── Services ────────────────────────────────────────────────────────────────
export const services = [
  {
    id: '01',
    title: 'AI Video Ads',
    summary: 'Commercials & paid social spots',
    price: priceFor('video'),
    turnaround: '48–72h',
    preview: '/filbey_f1_crust.jpg',
    path: '/works?category=AI%20Video%20Ads',
  },
  {
    id: '02',
    title: 'Brand Identity',
    summary: 'Logos, packaging & visual systems',
    price: priceFor('brand'),
    turnaround: '2–7 days',
    preview: '/showaiter_luxury_box.webp',
    path: '/works?category=Branding',
  },
  {
    id: '03',
    title: 'Websites',
    summary: 'Custom, fast marketing sites',
    price: priceFor('web'),
    turnaround: '3–14 days',
    preview: '/skylight_packages_desktop.webp',
    path: '/works?category=Websites',
  },
  {
    id: '04',
    title: 'Web Apps',
    summary: 'Portals, POS tools & MVPs',
    price: priceFor('app'),
    turnaround: '1–4 weeks',
    preview: '/rupos_tablet.webp',
    path: '/works?category=Web%20Apps',
  },
];

// ─── Process Steps ───────────────────────────────────────────────────────────
export const steps = [
  {
    num: '01',
    title: 'Send a short brief',
    description: 'Share your product, goal, and references in 10 minutes. Start async, or book a quick call if you prefer talking it through.',
  },
  {
    num: '02',
    title: 'Review the first draft',
    description: 'Video ads and brand concepts arrive in 48–72 hours. Websites and web apps ship in clear milestone previews.',
  },
  {
    num: '03',
    title: 'Revise and ship',
    description: 'One revision round is included. Once approved, we hand over publish-ready files or deploy directly.',
  },
];

// ─── FAQ ─────────────────────────────────────────────────────────────────────
export const faqs = [
  {
    q: 'How fast do you deliver?',
    a: 'Video ads and initial brand concepts arrive in 48–72 hours. Complete landing pages typically take 3–5 days, while multi-page websites and web apps ship in 1–4 week milestones depending on scope.',
  },
  {
    q: 'How do pricing and payments work?',
    a: 'Most projects are custom-quoted based on scope — flat-rate, with no monthly retainer. Typical minimums start at $299 for video ads, $899 for brand identity, $1,500 for websites, and $2,500 for web app MVPs. A 50% deposit starts production, and if the first draft misses your brief after revisions, we refund it.',
  },
  {
    q: 'Do I have to get on a call?',
    a: 'No. Most clients across India, the US, UK, UAE, Australia, and Canada work with us completely async over email, WhatsApp, and preview links. If you prefer a quick 15-minute call before starting, you can book one anytime.',
  },
  {
    q: 'What files and formats are included?',
    a: 'Video ads are delivered in MP4 across 9:16 vertical, 16:9 landscape, and 1:1 square formats with audio and captions ready for paid ads. Brand work includes editable source files and guidelines; web builds include full production code.',
  },
  {
    q: 'Are all portfolio projects client work?',
    a: 'No — we clearly label both. Client commissions sit alongside a few independent concept studies (marked with a Concept badge) created to test new lighting, fluid simulation, and visual directions.',
  },
];
