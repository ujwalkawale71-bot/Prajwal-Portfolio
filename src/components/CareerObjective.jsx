import { motion } from 'framer-motion';
import {
  BookOpenCheck,
  BrainCircuit,
  Compass,
  Eye,
  FileText,
  FlaskConical,
  Globe2,
  Lightbulb,
  Puzzle,
  Target,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { CAREER_OBJECTIVE, LANGUAGES, STRENGTHS } from '../data/portfolioData';

const STRENGTH_ICONS = [
  BrainCircuit,
  Compass,
  Puzzle,
  FlaskConical,
  Eye,
  Lightbulb,
  BookOpenCheck,
  FileText,
];

export default function CareerObjective() {
  return (
    <section id="objective" className="py-20 sm:py-28 bg-surface border-y border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Career Objective Banner (Academic Abstract Framing) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="academic-plate relative bg-pure border border-hairline rounded-3xl p-8 sm:p-11 shadow-soft overflow-hidden"
        >
          <div
            className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-surface to-transparent pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surface border border-hairline text-xs font-semibold tracking-wider uppercase text-royal mb-4">
              <span className="font-mono text-[11px] text-navy/55 border-r border-hairline pr-2">
                § 07
              </span>
              <Target className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Career Objective</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy mb-4">
              Aspiration &amp; Professional Direction
            </h2>
            <p className="text-base sm:text-lg text-navy/80 leading-relaxed">{CAREER_OBJECTIVE}</p>
          </div>
        </motion.div>

        {/* Professional Strengths Grid */}
        <div>
          <SectionHeader
            eyebrow="Core Attributes"
            title="Professional Strengths"
            subtitle="Analytical habits and academic discipline developed through postgraduate mathematical study and research."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {STRENGTHS.map((strength, idx) => {
              const Icon = STRENGTH_ICONS[idx % STRENGTH_ICONS.length];
              return (
                <motion.div
                  key={strength.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                  className="bg-pure border border-hairline rounded-2xl p-5 shadow-card hover:border-royal/30 transition-colors"
                >
                  <div className="flex items-center justify-between mb-3.5">
                    <div className="w-9 h-9 rounded-xl bg-surface border border-hairline flex items-center justify-center text-royal">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-[11px] text-navy/35 font-semibold">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-base text-navy">{strength.title}</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-navy/70 leading-relaxed">
                    {strength.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Languages */}
        <div>
          <div className="flex items-center gap-3 mb-7">
            <div className="w-10 h-10 rounded-xl bg-pure border border-hairline flex items-center justify-center text-royal shadow-sm">
              <Globe2 className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-navy">Languages</h2>
              <p className="text-sm text-navy/65">Communication proficiencies</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-4xl">
            {LANGUAGES.map((lang, idx) => (
              <motion.div
                key={lang.name}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="bg-pure border border-hairline rounded-2xl p-5 shadow-card flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-surface border border-hairline flex items-center justify-center font-display font-bold text-lg text-royal shrink-0">
                  {lang.script}
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-navy">{lang.name}</h3>
                  {lang.note && <p className="text-xs text-navy/65 mt-0.5">{lang.note}</p>}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
