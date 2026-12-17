import { motion } from 'framer-motion';
import {
  Award,
  BookOpen,
  CheckCircle2,
  FlaskConical,
  GitBranch,
  Layers,
  Sigma,
  Sparkles,
  Target,
} from 'lucide-react';
import MathFormula from '../components/MathFormula';
import {
  MethodologyFlowchart,
  ShWaveAndMediaDiagrams,
  ThesisGeometryDiagram,
} from '../components/ThesisDiagrams';
import {
  THESIS_COMPARISON_TABLE,
  THESIS_CONCLUSION,
  THESIS_FINDINGS,
  THESIS_HEADER,
  THESIS_KEY_EQUATIONS,
  THESIS_NOMENCLATURE,
  THESIS_OBJECTIVES,
  THESIS_OVERVIEW,
  THESIS_PROBLEMS_AND_SOLUTIONS,
  THESIS_PROBLEM_STATEMENT,
} from '../data/thesisData';

const TOC_ITEMS = [
  { id: 'sec-overview', label: '1. Research Overview' },
  { id: 'sec-problem', label: '2. Problem Statement' },
  { id: 'sec-objectives', label: '3. Research Objectives' },
  { id: 'sec-approach', label: '4. Mathematical Approach' },
  { id: 'sec-solutions', label: '5. Problems & Solutions' },
  { id: 'sec-equations', label: '6. Mathematical Equations' },
  { id: 'sec-diagrams', label: '7. Diagrams & Models' },
  { id: 'sec-tables', label: '8. Parameters & Comparison' },
  { id: 'sec-findings', label: '9. Research Findings' },
  { id: 'sec-conclusion', label: '10. Conclusion' },
];

