/**
 * GA4 analytics — one small wrapper, no dependencies.
 *
 * With VITE_GA_ID set, gtag is injected once and every track() call becomes a
 * GA4 event. Without it, everything is a silent no-op, so local development
 * never sends anything.
 *
 * UTM parameters from the first page load are kept in sessionStorage and sent
 * with lead submissions, so a reply or brief can be attributed to its source.
 */

const GA_ID = import.meta.env.VITE_GA_ID;
const UTM_KEY = 'jellycut_utm';

let initialised = false;

export function initAnalytics() {
  if (!GA_ID || initialised || typeof window === 'undefined') return;
  initialised = true;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, { send_page_view: false });
}

export function track(event, params = {}) {
  if (!GA_ID) return;
  if (typeof window.gtag !== 'function') return;
  window.gtag('event', event, { ...params, ...getUtm() });
}

export function trackPageview(path) {
  if (!GA_ID) return;
  if (typeof window.gtag !== 'function') return;
  window.gtag('event', 'page_view', {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
}

/**
 * Remember the UTM parameters of the first load of this session.
 */
export function captureUtm() {
  if (typeof window === 'undefined') return;
  try {
    if (sessionStorage.getItem(UTM_KEY)) return;
    const params = new URLSearchParams(window.location.search);
    const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
    const utm = {};
    keys.forEach(key => {
      const value = params.get(key);
      if (value) utm[key] = value;
    });
    if (Object.keys(utm).length) {
      sessionStorage.setItem(UTM_KEY, JSON.stringify(utm));
    }
  } catch {
    /* storage unavailable — attribution is simply skipped */
  }
}

export function getUtm() {
  if (typeof window === 'undefined') return {};
  try {
    return JSON.parse(sessionStorage.getItem(UTM_KEY) || '{}');
  } catch {
    return {};
  }
}
