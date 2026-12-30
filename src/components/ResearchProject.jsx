import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Building2,
  Calendar,
  FileText,
  FlaskConical,
  Info,
  Layers,
  Sigma,
  Sparkles,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import StratifiedWaveDiagram from './StratifiedWaveDiagram';
import { RESEARCH_PROJECT } from '../data/portfolioData';

const SUBSECTION_ICONS = {
  A: BookOpen,
  B: FlaskConical,
  C: Layers,
  D: Sigma,
  E: Sparkles,
  F: Sparkles,
  G: FileText,
};

export default function ResearchProject({ onNavigate }) {
  const [activeCode, setActiveCode] = useState('A');

  return (
    <section id="research" className="py-20 sm:py-28 bg-surface border-y border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          sectionNum="05"
          eyebrow="Featured Research Case Study"
          title="M.Sc. Research Project"
          subtitle="A theoretical investigation conducted at the National Institute of Technology Silchar exploring surface-wave mechanics in complex layered media."
        />

        {/* Hero Case Study Header Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="bg-pure border border-hairline rounded-3xl p-7 sm:p-10 shadow-soft mb-10"
        >
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-royal text-pure text-xs font-semibold tracking-wide">
              {RESEARCH_PROJECT.type}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface border border-hairline text-xs font-semibold text-navy/80">
              <Building2 className="w-3.5 h-3.5 text-royal" aria-hidden="true" />
              {RESEARCH_PROJECT.institution}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface border border-hairline text-xs font-mono font-semibold text-navy/80">
              <Calendar className="w-3.5 h-3.5 text-royal" aria-hidden="true" />
              {RESEARCH_PROJECT.duration}
            </span>
          </div>

          <h3 className="font-display text-2xl sm:text-3xl lg:text-[2rem] font-extrabold text-navy leading-snug max-w-4xl">
            {RESEARCH_PROJECT.title}
          </h3>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href="/research/project"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('/research/project');
                }
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-royal text-pure text-sm sm:text-base font-semibold shadow-glow hover:bg-navy transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2"
            >
              <span>Inside My Research ↗</span>
            </a>
            <span className="text-xs sm:text-sm text-navy/65">
              Mathematical problems, analytical solutions, equations, diagrams &amp; findings
            </span>
          </div>

          <div className="mt-8">
            <StratifiedWaveDiagram />
          </div>
        </motion.div>

        {/* Subsections A - G Interactive Case Study Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Quick Index Navigation on Desktop */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 bg-pure border border-hairline rounded-2xl p-4 shadow-card">
            <div className="flex items-center justify-between px-3 py-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-navy/55">
                Case Study Sections
              </p>
              <span className="font-mono text-[11px] text-royal">A–G</span>
            </div>
            <div className="space-y-1 mt-1">
              {RESEARCH_PROJECT.subsections.map((sub) => {
                const isSelected = activeCode === sub.code;
                return (
                  <button
                    key={sub.code}
                    type="button"
                    onClick={() => {
                      setActiveCode(sub.code);
                      const el = document.getElementById(`research-sub-${sub.code}`);
                      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-royal ${
                      isSelected
                        ? 'bg-surface text-royal font-semibold border border-royal/25'
                        : 'text-navy/75 hover:bg-surface/70 hover:text-navy border border-transparent'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-lg text-xs font-mono font-bold flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-royal text-pure'
                          : 'bg-surface text-navy/70 border border-hairline'
                      }`}
                    >
                      {sub.code}
                    </span>
                    <span className="truncate">{sub.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detailed Subsections A - G */}
          <div className="lg:col-span-8 space-y-5">
            {RESEARCH_PROJECT.subsections.map((sub, idx) => {
              const Icon = SUBSECTION_ICONS[sub.code] || BookOpen;
              const isHighlighted = activeCode === sub.code;

              return (
                <motion.article
                  key={sub.code}
                  id={`research-sub-${sub.code}`}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.03 }}
                  onMouseEnter={() => setActiveCode(sub.code)}
                  className={`bg-pure rounded-2xl border p-6 sm:p-7 transition-all duration-200 ${
                    isHighlighted
                      ? 'border-royal/40 shadow-soft'
                      : 'border-hairline shadow-card hover:border-royal/25'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-surface border border-hairline flex items-center justify-center text-royal shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-mono font-bold text-royal">
                          SECTION {sub.code}
                        </span>
                      </div>
                      <h4 className="font-display text-lg sm:text-xl font-bold text-navy">
                        {sub.title}
                      </h4>

                      {sub.content && (
                        <p className="mt-3 text-navy/80 text-sm sm:text-base leading-relaxed">
                          {sub.content}
                        </p>
                      )}

                      {sub.bullets && (
                        <ul className="mt-3 space-y-2.5">
                          {sub.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2.5 text-sm sm:text-base text-navy/80"
                            >
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-royal mt-2 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {sub.tags && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {sub.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-3 py-1.5 rounded-xl bg-surface border border-hairline text-xs sm:text-sm font-medium text-navy"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      {sub.note && (
                        <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-surface/80 border border-skyaccent/35 px-3.5 py-2.5 text-xs text-navy/70">
                          <Info
                            className="w-4 h-4 text-royal shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>
                            <strong className="font-semibold text-navy">
                              Verification Note:
                            </strong>{' '}
                            {sub.note}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
