import { ArrowRight } from 'lucide-react';

const footerLinks = [
  { label: 'Works', href: '/works' },
  { label: 'For Agencies', href: '/agencies' },
  { label: '11 Laws Guide', href: '/laws' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Editor', href: '/editor' },
  { label: 'Contact', href: '/contact' },
];

export default function Footer({ setIsModalOpen, hideCTA }) {
  if (hideCTA) {
    return (
      <section className="relative py-12 md:py-16 px-6 md:px-12 lg:px-24 bg-paper text-ink border-t border-line w-full">
        <footer className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <img src="/logo.svg" alt="Jellycut Studios" width="120" height="20" className="h-5 w-auto object-contain" />
          <div className="flex flex-wrap items-center justify-center gap-5 text-muted text-xs font-mono">
            {footerLinks.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-jelly-deep transition-colors">
                {link.label}
              </a>
            ))}
          </div>
          <div className="text-muted/65 text-[11px] font-mono">
            &copy; {new Date().getFullYear()} Jellycut Studios. Kerala,&nbsp;India.
          </div>
        </footer>
      </section>
    );
  }

  return (
    <section className="relative pt-20 md:pt-28 pb-10 px-6 md:px-12 lg:px-24 bg-ink text-white w-full border-t border-white/10">
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white font-normal leading-[1.1] mb-7 tracking-tight max-w-2xl">
          Have a project in mind?
        </h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-ink hover:bg-white/95 text-sm md:text-base font-semibold px-8 py-4 rounded-full transition-all shadow-lg active:scale-[0.98] cursor-pointer"
        >
          <span>Start a Project</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
        <p className="mt-6 text-white/45 text-xs font-mono">
          Working with brands across India, US, UK, UAE, Australia &amp; Canada.
        </p>
      </div>

      <footer className="max-w-7xl mx-auto mt-16 md:mt-20 border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <img src="/logo.svg" alt="Jellycut Studios" width="120" height="20" className="h-5 w-auto object-contain brightness-0 invert" />
        <div className="flex flex-wrap items-center justify-center gap-5 text-white/70 text-xs font-mono">
          {footerLinks.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-jelly transition-colors">
              {link.label}
            </a>
          ))}
        </div>
        <div className="text-white/40 text-[11px] font-mono">
          &copy; {new Date().getFullYear()} Jellycut Studios. Kerala,&nbsp;India.
        </div>
      </footer>
    </section>
  );
}
