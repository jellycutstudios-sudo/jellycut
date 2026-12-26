import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Download, FileText, Layers } from 'lucide-react';
import planMarkdown from '../data/implementationPlan.md?raw';

const ease = [0.16, 1, 0.3, 1];

/**
 * Minimal markdown renderer — enough for this document's syntax:
 * headings, paragraphs, ordered/unordered lists, rules and fenced code.
 * Inline: **bold** and `code`.
 */
function renderInline(text) {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={i}
          className="font-mono text-[0.82em] bg-cream border border-line/70 rounded px-1.5 py-0.5 text-jelly-deep whitespace-nowrap"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

function parseBlocks(markdown) {
  const lines = markdown.split('\n');
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) { i++; continue; }

    // Fenced code
    if (trimmed.startsWith('```')) {
      const code = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        code.push(lines[i]);
        i++;
      }
      i++;
      blocks.push({ type: 'code', text: code.join('\n') });
      continue;
    }

    // Horizontal rule
    if (/^-{3,}$/.test(trimmed)) {
      blocks.push({ type: 'hr' });
      i++;
      continue;
    }

    // Headings
    const heading = trimmed.match(/^(#{1,3})\s+(.*)$/);
    if (heading) {
      blocks.push({ type: `h${heading[1].length}`, text: heading[2] });
      i++;
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ''));
        i++;
      }
      blocks.push({ type: 'ul', items });
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i++;
      }
      blocks.push({ type: 'ol', items });
      continue;
    }

    // Paragraph — until a blank line or the start of another block
    const paragraph = [];
    while (i < lines.length) {
      const next = lines[i].trim();
      if (!next) break;
      if (/^(-{3,}|#{1,3}\s|[-*]\s|\d+\.\s|```)/.test(next)) break;
      paragraph.push(next);
      i++;
    }
    if (paragraph.length) blocks.push({ type: 'p', text: paragraph.join(' ') });
  }

  return blocks;
}

const PLAN_BLOCKS = parseBlocks(planMarkdown);

const PLAN_PHASE_COUNT = PLAN_BLOCKS.filter(b => b.type === 'h2').length;

export default function Plan({ setRoute }) {
  const blocks = PLAN_BLOCKS;

  // Internal documentation — keep it out of search results while it is open.
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex,nofollow';
    meta.dataset.planPage = 'true';
    document.head.appendChild(meta);
    return () => {
      document.head.querySelectorAll('meta[data-plan-page="true"]').forEach(el => el.remove());
    };
  }, []);

  const downloadPlan = () => {
    const blob = new Blob([planMarkdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'jellycut-implementation-plan.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="relative min-h-screen bg-paper text-ink pt-28 md:pt-36 pb-20 md:pb-24 px-6 md:px-12 lg:px-24 font-sans">
      <div className="max-w-3xl mx-auto">

        {/* ── HEADER ── */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="border-b border-line pb-8 mb-10"
        >
          <div className="inline-flex items-center gap-2 bg-[#f0fbe8] border border-[#c8f0a0] rounded-full px-3.5 py-1 text-xs font-semibold text-[#2d7a00] mb-4 font-mono">
            <FileText className="w-3.5 h-3.5 text-jelly-deep" />
            <span>INTERNAL // IMPLEMENTATION ROADMAP</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-ink font-normal tracking-tight leading-[1.1]">
            Harden, convert and measure.
          </h1>

          <p className="mt-3 text-muted text-sm sm:text-base font-light leading-relaxed max-w-2xl">
            The build plan behind the website and business analysis — security first, then intake,
            measurement, SEO, proof labels and pricing. {PLAN_PHASE_COUNT} phases, no new dependencies.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => setRoute && setRoute('/admin/outreach')}
              className="inline-flex items-center gap-2 bg-white border border-line hover:border-jelly-deep hover:bg-cream text-ink text-xs font-semibold px-4 py-2 rounded-full transition-all cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to console
            </button>

            <button
              onClick={downloadPlan}
              className="inline-flex items-center gap-2 bg-ink hover:bg-ink/90 text-white text-xs font-semibold px-4 py-2 rounded-full transition-all shadow-sm cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Download .md
            </button>

            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-muted">
              <Layers className="w-3.5 h-3.5 text-jelly-deep" />
              S = ½ day · M = 1–2 days · L = 2–3 days
            </span>
          </div>
        </motion.div>

        {/* ── DOCUMENT ── */}
        <div className="space-y-5">
          {blocks.map((block, index) => {
            if (block.type === 'h1') {
              return (
                <h2
                  key={index}
                  className="font-serif text-2xl sm:text-3xl text-ink font-normal pt-2"
                >
                  {renderInline(block.text)}
                </h2>
              );
            }

            if (block.type === 'h2') {
              return (
                <h3
                  key={index}
                  className="font-serif text-xl sm:text-2xl text-ink font-normal pt-8 border-t border-line/70"
                >
                  {renderInline(block.text)}
                </h3>
              );
            }

            if (block.type === 'h3') {
              return (
                <h4
                  key={index}
                  className="text-[11px] font-mono font-bold uppercase tracking-widest text-muted pt-2"
                >
                  {renderInline(block.text)}
                </h4>
              );
            }

            if (block.type === 'ul') {
              return (
                <ul key={index} className="space-y-2">
                  {block.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-ink/80 font-light leading-relaxed">
                      <span className="text-jelly-deep font-bold font-mono leading-6">✓</span>
                      <span>{renderInline(item)}</span>
                    </li>
                  ))}
                </ul>
              );
            }

            if (block.type === 'ol') {
              return (
                <ol key={index} className="space-y-2.5">
                  {block.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-ink/80 font-light leading-relaxed">
                      <span className="shrink-0 w-6 h-6 rounded-full bg-cream border border-line/70 text-jelly-deep text-[11px] font-mono font-bold flex items-center justify-center mt-0.5">
                        {i + 1}
                      </span>
                      <span>{renderInline(item)}</span>
                    </li>
                  ))}
                </ol>
              );
            }

            if (block.type === 'code') {
              return (
                <pre
                  key={index}
                  className="bg-ink text-white/80 rounded-2xl px-5 py-4 overflow-x-auto text-xs font-mono leading-relaxed"
                >
                  <code>{block.text}</code>
                </pre>
              );
            }

            if (block.type === 'hr') {
              return <hr key={index} className="border-line my-6" />;
            }

            return (
              <p key={index} className="text-sm sm:text-[15px] text-ink/80 font-light leading-relaxed">
                {renderInline(block.text)}
              </p>
            );
          })}
        </div>

        <p className="mt-14 pt-6 border-t border-line text-[11px] font-mono uppercase tracking-widest text-muted">
          Jellycut Studios · Internal document · Not indexed
        </p>
      </div>
    </div>
  );
}
