import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Calendar, ChevronDown, Loader2, MessageSquare } from 'lucide-react';
import { submitInquiry, inquiryWhatsAppLink } from '../lib/inquiry';
import { studio } from '../data/studio';
import { track } from '../lib/analytics';

const ease = [0.16, 1, 0.3, 1];

const SERVICES = [
  { id: 'ai-video-ad', title: 'AI Video Ad', detail: 'Commercials & paid social spots' },
  { id: 'brand-identity', title: 'Brand Identity', detail: 'Logos, packaging & systems' },
  { id: 'website', title: 'Website / App', detail: 'Marketing sites & custom web apps' },
  { id: 'not-sure', title: 'Not sure yet', detail: 'Help me scope the right deliverable' },
];

const directLinks = [
  { label: 'Email', value: studio.contact.email, href: `mailto:${studio.contact.email}` },
  { label: 'WhatsApp', value: '+91 9400 025062', href: `https://wa.me/${studio.contact.whatsapp}` },
  { label: 'Phone', value: studio.contact.phone, href: 'tel:+919400018008' },
  { label: 'Location', value: studio.contact.location, href: 'https://maps.app.goo.gl/FW4w87cYtvGjYMHN6' },
  { label: 'Hours', value: '9 AM – 6 PM IST (Async-first)', href: null },
];

const faqs = [
  {
    question: 'How do you work across time zones?',
    answer: 'Async-first via email, WhatsApp, and preview links — no meetings required. Book a 15-minute call only if you want one.',
  },
  {
    question: 'What is your deposit policy?',
    answer: 'We split projects 50/50. If the first draft misses your brief after revisions, we refund your deposit.',
  },
  {
    question: 'Do you charge monthly retainers?',
    answer: 'No. Every project is custom-quoted as a flat rate.',
  },
];

