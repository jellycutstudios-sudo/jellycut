/**
 * Inquiry submission — email first, WhatsApp second.
 *
 * Every inquiry goes to /api/send-lead, which emails the studio and confirms
 * to the visitor. The WhatsApp route is only ever a secondary choice, because a
 * WhatsApp-only funnel loses the lead's details and rules out most US/UK buyers.
 */

import { getUtm } from './analytics';
import { studio, whatsappLink } from '../data/studio';

export function buildInquirySummary({ service, scope, price, rush, timeline, source, utm }) {
  const lines = [
    `Source: ${source || 'website'}`,
    service ? `Service: ${service}` : null,
    scope ? `Package: ${scope}` : null,
    price ? `Budget: ${price}${rush ? ' (rush)' : ''}` : null,
    timeline ? `Timeline: ${timeline}` : null,
  ].filter(Boolean);

  if (utm && Object.keys(utm).length) {
    lines.push(
      `Campaign: ${Object.entries(utm)
        .map(([key, value]) => `${key}=${value}`)
        .join('&')}`
    );
  }

  return lines.join('\n');
}

/**
 * POST the inquiry to the studio API.
 * Returns { ok, mock } and never throws for a normal API error.
 */
export async function submitInquiry({
  name,
  email,
  phone = '',
  service = '',
  scope = '',
  price = null,
  rush = false,
  timeline = '',
  source = 'website',
  summary = '',
}) {
  const utm = getUtm();
  const body = {
    name,
    email,
    phone,
    service,
    budget: price ? `$${price}${rush ? ' (rush)' : ''}` : '',
    timeline,
    source,
    utm,
    summary: summary || buildInquirySummary({ service, scope, price, rush, timeline, source, utm }),
  };

  const res = await fetch('/api/send-lead', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Could not send the inquiry.');
  }

  return { ok: true, mock: !!data.mock };
}

/**
 * Pre-fill payload stored when the estimator's "start with this budget" is used.
 */
const PREFILL_KEY = 'jellycut_inquiry';

export function saveInquiryPrefill(prefill) {
  try {
    sessionStorage.setItem(PREFILL_KEY, JSON.stringify(prefill));
  } catch {
    /* storage unavailable — the modal simply opens without the prefill */
  }
}

export function readInquiryPrefill() {
  try {
    return JSON.parse(sessionStorage.getItem(PREFILL_KEY) || 'null');
  } catch {
    return null;
  }
}

export function clearInquiryPrefill() {
  try {
    sessionStorage.removeItem(PREFILL_KEY);
  } catch {
    /* ignore */
  }
}

/**
 * A ready-made WhatsApp message for visitors who prefer it.
 */
export function inquiryWhatsAppLink({ name, email, service }) {
  const text = `Hello Jellycut Studios! 👋\n\nI'd love to start a project.\n\n• Name: ${name}\n• Email: ${email}\n• Looking for: ${service || 'a project'}`;
  return whatsappLink(text);
}

export function bookingUrl() {
  return studio.bookingUrl;
}
