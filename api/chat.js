import { streamText, convertToModelMessages } from 'ai';
import { createGroq } from '@ai-sdk/groq';
import { generateFallbackReply, createFallbackStreamResponse, wrapStreamWithFallback } from './fallbackAgent.js';

export const config = {
  runtime: 'edge',
};

const MAX_MESSAGES = 20;
const MAX_TEXT_LENGTH = 2000;
const ALLOWED_ORIGIN_RE = /^https?:\/\/(www\.)?(jellycutstudio\.com|localhost|127\.0\.0\.1)(:\d+)?$/i;

function isAllowedOrigin(req) {
  const origin = req.headers.get('origin');
  if (!origin) return true;
  try {
    return ALLOWED_ORIGIN_RE.test(origin) || /\.vercel\.app$/i.test(new URL(origin).hostname);
  } catch {
    return false;
  }
}

function sanitizeMessages(raw) {
  if (!Array.isArray(raw)) return [];
  return raw.slice(-MAX_MESSAGES).map((m) => {
    const role = m?.role === 'assistant' ? 'assistant' : 'user';
    if (Array.isArray(m?.parts)) {
      const parts = m.parts
        .filter((p) => p && p.type === 'text' && typeof p.text === 'string')
        .map((p) => ({ type: 'text', text: p.text.slice(0, MAX_TEXT_LENGTH) }));
      return { role, parts: parts.length ? parts : [{ type: 'text', text: '' }] };
    }
    const text = typeof m?.content === 'string' ? m.content.slice(0, MAX_TEXT_LENGTH) : '';
    return { role, parts: [{ type: 'text', text }] };
  });
}

export default async function handler(req) {
  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 });
  }
  if (!isAllowedOrigin(req)) {
    return new Response('Forbidden origin', { status: 403 });
  }

  let messages = [];
  try {
    const body = await req.json();
    const normalizedMessages = sanitizeMessages(body?.messages);
    messages = normalizedMessages;

    if (normalizedMessages.length === 0) {
      return new Response('Invalid request', { status: 400 });
    }

    const systemPrompt = `You are the official assistant for Jellycut Studios, a creative and web studio based in Kooriyad, Kerala, India.

ABOUT JELLYCUT STUDIOS:
- Services: AI Video Ads (from $299, 48–72h first draft), Brand Identity (from $899, 2–7 days), Websites (from $1,500, 3–14 days, including bilingual English & Arabic RTL builds), and Web Apps (from $2,500, 1–4 weeks).
- Pricing: Custom-quoted based on scope — flat-rate per project, no monthly retainers. A 50% deposit starts production, refundable if the first draft misses the brief after revisions.
- Markets: India (Kerala), GCC (UAE, Bahrain, Saudi Arabia, Qatar, Oman, Kuwait), US, UK, Australia, and Canada. Async-first, optional 15-minute call if preferred.

YOUR TONE:
- Warm, concise, witty, and human — never robotic or essay-length.
- Answer clearly first, then ask at most ONE short follow-up question to understand their project.
- After they reply, casually ask for their name plus email or WhatsApp so the team can send a custom quote.

CRITICAL RULE:
- ONLY say you sent their details to the founders once they provide a valid email address or phone/WhatsApp number. If they only share a name, thank them by name and ask for their email or WhatsApp.
- Skip formal re-introductions — they already saw your greeting.`;

    if (!process.env.GROQ_API_KEY) {
      console.warn('⚠️  GROQ_API_KEY not configured — serving response via Plan B fallback agent');
      return createFallbackStreamResponse(generateFallbackReply(normalizedMessages));
    }

    const groq = createGroq({
      apiKey: process.env.GROQ_API_KEY,
    });

    const result = streamText({
      model: groq('qwen/qwen3.8-27b'),
      system: systemPrompt,
      messages: await convertToModelMessages(normalizedMessages),
      temperature: 0.7,
    });

    const rawWebResponse = result.toUIMessageStreamResponse();
    return wrapStreamWithFallback(rawWebResponse, normalizedMessages);
  } catch (e) {
    console.warn('⚠️  [/api/chat error - Plan B fallback agent activated]:', e.message);
    const reply = generateFallbackReply(messages);
    return createFallbackStreamResponse(reply);
  }
}
