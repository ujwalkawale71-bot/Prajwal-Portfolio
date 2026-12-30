import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, BadgeCheck, BookOpen, Building2 } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { ACHIEVEMENTS } from '../data/portfolioData';

const CARD_BASE_CLASSES =
  'academic-plate group relative bg-pure border rounded-3xl p-7 sm:p-8 transition-all duration-200 overflow-hidden cursor-pointer focus:outline-none hover:shadow-soft hover:border-royal/35 active:shadow-soft active:border-royal/35 focus-visible:shadow-soft focus-visible:border-royal/35';

const ICON_BASE_CLASSES =
  'w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 transition-colors group-hover:bg-royal group-hover:text-pure group-hover:border-royal group-active:bg-royal group-active:text-pure group-active:border-royal group-focus-visible:bg-royal group-focus-visible:text-pure group-focus-visible:border-royal';

function ParabolaWatermark() {
  return (
    <svg
      viewBox="0 0 120 80"
      className="absolute right-4 bottom-2 w-28 h-20 text-royal/[0.08] pointer-events-none"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M10 70 Q 60 5, 110 70" />
      <line x1="5" y1="70" x2="115" y2="70" strokeDasharray="3 3" />
      <line x1="60" y1="10" x2="60" y2="75" strokeDasharray="3 3" />
    </svg>
  );
}

export default function Achievements() {
  const [featuredQual, ...otherQuals] = ACHIEVEMENTS;
  const [activeCard, setActiveCard] = useState(null);
  const gridRef = useRef(null);

  useEffect(() => {
    if (!activeCard) return undefined;
    const handleOutside = (event) => {
      if (gridRef.current && !gridRef.current.contains(event.target)) {
        setActiveCard(null);
      }
    };
    document.addEventListener('pointerdown', handleOutside);
    return () => document.removeEventListener('pointerdown', handleOutside);
  }, [activeCard]);

  const toggleCard = (title) => {
    setActiveCard((prev) => (prev === title ? null : title));
  };

  const handleCardKeyDown = (e, title) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleCard(title);
    }
  };

  const getCardClasses = (title) =>
    `${CARD_BASE_CLASSES} ${
      activeCard === title ? 'border-royal/35 shadow-soft' : 'border-hairline shadow-card'
    }`;

  const getIconClasses = (title) =>
    `${ICON_BASE_CLASSES} ${
      activeCard === title
        ? 'bg-royal text-pure border-royal'
        : 'bg-surface border-hairline text-royal'
    }`;

  return (
    <section id="qualifications" className="py-20 sm:py-24 bg-surface border-y border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          sectionNum="03"
          eyebrow="Competitive Examinations"
          title="Qualifications"
          subtitle="Qualified state and national competitive examinations in Mathematical Sciences and Mathematics."
        />

        <div ref={gridRef} className="max-w-5xl space-y-6">
          {/* Featured Primary Qualification: MH-SET 2026 */}
          {featuredQual && (
            <motion.article
              key={featuredQual.title}
              tabIndex={0}
              onClick={() => toggleCard(featuredQual.title)}
              onKeyDown={(e) => handleCardKeyDown(e, featuredQual.title)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
              className={getCardClasses(featuredQual.title)}
            >
              <ParabolaWatermark />

              <div className="relative flex flex-wrap items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-4">
                  <div className={getIconClasses(featuredQual.title)}>
                    <Award className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-extrabold text-navy">
                      {featuredQual.title}
                    </h3>
                    {featuredQual.fullName && (
                      <p className="text-sm font-medium text-navy/75 mt-0.5">
                        {featuredQual.fullName}
                      </p>
                    )}
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-royal/10 text-royal text-xs font-bold uppercase tracking-wider">
                  <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  {featuredQual.status}
                </span>
              </div>

              <div className="relative flex flex-wrap items-center gap-x-6 gap-y-2 pt-4 mt-4 border-t border-hairline text-xs sm:text-sm text-navy/80">
                {featuredQual.subject && (
                  <span className="inline-flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-royal shrink-0" aria-hidden="true" />
                    <span>
                      <strong className="font-semibold text-navy">Subject:</strong>{' '}
                      {featuredQual.subject}
                    </span>
                  </span>
                )}
                {featuredQual.conductedBy && (
                  <span className="inline-flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-royal shrink-0" aria-hidden="true" />
                    <span>
                      <strong className="font-semibold text-navy">Conducted by:</strong>{' '}
                      {featuredQual.conductedBy}
                    </span>
                  </span>
                )}
              </div>
            </motion.article>
          )}

          {/* Secondary Qualifications: IIT-JAM 2024 & CUET-PG 2024 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherQuals.map((item, idx) => (
              <motion.article
                key={item.title}
                tabIndex={0}
                onClick={() => toggleCard(item.title)}
                onKeyDown={(e) => handleCardKeyDown(e, item.title)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: (idx + 1) * 0.08 }}
                className={getCardClasses(item.title)}
              >
                <ParabolaWatermark />

                <div className="relative flex items-start justify-between gap-4 mb-4">
                  <div className={getIconClasses(item.title)}>
                    <Award className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-royal/10 text-royal text-xs font-bold uppercase tracking-wider">
                    <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    {item.status}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-extrabold text-navy">{item.title}</h3>
                <p className="relative mt-3 text-sm sm:text-base text-navy/75 leading-relaxed">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
