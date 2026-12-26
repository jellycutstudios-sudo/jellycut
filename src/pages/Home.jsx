import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ExternalLink, ChevronDown, Play } from 'lucide-react';
import { projects } from '../data/projects';
import { services, steps, faqs } from '../data/homeData.jsx';

const ease = [0.16, 1, 0.3, 1];

// 3 distinct stills showcasing our 3 core crafts (no image reused in Selected Work below)
const heroFrames = [
  {
    label: 'Web Platform',
    title: 'Treat In Kerala',
    meta: 'EN / AR RTL · 5 days',
    image: '/treat_kerala_home.webp',
    slug: 'treat-in-kerala',
  },
  {
    label: 'Brand Identity',
    title: 'asty',
    meta: 'Identity & signage',
    image: '/asty_granite_entrance_wall.webp',
    slug: 'asty-construction-branding',
  },
  {
    label: 'AI Video Ad',
    title: 'Crimson & Silver',
    meta: 'Concept study · 48h',
    image: '/crimson_heritage_cover.webp',
    slug: 'crimson-silver-heritage',
  },
];

// Curated 6 client projects spanning all 4 disciplines (zero duplicates, zero spec confusion)
const featuredSlugs = [
  'asty-construction-branding',
  'filbey-neural-crunch',
  'skylight-travel-website',
  'showaiter-plus-halwa-branding',
  'rupos-dine',
  'fawah-fragrances',
];

const featuredProjects = featuredSlugs
  .map((slug) => projects.find((p) => p.slug === slug))
  .filter(Boolean);

