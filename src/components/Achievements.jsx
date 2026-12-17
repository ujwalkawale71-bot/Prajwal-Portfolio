import { motion } from 'framer-motion';
import { Award, BadgeCheck } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { ACHIEVEMENTS } from '../data/portfolioData';

export default function Achievements() {
  return (
    <section id="achievement" className="py-20 sm:py-24 bg-surface border-y border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          sectionNum="05"
          eyebrow="National Qualifications"
          title="Academic Qualifications &amp; Achievements"
          subtitle="Qualified competitive national-level postgraduate mathematics entrance examinations."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="academic-plate group relative bg-pure border border-hairline rounded-3xl p-7 sm:p-8 shadow-card hover:shadow-soft hover:border-royal/35 transition-all duration-200 overflow-hidden"
            >
              {/* Subtle geometric parabola curve watermark */}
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

              <div className="relative flex items-start justify-between gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-surface border border-hairline flex items-center justify-center text-royal group-hover:bg-royal group-hover:text-pure transition-colors">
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
    </section>
  );
}
