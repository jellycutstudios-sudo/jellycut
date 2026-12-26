/**
 * Client helper for the internal outreach console.
 *
 * The admin token lives in sessionStorage only — it is never baked into the
 * bundle. Every request to a guarded /api/outreach/* route goes through
 * adminFetch so the Authorization header is always attached.
 */

const TOKEN_KEY = 'jellycut_admin_token';

export function getAdminToken() {
  try {
    return sessionStorage.getItem(TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

export function setAdminToken(token) {
  try {
    sessionStorage.setItem(TOKEN_KEY, token);
  } catch {
    /* storage unavailable — the gate will simply ask again */
  }
}

export function clearAdminToken() {
  try {
    sessionStorage.removeItem(TOKEN_KEY);
  } catch {
    /* ignore */
  }
}

/**
 * fetch() with the admin token attached. A 401 clears the token and fires the
 * `jellycut-admin-unauthorized` event so the console can show its gate again.
 */
export async function adminFetch(path, options = {}) {
  const headers = new Headers(options.headers || {});
  const token = getAdminToken();
  if (token) headers.set('Authorization', `Bearer ${token}`);

  const res = await fetch(path, { ...options, headers });

  if (res.status === 401) {
    clearAdminToken();
    window.dispatchEvent(new Event('jellycut-admin-unauthorized'));
  }

  return res;
}
