import { useState } from 'react';
import { track } from '../lib/analytics';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronDown, Download } from 'lucide-react';

const ease = [0.16, 1, 0.3, 1];

const agencyCapabilities = [
  {
    id: '01',
    title: 'AI Video Ads',
    summary: 'Scripts, hooks & multi-format exports',
    turnaround: '48–72h',
  },
  {
    id: '02',
    title: 'Brand Identity',
    summary: 'Marks, systems, packaging & guidelines',
    turnaround: '3–5 days',
  },
  {
    id: '03',
    title: 'Marketing Websites',
    summary: 'Responsive builds & landing pages',
    turnaround: '4–7 days',
  },
  {
    id: '04',
    title: 'Web Applications',
    summary: 'Portals, tools & interactive MVPs',
    turnaround: '1–3 weeks',
  },
];

const agencyFaqs = [
  {
    q: 'How does pricing work for agencies?',
    a: 'Every partnership is custom-quoted per project based on scope, volume, and turnaround — no retainers. Share a brief and we send private partner rates within 24 hours.',
  },
  {
    q: 'How does white-label delivery work?',
    a: 'We operate strictly behind the scenes. You own the client relationship, billing, and strategy. Deliverables arrive unbranded and ready to present under your agency name.',
  },
  {
    q: 'Do you sign NDAs?',
    a: 'Yes — mutual NDAs before any brief is shared. Your clients remain yours, and you keep full ownership of final files.',
  },
  {
    q: 'How do we collaborate day-to-day?',
    a: 'Async-first via email, shared drives, Notion, or Slack Connect. Drop a brief, get confirmation within a few hours, and review drafts on clean preview links.',
  },
  {
    q: 'How are revisions and rush jobs handled?',
    a: 'One revision round is included in every flat fee (24–48h turnaround). Priority rush sprints are available for tight launch dates.',
  },
];

export default function Agencies({ setIsModalOpen }) {
  const [activeFaq, setActiveFaq] = useState(null);

  return (
    <div className="w-full bg-paper text-ink font-sans">
      {/* ── 1. HERO ──────────────────────────────────────────────────────── */}
      <section className="pt-28 md:pt-36 pb-16 md:pb-24 px-6 md:px-12 lg:px-24 border-b border-line">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <span className="text-jelly-deep text-xs font-semibold tracking-widest uppercase mb-3 block font-mono">
              For Agencies
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal text-ink leading-[1.05] tracking-tight">
              White-label production. <span className="text-muted">Zero hiring overhead.</span>
            </h1>
            <p className="mt-5 text-base md:text-lg text-muted font-normal leading-relaxed max-w-2xl">
              Video ads, branding, websites, and web apps delivered under your name. Custom partner quotes shared privately — NDA guaranteed.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-start sm:items-center gap-3.5">
              <button
                onClick={() => {
                  track('agency_pilot_click');
                  setIsModalOpen(true);
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-ink text-white hover:bg-ink/90 text-sm font-semibold px-7 py-3.5 rounded-full transition-all cursor-pointer"
              >
                <span>Request Partner Rates</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#capabilities"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-cream text-ink border border-line hover:border-jelly-deep/40 text-sm font-medium px-7 py-3.5 rounded-full transition-all cursor-pointer"
              >
                <span>Capabilities</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. CAPABILITIES INDEX ────────────────────────────────────────── */}
      <section id="capabilities" className="py-16 md:py-24 px-6 md:px-12 lg:px-24 bg-white border-b border-line scroll-mt-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-12">
            <div>
              <span className="text-jelly-deep text-xs font-semibold tracking-widest uppercase mb-3 block font-mono">
                Capabilities
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-ink font-normal tracking-tight leading-tight">
                What we deliver behind the scenes.
              </h2>
            </div>
            <a
              href="/jellycut-agency-capabilities.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('agency_deck_download')}
              className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-ink hover:text-jelly-deep transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Capabilities PDF</span>
            </a>
          </div>

          <div className="border-t border-ink/15">
            {agencyCapabilities.map((cap) => (
              <button
                key={cap.id}
                type="button"
                onClick={() => {
                  track('inquiry_open', { source: 'agencies' });
                  setIsModalOpen(true);
                }}
                className="group w-full text-left border-b border-ink/15 py-6 md:py-7 grid grid-cols-1 md:grid-cols-12 items-center gap-2 md:gap-6 cursor-pointer hover:bg-cream/60 transition-colors px-2 -mx-2 rounded-lg"
              >
                <div className="md:col-span-5 flex items-baseline gap-4 md:gap-6">
                  <span className="font-mono text-xs text-muted/70 tabular-nums shrink-0">{cap.id}</span>
                  <span className="font-serif text-3xl md:text-4xl text-ink leading-none tracking-tight">
                    {cap.title}
                  </span>
                </div>
                <div className="md:col-span-5 pl-8 md:pl-0 text-sm text-muted">
                  {cap.summary}
                </div>
                <div className="md:col-span-2 pl-8 md:pl-0 flex items-center justify-between md:justify-end gap-4">
                  <span className="text-xs font-mono text-muted tabular-nums">{cap.turnaround}</span>
                  <ArrowUpRight className="w-4 h-4 text-ink/40 group-hover:text-jelly-deep transition-colors" />
                </div>
              </button>
            ))}
          </div>

          <p className="mt-6 text-xs font-mono text-muted">
            100% white-label &middot; Mutual NDA &middot; Custom partner quotes sent privately within 24 hours
          </p>
        </div>
      </section>

      {/* ── 3. AGENCY FAQ ────────────────────────────────────────────────── */}
      <section className="py-16 md:py-24 px-6 md:px-12 lg:px-24 bg-paper">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4">
            <span className="text-jelly-deep text-xs font-semibold tracking-widest uppercase mb-3 block font-mono">
              FAQ
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-ink font-normal tracking-tight leading-tight">
              Partner questions.
            </h2>
          </div>

          <div className="lg:col-span-8 divide-y divide-ink/15 border-t border-b border-ink/15">
            {agencyFaqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between text-left gap-6 py-5 cursor-pointer group"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base md:text-lg font-medium text-ink group-hover:text-jelly-deep transition-colors">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-muted shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-jelly-deep' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-sm md:text-base text-muted leading-relaxed max-w-2xl">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
