import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ChevronDown, ArrowRight } from 'lucide-react';

const ease = [0.16, 1, 0.3, 1];

const screenshots = [
  {
    title: 'Multi-track timeline',
    description: 'Trim, split, and layer video, audio, and text tracks directly in the browser.',
    src: '/editor-preview-1.png',
  },
  {
    title: 'Format export',
    description: 'Export straight to MP4, WebM, or MOV sized for each platform without leaving the tab.',
    src: '/editor-preview-2.png',
  },
  {
    title: 'Overlays & assets',
    description: 'Manage project media, text layers, and transitions from one clean sidebar.',
    src: '/editor-preview-3.webp',
  },
  {
    title: 'HD & 4K upscaling',
    description: 'Upscale low-resolution clips up to 1080p or 4K client-side on export.',
    src: '/editor-preview-4.webp',
  },
];

const features = [
  { id: '01', title: 'Multi-format export', detail: 'MP4, WebM & MOV straight from the timeline' },
  { id: '02', title: '4K upscaling', detail: 'Client-side super-resolution on export' },
  { id: '03', title: 'No install needed', detail: 'Runs locally in any modern browser' },
  { id: '04', title: 'Zero uploads', detail: 'Footage never leaves your machine' },
];

const faqs = [
  {
    question: 'What makes Jellycut Video Editor different?',
    answer: 'It runs entirely in your browser — no file uploads, no software install, instant timeline scrubbing, and built-in format conversion and upscaling on export.',
  },
  {
    question: 'Which formats can I export?',
    answer: 'MP4, WebM, and MOV at your chosen resolution, rendered client-side.',
  },
  {
    question: 'Is my footage uploaded to your servers?',
    answer: 'No. Everything processes inside your local browser sandbox so your files stay private.',
  },
  {
    question: 'Is it free to use?',
    answer: 'Yes — standard editing and exporting are free to launch directly at cut.jellycutstudio.com.',
  },
];

export default function Editor({ setIsModalOpen }) {
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Jellycut Video Editor',
      operatingSystem: 'Windows, macOS, Linux, ChromeOS',
      applicationCategory: 'MultimediaApplication',
      browserRequirements: 'Requires a modern web browser (HTML5, WebGL/WebGPU support)',
      url: 'https://cut.jellycutstudio.com/',
      description: 'A browser-based video editor with a multi-track timeline, format conversion, and HD/4K upscaling on export.',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'video-editor-schema';
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);
    return () => document.getElementById('video-editor-schema')?.remove();
  }, []);

  return (
    <div className="w-full bg-paper text-ink font-sans">
      {/* ── 1. HERO ──────────────────────────────────────────────────────── */}
      <section className="pt-28 md:pt-36 pb-16 md:pb-24 px-6 md:px-12 lg:px-24 border-b border-line">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <span className="text-jelly-deep text-xs font-semibold tracking-widest uppercase mb-3 block font-mono">
              Browser Tool
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal tracking-tight text-ink leading-[1.05]">
              Video editing. <span className="text-muted">Right in your browser.</span>
            </h1>
            <p className="mt-5 text-base md:text-lg text-muted font-normal leading-relaxed max-w-2xl">
              Trim, convert, and upscale clips to MP4, WebM, or MOV locally — zero installs, zero cloud uploads.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-start sm:items-center gap-3.5">
              <a
                href="https://cut.jellycutstudio.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-ink text-white hover:bg-ink/90 text-sm font-semibold px-7 py-3.5 rounded-full transition-all cursor-pointer"
              >
                <span>Open Editor</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <button
                onClick={() => setIsModalOpen(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-cream text-ink border border-line hover:border-jelly-deep/40 text-sm font-medium px-7 py-3.5 rounded-full transition-all cursor-pointer"
              >
                <span>Need a custom ad?</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. WORKSPACE PREVIEW ─────────────────────────────────────────── */}
      <section className="py-16 md:py-24 px-6 md:px-12 lg:px-24 bg-white border-b border-line">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 border-t border-ink/15">
            {screenshots.map((shot, idx) => {
              const isActive = activeTab === idx;
              return (
                <button
                  key={shot.title}
                  onClick={() => setActiveTab(idx)}
                  className="w-full text-left border-b border-ink/15 py-5 cursor-pointer group"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className={`font-serif text-2xl leading-tight transition-colors ${isActive ? 'text-ink' : 'text-muted group-hover:text-ink'}`}>
                      {shot.title}
                    </span>
                    <span className="font-mono text-[11px] text-muted tabular-nums">0{idx + 1}</span>
                  </div>
                  {isActive && (
                    <p className="mt-2 text-sm text-muted leading-relaxed">
                      {shot.description}
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8">
            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-line bg-cream">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeTab}
                  src={screenshots[activeTab].src}
                  alt={screenshots[activeTab].title}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25, ease }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. FEATURES ──────────────────────────────────────────────────── */}
      <section className="py-16 md:py-20 px-6 md:px-12 lg:px-24 bg-paper border-b border-line">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feat) => (
            <div key={feat.id} className="border-t border-ink/15 pt-5">
              <span className="font-mono text-xs text-jelly-deep font-semibold">{feat.id}</span>
              <h3 className="text-base font-bold text-ink mt-2 mb-1.5">{feat.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{feat.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 4. FAQ ───────────────────────────────────────────────────────── */}
      <section className="py-16 md:py-24 px-6 md:px-12 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4">
            <span className="text-jelly-deep text-xs font-semibold tracking-widest uppercase mb-3 block font-mono">
              FAQ
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-ink font-normal tracking-tight leading-tight">
              Quick answers.
            </h2>
          </div>

          <div className="lg:col-span-8 divide-y divide-ink/15 border-t border-b border-ink/15">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between text-left gap-6 py-5 cursor-pointer group"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base md:text-lg font-medium text-ink group-hover:text-jelly-deep transition-colors">
                      {faq.question}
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
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-sm md:text-base text-muted leading-relaxed max-w-2xl">
                          {faq.answer}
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
