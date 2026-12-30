import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer({ onNavigate }) {
  const handleQuickLink = (e, hash) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('/', hash);
    }
  };

  return (
    <footer className="bg-surface border-t border-hairline pt-12 pb-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-math-grid opacity-45 pointer-events-none" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-hairline">
          <div>
            <p className="font-display font-extrabold text-lg text-navy">{PROFILE.name}</p>
            <p className="text-sm text-navy/65 mt-1">{PROFILE.designation}</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-navy/65">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 hover:text-royal transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-royal" aria-hidden="true" />
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.phoneHref}
                className="inline-flex items-center gap-1.5 hover:text-royal transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-royal" aria-hidden="true" />
                {PROFILE.phone}
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-royal" aria-hidden="true" />
                {PROFILE.location}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-navy/75">
            <a href="#home" onClick={(e) => handleQuickLink(e, '#home')} className="hover:text-royal transition-colors">
              Home
            </a>
            <a href="#about" onClick={(e) => handleQuickLink(e, '#about')} className="hover:text-royal transition-colors">
              About
            </a>
            <a href="#education" onClick={(e) => handleQuickLink(e, '#education')} className="hover:text-royal transition-colors">
              Education
            </a>
            <a href="#qualifications" onClick={(e) => handleQuickLink(e, '#qualifications')} className="hover:text-royal transition-colors">
              Qualifications
            </a>
            <a href="#skills" onClick={(e) => handleQuickLink(e, '#skills')} className="hover:text-royal transition-colors">
              Skills
            </a>
            <a href="#research" onClick={(e) => handleQuickLink(e, '#research')} className="hover:text-royal transition-colors">
              Research
            </a>
            <a href="#contact" onClick={(e) => handleQuickLink(e, '#contact')} className="hover:text-royal transition-colors">
              Contact
            </a>
            <a
              href="#home"
              onClick={(e) => handleQuickLink(e, '#home')}
              aria-label="Back to top"
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-pure border border-hairline text-navy hover:text-royal hover:border-royal/40 transition-colors shadow-sm"
            >
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-navy/55">
          <p>
            &copy; {new Date().getFullYear()} {PROFILE.name}. Academic &amp; Research Portfolio.
          </p>
          <p>M.Sc. Mathematics · National Institute of Technology, Silchar</p>
        </div>
      </div>
    </footer>
  );
}
