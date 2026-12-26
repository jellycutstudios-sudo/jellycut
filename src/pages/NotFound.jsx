import { motion } from 'framer-motion';
import { ArrowLeft, Search } from 'lucide-react';

const ease = [0.16, 1, 0.3, 1];

export default function NotFound({ setRoute }) {
  return (
    <div className="relative min-h-[80vh] bg-paper text-ink pt-28 md:pt-36 pb-20 md:pb-24 px-6 md:px-12 lg:px-24 font-sans">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease }}
        className="max-w-2xl mx-auto text-center"
      >
        <div className="inline-flex items-center gap-2 bg-cream border border-line rounded-full px-3.5 py-1 text-xs font-semibold text-muted mb-6 font-mono uppercase tracking-widest">
          <Search className="w-3.5 h-3.5 text-jelly-deep" />
          <span>404 — nothing here</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-ink font-normal leading-[1.05] tracking-tight">
          This page didn't make the cut.
        </h1>

        <p className="mt-4 text-muted text-sm sm:text-base font-light leading-relaxed max-w-md mx-auto">
          The link may be old, or the project may have moved. The work is still here.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          <button
            onClick={() => setRoute && setRoute('/')}
            className="inline-flex items-center gap-2 bg-ink text-white text-xs font-semibold px-5 py-2.5 rounded-full hover:bg-ink/90 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back home
          </button>
          <button
            onClick={() => setRoute && setRoute('/works')}
            className="inline-flex items-center gap-2 bg-white border border-line hover:border-jelly-deep hover:bg-cream text-ink text-xs font-semibold px-5 py-2.5 rounded-full transition-all cursor-pointer"
          >
            View the work
          </button>
        </div>
      </motion.div>
    </div>
  );
}
