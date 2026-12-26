/**
 * Jellycut Studios Lead Outreach Sender
 *
 * Usage:
 *   node scripts/send-outreach.mjs --to "client@example.com" --name "Alex" --subject "Quick question about [Brand]" --body "Hey Alex..."
 *   node scripts/send-outreach.mjs --json "path/to/payload.json"
 *   node scripts/send-outreach.mjs --test
 */

import { readFileSync, existsSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import {
  sendMail,
  verifyTransport,
  senderIdentity,
  complianceText,
  complianceHTML,
} from '../api/emailTransport.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = join(__dirname, '..');

// Load .env.local before anything reads the environment
const envPath = join(rootDir, '.env.local');
if (existsSync(envPath)) {
  const envContent = readFileSync(envPath, 'utf-8');
  for (const line of envContent.split('\n')) {
    const match = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (match) {
      process.env[match[1]] = match[2].trim().replace(/^["']|["']$/g, '');
    }
  }
}

const LOG_FILE = join(rootDir, 'outreach-log.json');

/**
 * Format plain text into clean, modern, high-deliverability HTML.
 * Every message ends with the unsubscribe route and postal address.
 */
export function formatOutreachHTML(bodyText, recipientName = '', recipientEmail = '') {
  const identity = senderIdentity();
  const paragraphs = bodyText
    .split(/\n\s*\n/)
    .map(p => p.trim())
    .filter(Boolean)
    .map(p => {
      const withBr = p.replace(/\n/g, '<br/>');
      return `<p style="margin: 0 0 16px 0; font-size: 15px; line-height: 1.65; color: #1f2937;">${withBr}</p>`;
    })
    .join('');

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 24px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #fafafa;">
  <div style="max-width: 580px; margin: 0 auto; background-color: #ffffff; padding: 32px 28px; border-radius: 12px; border: 1px solid #e5e7eb;">
    ${paragraphs}
    
    <!-- Signature -->
    <div style="margin-top: 28px; padding-top: 20px; border-top: 1px solid #f3f4f6; font-size: 14px; color: #4b5563;">
      <p style="margin: 0 0 4px 0; font-weight: 600; color: #111827;">${identity.name}</p>
      <p style="margin: 0 0 6px 0; font-size: 13px; color: #6b7280;">AI Video Ads & Creative Direction · Jellycut Studios</p>
      <p style="margin: 0; font-size: 13px;">
        <a href="${identity.siteUrl}" style="color: #2563eb; text-decoration: none; font-weight: 500;">jellycutstudio.com</a>
        <span style="color: #9ca3af; margin: 0 6px;">·</span>
        <a href="mailto:${identity.replyTo}" style="color: #4b5563; text-decoration: none;">${identity.replyTo}</a>
      </p>
    </div>

    ${complianceHTML(recipientEmail)}
  </div>
</body>
</html>`;
}

function appendToLog(entry) {
  let logs = [];
  try {
    if (existsSync(LOG_FILE)) {
      logs = JSON.parse(readFileSync(LOG_FILE, 'utf-8'));
    }
  } catch (e) {
    logs = [];
  }
  logs.push({
    ...entry,
    sentAt: new Date().toISOString(),
  });
  writeFileSync(LOG_FILE, JSON.stringify(logs, null, 2), 'utf-8');
}

/**
 * Main send function — one transport (Resend or Gmail), always compliant.
 */
export async function sendOutreachEmail({ to, name = '', subject, body, isHtml = false }) {
  if (!to) throw new Error('Recipient email (to) is required.');
  if (!subject) throw new Error('Email subject is required.');
  if (!body) throw new Error('Email body is required.');

  const htmlContent = isHtml ? body : formatOutreachHTML(body, name, to);
  const textContent = isHtml
    ? body.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
    : `${body}\n\n${complianceText(to)}`;

  const info = await sendMail({
    to,
    subject,
    text: textContent,
    html: htmlContent,
  });

  appendToLog({
    to,
    name,
    subject,
    messageId: info.messageId,
    provider: info.provider,
  });

  return { success: true, messageId: info.messageId, provider: info.provider };
}

// CLI handler
async function main() {
  const args = process.argv.slice(2);

  if (args.includes('--test')) {
    console.log(`\n🧪 Testing the configured email transport…`);
    try {
      const result = await verifyTransport();
      console.log(`✅ ${result.provider} transport verified. Sending as ${result.from}\n`);
    } catch (err) {
      console.error('❌ Transport verification failed:', err.message);
      process.exit(1);
    }
    return;
  }

  // Parse args
  let to = '';
  let name = '';
  let subject = '';
  let body = '';
  let jsonPath = '';

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--to') to = args[++i];
    else if (args[i] === '--name') name = args[++i];
    else if (args[i] === '--subject') subject = args[++i];
    else if (args[i] === '--body') body = args[++i];
    else if (args[i] === '--json') jsonPath = args[++i];
  }

  if (jsonPath) {
    const data = JSON.parse(readFileSync(jsonPath, 'utf-8'));
    to = data.to;
    name = data.name || '';
    subject = data.subject;
    body = data.body;
  }

  if (!to || !subject || !body) {
    console.log(`
Usage:
  node scripts/send-outreach.mjs --to "client@example.com" --name "Alex" --subject "Pitch" --body "Message text"
  node scripts/send-outreach.mjs --json "payload.json"
  node scripts/send-outreach.mjs --test
`);
    process.exit(1);
  }

  const identity = senderIdentity();
  console.log(`\n📤 Sending outreach email...`);
  console.log(`   To:       ${to}`);
  console.log(`   From:     "${identity.name}" <${identity.from}>`);
  console.log(`   Reply-To: ${identity.replyTo}`);
  console.log(`   Subject:  ${subject}\n`);

  try {
    const result = await sendOutreachEmail({ to, name, subject, body });
    console.log(`✅ Email sent via ${result.provider}! MessageId: ${result.messageId}`);
    console.log(`📋 Logged to outreach-log.json`);
  } catch (err) {
    console.error(`❌ Failed to send email: ${err.message}`);
    process.exit(1);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}
