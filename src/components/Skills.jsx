import { motion } from 'framer-motion';
import { BookMarked, CheckCircle2, Cpu, FileCode2, GitBranch, Terminal, Wrench } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { SKILLS } from '../data/portfolioData';

const MATH_SYMBOL_GLYPHS = ['dy/dx', '[A]', 'ℝ', 'ℒ', '∫', 'ℂ'];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-20 sm:py-28 bg-surface border-y border-hairline relative overflow-hidden"
    >
      <div
        className="hidden lg:block absolute left-0 bottom-10 w-64 h-64 bg-math-dots opacity-40 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          sectionNum="03"
          eyebrow="Domain Knowledge"
          title="Skills &amp; Competencies"
          subtitle="Mathematical coursework, theoretical research methods, technical tools, and professional competencies."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          {/* Mathematical & Analytical Skills */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="academic-plate lg:col-span-7 bg-pure border border-hairline rounded-3xl p-6 sm:p-8 shadow-card flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-surface border border-hairline flex items-center justify-center text-royal shadow-sm">
                    <BookMarked className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-navy">
                      Mathematical &amp; Analytical Skills
                    </h3>
                    <p className="text-xs text-navy/60">Postgraduate &amp; Undergraduate Coursework</p>
                  </div>
                </div>
                <span className="hidden sm:inline-block font-serif italic text-xs text-navy/45">
                  Core Curriculum
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {SKILLS.mathematics.map((subject, idx) => {
                  const glyph = MATH_SYMBOL_GLYPHS[idx % MATH_SYMBOL_GLYPHS.length];
                  return (
                    <div
                      key={subject.name}
                      className="group bg-surface/65 border border-hairline rounded-2xl p-4 hover:bg-pure hover:border-royal/35 hover:shadow-soft transition-all duration-200"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-surface border border-hairline flex items-center justify-center font-serif italic font-semibold text-sm text-royal shrink-0 group-hover:bg-royal group-hover:text-pure group-hover:border-royal transition-colors">
                          {glyph}
                        </div>
                        <div>
                          <h4 className="font-display font-bold text-sm sm:text-base text-navy">
                            {subject.name}
                          </h4>
                          <p className="mt-1 text-xs text-navy/65 leading-relaxed">
                            {subject.focus}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Professional Competencies Strip */}
            <div className="mt-6 pt-5 border-t border-hairline">
              <p className="text-xs font-semibold uppercase tracking-wider text-navy/55 mb-3">
                Professional Competencies
              </p>
              <div className="flex flex-wrap gap-2">
                {SKILLS.competencies.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-hairline text-xs font-medium text-navy"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-royal" aria-hidden="true" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Research Skills + Tools & Software */}
          <div className="lg:col-span-5 space-y-7">
            {/* Research Skills */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="bg-pure border border-hairline rounded-3xl p-6 sm:p-7 shadow-card"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-surface border border-hairline flex items-center justify-center text-royal">
                  <GitBranch className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-navy">
                    Research Skills
                  </h3>
                  <p className="text-xs text-navy/60">M.Sc. Dissertation Methods</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {SKILLS.research.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-surface border border-hairline text-xs sm:text-sm font-medium text-navy hover:border-royal/35 transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-royal" aria-hidden="true" />
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Tools and Software */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="bg-pure border border-hairline rounded-3xl p-6 sm:p-7 shadow-card"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-surface border border-hairline flex items-center justify-center text-royal">
                  <Wrench className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-navy">
                    Tools &amp; Software
                  </h3>
                  <p className="text-xs text-navy/60">Documentation &amp; Computation</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SKILLS.tools.map((tool, index) => {
                  const ToolIcon = index === 0 ? FileCode2 : index === 1 ? Terminal : Cpu;
                  return (
                    <div
                      key={tool.name}
                      className="rounded-xl bg-surface/75 border border-hairline p-3.5 hover:bg-surface transition-colors"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <ToolIcon className="w-4 h-4 text-royal shrink-0" aria-hidden="true" />
                        <span className="font-display font-bold text-sm text-navy">
                          {tool.name}
                        </span>
                      </div>
                      <p className="text-xs text-navy/65 leading-relaxed">{tool.detail}</p>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
