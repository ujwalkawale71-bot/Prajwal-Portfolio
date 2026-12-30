import { motion } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  Download,
  FunctionSquare,
  Mail,
  Sparkles,
  Waves,
} from 'lucide-react';
import profilePhoto from '../assets/prajwal-profile.jpg';
import { PROFILE } from '../data/portfolioData';
import { HeroHarmonicPlot, HeroMathBackdrop } from './MathDecorations';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-start lg:items-center pt-20 pb-14 sm:pt-24 sm:pb-20 overflow-hidden bg-pure"
    >
      <HeroMathBackdrop />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 lg:pt-1"
          >
            {/* Academic Eyebrow */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-x-3 gap-y-2 mb-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-hairline text-xs font-semibold tracking-widest uppercase text-royal shadow-sm whitespace-nowrap shrink-0">
                <Sparkles className="w-3.5 h-3.5 text-royal" aria-hidden="true" />
                <span>{PROFILE.badge}</span>
              </div>
              <span className="font-mono text-xs text-navy/60">
                NIT Silchar · 2024–2026
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] xl:text-5xl font-extrabold text-navy tracking-tight leading-[1.14]">
              {PROFILE.heroHeading}
            </h1>

            <div className="mt-7 pt-6 border-t border-hairline/90 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <p className="font-display text-xl sm:text-2xl font-bold tracking-wide text-navy uppercase">
                  {PROFILE.name}
                </p>
                <p className="mt-1.5 text-sm sm:text-base font-medium text-royal">
                  {PROFILE.designation}
                </p>
              </div>
              <span className="hidden sm:inline-flex items-center px-3 py-1 rounded-lg bg-surface border border-hairline font-mono text-[11px] text-navy/60">
                NIT Silchar · 2024–2026
              </span>
            </div>

            <p className="mt-5 text-base sm:text-lg text-navy/75 leading-relaxed max-w-2xl">
              {PROFILE.introduction}
            </p>

            {/* Primary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#research"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-royal text-pure text-sm sm:text-base font-semibold shadow-glow hover:bg-navy transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2"
              >
                <span>Explore My Research</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumeFile}
                download="Prajwal_Arun_Kawale_Resume_2026.pdf"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-pure text-navy border border-hairline text-sm sm:text-base font-semibold shadow-card hover:border-royal/40 hover:bg-surface transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2"
              >
                <Download className="w-4 h-4 text-royal" aria-hidden="true" />
                <span>Download My Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-surface text-navy text-sm sm:text-base font-semibold border border-hairline/70 hover:border-royal/30 hover:bg-pure transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2"
              >
                <Mail className="w-4 h-4 text-royal" aria-hidden="true" />
                <span>Let&apos;s Connect</span>
              </a>
            </div>

            {/* Quiet Academic Credential Strip */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-navy/65">
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-royal" aria-hidden="true" />
                NIT Silchar (2024–2026)
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-royal" aria-hidden="true" />
                MH-SET 2026 Qualified
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-skyaccent" aria-hidden="true" />
                IIT-JAM 2024 Qualified
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-navy/40" aria-hidden="true" />
                CUET-PG 2024 Qualified
              </span>
            </div>
          </motion.div>

          {/* Right Column: Scientific Plate (Harmonic Plot + Profile Placeholder + Domain Mini-Cards) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="academic-plate relative mx-auto max-w-md lg:max-w-none bg-gradient-to-b from-surface via-pure to-surface/60 border border-hairline rounded-3xl p-6 sm:p-7 shadow-soft overflow-hidden space-y-5">
              <HeroHarmonicPlot />

              {/* Premium Academic Profile Card */}
              <div className="rounded-2xl bg-pure border border-hairline p-5 sm:p-6 text-center relative shadow-card transition-shadow duration-300 hover:shadow-soft">
                <div className="mx-auto w-32 sm:w-36 aspect-[4/5] rounded-xl overflow-hidden bg-surface/60 border border-hairline ring-1 ring-royal/15 shadow-[0_10px_26px_-10px_rgba(20,33,61,0.16)]">
                  <img
                    src={profilePhoto}
                    alt={`${PROFILE.name} — M.Sc. Mathematics Graduate`}
                    className="w-full h-full object-cover object-top"
                    loading="eager"
                    decoding="async"
                  />
                </div>

                <div className="mt-4 pt-4 border-t border-hairline/80">
                  <p className="font-display font-bold text-navy text-lg tracking-tight">
                    {PROFILE.name}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-semibold text-royal">
                    M.Sc. Mathematics Graduate
                  </p>
                  <div className="mt-2.5 inline-flex items-center px-3.5 py-1 rounded-full bg-surface text-[11px] sm:text-xs font-medium text-navy/75 border border-hairline">
                    <span>NIT Silchar | Specialization: Mathematics</span>
                  </div>
                </div>
              </div>

              {/* Floating / Anchored Domain Mini-Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className="flex items-center gap-2.5 rounded-xl bg-pure border border-hairline px-3 py-2.5 shadow-card">
                  <div className="w-7 h-7 rounded-lg bg-surface flex items-center justify-center text-royal shrink-0">
                    <FunctionSquare className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold text-navy leading-tight">
                    Mathematics
                  </span>
                </div>

                <div className="flex items-center gap-2.5 rounded-xl bg-pure border border-hairline px-3 py-2.5 shadow-card">
                  <div className="w-7 h-7 rounded-lg bg-surface flex items-center justify-center text-royal shrink-0">
                    <Waves className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold text-navy leading-tight">Research</span>
                </div>

                <div className="flex items-center gap-2.5 rounded-xl bg-pure border border-hairline px-3 py-2.5 shadow-card">
                  <div className="w-7 h-7 rounded-lg bg-surface flex items-center justify-center text-royal shrink-0">
                    <Compass className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold text-navy leading-tight">
                    Analytical Thinking
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