export default function Contact() {
  const [activeFaq, setActiveFaq] = useState(null);
  const [step, setStep] = useState(1);
  const [service, setService] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState('');

  const reset = () => {
    setStep(1);
    setService('');
    setName('');
    setEmail('');
    setPhone('');
    setError('');
  };

  const handleServicePick = (id) => {
    setService(id);
    setError('');
    track('inquiry_service_selected', { service: id, source: 'contact_page' });
    setStep(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || isSending) return;
    setIsSending(true);
    setError('');

    const svc = SERVICES.find((s) => s.id === service);

    try {
      await submitInquiry({
        name,
        email,
        phone,
        service: svc?.title || service,
        source: 'contact_page',
      });
      track('inquiry_submitted', { service: svc?.title || service, source: 'contact_page' });
      setStep(3);
    } catch (err) {
      setError(err?.message || 'Could not send your brief right now.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="w-full bg-paper text-ink pt-28 md:pt-36 pb-20 md:pb-24 px-6 md:px-12 lg:px-24 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="max-w-3xl mb-12 md:mb-16">
          <span className="text-jelly-deep text-xs font-semibold tracking-widest uppercase mb-3 block font-mono">
            Contact
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-ink leading-[1.05] font-normal tracking-tight">
            Start a project.
          </h1>
          <p className="mt-5 text-muted text-base md:text-lg font-normal leading-relaxed max-w-2xl">
            Tell us what you need and we&apos;ll reply within 24 hours with scope and next steps.
          </p>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start border-t border-ink/15 pt-12">
          {/* Left: Direct links + short FAQ */}
          <div className="lg:col-span-5 space-y-12">
            <div>
              <h2 className="text-xs font-mono uppercase tracking-widest text-muted font-semibold mb-4">
                Direct
              </h2>
              <dl className="divide-y divide-ink/15 border-t border-b border-ink/15">
                {directLinks.map(({ label, value, href }) => (
                  <div key={label} className="py-3.5 flex items-baseline justify-between gap-4">
                    <dt className="text-xs font-mono uppercase tracking-wider text-muted shrink-0">
                      {label}
                    </dt>
                    <dd className="text-sm font-medium text-ink text-right">
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith('http') ? '_blank' : undefined}
                          rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="inline-flex items-center gap-1 hover:text-jelly-deep transition-colors"
                        >
                          <span>{value}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                        </a>
                      ) : (
                        value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h2 className="text-xs font-mono uppercase tracking-widest text-muted font-semibold mb-4">
                Questions
              </h2>
              <div className="divide-y divide-ink/15 border-t border-b border-ink/15">
                {faqs.map((faq, i) => {
                  const isOpen = activeFaq === i;
                  return (
                    <div key={faq.question}>
                      <button
                        onClick={() => setActiveFaq(isOpen ? null : i)}
                        className="w-full text-left py-4 flex justify-between items-center gap-4 cursor-pointer group"
                        aria-expanded={isOpen}
                      >
                        <span className="text-sm font-medium text-ink group-hover:text-jelly-deep transition-colors">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-muted shrink-0 transition-transform duration-200 ${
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
                            <p className="pb-4 text-sm text-muted leading-relaxed">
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
          </div>

          {/* Right: Clean brief form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-line rounded-2xl p-6 sm:p-10 min-h-[420px] flex flex-col">
              {/* Step header */}
              <div className="flex items-center justify-between mb-6 min-h-[24px]">
                {step === 2 ? (
                  <button
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-muted hover:text-ink transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Back
                  </button>
                ) : (
                  <span className="text-xs font-mono uppercase tracking-widest text-muted">
                    {step === 1 ? 'Step 01 / 02' : 'Sent'}
                  </span>
                )}
                {step === 2 && (
                  <span className="text-xs font-mono uppercase tracking-widest text-muted">
                    Step 02 / 02
                  </span>
                )}
              </div>

              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="s1"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ ease, duration: 0.22 }}
                    className="flex flex-col flex-1"
                  >
                    <h2 className="font-serif text-3xl text-ink font-normal leading-tight mb-1">
                      What are you looking to build?
                    </h2>
                    <p className="text-sm text-muted mb-6">Pick one to continue.</p>

                    <div className="border-t border-ink/15">
                      {SERVICES.map((svc, idx) => (
                        <button
                          key={svc.id}
                          onClick={() => handleServicePick(svc.id)}
                          className="group w-full text-left border-b border-ink/15 py-5 flex items-center justify-between gap-4 hover:bg-cream/60 px-2 -mx-2 rounded-lg transition-colors cursor-pointer"
                        >
                          <div className="flex items-baseline gap-4">
                            <span className="font-mono text-xs text-muted tabular-nums">0{idx + 1}</span>
                            <div>
                              <div className="text-base font-semibold text-ink group-hover:text-jelly-deep transition-colors">
                                {svc.title}
                              </div>
                              <div className="text-xs text-muted mt-0.5">{svc.detail}</div>
                            </div>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-ink/40 group-hover:text-jelly-deep shrink-0 transition-colors" />
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="s2"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ ease, duration: 0.22 }}
                    className="flex flex-col flex-1"
                  >
                    <p className="text-xs font-mono uppercase tracking-wider text-jelly-deep mb-2">
                      {SERVICES.find((s) => s.id === service)?.title}
                    </p>
                    <h2 className="font-serif text-3xl text-ink font-normal leading-tight mb-6">
                      Where should we reply?
                    </h2>

                    <form onSubmit={handleSubmit} className="flex flex-col flex-1 gap-4">
                      <div>
                        <label className="block text-xs font-mono uppercase tracking-wider text-muted mb-1.5">
                          Name
                        </label>
                        <input
                          type="text"
                          required
                          autoFocus
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="w-full bg-paper border border-line rounded-xl px-4 py-3.5 text-sm text-ink placeholder:text-muted/50 focus:outline-none focus:border-jelly-deep transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono uppercase tracking-wider text-muted mb-1.5">
                          Email
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="w-full bg-paper border border-line rounded-xl px-4 py-3.5 text-sm text-ink placeholder:text-muted/50 focus:outline-none focus:border-jelly-deep transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono uppercase tracking-wider text-muted mb-1.5">
                          WhatsApp or phone <span className="normal-case tracking-normal">(optional)</span>
                        </label>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+971 50 000 0000"
                          className="w-full bg-paper border border-line rounded-xl px-4 py-3.5 text-sm text-ink placeholder:text-muted/50 focus:outline-none focus:border-jelly-deep transition-colors"
                        />
                      </div>

                      <div className="mt-auto pt-4">
                        {error && (
                          <p className="text-xs text-red-600 mb-3">
                            {error}{' '}
                            <a href={`mailto:${studio.contact.email}?subject=Project%20inquiry`} className="underline">
                              Email us directly
                            </a>
                          </p>
                        )}
                        <button
                          type="submit"
                          disabled={isSending}
                          className="w-full bg-ink text-white font-semibold text-sm py-4 rounded-full hover:bg-ink/90 disabled:opacity-60 transition-all cursor-pointer flex items-center justify-center gap-2"
                        >
                          {isSending ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              Sending…
                            </>
                          ) : (
                            'Send brief'
                          )}
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="s3"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ease, duration: 0.3 }}
                    className="flex flex-col items-start justify-center flex-1 py-8"
                  >
                    <h2 className="font-serif text-4xl text-ink font-normal mb-3">Brief received.</h2>
                    <p className="text-muted text-sm md:text-base max-w-md leading-relaxed">
                      Thanks, <strong className="text-ink">{name}</strong>. We&apos;ll reply to{' '}
                      <strong className="text-ink">{email}</strong> within 24 hours.
                    </p>

                    <div className="mt-8 flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                      <a
                        href={inquiryWhatsAppLink({ name, email, service: SERVICES.find((s) => s.id === service)?.title || service })}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => track('whatsapp_click', { source: 'contact_page' })}
                        className="inline-flex items-center justify-center gap-2 bg-ink text-white text-sm font-semibold px-6 py-3.5 rounded-full hover:bg-ink/90 transition-all"
                      >
                        <MessageSquare className="w-4 h-4 text-jelly" />
                        WhatsApp us
                      </a>
                      <a
                        href={studio.bookingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => track('inquiry_booking_click', { source: 'contact_page' })}
                        className="inline-flex items-center justify-center gap-2 bg-cream border border-line text-ink text-sm font-medium px-6 py-3.5 rounded-full hover:border-jelly-deep/40 transition-all"
                      >
                        <Calendar className="w-4 h-4" />
                        Book 15-min call
                      </a>
                    </div>

                    <button
                      onClick={reset}
                      className="mt-8 text-xs font-mono uppercase tracking-wider text-muted hover:text-ink underline underline-offset-4 cursor-pointer"
                    >
                      Send another brief
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
