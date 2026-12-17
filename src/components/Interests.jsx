import { motion } from 'framer-motion';
import { Atom, Compass, FunctionSquare, Layers, Waves } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { INTERESTS } from '../data/portfolioData';

const INTEREST_ICONS = [Waves, FunctionSquare, Atom, Layers, Compass];

const MINI_MATH_PLOTS = [
  // Layered wave curve
  <path key="0" d="M2 14 Q14 4, 26 14 T50 14 T74 14" stroke="currentColor" strokeWidth="1.7" fill="none" />,
  // Differential / tangent curve
  <g key="1">
    <path d="M4 20 Q28 4, 70 10" stroke="currentColor" strokeWidth="1.7" fill="none" />
    <line x1="18" y1="16" x2="46" y2="4" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="2 2" />
  </g>,
  // Damped wave oscillation
  <path key="2" d="M2 12 Q8 2, 14 12 T26 12 Q32 7, 38 12 T50 12 T62 12 T74 12" stroke="currentColor" strokeWidth="1.7" fill="none" />,
  // Stratified grid
  <g key="3">
    <line x1="4" y1="6" x2="72" y2="6" stroke="currentColor" strokeWidth="1.3" />
    <line x1="4" y1="12" x2="72" y2="12" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.3" strokeDasharray="4 3" />
    <line x1="4" y1="18" x2="72" y2="18" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.3" />
  </g>,
  // Geometric arc
  <g key="4">
    <circle cx="38" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" fill="none" />
    <line x1="14" y1="12" x2="62" y2="12" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.1" />
  </g>,
];

export default function Interests() {
  return (
    <section id="interests" className="py-20 sm:py-28 bg-pure relative overflow-hidden">
      <div
        className="absolute right-0 top-12 w-72 h-72 bg-math-dots opacity-50 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          sectionNum="06"
          eyebrow="Academic Exploration"
          title="Research Interests"
          subtitle="Areas of active academic curiosity and future theoretical inquiry."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INTERESTS.map((interest, idx) => {
            const Icon = INTEREST_ICONS[idx % INTEREST_ICONS.length];
            const plot = MINI_MATH_PLOTS[idx % MINI_MATH_PLOTS.length];
            return (
              <motion.article
                key={interest.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="group bg-pure border border-hairline rounded-2xl p-6 sm:p-7 shadow-card hover:shadow-soft hover:border-royal/35 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-surface border border-hairline flex items-center justify-center text-royal group-hover:bg-royal group-hover:text-pure transition-colors">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-surface text-royal border border-hairline">
                      {interest.tag}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg sm:text-xl text-navy leading-snug">
                    {interest.title}
                  </h3>

                  <p className="mt-3 text-sm text-navy/75 leading-relaxed">
                    {interest.description}
                  </p>
                </div>

                {/* Mathematical mini-plot footer */}
                <div className="mt-6 pt-4 border-t border-hairline/70 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-navy/45">Applied &amp; Theoretical</span>
                  <svg
                    viewBox="0 0 76 24"
                    className="w-16 h-5 text-royal/55 group-hover:text-royal transition-colors"
                    aria-hidden="true"
                  >
                    {plot}
                  </svg>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
