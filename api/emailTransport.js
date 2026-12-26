/**
 * Jellycut Studios — one email transport for leads and outreach.
 *
 * Sends over Resend when RESEND_API_KEY is set, otherwise falls back to Google
 * SMTP with an app password (local development). Every outreach message carries
 * a working unsubscribe route and a postal address, added here so no caller can
 * forget them.
 *
 * Environment is read lazily inside each function: scripts load .env.local after
 * their own imports, so module-level reads would miss it.
 */

import nodemailer from 'nodemailer';

const DEFAULT_GMAIL_USER = 'jellycutstudios@gmail.com';

function env(key, fallback = '') {
  const value = process.env[key];
  return (value || '').trim() || fallback;
}

export function senderIdentity() {
  const user = env('GMAIL_USER', DEFAULT_GMAIL_USER);
  return {
    user,
    name: env('OUTREACH_SENDER_NAME', 'Salman | Jellycut Studios'),
    from: env('OUTREACH_FROM_EMAIL', user),
    replyTo: env('REPLY_TO_EMAIL', 'team@jellycutstudio.com'),
    postalAddress: env('OUTREACH_POSTAL_ADDRESS', 'Jellycut Studios, Kooriyad, Kerala, India'),
    siteUrl: env('OUTREACH_SITE_URL', 'https://www.jellycutstudio.com').replace(/\/$/, ''),
  };
}

export function unsubscribeUrl(email) {
  const { siteUrl } = senderIdentity();
  return `${siteUrl}/unsubscribe?e=${encodeURIComponent(email || '')}`;
}

export function outreachHeaders(email) {
  const identity = senderIdentity();
  return {
    'List-Unsubscribe': `<mailto:${identity.replyTo}?subject=unsubscribe>, <${unsubscribeUrl(email)}>`,
    'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
  };
}

/**
 * Plain-text compliance lines appended to every outreach message.
 */
export function complianceText(email) {
  const identity = senderIdentity();
  return [
    '---',
    'You received this because we researched your brand for a creative partnership.',
    `Unsubscribe: ${unsubscribeUrl(email)}`,
    identity.postalAddress,
  ].join('\n');
}

/**
 * HTML compliance block appended to every outreach message.
 */
export function complianceHTML(email) {
  const identity = senderIdentity();
  return `
    <div style="margin-top: 28px; padding-top: 18px; border-top: 1px solid #f3f4f6; font-size: 12px; color: #6b7280; line-height: 1.55;">
      <p style="margin: 0 0 6px 0;">You received this because we researched your brand for a creative partnership.</p>
      <p style="margin: 0 0 6px 0;">
        <a href="${unsubscribeUrl(email)}" style="color: #4b5563; text-decoration: underline;">Unsubscribe</a>
        or reply &ldquo;opt-out&rdquo; and we will remove you immediately.
      </p>
      <p style="margin: 0;">${identity.postalAddress}</p>
    </div>`;
}

/**
 * Send one email through whichever transport is configured.
 * Returns { success, provider, messageId }.
 */
export async function sendMail({ to, subject, text, html, replyTo }) {
  if (!to) throw new Error('Recipient email (to) is required.');
  if (!subject) throw new Error('Email subject is required.');
  if (!text && !html) throw new Error('Email body is required.');

  const identity = senderIdentity();
  const from = `"${identity.name}" <${identity.from}>`;
  const effectiveReplyTo = replyTo || identity.replyTo;
  const headers = outreachHeaders(to);
  const apiKey = env('RESEND_API_KEY');

  if (apiKey) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: effectiveReplyTo,
        subject,
        text,
        html,
        headers,
      }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.message || `Resend error (${res.status})`);
    }
    return { success: true, provider: 'resend', messageId: data.id };
  }

  const password = env('GMAIL_APP_PASSWORD');
  if (!password) {
    throw new Error(
      'No email transport configured: set RESEND_API_KEY, or GMAIL_APP_PASSWORD for the Gmail fallback.'
    );
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: identity.user, pass: password },
  });

  const info = await transporter.sendMail({
    from,
    to,
    replyTo: effectiveReplyTo,
    subject,
    text,
    html,
    headers,
  });

  return { success: true, provider: 'gmail', messageId: info.messageId };
}

/**
 * Check the configured transport before a dispatch run.
 */
export async function verifyTransport() {
  const identity = senderIdentity();

  if (env('RESEND_API_KEY')) {
    return { provider: 'resend', from: identity.from };
  }

  const password = env('GMAIL_APP_PASSWORD');
  if (!password) {
    throw new Error('GMAIL_APP_PASSWORD is not set in .env.local.');
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: identity.user, pass: password },
  });
  await transporter.verify();

  return { provider: 'gmail', from: identity.from };
}
