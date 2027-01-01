import { useState, useEffect, useRef, useMemo } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Link2,
  RotateCcw,
  Share2,
} from 'lucide-react';
import { LAWS_COPY, LAWS_PORTFOLIO, LAWS_REFERENCES } from '../data/lawsData';
import { HeroOfferDiagram, LawDiagram } from '../components/laws/LawIllustrations';
import { track } from '../lib/analytics';
import '../styles/laws.css';

const CHECKLIST_STORAGE_KEY = 'jc_laws_checklist_v1';

function loadCheckedItems() {
  try {
    const raw = localStorage.getItem(CHECKLIST_STORAGE_KEY);
    if (!raw) return Array(11).fill(false);
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length === 11) {
      return parsed.map(Boolean);
    }
  } catch {
    /* ignore storage errors */
  }
  return Array(11).fill(false);
}

/**
 * Interactive mini-comparison widget embedded inside Law 04 (Friction) and Law 10 (Value)
 * so mobile visitors *feel* the principle instead of just reading a paragraph.
 */
function FrictionToggle({ isMl }) {
  const [simplified, setSimplified] = useState(true);
  const steps = simplified
    ? isMl
      ? ['പ്രോഡക്റ്റ് കാണുക', 'വില മനസ്സിലാക്കുക', 'WhatsApp / Order']
      : ['See product', 'Check clear price', 'Tap to enquire']
    : isMl
      ? ['പോസ്റ്റ് കാണുക', 'DM for price', 'റിപ്ലൈ കാത്തിരിക്കുക', 'ലിങ്ക് ചോദിക്കുക', 'നീണ്ട ഫോം പൂരിപ്പിക്കുക', 'കോൾ ബുക്ക് ചെയ്യുക']
      : ['See post', 'DM for price', 'Wait for reply', 'Ask for link', 'Fill long form', 'Book a call'];

  return (
    <div className="pt-1">
      <div className="inline-flex p-1 rounded-full bg-[#ECE9DF] border border-[rgba(23,23,23,0.08)] mb-3">
        <button
          type="button"
          onClick={() => setSimplified(false)}
          className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors min-h-[32px] ${
            !simplified ? 'bg-white text-[#171717] shadow-xs' : 'text-[#5c5c5c]'
          }`}
        >
          {isMl ? '6 സ്റ്റെപ്പ്' : '6 steps'}
        </button>
        <button
          type="button"
          onClick={() => setSimplified(true)}
          className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors min-h-[32px] ${
            simplified ? 'bg-[#171717] text-white' : 'text-[#5c5c5c]'
          }`}
        >
          {isMl ? '3 സ്റ്റെപ്പ്' : '3 steps'}
        </button>
      </div>
      <ol className="flex flex-wrap items-center gap-2">
        {steps.map((label, i) => (
          <li key={label} className="inline-flex items-center gap-2">
            <span
              className={`px-3 py-1.5 rounded-full text-xs font-medium border ${
                simplified
                  ? 'bg-[#DCE8CF]/75 border-[#171717]/20 text-[#171717]'
                  : 'bg-white border-[rgba(23,23,23,0.14)] text-[#5c5c5c]'
              }`}
            >
              {i + 1}. {label}
            </span>
            {i < steps.length - 1 && (
              <span className="text-[#5c5c5c]/50 text-xs" aria-hidden="true">→</span>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

function ValueToggle({ isMl }) {
  const [mode, setMode] = useState('outcome');
  return (
    <div className="pt-1 space-y-3">
      <div className="inline-flex p-1 rounded-full bg-[#ECE9DF] border border-[rgba(23,23,23,0.08)]">
        <button
          type="button"
          onClick={() => setMode('feature')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors min-h-[32px] ${
            mode === 'feature' ? 'bg-white text-[#171717] shadow-xs' : 'text-[#5c5c5c]'
          }`}
        >
          {isMl ? 'Feature' : 'Feature'}
        </button>
        <button
          type="button"
          onClick={() => setMode('outcome')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors min-h-[32px] ${
            mode === 'outcome' ? 'bg-[#E45C32] text-white' : 'text-[#5c5c5c]'
          }`}
        >
          {isMl ? 'Outcome' : 'Outcome'}
        </button>
      </div>
      <p
        className={`text-[15.5px] sm:text-base pl-4 border-l-2 transition-colors ${
          mode === 'outcome'
            ? 'border-[#E45C32] text-[#171717] font-medium'
            : 'border-[rgba(23,23,23,0.2)] text-[#5c5c5c]'
        }`}
      >
        {mode === 'outcome'
          ? isMl
            ? '“രാവിലത്തെ തിരക്കുള്ള പാചകം കുറഞ്ഞ സമയത്ത് എളുപ്പത്തിൽ തീർക്കാം.”'
            : '“Prep weekday breakfast faster with half the effort.”'
          : isMl
            ? '“750W ഹെവി-ഡ്യൂട്ടി മോട്ടോർ, 3 സ്റ്റെയിൻലെസ് സ്റ്റീൽ ബ്ലേഡുകൾ.”'
            : '“750W copper motor with 3 stainless-steel blades.”'}
      </p>
    </div>
  );
}

export default function LawsPage({ lang = 'ml', setRoute, setIsModalOpen }) {
  const copy = LAWS_COPY[lang] || LAWS_COPY.ml;
  const isMl = lang === 'ml';

  const [checked, setChecked] = useState(loadCheckedItems);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeLawSlug, setActiveLawSlug] = useState('attention');
  const [copiedSlug, setCopiedSlug] = useState('');
  const [feedbackAction, setFeedbackAction] = useState(''); // 'copied' | 'shared' | ''

  const pillStripRef = useRef(null);
  const sent50Ref = useRef(false);
  const sent100Ref = useRef(false);
  const startedChecklistRef = useRef(checked.some(Boolean));
  const completedChecklistRef = useRef(checked.every(Boolean));

  useEffect(() => {
    document.documentElement.lang = copy.htmlLang;
    track('marketing_guide_view', { language: lang });
    return () => {
      document.documentElement.lang = 'en';
    };
  }, [lang, copy.htmlLang]);

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checked));
    } catch {
      /* storage unavailable */
    }
  }, [checked]);

  // Keep active pill centered inside the mobile horizontal chapter strip
  useEffect(() => {
    const strip = pillStripRef.current;
    if (!strip) return;
    const activePill = strip.querySelector(`[data-pill="${activeLawSlug}"]`);
    if (activePill) {
      const targetLeft =
        activePill.offsetLeft - strip.clientWidth / 2 + activePill.clientWidth / 2;
      strip.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
  }, [activeLawSlug]);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
        setScrollProgress(pct);

        if (pct >= 50 && !sent50Ref.current) {
          sent50Ref.current = true;
          track('marketing_guide_50_percent', { language: lang });
        }
        if (pct >= 92 && !sent100Ref.current) {
          sent100Ref.current = true;
          track('marketing_guide_completed', { language: lang });
        }

        let current = 'attention';
        for (const law of copy.laws) {
          const el = document.getElementById(`law-${law.slug}`);
          if (el && el.getBoundingClientRect().top <= 180) {
            current = law.slug;
          }
        }
        setActiveLawSlug(current);
        ticking = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lang, copy.laws]);

  const completedCount = useMemo(() => checked.filter(Boolean).length, [checked]);
  const tier = useMemo(
    () =>
      copy.checklist.tiers.find((t) => completedCount >= t.min && completedCount <= t.max) ||
      copy.checklist.tiers[0],
    [completedCount, copy.checklist.tiers]
  );

  const handleToggleItem = (index) => {
    setChecked((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      const nextCount = next.filter(Boolean).length;

      if (nextCount > 0 && !startedChecklistRef.current) {
        startedChecklistRef.current = true;
        track('marketing_checklist_started', { language: lang });
      }
      if (nextCount === 11 && !completedChecklistRef.current) {
        completedChecklistRef.current = true;
        track('marketing_checklist_completed', { language: lang });
      }
      return next;
    });
  };

  const handleResetChecklist = () => {
    setChecked(Array(11).fill(false));
    completedChecklistRef.current = false;
  };

  const jumpTo = (id, lawSlug = null) => {
    if (lawSlug) {
      setActiveLawSlug(lawSlug);
      track('marketing_law_navigation', { language: lang, law: lawSlug });
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleLanguageSwitch = (e) => {
    e.preventDefault();
    const target = copy.nav.switchToHref;
    track('marketing_guide_language_changed', { from: lang, to: isMl ? 'en' : 'ml' });
    if (setRoute) setRoute(target);
    else window.location.href = target;
  };

  const handleCopyLawLink = async (law) => {
    const url = `${copy.canonical}#law-${law.slug}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      /* ignore */
    }
    setCopiedSlug(law.slug);
    track('marketing_guide_shared', { language: lang, method: 'law_link', law: law.slug });
    window.setTimeout(() => setCopiedSlug(''), 1800);
  };

  const flashFeedback = (key) => {
    setFeedbackAction(key);
    window.setTimeout(() => setFeedbackAction(''), 2200);
  };

  const buildChecklistText = () => {
    const lines = copy.checklist.items.map(
      (item, idx) => `${checked[idx] ? '[x]' : '[ ]'} ${String(idx + 1).padStart(2, '0')}. ${item}`
    );
    return `${copy.seoTitle}\n${completedCount}/11 ${copy.checklist.progressLabel}\n\n${lines.join('\n')}\n\n${copy.canonical}`;
  };

  const handleCopyChecklist = async () => {
    try {
      await navigator.clipboard.writeText(buildChecklistText());
    } catch {
      /* ignore */
    }
    flashFeedback('copied');
    track('marketing_guide_shared', { language: lang, method: 'copy_checklist' });
  };

  const handleShare = async () => {
    const url = copy.canonical;
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: copy.seoTitle, text: copy.shareText, url });
        flashFeedback('shared');
        track('marketing_guide_shared', { language: lang, method: 'native_share' });
        return;
      } catch {
        /* fallback to clipboard */
      }
    }
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      /* ignore */
    }
    flashFeedback('shared');
    track('marketing_guide_shared', { language: lang, method: 'clipboard' });
  };

  return (
    <div className="laws-edition laws-paper-surface" data-lang={lang}>
      {/* ── COMPACT MOBILE-FIRST STICKY BAR + THUMB CHAPTER STRIP ───────── */}
      <header className="sticky top-0 z-40 bg-[#F7F5EE]/95 backdrop-blur-md border-b border-[rgba(23,23,23,0.1)]">
        {/* Row 1: slim brand + share + language switcher (48px) */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-12 flex items-center justify-between gap-3">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              setRoute?.('/');
            }}
            className="flex items-center gap-2 shrink-0"
            aria-label="Jellycut Studios Home"
          >
            <img
              src="/logo.svg"
              alt="Jellycut Studios"
              width="98"
              height="15"
              className="h-3.5 sm:h-4 w-auto object-contain"
            />
          </a>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center justify-center w-8 h-8 rounded-full text-[#171717] hover:bg-black/5 transition-colors"
              aria-label={isMl ? 'ഈ ഗൈഡ് ഷെയർ ചെയ്യൂ' : 'Share this guide'}
            >
              {feedbackAction === 'shared' ? (
                <Check className="w-4 h-4 text-[#E45C32]" />
              ) : (
                <Share2 className="w-4 h-4" />
              )}
            </button>

            <a
              href={copy.nav.switchToHref}
              onClick={handleLanguageSwitch}
              hrefLang={isMl ? 'en' : 'ml'}
              lang={isMl ? 'en' : 'ml'}
              className="inline-flex items-center justify-center text-[12.5px] font-semibold text-[#171717] px-3 h-8 rounded-full border border-[rgba(23,23,23,0.16)] bg-white hover:border-[#171717] transition-colors whitespace-nowrap"
            >
              {copy.nav.switchToLabel}
            </a>
          </div>
        </div>

        {/* Row 2: one-thumb horizontal 01–11 jump strip */}
        <nav
          ref={pillStripRef}
          aria-label={copy.quickAnswer.indexHeading}
          className="laws-no-scrollbar max-w-5xl mx-auto px-4 sm:px-6 pb-2 flex items-center gap-1.5 overflow-x-auto"
        >
          {copy.laws.map((law, i) => {
            const isActive = activeLawSlug === law.slug;
            const isDone = checked[i];
            return (
              <button
                key={law.slug}
                data-pill={law.slug}
                type="button"
                onClick={() => jumpTo(`law-${law.slug}`, law.slug)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 h-7 rounded-full text-[11px] laws-latin-mono transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#171717] text-white font-semibold'
                    : isDone
                      ? 'bg-[#DCE8CF] text-[#171717]'
                      : 'bg-transparent text-[#5c5c5c] hover:bg-black/5'
                }`}
              >
                <span>{law.num}</span>
                {isDone && !isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#171717]" aria-hidden="true" />
                )}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => jumpTo('checklist')}
            className="shrink-0 inline-flex items-center gap-1 px-2.5 h-7 rounded-full text-[11px] laws-latin-mono border border-[rgba(23,23,23,0.18)] text-[#171717] bg-white ml-1 whitespace-nowrap"
          >
            <span>{completedCount}/11</span>
          </button>
        </nav>

        {/* 2px reading progress indicator */}
        <div
          className="h-[2px] w-full bg-[rgba(23,23,23,0.06)]"
          role="progressbar"
          aria-valuenow={Math.round(scrollProgress)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={isMl ? 'വായനാ പുരോഗതി' : 'Reading progress'}
        >
          <div
            className="h-full bg-[#E45C32] transition-[width] duration-100 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      {/* ── MAIN EDITORIAL FLOW ─────────────────────────────────────────── */}
      <article className="max-w-5xl mx-auto px-5 sm:px-6 md:px-10">
        {/* Subtle Breadcrumb */}
        <nav aria-label="Breadcrumb" className="pt-5 pb-1">
          <ol className="flex items-center gap-2 text-[11.5px] text-[#5c5c5c]">
            <li>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  setRoute?.('/');
                }}
                className="hover:text-[#171717]"
              >
                {copy.breadcrumbHome}
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-[#171717]">
              {copy.breadcrumbCurrent}
            </li>
          </ol>
        </nav>

        {/* ── 1. MOBILE-FIRST EDITORIAL COVER HERO ──────────────────────── */}
        <section className="pt-4 pb-10 sm:pt-8 sm:pb-16 border-b border-[rgba(23,23,23,0.13)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-4 sm:space-y-5">
              <p className="laws-latin-mono text-[10.5px] font-semibold uppercase text-[#E45C32]">
                {copy.hero.eyebrow}
              </p>

              <h1 className="text-[#171717] break-words space-y-2">
                <span
                  className={`block ${
                    isMl
                      ? 'text-[clamp(1.48rem,6.4vw,2.55rem)] font-semibold leading-[1.38]'
                      : 'laws-latin-serif text-[2.5rem] sm:text-5xl md:text-[3.5rem] leading-[1.06] font-normal'
                  }`}
                >
                  {copy.hero.h1}
                </span>
                <span
                  className={`block text-[#E45C32] ${
                    isMl
                      ? 'text-[1.12rem] sm:text-[1.35rem] font-medium leading-[1.45]'
                      : 'text-lg sm:text-xl font-medium tracking-tight'
                  }`}
                >
                  {copy.hero.h1Sub}
                </span>
              </h1>

              <div className="space-y-3 pt-1">
                {copy.hero.descriptionParts.map((part, i) => (
                  <p
                    key={i}
                    className={`text-[17px] md:text-[18px] leading-[1.82] ${
                      i === 0 ? 'text-[#171717]' : 'text-[#5c5c5c]'
                    }`}
                  >
                    {part}
                  </p>
                ))}
              </div>

              {/* Stacked full-width thumb-friendly buttons on narrow mobile; row on sm+ */}
              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => jumpTo('law-attention', 'attention')}
                  className="inline-flex items-center justify-center gap-2 px-6 h-12 rounded-full bg-[#171717] text-white text-[15px] font-medium hover:bg-[#E45C32] transition-colors whitespace-nowrap"
                >
                  <span>{copy.hero.primaryCta}</span>
                  <ArrowDown className="w-4 h-4 shrink-0" />
                </button>
                <button
                  type="button"
                  onClick={() => jumpTo('checklist')}
                  className="inline-flex items-center justify-center px-6 h-12 rounded-full bg-white text-[#171717] border border-[rgba(23,23,23,0.18)] hover:border-[#171717] text-[15px] font-medium transition-colors whitespace-nowrap"
                >
                  <span>{copy.hero.secondaryCta}</span>
                </button>
              </div>

              <p className="text-[11px] text-[#5c5c5c] laws-latin-mono">
                {copy.hero.credibility}
              </p>
            </div>

            <div className="lg:col-span-6">
              <figure className="space-y-2">
                <HeroOfferDiagram alt={copy.hero.illustrationAlt} />
                <figcaption className="text-xs text-[#5c5c5c] leading-relaxed">
                  {copy.hero.illustrationCaption}
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ── 2. QUICK ANSWER + BILINGUAL INDEX ─────────────────────────── */}
        <section
          id="quick-answer"
          className="laws-scroll-anchor py-10 sm:py-14 border-b border-[rgba(23,23,23,0.13)]"
        >
          <div className="max-w-2xl space-y-3 mb-8">
            <p className="laws-latin-mono text-[10.5px] font-semibold uppercase text-[#5c5c5c]">
              {copy.quickAnswer.eyebrow}
            </p>
            <h2
              className={`text-[#171717] ${
                isMl
                  ? 'text-xl sm:text-2xl'
                  : 'laws-latin-serif text-3xl sm:text-4xl font-normal leading-tight'
              }`}
            >
              {copy.quickAnswer.heading}
            </h2>
            <p className="text-[16px] sm:text-[17px] text-[#171717]/90">
              {copy.quickAnswer.body}
            </p>
            <p className="text-[13.5px] text-[#5c5c5c]">
              {copy.quickAnswer.disclaimer}
            </p>
          </div>

          <ol className="border-t border-[rgba(23,23,23,0.13)] divide-y divide-[rgba(23,23,23,0.11)]">
            {copy.laws.map((law) => (
              <li key={law.slug}>
                <a
                  href={`#law-${law.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    jumpTo(`law-${law.slug}`, law.slug);
                  }}
                  className="py-3.5 grid grid-cols-[2rem_1fr_auto] sm:grid-cols-[2.5rem_10rem_1fr_auto] gap-x-3 items-baseline group"
                >
                  <span className="laws-latin-mono text-xs text-[#E45C32] font-semibold">
                    {law.num}
                  </span>
                  <span className="text-[15px] font-semibold text-[#171717] group-hover:text-[#E45C32] transition-colors">
                    {law.term}
                  </span>
                  <span className="hidden sm:block text-sm text-[#5c5c5c] truncate">
                    {law.headline}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#5c5c5c] group-hover:text-[#E45C32] group-hover:translate-x-0.5 transition-all" />
                  <span className="sm:hidden col-start-2 col-span-2 text-[13.5px] text-[#5c5c5c] mt-0.5">
                    {law.headline}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        {/* ── 3. THE 11 LAWS (VARIED EDITORIAL MAGAZINE SPREADS) ────────── */}
        <div className="divide-y divide-[rgba(23,23,23,0.13)]">
          {copy.laws.map((law, idx) => {
            const nextLaw = copy.laws[idx + 1];
            const isCopied = copiedSlug === law.slug;
            const isDone = checked[idx];

            // Varied editorial rhythm: wide feature spreads on pivot laws (04, 07, 10),
            // alternating diagram-right / diagram-left everywhere else.
            const isFeature = law.slug === 'friction' || law.slug === 'contrast' || law.slug === 'value';
            const flipDesktop = !isFeature && (law.slug === 'relevance' || law.slug === 'identity' || law.slug === 'repetition');

            const breakdownBlock = (
              <dl className="pt-2 divide-y divide-[rgba(23,23,23,0.11)] border-t border-[rgba(23,23,23,0.11)]">
                <div className="py-4 grid grid-cols-1 sm:grid-cols-[7.75rem_1fr] gap-1.5 sm:gap-4">
                  <dt className={isMl ? 'text-[12px] font-medium text-[#5c5c5c] pt-1' : 'laws-latin-mono text-[10.5px] font-semibold uppercase text-[#5c5c5c] pt-1'}>
                    {copy.labels.example}
                  </dt>
                  <dd className="text-[17px] md:text-[18px] text-[#171717]/90 leading-[1.82]">
                    {law.example}
                  </dd>
                </div>

                <div className="py-4 grid grid-cols-1 sm:grid-cols-[7.75rem_1fr] gap-1.5 sm:gap-4">
                  <dt className={isMl ? 'text-[12px] font-medium text-[#5c5c5c] pt-1' : 'laws-latin-mono text-[10.5px] font-semibold uppercase text-[#5c5c5c] pt-1'}>
                    {copy.labels.mistake}
                  </dt>
                  <dd className="text-[16.5px] md:text-[17.5px] text-[#5c5c5c] leading-[1.82]">
                    {law.mistake}
                  </dd>
                </div>

                <div className="py-4 grid grid-cols-1 sm:grid-cols-[7.75rem_1fr] gap-1.5 sm:gap-4">
                  <dt className={isMl ? 'text-[12.5px] font-semibold text-[#E45C32] pt-1' : 'laws-latin-mono text-[10.5px] font-bold uppercase text-[#E45C32] pt-1'}>
                    {copy.labels.action}
                  </dt>
                  <dd className="text-[17px] md:text-[18px] font-medium text-[#171717] leading-[1.82]">
                    {law.action}
                  </dd>
                </div>
              </dl>
            );

            const footerRow = (
              <div className="pt-4 flex items-center justify-between gap-4 border-t border-[rgba(23,23,23,0.11)]">
                <button
                  type="button"
                  onClick={() => handleToggleItem(idx)}
                  className={`inline-flex items-center gap-2 text-xs font-medium px-3.5 h-9 rounded-full border transition-colors ${
                    isDone
                      ? 'bg-[#DCE8CF] border-[#171717]/20 text-[#171717]'
                      : 'bg-white border-[rgba(23,23,23,0.18)] text-[#171717] hover:border-[#171717]'
                  }`}
                >
                  <Check className={`w-3.5 h-3.5 ${isDone ? 'text-[#171717]' : 'text-[#5c5c5c]/50'}`} />
                  <span>
                    {isDone
                      ? isMl
                        ? 'ചെയ്തു കഴിഞ്ഞു'
                        : 'Checked'
                      : isMl
                        ? 'ചെക്ക്‌ലിസ്റ്റിൽ ചേർക്കൂ'
                        : 'Mark applied'}
                  </span>
                </button>

                {nextLaw ? (
                  <button
                    type="button"
                    onClick={() => jumpTo(`law-${nextLaw.slug}`, nextLaw.slug)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#171717] hover:text-[#E45C32] transition-colors py-2"
                  >
                    <span>
                      {nextLaw.num}. {nextLaw.term}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => jumpTo('checklist')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E45C32] py-2"
                  >
                    <span>{copy.hero.secondaryCta}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            );

            return (
              <section
                key={law.slug}
                id={`law-${law.slug}`}
                className={`laws-law-section laws-scroll-anchor py-14 sm:py-18 md:py-22 ${
                  isFeature ? 'bg-white/75 -mx-5 sm:-mx-6 md:-mx-10 px-5 sm:px-6 md:px-10 rounded-none' : ''
                }`}
              >
                {/* Chapter Eyebrow Line */}
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="flex items-baseline gap-3">
                    <span className="laws-latin-serif text-4xl sm:text-5xl leading-none text-[#E45C32]">
                      {law.num}
                    </span>
                    <span className="laws-latin-mono text-[11px] font-semibold uppercase text-[#171717]">
                      {law.term}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopyLawLink(law)}
                    className="inline-flex items-center gap-1.5 text-[11px] laws-latin-mono uppercase text-[#5c5c5c] hover:text-[#171717] py-1.5 px-2.5 rounded-full hover:bg-black/5 transition-colors"
                    aria-label={isMl ? `Law ${law.num} ലിങ്ക് കോപ്പി ചെയ്യുക` : `Copy link to Law ${law.num}`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#E45C32]" />
                        <span>COPIED</span>
                      </>
                    ) : (
                      <>
                        <Link2 className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">LINK</span>
                      </>
                    )}
                  </button>
                </div>

                {isFeature ? (
                  /* ── WIDE FEATURE SPREAD (Laws 04, 07, 10) ── */
                  <div className="space-y-8">
                    <div className="max-w-3xl space-y-4">
                      <h2
                        className={`text-[#171717] ${
                          isMl
                            ? 'text-[1.5rem] sm:text-[2rem] md:text-[2.2rem]'
                            : 'laws-latin-serif text-3xl sm:text-4xl md:text-5xl font-normal leading-tight'
                        }`}
                      >
                        {law.headline}
                      </h2>
                      <p className="text-[17px] md:text-[18.5px] text-[#E45C32] font-medium border-l-2 border-[#E45C32] pl-4">
                        {law.situation}
                      </p>
                      <p className="text-[17px] md:text-[18.5px] text-[#171717]/90 leading-[1.82]">
                        {law.explanation}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                      <figure className="lg:col-span-6 space-y-2.5">
                        <LawDiagram slug={law.slug} alt={law.alt} />
                        <figcaption className="text-[13px] text-[#5c5c5c] leading-relaxed">
                          {law.caption}
                        </figcaption>
                        {law.slug === 'friction' && <FrictionToggle isMl={isMl} />}
                        {law.slug === 'value' && <ValueToggle isMl={isMl} />}
                      </figure>
                      <div className="lg:col-span-6 space-y-5">
                        {breakdownBlock}
                        {footerRow}
                      </div>
                    </div>
                  </div>
                ) : (
                  /* ── 2-COLUMN ALTERNATING SPREAD (Laws 01–03, 05–06, 08–09, 11) ── */
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
                    <div className={`lg:col-span-6 space-y-4 ${flipDesktop ? 'lg:order-2' : ''}`}>
                      <h2
                        className={`text-[#171717] ${
                          isMl
                            ? 'text-[1.45rem] sm:text-[1.9rem]'
                            : 'laws-latin-serif text-3xl sm:text-4xl font-normal leading-tight'
                        }`}
                      >
                        {law.headline}
                      </h2>

                      <p className="text-[17px] md:text-[18px] text-[#171717] border-l-2 border-[#E45C32] pl-4">
                        {law.situation}
                      </p>

                      <p className="text-[17px] md:text-[18.5px] text-[#171717]/88 max-w-xl leading-[1.82]">
                        {law.explanation}
                      </p>

                      {/* Mobile diagram appears before breakdown for scanability */}
                      <figure className="lg:hidden space-y-2 pt-2">
                        <LawDiagram slug={law.slug} alt={law.alt} />
                        <figcaption className="text-[12.5px] text-[#5c5c5c]">{law.caption}</figcaption>
                      </figure>

                      {breakdownBlock}
                      {footerRow}
                    </div>

                    <div className={`hidden lg:block lg:col-span-6 lg:sticky lg:top-28 ${flipDesktop ? 'lg:order-1' : ''}`}>
                      <figure className="space-y-2.5">
                        <LawDiagram slug={law.slug} alt={law.alt} />
                        <figcaption className="text-[13px] text-[#5c5c5c] leading-relaxed">
                          {law.caption}
                        </figcaption>
                      </figure>
                    </div>
                  </div>
                )}
              </section>
            );
          })}
        </div>

        {/* ── 4. WORKBOOK CHECKLIST (CLEAN WHITE SHEET) ─────────────────── */}
        <section
          id="checklist"
          className="laws-scroll-anchor py-10 sm:py-16 border-t border-[rgba(23,23,23,0.13)]"
        >
          <div className="bg-white border border-[rgba(23,23,23,0.13)] rounded-2xl p-5 sm:p-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[rgba(23,23,23,0.12)]">
              <div className="space-y-2 max-w-xl">
                <p className="laws-latin-mono text-[10.5px] font-semibold uppercase text-[#E45C32]">
                  {copy.checklist.eyebrow}
                </p>
                <h2
                  className={`text-[#171717] ${
                    isMl
                      ? 'text-2xl sm:text-3xl'
                      : 'laws-latin-serif text-3xl sm:text-4xl font-normal leading-tight'
                  }`}
                >
                  {copy.checklist.heading}
                </h2>
                <p className="text-[15px] text-[#5c5c5c]">{copy.checklist.description}</p>
              </div>

              <div className="shrink-0 sm:text-right">
                <span className="laws-latin-serif text-5xl text-[#171717] leading-none tabular-nums">
                  {completedCount}
                  <span className="text-2xl text-[#5c5c5c]">/11</span>
                </span>
                <span className="block laws-latin-mono text-[10px] uppercase text-[#5c5c5c] mt-1">
                  {copy.checklist.progressLabel}
                </span>
              </div>
            </div>

            <div className="h-1.5 w-full bg-[#F7F5EE] overflow-hidden mt-5 mb-4 rounded-full">
              <div
                className="h-full bg-[#E45C32] transition-[width] duration-300 ease-out"
                style={{ width: `${(completedCount / 11) * 100}%` }}
              />
            </div>

            <p className="text-[15px] font-semibold text-[#171717] mb-1">{tier.title}</p>
            <p className="text-sm text-[#5c5c5c] mb-6">{tier.note}</p>

            <ul className="divide-y divide-[rgba(23,23,23,0.1)] border-t border-b border-[rgba(23,23,23,0.1)]">
              {copy.checklist.items.map((item, idx) => {
                const law = copy.laws[idx];
                const isChecked = checked[idx];
                return (
                  <li key={law.slug}>
                    <label
                      htmlFor={`chk-${law.slug}`}
                      className="flex items-start gap-3.5 py-4 min-h-[56px] cursor-pointer"
                    >
                      <input
                        id={`chk-${law.slug}`}
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => handleToggleItem(idx)}
                        className="laws-checkbox mt-0.5"
                      />
                      <div className="flex-1 min-w-0">
                        <span className="laws-latin-mono text-[10px] uppercase text-[#5c5c5c] block">
                          {law.num} · {law.term}
                        </span>
                        <span
                          className={`text-[15.5px] sm:text-[16.5px] block mt-0.5 ${
                            isChecked ? 'text-[#5c5c5c] line-through decoration-[#E45C32]/60' : 'text-[#171717]'
                          }`}
                        >
                          {item}
                        </span>
                      </div>
                    </label>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyChecklist}
                className="inline-flex items-center gap-1.5 px-5 h-11 rounded-full bg-[#171717] text-white text-xs sm:text-sm font-medium hover:bg-[#E45C32] transition-colors"
              >
                {feedbackAction === 'copied' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>
                  {feedbackAction === 'copied' ? copy.checklist.copiedBtn : copy.checklist.copyBtn}
                </span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 px-5 h-11 rounded-full bg-white text-[#171717] border border-[rgba(23,23,23,0.2)] hover:border-[#171717] text-xs sm:text-sm font-medium transition-colors"
              >
                <Share2 className="w-4 h-4" />
                <span>
                  {feedbackAction === 'shared' ? copy.checklist.sharedBtn : copy.checklist.shareBtn}
                </span>
              </button>

              <button
                type="button"
                onClick={handleResetChecklist}
                disabled={completedCount === 0}
                className="inline-flex items-center gap-1.5 px-3 h-11 text-xs text-[#5c5c5c] hover:text-[#171717] disabled:opacity-35 transition-colors ml-auto"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{copy.checklist.resetBtn}</span>
              </button>
            </div>

            <p className="mt-4 text-xs text-[#5c5c5c]">{copy.checklist.disclaimer}</p>
          </div>
        </section>

        {/* ── 5. SUBTLE CONVERSION + REAL WORK ──────────────────────────── */}
        <section className="py-12 sm:py-16 border-t border-[rgba(23,23,23,0.13)]">
          <div className="max-w-2xl space-y-4 mb-10">
            <p className="laws-latin-mono text-[10.5px] font-semibold uppercase text-[#E45C32]">
              {copy.conversion.eyebrow}
            </p>
            <h2
              className={`text-[#171717] ${
                isMl
                  ? 'text-2xl sm:text-3xl'
                  : 'laws-latin-serif text-3xl sm:text-5xl font-normal leading-tight'
              }`}
            >
              {copy.conversion.heading}
            </h2>
            <p className="text-[16px] text-[#5c5c5c]">{copy.conversion.body}</p>
            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  track('marketing_guide_project_cta_clicked', { language: lang });
                  setIsModalOpen?.(true);
                }}
                className="inline-flex items-center justify-center gap-2 px-6 h-12 rounded-full bg-[#171717] text-white text-sm font-medium hover:bg-[#E45C32] transition-colors"
              >
                <span>{copy.conversion.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="/works"
                onClick={(e) => {
                  e.preventDefault();
                  track('marketing_guide_portfolio_clicked', { language: lang, target: '/works' });
                  setRoute?.('/works');
                }}
                className="inline-flex items-center justify-center px-6 h-12 rounded-full bg-white text-[#171717] border border-[rgba(23,23,23,0.2)] hover:border-[#171717] text-sm font-medium transition-colors"
              >
                {copy.conversion.secondaryCta}
              </a>
            </div>
          </div>

          <p className="laws-latin-mono text-[10.5px] uppercase text-[#5c5c5c] mb-4">
            {copy.conversion.portfolioHeading}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {LAWS_PORTFOLIO.map((proj) => (
              <a
                key={proj.slug}
                href={`/works/${proj.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  track('marketing_guide_portfolio_clicked', {
                    language: lang,
                    target: `/works/${proj.slug}`,
                  });
                  setRoute?.(`/works/${proj.slug}`);
                }}
                className="group block border-t border-[rgba(23,23,23,0.14)] pt-4 space-y-3"
              >
                <div className="aspect-[16/10] rounded-lg overflow-hidden bg-[#171717]">
                  <img
                    src={proj.image}
                    alt={proj.alt[lang]}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-1">
                  <span className="laws-latin-mono text-[10px] font-semibold uppercase text-[#E45C32] block">
                    {proj.lawBadge[lang]}
                  </span>
                  <h3 className="text-base font-semibold text-[#171717] group-hover:text-[#E45C32] transition-colors inline-flex items-center gap-1">
                    <span>{proj.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </h3>
                  <p className="text-sm text-[#5c5c5c] leading-relaxed">{proj.note[lang]}</p>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* ── 6. FAQ ────────────────────────────────────────────────────── */}
        <section
          id="faq"
          className="laws-scroll-anchor py-12 sm:py-16 border-t border-[rgba(23,23,23,0.13)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="laws-latin-mono text-[10.5px] font-semibold uppercase text-[#5c5c5c] mb-2">
                {copy.faq.eyebrow}
              </p>
              <h2
                className={`text-[#171717] ${
                  isMl
                    ? 'text-2xl sm:text-3xl'
                    : 'laws-latin-serif text-3xl sm:text-4xl font-normal leading-tight'
                }`}
              >
                {copy.faq.heading}
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-[rgba(23,23,23,0.13)] border-t border-b border-[rgba(23,23,23,0.13)]">
              {copy.faq.items.map((item) => (
                <details key={item.q} className="laws-faq">
                  <summary className="py-4 sm:py-5 flex items-center justify-between gap-4 cursor-pointer text-[15.5px] sm:text-[16.5px] font-medium text-[#171717] hover:text-[#E45C32] transition-colors">
                    <span>{item.q}</span>
                    <ChevronDown className="laws-faq-chevron w-4 h-4 text-[#5c5c5c] shrink-0 transition-transform duration-200" />
                  </summary>
                  <p className="pb-5 text-[15.5px] text-[#5c5c5c] max-w-2xl">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── 7. VERIFIED REFERENCES ────────────────────────────────────── */}
        <section
          id="references"
          className="laws-scroll-anchor py-10 sm:py-14 border-t border-[rgba(23,23,23,0.13)] pb-16"
        >
          <p className="laws-latin-mono text-[10.5px] font-semibold uppercase text-[#5c5c5c] mb-2">
            {copy.references.eyebrow}
          </p>
          <h2
            className={`text-[#171717] mb-6 ${
              isMl
                ? 'text-xl sm:text-2xl'
                : 'laws-latin-serif text-2xl sm:text-3xl font-normal leading-tight'
            }`}
          >
            {copy.references.heading}
          </h2>
          <ul className="divide-y divide-[rgba(23,23,23,0.11)] border-t border-b border-[rgba(23,23,23,0.11)]">
            {LAWS_REFERENCES.map((ref) => (
              <li key={ref.id} className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5">
                <div>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[15px] font-semibold text-[#171717] hover:text-[#E45C32] inline-flex items-center gap-1"
                  >
                    <span>{ref.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                  <p className="text-sm text-[#5c5c5c] mt-0.5">{ref.note[lang]}</p>
                </div>
                <span className="laws-latin-mono text-[10px] uppercase text-[#5c5c5c] shrink-0">
                  {ref.publisher}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs text-[#5c5c5c]">{copy.quickAnswer.metaNote}</p>
        </section>
      </article>
    </div>
  );
}