export default function Home({ setIsModalOpen, setRoute }) {
  const [hoveredService, setHoveredService] = useState(null);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="w-full bg-paper text-ink">
      {/* ── 1. HERO ──────────────────────────────────────────────────────── */}
      <section className="relative pt-28 md:pt-36 pb-16 md:pb-24 px-6 md:px-12 lg:px-24 bg-white border-b border-line">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-[11px] font-mono font-semibold uppercase tracking-widest text-jelly-deep mb-5 animate-fade-rise">
              Creative &amp; Web Studio
            </p>
            <h1
              className="text-4xl sm:text-6xl md:text-7xl font-normal font-serif text-ink animate-fade-rise"
              style={{ lineHeight: '1.02', letterSpacing: '-0.03em' }}
            >
              Video ads, brand identity, and websites — <span className="text-muted">shipped fast.</span>
            </h1>
            <p className="text-base sm:text-lg max-w-2xl mx-auto mt-6 leading-relaxed text-muted animate-fade-rise-delay font-sans">
              Flat-rate creative and web builds with AI-assisted speed and human direction. No retainers, no unnecessary calls.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5 animate-fade-rise-delay-2">
              <button
                onClick={() => setIsModalOpen(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-semibold bg-ink text-white hover:bg-ink/90 transition-all shadow-sm cursor-pointer"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollToSection('work')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-medium bg-cream text-ink border border-line hover:border-jelly-deep/40 transition-all cursor-pointer"
              >
                <span>View Work</span>
              </button>
            </div>
          </div>

          {/* Real-work visual strip — immediate proof of craft */}
          <div className="mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
            {heroFrames.map((frame) => (
              <button
                key={frame.slug}
                onClick={() => setRoute(`/works/${frame.slug}`)}
                className="group relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-ink border border-line text-left cursor-pointer"
              >
                <img
                  src={frame.image}
                  alt={`${frame.title} — ${frame.label}`}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute top-3.5 left-3.5">
                  <span className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-md text-ink text-[10px] font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full">
                    {frame.label === 'AI Video Ad' && <Play className="w-2.5 h-2.5 fill-current" />}
                    {frame.label}
                  </span>
                </div>
                <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between text-white">
                  <div>
                    <div className="font-sans text-sm font-semibold leading-tight">{frame.title}</div>
                    <div className="text-[11px] text-white/75 font-mono mt-0.5">{frame.meta}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-white/80 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── 2. SERVICES (EDITORIAL INDEX) ────────────────────────────────── */}
      <section id="services" className="py-16 md:py-24 px-6 md:px-12 lg:px-24 bg-paper border-b border-line">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-14">
            <h2 className="font-serif text-4xl md:text-5xl text-ink font-normal tracking-tight leading-tight">
              What we make.
            </h2>
            <p className="text-xs font-mono uppercase tracking-wider text-muted">
              Custom-quoted &middot; Flat-rate &middot; No retainers
            </p>
          </div>

          <div
            className="border-t border-ink/15"
            onMouseLeave={() => setHoveredService(null)}
          >
            {services.map((svc) => {
              const isActive = hoveredService === svc.id;
              return (
                <button
                  key={svc.id}
                  type="button"
                  onMouseEnter={() => setHoveredService(svc.id)}
                  onFocus={() => setHoveredService(svc.id)}
                  onClick={() => setRoute(svc.path)}
                  className="group relative isolate w-full text-left border-b border-ink/15 py-6 md:py-8 grid grid-cols-1 md:grid-cols-12 items-center gap-3 md:gap-6 cursor-pointer transition-colors duration-300"
                >
                  {/* Subtle hover wash */}
                  <span
                    className={`pointer-events-none absolute inset-x-[-16px] inset-y-0 rounded-xl bg-cream/80 transition-opacity duration-300 -z-10 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />

                  {/* Index + Title */}
                  <div className="md:col-span-5 flex items-baseline gap-4 md:gap-6">
                    <span className="font-mono text-xs text-muted/70 tabular-nums shrink-0">
                      {svc.id}
                    </span>
                    <span className="font-serif text-3xl sm:text-4xl md:text-[2.75rem] text-ink leading-none tracking-tight transition-transform duration-300 ease-out group-hover:translate-x-1.5">
                      {svc.title}
                    </span>
                  </div>

                  {/* Short descriptor */}
                  <div className="md:col-span-3 pl-8 md:pl-0 text-sm text-muted font-sans">
                    {svc.summary}
                  </div>

                  {/* Price + Turnaround + Hover Thumbnail + Arrow */}
                  <div className="md:col-span-4 pl-8 md:pl-0 flex items-center justify-between md:justify-end gap-5">
                    {/* Floating mini preview on desktop hover */}
                    <div className="hidden lg:block w-24 h-14 rounded-lg overflow-hidden shrink-0 pointer-events-none">
                      <AnimatePresence>
                        {isActive && (
                          <motion.img
                            key={svc.id}
                            src={svc.preview}
                            alt=""
                            initial={{ opacity: 0, scale: 0.92 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.22, ease }}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="flex items-baseline gap-3 md:flex-col md:items-end md:gap-0.5 tabular-nums">
                      <span className="text-sm font-medium text-ink font-sans whitespace-nowrap">
                        {svc.price}
                      </span>
                      <span className="text-[11px] font-mono text-muted whitespace-nowrap">
                        {svc.turnaround}
                      </span>
                    </div>

                    <ArrowUpRight className="w-5 h-5 text-ink/40 shrink-0 transition-all duration-300 group-hover:text-jelly-deep group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 3. SELECTED WORK ─────────────────────────────────────────────── */}
      <section id="work" className="py-16 md:py-24 px-6 md:px-12 lg:px-24 bg-white border-b border-line">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-12">
            <div className="max-w-xl">
              <span className="text-jelly-deep text-xs font-semibold tracking-widest uppercase mb-3 block font-mono">
                Selected Work
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-ink font-normal tracking-tight leading-tight">
                Recent client projects.
              </h2>
            </div>
            <button
              onClick={() => setRoute('/works')}
              className="group inline-flex items-center gap-1.5 bg-ink hover:bg-ink/90 text-white text-xs font-semibold px-6 py-3 rounded-full transition-all shadow-sm cursor-pointer"
            >
              <span>View all work</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, ease }}
                onClick={() => setRoute(`/works/${project.slug}`)}
                className="group bg-paper rounded-2xl overflow-hidden border border-line flex flex-col cursor-pointer hover:shadow-lg hover:border-jelly-mid/50 transition-all duration-300"
              >
                <div className={`aspect-[16/10] w-full bg-gradient-to-br ${project.color} relative overflow-hidden`}>
                  {project.image && (
                    <>
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-black/25 transition-colors" />
                    </>
                  )}

                  <div className="absolute top-3.5 left-3.5 right-3.5 flex justify-between items-start gap-2">
                    <span className="bg-white/95 text-ink backdrop-blur-md rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider font-mono shadow-sm">
                      {project.category}
                    </span>

                    {project.youtubeId ? (
                      <span className="bg-jelly text-ink rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider font-mono shadow-sm inline-flex items-center gap-1">
                        <Play className="w-2.5 h-2.5 fill-current" />
                        Watch Ad
                      </span>
                    ) : (
                      <div className="bg-white/90 text-ink p-1.5 rounded-lg shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                        <ExternalLink className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-5 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold font-sans text-ink group-hover:text-jelly-deep transition-colors mb-1.5 leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-muted text-sm font-normal leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between text-xs">
                    <span className="text-muted font-mono">{project.timeline}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-jelly-deep">
                      <span>Case study</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. HOW IT WORKS ──────────────────────────────────────────────── */}
      <section id="process" className="py-16 md:py-20 px-6 md:px-12 lg:px-24 bg-cream border-b border-line">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-jelly-deep text-xs font-semibold tracking-widest uppercase mb-3 block font-mono">
                Process
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-ink font-normal tracking-tight leading-tight">
                How it works.
              </h2>
            </div>
            <p className="text-sm text-muted max-w-sm leading-relaxed">
              Async-first across time zones — with optional calls when you want them.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div key={step.num} className="border-t border-line pt-6">
                <span className="font-mono text-xs font-semibold text-jelly-deep tracking-widest">
                  {step.num}
                </span>
                <h3 className="text-lg font-bold font-sans text-ink mt-2 mb-2">
                  {step.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. FAQ ───────────────────────────────────────────────────────── */}
      <section id="faq" aria-label="Frequently asked questions" className="py-16 md:py-24 px-6 md:px-12 lg:px-24 bg-[#100f0f]">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <span className="text-jelly text-xs font-semibold tracking-widest uppercase mb-3 block font-mono">
              FAQ
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-white font-normal tracking-tight leading-tight">
              Common questions.
            </h2>
          </div>

          <FaqAccordion faqs={faqs} ease={ease} />
        </div>
      </section>
    </div>
  );
}

// ─── FAQ Accordion sub-component ──────────────────────────────────────────
function FaqAccordion({ faqs, ease }) {
  const [open, setOpen] = useState(null);
  return (
    <div className="divide-y divide-white/10 border-t border-b border-white/10">
      {faqs.map((item, i) => (
        <div key={item.q}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between gap-6 py-5 text-left group cursor-pointer"
            aria-expanded={open === i}
          >
            <span className="text-white font-sans font-medium text-base md:text-lg leading-snug group-hover:text-jelly transition-colors duration-200">
              {item.q}
            </span>
            <ChevronDown
              className={`w-5 h-5 shrink-0 text-white/40 group-hover:text-jelly transition-all duration-300 ${
                open === i ? 'rotate-180 text-jelly' : ''
              }`}
            />
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                key="content"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease }}
                style={{ overflow: 'hidden' }}
              >
                <p className="pb-6 text-white/65 text-sm md:text-base font-light leading-relaxed font-sans max-w-3xl">
                  {item.a}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
