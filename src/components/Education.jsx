import { motion } from 'framer-motion';
import { Award, Building2, Calendar, GraduationCap } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { EDUCATION } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="py-20 sm:py-28 bg-pure relative overflow-hidden">
      {/* Subtle coordinate background on right */}
      <div
        className="hidden lg:block absolute right-0 top-16 w-80 h-80 bg-math-dots opacity-45 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          sectionNum="02"
          eyebrow="Academic Journey"
          title="Education"
          subtitle="A progressive academic foundation in mathematics—from secondary science to postgraduate research at NIT Silchar."
        />

        <div className="relative max-w-4xl mx-auto">
          {/* Calibrated Coordinate Axis Timeline */}
          <div
            className="absolute left-5 sm:left-8 top-3 bottom-3 w-px bg-gradient-to-b from-royal via-skyaccent/70 to-hairline"
            aria-hidden="true"
          />

          <div className="space-y-7">
            {EDUCATION.map((edu, index) => (
              <motion.article
                key={edu.degree}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="relative pl-14 sm:pl-20"
              >
                {/* Axis Tick & Timeline Indicator Dot */}
                <div
                  className="hidden sm:block absolute left-8 top-9 w-7 h-px bg-royal/30"
                  aria-hidden="true"
                />
                <div
                  className={`absolute left-2 sm:left-5 top-6 w-7 h-7 rounded-full flex items-center justify-center border-2 transition-colors ${
                    edu.featured
                      ? 'bg-royal border-pure text-pure shadow-glow'
                      : 'bg-pure border-royal/45 text-royal shadow-sm'
                  }`}
                  aria-hidden="true"
                >
                  <GraduationCap className="w-3.5 h-3.5" />
                </div>

                {/* Qualification Card */}
                <div
                  className={`rounded-2xl border p-6 sm:p-7 transition-all duration-200 ${
                    edu.featured
                      ? 'academic-plate bg-gradient-to-br from-surface to-pure border-royal/30 shadow-soft'
                      : 'bg-pure border-hairline shadow-card hover:border-royal/30'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface border border-hairline text-xs font-mono font-semibold text-royal">
                          <Calendar className="w-3 h-3" aria-hidden="true" />
                          {edu.period}
                        </span>
                        {edu.featured && (
                          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-royal/10 text-xs font-semibold text-royal">
                            {edu.status}
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-bold text-navy">
                        {edu.degree}
                      </h3>

                      {edu.institution && (
                        <p className="mt-1.5 flex items-center gap-2 text-sm sm:text-base font-medium text-navy/75">
                          <Building2 className="w-4 h-4 text-royal shrink-0" aria-hidden="true" />
                          <span>{edu.institution}</span>
                        </p>
                      )}
                    </div>

                    {/* Score / CGPA Pill */}
                    <div className="rounded-xl bg-surface border border-hairline px-4 py-2.5 text-right shrink-0">
                      <span className="block text-[11px] uppercase tracking-wider font-semibold text-navy/55">
                        {edu.scoreLabel}
                      </span>
                      <span className="font-display text-lg font-extrabold text-navy">
                        {edu.scoreValue}
                      </span>
                    </div>
                  </div>

                  {edu.specialization && (
                    <div className="mt-4 pt-4 border-t border-hairline/80 flex items-center gap-2 text-sm text-navy/75">
                      <Award className="w-4 h-4 text-royal shrink-0" aria-hidden="true" />
                      <span>
                        <strong className="font-semibold text-navy">Specialization:</strong>{' '}
                        {edu.specialization}
                      </span>
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
