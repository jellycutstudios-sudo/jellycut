import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { studio } from '../data/studio';

const ease = [0.16, 1, 0.3, 1];

const timeline = [
  {
    num: '01',
    label: 'The beginning',
    title: 'Same streets, same sky',
    text: 'Three kids from the same neighbourhood in Kerala. Same roads, same rooftops, same trust built long before anyone opened a laptop.',
  },
  {
    num: '02',
    label: 'First jobs',
    title: 'Different paths, same table',
    text: 'Life pulled us across top tech companies, creative studios, and production houses across India. We learned the craft — and realized something felt unfinished.',
  },
  {
    num: '03',
    label: 'The call',
    title: '“What if we built this for ourselves?”',
    text: 'We had the skills, the trust, and each other. We came back to Kerala and built a studio where every project carries our own name on it.',
  },
];

const team = [
  {
    name: 'Salman Abu',
    role: 'Product & Engineering',
    bio: 'Spent years building software products used by real people. Obsessed with speed, systems, and turning messy problems into clean products.',
  },
  {
    name: 'Anas',
    role: 'Film & Creative Direction',
    bio: 'Came up through leading creative teams in Kerala. Believes the best work makes you feel something before you even read the caption.',
  },
  {
    name: 'Thufail',
    role: 'Brand & Visual Identity',
    bio: 'Years shaping brand systems for ambitious businesses. Obsessed with typography, balance, and the details you barely notice — but always feel.',
  },
];

const guarantees = [
  { num: '01', title: '48–72h first drafts', detail: 'Video ads and brand concepts arrive fast. Websites and web apps ship in clear milestones.' },
  { num: '02', title: 'Flat-rate, no retainers', detail: 'Custom-quoted per project so you always keep full control over scope and budget.' },
  { num: '03', title: 'Deposit guarantee', detail: 'A 50% deposit starts production. If the first draft misses your brief after revisions, we refund it.' },
];

export default function About() {
  const [localTime, setLocalTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const timeString = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      }).format(new Date());
      setLocalTime(timeString);
    };
    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-paper text-ink font-sans">
      {/* ── 1. HERO ──────────────────────────────────────────────────────── */}
      <section className="pt-28 md:pt-36 pb-16 md:pb-24 px-6 md:px-12 lg:px-24 border-b border-line">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="max-w-3xl"
          >
            <span className="text-jelly-deep text-xs font-semibold tracking-widest uppercase mb-3 block font-mono">
              About
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-ink leading-[1.05] font-normal tracking-tight">
              Three friends. <span className="text-muted">One studio built from Kerala.</span>
            </h1>
            <p className="mt-5 text-base md:text-lg text-muted font-normal leading-relaxed max-w-2xl">
              We pair AI-assisted speed with human taste — making video ads, brand identities, websites, and web apps for brands across India, the GCC, and worldwide.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── 2. ORIGIN TIMELINE ───────────────────────────────────────────── */}
      <section className="py-16 md:py-24 px-6 md:px-12 lg:px-24 bg-white border-b border-line">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4">
            <span className="text-jelly-deep text-xs font-semibold tracking-widest uppercase mb-3 block font-mono">
              Our Story
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-ink font-normal tracking-tight leading-tight">
              How it started.
            </h2>
            <p className="mt-4 font-serif text-lg italic text-muted leading-relaxed">
              &ldquo;Different skills. Different minds. Always the same table.&rdquo;
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-ink/15">
            {timeline.map((item) => (
              <div
                key={item.num}
                className="border-b border-ink/15 py-7 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              >
                <span className="sm:col-span-3 font-mono text-xs text-muted uppercase tracking-wider">
                  {item.num} &middot; {item.label}
                </span>
                <div className="sm:col-span-9">
                  <h3 className="font-serif text-2xl md:text-3xl text-ink font-normal leading-snug mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm md:text-base text-muted leading-relaxed max-w-2xl">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. TEAM ──────────────────────────────────────────────────────── */}
      <section className="py-16 md:py-24 px-6 md:px-12 lg:px-24 bg-paper border-b border-line">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <span className="text-jelly-deep text-xs font-semibold tracking-widest uppercase mb-3 block font-mono">
              Team
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-ink font-normal tracking-tight leading-tight">
              The people behind the work.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {team.map((member) => (
              <div key={member.name} className="border-t border-ink/15 pt-6">
                <h3 className="font-serif text-3xl text-ink font-normal leading-tight">
                  {member.name}
                </h3>
                <p className="text-xs font-mono uppercase tracking-wider text-jelly-deep mt-1.5 mb-4">
                  {member.role}
                </p>
                <p className="text-sm text-muted leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. ROOTS & HOW WE STAND BEHIND WORK ──────────────────────────── */}
      <section className="py-16 md:py-24 px-6 md:px-12 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <span className="text-jelly-deep text-xs font-semibold tracking-widest uppercase mb-3 block font-mono">
                Roots
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-ink font-normal tracking-tight leading-tight">
                {studio.contact.location}
              </h2>
              {localTime && (
                <p className="mt-3 text-xs font-mono text-muted inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-jelly" />
                  <span>Local time {localTime} IST</span>
                </p>
              )}
            </div>

            <div className="lg:col-span-7 space-y-5 text-sm md:text-base text-muted leading-relaxed">
              <p>
                We didn&apos;t move to a metro to build Jellycut. Operating remote-first from Kerala keeps us lean, honest, and close to the work — serving founders across India, the GCC, the US, UK, Australia, and Canada.
              </p>
              <a
                href="https://maps.app.goo.gl/FW4w87cYtvGjYMHN6"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-ink hover:text-jelly-deep transition-colors"
              >
                <span>Open on Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-line">
            {guarantees.map((g) => (
              <div key={g.num} className="border-t border-ink/15 pt-5">
                <span className="font-mono text-xs text-jelly-deep font-semibold">{g.num}</span>
                <h3 className="text-base font-bold text-ink mt-2 mb-1.5">{g.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{g.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
