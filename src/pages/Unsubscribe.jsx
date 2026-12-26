import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { MailX, ArrowLeft, Check } from 'lucide-react';
import { track } from '../lib/analytics';

const ease = [0.16, 1, 0.3, 1];

/**
 * /unsubscribe?e=someone@brand.com
 *
 * One click, no login. Used as the List-Unsubscribe target for outreach
 * email, so it must stay public and must not reveal whether an address was
 * already on the list.
 */
export default function Unsubscribe({ setRoute }) {
  const email = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    return (params.get('e') || '').trim();
  }, []);

  const [state, setState] = useState('idle'); // idle | sending | done | error

  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex,nofollow';
    meta.dataset.unsubscribePage = 'true';
    document.head.appendChild(meta);
    return () => {
      document.head.querySelectorAll('meta[data-unsubscribe-page="true"]').forEach(el => el.remove());
    };
  }, []);

  const handleUnsubscribe = async (e) => {
    e.preventDefault();
    if (!email || state === 'sending') return;
    setState('sending');

    try {
      const res = await fetch('/api/outreach/suppress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, reason: 'user_unsubscribe', source: 'unsubscribe_page' }),
      });

      // The endpoint answers generically — a 200 always means "you're off the list".
      setState(res.ok ? 'done' : 'error');
      if (res.ok) track('outreach_unsubscribe', { source: 'email_link' });
    } catch {
      setState('error');
    }
  };

  return (
    <div className="relative min-h-screen bg-paper text-ink pt-28 md:pt-36 pb-20 md:pb-24 px-6 md:px-12 lg:px-24 font-sans">
      <div className="max-w-md mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
          className="bg-white border border-line rounded-3xl p-8 shadow-sm"
        >
          {state !== 'done' ? (
            <>
              <div className="w-12 h-12 rounded-full bg-cream border border-line/70 flex items-center justify-center mb-5">
                <MailX className="w-5 h-5 text-jelly-deep" />
              </div>

              <h1 className="font-serif text-3xl text-ink font-normal leading-tight">
                Stop hearing from us.
              </h1>
              <p className="mt-2 text-muted text-sm font-light leading-relaxed">
                You'll be removed from our outreach list right away. You won't need to confirm
                by email.
              </p>

              {email ? (
                <div className="mt-5 bg-cream border border-line/70 rounded-xl px-4 py-3">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-muted font-bold mb-1">
                    Removing
                  </p>
                  <p className="text-sm text-ink font-medium break-all">{email}</p>
                </div>
              ) : (
                <p className="mt-5 text-xs text-red-600 font-light">
                  This link is missing an email address. Reply to any of our emails with
                  &ldquo;opt-out&rdquo; and we'll remove you manually.
                </p>
              )}

              <button
                onClick={handleUnsubscribe}
                disabled={!email || state === 'sending'}
                className="mt-6 w-full bg-ink text-white hover:bg-ink/90 disabled:opacity-50 text-sm font-semibold py-3 rounded-full transition-all cursor-pointer"
              >
                {state === 'sending' ? 'Removing you…' : 'Unsubscribe me'}
              </button>

              {state === 'error' && (
                <p className="mt-3 text-xs text-red-600 font-light">
                  That didn't go through. Try again in a moment, or reply to any of our emails
                  with &ldquo;opt-out&rdquo;.
                </p>
              )}
            </>
          ) : (
            <div className="text-center py-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className="w-16 h-16 rounded-full bg-jelly/20 border border-jelly/30 flex items-center justify-center mx-auto mb-5"
              >
                <Check className="w-7 h-7 text-jelly-deep" strokeWidth={2.5} />
              </motion.div>
              <h1 className="font-serif text-2xl text-ink font-normal">You're off the list.</h1>
              <p className="mt-2 text-muted text-sm font-light leading-relaxed">
                No more outreach emails. If we ever work together, you'll hear from a real person
                instead.
              </p>
            </div>
          )}

          <button
            onClick={() => setRoute && setRoute('/')}
            className="mt-7 inline-flex items-center gap-1.5 text-xs text-muted hover:text-ink transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to the site
          </button>
        </motion.div>
      </div>
    </div>
  );
}
