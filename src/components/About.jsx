import { motion } from 'framer-motion';
import { CheckCircle2, Compass, GraduationCap, Lightbulb } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { MatrixBackdrop } from './MathDecorations';
import { ABOUT } from '../data/portfolioData';

export default function About() {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-surface border-y border-hairline relative overflow-hidden"
    >
      <MatrixBackdrop />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          sectionNum="01"
          eyebrow="Academic Profile"
          title="About Me"
          subtitle="Combining formal training in mathematics with structured theoretical research."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Academic Monograph Biography */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="academic-plate lg:col-span-7 bg-pure border border-hairline rounded-3xl p-7 sm:p-9 shadow-card"
          >
            <div className="flex items-center justify-between gap-3 mb-6 pb-4 border-b border-hairline/80">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-surface border border-hairline flex items-center justify-center text-royal">
                  <GraduationCap className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-navy">
                    Academic &amp; Research Biography
                  </h3>
                  <p className="text-xs text-navy/60">NIT Silchar · M.Sc. Mathematics</p>
                </div>
              </div>
              <span className="hidden sm:inline-block font-serif italic text-xs text-navy/45">
                f : Theory → Application
              </span>
            </div>

            <div className="space-y-4 text-navy/80 text-base leading-relaxed">
              {ABOUT.bioParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-7 pt-6 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ABOUT.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-navy/85 bg-surface/70 rounded-xl px-3.5 py-2.5 border border-hairline/80"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-royal shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: What Drives Me + Light-Theme Research Methodology Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* LaTeX Remark-style "What Drives Me" card */}
            <div className="bg-pure border border-hairline border-l-4 border-l-royal rounded-3xl p-7 sm:p-8 shadow-card relative overflow-hidden">
              <div
                className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-bl from-skyaccent/15 to-transparent rounded-bl-full pointer-events-none"
                aria-hidden="true"
              />
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-royal/10 flex items-center justify-center text-royal">
                  <Lightbulb className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-royal">
                    Research Motivation
                  </span>
                  <h3 className="font-display font-bold text-xl text-navy">What Drives Me</h3>
                </div>
              </div>

              <p className="text-navy/75 text-base leading-relaxed">{ABOUT.whatDrivesMe}</p>

              <div className="mt-6 pt-5 border-t border-hairline flex items-center gap-3 text-sm text-navy/70">
                <Compass className="w-4 h-4 text-royal shrink-0" aria-hidden="true" />
                <span>
                  Focused on{' '}
                  <strong className="font-semibold text-navy">
                    Wave Propagation, Boundary Value Problems &amp; Mathematical Modelling
                  </strong>
                </span>
              </div>
            </div>

            {/* Light-Theme Scientific Methodology Card */}
            <div className="bg-gradient-to-br from-pure via-surface to-[#EAF1FF] border border-royal/25 rounded-3xl p-7 shadow-soft relative overflow-hidden">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs uppercase tracking-widest text-royal font-semibold">
                  Core Methodology
                </p>
                <span className="font-serif italic text-xs text-navy/50">BVP Framework</span>
              </div>

              <p className="font-display font-bold text-lg text-navy leading-snug">
                Physical Intuition → Governing Equations → Boundary Conditions → Analytical Insight
              </p>

              {/* Subtle mathematical flow visual */}
              <svg
                viewBox="0 0 360 36"
                className="w-full h-8 my-3"
                aria-hidden="true"
              >
                <line x1="8" y1="18" x2="352" y2="18" stroke="#4169E1" strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="4 4" />
                {[24, 128, 232, 336].map((cx, i) => (
                  <g key={cx}>
                    <circle cx={cx} cy="18" r="7" fill="#FFFFFF" stroke="#4169E1" strokeWidth="1.8" />
                    <text
                      x={cx}
                      y="21.5"
                      textAnchor="middle"
                      fill="#14213D"
                      fontSize="8.5"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="600"
                    >
                      {i + 1}
                    </text>
                  </g>
                ))}
              </svg>

              <p className="text-sm text-navy/75 leading-relaxed">
                Every problem is approached systematically—from modeling assumptions and equation
                formulation to LaTeX-documented theoretical investigation.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