export default function ResearchDetailPage({ onNavigate }) {
  const handleBackClick = (e) => {
    e.preventDefault();
    onNavigate('/');
  };

  return (
    <div className="min-h-screen bg-pure text-navy flex flex-col">
      {/* Top Sticky Bar */}
      <header className="sticky top-0 z-50 bg-pure/92 backdrop-blur-md border-b border-hairline shadow-[0_4px_24px_-12px_rgba(20,33,61,0.08)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a
            href="/"
            onClick={handleBackClick}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-surface border border-hairline text-sm font-semibold text-navy hover:text-royal hover:border-royal/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-royal"
          >
            <span>← Back to Portfolio</span>
          </a>

          <span className="hidden sm:inline-block font-mono text-xs text-navy/60">
            {THESIS_HEADER.badge}
          </span>
        </div>
      </header>

      <main className="flex-1">
        {/* Title Hero */}
        <section className="relative bg-surface border-b border-hairline py-12 sm:py-16 overflow-hidden">
          <div className="absolute inset-0 bg-math-grid opacity-70 pointer-events-none" aria-hidden="true" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="academic-plate bg-pure border border-hairline rounded-3xl p-7 sm:p-10 shadow-soft"
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-royal text-pure text-xs font-semibold mb-4">
                <Sigma className="w-3.5 h-3.5" aria-hidden="true" />
                {THESIS_HEADER.badge}
              </span>

              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy leading-snug max-w-5xl">
                {THESIS_HEADER.title}
              </h1>

              <p className="mt-4 text-sm sm:text-base text-navy/75 leading-relaxed max-w-3xl">
                {THESIS_HEADER.subtitle}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Two-Column Showcase Content */}
        <section className="py-12 sm:py-16 bg-pure">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Sticky Section Index */}
            <aside className="lg:col-span-3 lg:sticky lg:top-24 bg-surface border border-hairline rounded-2xl p-4 shadow-card">
              <p className="px-2.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-navy/55">
                Research Index
              </p>
              <nav aria-label="Research sections" className="mt-1 space-y-1">
                {TOC_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="block px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-navy/75 hover:bg-pure hover:text-royal transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </aside>

            {/* Concise Research Sections */}
            <div className="lg:col-span-9 space-y-8">
              {/* 1. Research Overview */}
              <article
                id="sec-overview"
                className="bg-pure border border-hairline rounded-3xl p-6 sm:p-8 shadow-card"
              >
                <div className="flex items-center gap-3 mb-3.5">
                  <div className="w-9 h-9 rounded-xl bg-surface border border-hairline flex items-center justify-center text-royal">
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-navy">
                    1. Research Overview
                  </h2>
                </div>
                <p className="text-navy/80 text-sm sm:text-base leading-relaxed">
                  {THESIS_OVERVIEW}
                </p>
              </article>

              {/* 2. Problem Statement */}
              <article
                id="sec-problem"
                className="bg-pure border border-hairline rounded-3xl p-6 sm:p-8 shadow-card"
              >
                <div className="flex items-center gap-3 mb-3.5">
                  <div className="w-9 h-9 rounded-xl bg-surface border border-hairline flex items-center justify-center text-royal">
                    <Target className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-navy">
                    2. Problem Statement
                  </h2>
                </div>
                <p className="text-navy/80 text-sm sm:text-base leading-relaxed">
                  {THESIS_PROBLEM_STATEMENT}
                </p>
              </article>

              {/* 3. Research Objectives */}
              <article
                id="sec-objectives"
                className="bg-pure border border-hairline rounded-3xl p-6 sm:p-8 shadow-card"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-surface border border-hairline flex items-center justify-center text-royal">
                    <FlaskConical className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-navy">
                    3. Research Objectives
                  </h2>
                </div>
                <ol className="space-y-2.5">
                  {THESIS_OBJECTIVES.map((obj, idx) => (
                    <li
                      key={obj}
                      className="flex items-start gap-3 rounded-xl bg-surface/65 border border-hairline px-4 py-3 text-sm text-navy/85"
                    >
                      <span className="font-mono text-xs font-bold text-royal mt-0.5 shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{obj}</span>
                    </li>
                  ))}
                </ol>
              </article>

              {/* 4. Mathematical Approach (Methodology Flowchart) */}
              <article
                id="sec-approach"
                className="bg-pure border border-hairline rounded-3xl p-6 sm:p-8 shadow-card"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-surface border border-hairline flex items-center justify-center text-royal">
                    <GitBranch className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-navy">
                    4. Mathematical Approach
                  </h2>
                </div>
                <MethodologyFlowchart />
              </article>

              {/* 5. Important Problems and Their Solutions */}
              <article id="sec-solutions" className="space-y-5">
                <div className="flex items-center gap-3 px-1">
                  <div className="w-9 h-9 rounded-xl bg-surface border border-hairline flex items-center justify-center text-royal">
                    <Layers className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-navy">
                    5. Important Problems and Their Solutions
                  </h2>
                </div>

                {THESIS_PROBLEMS_AND_SOLUTIONS.map((item) => (
                  <div
                    key={item.title}
                    className="bg-pure border border-hairline rounded-3xl p-6 sm:p-7 shadow-card space-y-4"
                  >
                    <h3 className="font-display font-bold text-lg text-navy">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-navy/75 leading-relaxed">
                      <strong className="text-navy font-semibold">Problem: </strong>
                      {item.problem}
                    </p>

                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-royal font-semibold">
                        Key Formulation
                      </span>
                      <MathFormula latex={item.keyStepLatex} />
                    </div>

                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-royal font-semibold">
                        Obtained Solution
                      </span>
                      <MathFormula latex={item.solutionLatex} />
                    </div>

                    <p className="text-xs sm:text-sm text-navy/80 leading-relaxed bg-surface/65 border border-hairline rounded-xl px-4 py-3">
                      <strong className="text-navy font-semibold">Interpretation: </strong>
                      {item.meaning}
                    </p>
                  </div>
                ))}
              </article>

              {/* 6. Important Mathematical Equations */}
              <article
                id="sec-equations"
                className="bg-pure border border-hairline rounded-3xl p-6 sm:p-8 shadow-card"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-xl bg-surface border border-hairline flex items-center justify-center text-royal">
                    <Sigma className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-navy">
                    6. Important Mathematical Equations
                  </h2>
                </div>
                <div className="space-y-5">
                  {THESIS_KEY_EQUATIONS.map((eq) => (
                    <div key={eq.title}>
                      <h3 className="font-display font-semibold text-sm sm:text-base text-navy">
                        {eq.title}
                      </h3>
                      <MathFormula latex={eq.latex} />
                    </div>
                  ))}
                </div>
              </article>

              {/* 7. Diagrams and Mathematical Models */}
              <article id="sec-diagrams" className="space-y-6">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-navy px-1">
                  7. Diagrams and Mathematical Models
                </h2>
                <ThesisGeometryDiagram />
                <ShWaveAndMediaDiagrams />
              </article>

              {/* 8. Parameters & Analytical Comparison Tables */}
              <article id="sec-tables" className="space-y-6">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-navy px-1">
                  8. Thesis Parameters &amp; Analytical Comparison
                </h2>

                {/* Nomenclature Table */}
                <div className="bg-pure border border-hairline rounded-3xl p-6 sm:p-7 shadow-card">
                  <h3 className="font-display font-bold text-base sm:text-lg text-navy mb-3.5">
                    Nomenclature Table
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-hairline bg-surface/75">
                          <th className="py-2.5 px-3 font-semibold text-navy w-28">Symbol</th>
                          <th className="py-2.5 px-3 font-semibold text-navy">Meaning</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-hairline/70">
                        {THESIS_NOMENCLATURE.map((row) => (
                          <tr key={row.symbol} className="hover:bg-surface/40">
                            <td className="py-2 px-3 font-serif italic font-semibold text-royal">
                              {row.symbol}
                            </td>
                            <td className="py-2 px-3 text-navy/80">{row.meaning}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Comparison Table */}
                <div className="bg-pure border border-hairline rounded-3xl p-6 sm:p-7 shadow-card">
                  <h3 className="font-display font-bold text-base sm:text-lg text-navy mb-3.5">
                    Final Result Comparison: General Model vs. Classical Love Wave Reduction
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-hairline bg-surface/75">
                          <th className="py-2.5 px-3 font-semibold text-navy">Feature</th>
                          <th className="py-2.5 px-3 font-semibold text-navy">
                            Proposed Non-Uniform Model
                          </th>
                          <th className="py-2.5 px-3 font-semibold text-navy">
                            Classical Special Case (H′ = 0, ε = 0)
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-hairline/70">
                        {THESIS_COMPARISON_TABLE.map((row) => (
                          <tr key={row.feature} className="hover:bg-surface/40">
                            <td className="py-2.5 px-3 font-semibold text-navy">{row.feature}</td>
                            <td className="py-2.5 px-3 text-navy/80">{row.proposed}</td>
                            <td className="py-2.5 px-3 text-navy/80">{row.classical}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </article>

              {/* 9. Research Findings */}
              <article
                id="sec-findings"
                className="bg-pure border border-hairline rounded-3xl p-6 sm:p-8 shadow-card"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-surface border border-hairline flex items-center justify-center text-royal">
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-navy">
                    9. Research Findings
                  </h2>
                </div>
                <ul className="space-y-3">
                  {THESIS_FINDINGS.map((finding) => (
                    <li
                      key={finding}
                      className="flex items-start gap-2.5 text-sm text-navy/85 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-royal shrink-0 mt-1" aria-hidden="true" />
                      <span>{finding}</span>
                    </li>
                  ))}
                </ul>
              </article>

              {/* 10. Conclusion */}
              <article
                id="sec-conclusion"
                className="bg-surface border border-hairline rounded-3xl p-6 sm:p-8 shadow-card"
              >
                <div className="flex items-center gap-3 mb-3.5">
                  <div className="w-9 h-9 rounded-xl bg-pure border border-hairline flex items-center justify-center text-royal">
                    <Award className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-navy">
                    10. Conclusion
                  </h2>
                </div>
                <p className="text-navy/80 text-sm sm:text-base leading-relaxed">
                  {THESIS_CONCLUSION}
                </p>

                <div className="mt-6">
                  <a
                    href="/"
                    onClick={handleBackClick}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-royal text-pure text-sm font-semibold shadow-sm hover:bg-navy transition-colors"
                  >
                    <span>← Back to Portfolio</span>
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Research Footer (without excluded author/supervisor/department/institution) */}
      <footer className="bg-surface border-t border-hairline py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-navy/60">
          <span>M.Sc. Mathematics Research Showcase · Theoretical Wave Propagation</span>
          <a
            href="/"
            onClick={handleBackClick}
            className="font-semibold text-royal hover:text-navy transition-colors"
          >
            ← Back to Portfolio
          </a>
        </div>
      </footer>
    </div>
  );
}
