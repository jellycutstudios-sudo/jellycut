/**
 * Jellycut Studios — Shared admin authentication for outreach endpoints.
 *
 * Requires ADMIN_SECRET_KEY in the environment. There is deliberately no
 * fallback secret: if the key is missing, every admin request is refused.
 *
 * Accepts either `Authorization: Bearer <key>` or `x-admin-token: <key>`.
 */

import { createHash, timingSafeEqual } from 'crypto';

let warnedMissingSecret = false;

function digest(value) {
  return createHash('sha256').update(String(value)).digest();
}

export function getAdminToken(req) {
  const header = req.headers.authorization || req.headers['x-admin-token'] || '';
  return String(header).replace(/^Bearer\s+/i, '').trim();
}

export function isAdminAuthenticated(req) {
  const secret = process.env.ADMIN_SECRET_KEY;

  if (!secret) {
    if (!warnedMissingSecret) {
      console.error(
        '[adminAuth] ADMIN_SECRET_KEY is not set — refusing every admin request. ' +
        'Add it to .env.local and to the deployment environment.'
      );
      warnedMissingSecret = true;
    }
    return false;
  }

  const token = getAdminToken(req);
  if (!token) return false;

  return timingSafeEqual(digest(token), digest(secret));
}

/**
 * Guard a Node handler. Sends 401 and returns false when the request is not
 * authenticated; returns true when it may proceed.
 */
export function requireAdmin(req, res) {
  if (isAdminAuthenticated(req)) return true;

  res.writeHead(401, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Unauthorized: valid admin secret required' }));
  return false;
}

export const ADMIN_CORS_HEADERS = 'Content-Type, Authorization, X-Admin-Token';
