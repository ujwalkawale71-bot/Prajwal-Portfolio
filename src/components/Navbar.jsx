import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Qualifications', href: '#qualifications' },
  { label: 'Skills', href: '#skills' },
  { label: 'Research', href: '#research' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);

      const offsets = NAV_LINKS.map((link) => {
        const id = link.href.slice(1);
        const el = document.getElementById(id);
        if (!el) return { id, top: Infinity };
        return { id, top: Math.abs(el.getBoundingClientRect().top - 120) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0] && offsets[0].top < Infinity) {
        setActiveSection(offsets[0].id);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-pure/90 backdrop-blur-md border-b border-hairline shadow-[0_4px_24px_-12px_rgba(20,33,61,0.08)]'
          : 'bg-pure/70 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[4.5rem] flex items-center justify-between"
      >
        {/* Brand Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-royal rounded-lg px-1 py-1"
        >
          <span className="w-9 h-9 rounded-xl bg-navy text-pure flex items-center justify-center shadow-sm group-hover:bg-royal transition-colors">
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M3 13c3-6 6-6 9 0s6 6 9 0" className="text-skyaccent" stroke="currentColor" />
              <path d="M3 10c3-4 6-4 9 0s6 4 9 0" opacity="0.65" />
            </svg>
          </span>
          <div className="leading-tight">
            <span className="block font-display font-bold text-sm sm:text-base text-navy tracking-tight">
              Prajwal Kawale
            </span>
            <span className="block text-[11px] font-medium text-navy/55 tracking-wide">
              M.Sc. Mathematics
            </span>
          </div>
        </a>

        {/* Desktop Links (Exact Sequence 1-7) */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-royal ${
                  isActive
                    ? 'text-royal bg-surface font-semibold'
                    : 'text-navy/75 hover:text-navy hover:bg-surface/70'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Desktop Resume CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={PROFILE.resumeFile}
            download="Prajwal_Arun_Kawale_Resume_2026.pdf"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-royal text-pure text-sm font-semibold shadow-sm hover:bg-navy transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-hairline bg-pure text-navy hover:bg-surface transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-royal"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-pure/95 backdrop-blur-md border-b border-hairline px-4 pt-2 pb-5 shadow-soft"
        >
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-surface text-royal font-semibold'
                      : 'text-navy/80 hover:bg-surface'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href={PROFILE.resumeFile}
              download="Prajwal_Arun_Kawale_Resume_2026.pdf"
              onClick={handleLinkClick}
              className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-royal text-pure text-sm font-semibold shadow-sm hover:bg-navy transition-colors"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
