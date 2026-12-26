/**
 * Jellycut Studios — Admin Outreach Console authentication gate.
 *
 * Shown by AdminOutreach whenever no admin token is held in sessionStorage.
 * The token is the server's ADMIN_SECRET_KEY; it is never bundled.
 */

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, ArrowLeft, KeyRound } from 'lucide-react';

const ease = [0.16, 1, 0.3, 1];

export default function AdminGate({ onUnlock, error, setRoute }) {
  const [token, setToken] = useState('');
  const [isChecking, setIsChecking] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token.trim() || isChecking) return;
    setIsChecking(true);
    try {
      await onUnlock(token.trim());
    } finally {
      setIsChecking(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-paper text-ink pt-28 pb-24 px-6 md:px-12 lg:px-20 font-sans">
      <div className="max-w-md mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
          className="bg-white border border-line rounded-3xl p-8 shadow-sm"
        >
          <div className="w-12 h-12 rounded-full bg-cream border border-line/70 flex items-center justify-center mb-5">
            <Lock className="w-5 h-5 text-jelly-deep" />
          </div>

          <div className="inline-flex items-center gap-2 bg-[#f0fbe8] border border-[#c8f0a0] rounded-full px-3 py-1 text-[10px] font-semibold text-[#2d7a00] mb-4 font-mono uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-jelly animate-pulse" />
            <span>Confidential // Internal console</span>
          </div>

          <h1 className="font-serif text-3xl text-ink font-normal leading-tight">
            Unlock the outreach console.
          </h1>
          <p className="mt-2 text-muted text-sm font-light leading-relaxed">
            Enter the admin key to research prospects, draft pitches and dispatch outreach.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-3">
            <label className="block text-[11px] font-mono uppercase tracking-widest text-muted font-bold">
              Admin key
            </label>
            <input
              type="password"
              autoFocus
              required
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="ADMIN_SECRET_KEY"
              className="w-full bg-cream border border-line rounded-xl px-4 py-3 text-sm text-ink placeholder:text-muted/50 focus:outline-none focus:border-jelly-deep transition-colors"
            />

            {error && (
              <p className="text-xs text-red-600 font-light">{error}</p>
            )}

            <button
              type="submit"
              disabled={!token.trim() || isChecking}
              className="w-full bg-ink text-white hover:bg-ink/90 disabled:opacity-50 text-sm font-semibold py-3 rounded-full transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <KeyRound className="w-4 h-4" />
              {isChecking ? 'Checking key…' : 'Unlock console'}
            </button>
          </form>

          <button
            onClick={() => setRoute && setRoute('/')}
            className="mt-6 inline-flex items-center gap-1.5 text-xs text-muted hover:text-ink transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to site
          </button>
        </motion.div>
      </div>
    </div>
  );
}
