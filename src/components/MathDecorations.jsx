import { motion } from 'framer-motion';

/**
 * Subtle Cartesian plane, harmonic sine/cosine curves, and classical
 * mathematical notation for the Hero background (strictly light theme).
 */
export function HeroMathBackdrop() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
      {/* Precision coordinate grid */}
      <div className="absolute inset-0 bg-math-grid opacity-85" />

      {/* Soft sky-blue & royal-blue atmospheric washes */}
      <div className="absolute -top-40 -right-32 w-[620px] h-[620px] rounded-full bg-gradient-to-br from-skyaccent/15 via-royal/10 to-transparent blur-3xl" />
      <div className="absolute -bottom-40 -left-24 w-[480px] h-[480px] rounded-full bg-gradient-to-tr from-royal/10 via-skyaccent/10 to-transparent blur-3xl" />

      {/* Subtle large background coordinate plane & sine/cosine graph */}
      <svg
        viewBox="0 0 1440 820"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full opacity-[0.42]"
      >
        <defs>
          <linearGradient id="bgSineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4169E1" stopOpacity="0.06" />
            <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#4169E1" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        {/* Faint reference axes */}
        <line x1="0" y1="540" x2="1440" y2="540" stroke="#4169E1" strokeOpacity="0.12" strokeWidth="1" />
        <line x1="740" y1="60" x2="740" y2="780" stroke="#4169E1" strokeOpacity="0.1" strokeWidth="1" />

        {/* Unit circle / geometric locus */}
        <circle
          cx="740"
          cy="540"
          r="180"
          fill="none"
          stroke="#4169E1"
          strokeOpacity="0.09"
          strokeWidth="1"
          strokeDasharray="6 6"
        />
        <circle
          cx="740"
          cy="540"
          r="260"
          fill="none"
          stroke="#38BDF8"
          strokeOpacity="0.08"
          strokeWidth="1"
        />

        {/* Subtle sine wave spanning the backdrop */}
        <path
          d="M 0 540 Q 90 450, 180 540 T 360 540 T 540 540 T 720 540 T 900 540 T 1080 540 T 1260 540 T 1440 540"
          fill="none"
          stroke="url(#bgSineGrad)"
          strokeWidth="2"
        />
        {/* Phase-shifted cosine wave */}
        <path
          d="M 0 495 Q 90 585, 180 495 T 360 495 T 540 495 T 720 495 T 900 495 T 1080 495 T 1260 495 T 1440 495"
          fill="none"
          stroke="#38BDF8"
          strokeOpacity="0.14"
          strokeWidth="1.4"
          strokeDasharray="5 5"
        />
      </svg>

      {/* Low-opacity classical mathematical annotations */}
      <div className="hidden lg:block absolute top-28 left-8 font-serif italic text-sm text-navy/20">
        ∂²u / ∂t² = c² ∇²u
      </div>
      <div className="hidden lg:block absolute top-36 right-12 font-mono text-xs text-royal/25">
        f : Ω ⊂ ℝ² → ℝ
      </div>
      <div className="hidden xl:block absolute bottom-20 left-12 font-serif italic text-sm text-navy/20">
        det(A − λI) = 0
      </div>
      <div className="hidden xl:block absolute bottom-16 right-14 font-serif italic text-sm text-navy/20">
        u(x, z, t) = U(z) e^(i(kx − ωt))
      </div>
    </div>
  );
}

/**
 * Subtle geometric matrix & differential-operator lattice for section backdrops.
 */
export function MatrixBackdrop() {
  return (
    <div
      className="hidden lg:block absolute right-6 top-10 pointer-events-none select-none opacity-[0.38]"
      aria-hidden="true"
    >
      <svg width="210" height="140" viewBox="0 0 210 140" fill="none">
        <path d="M22 16 H12 V124 H22" stroke="#4169E1" strokeOpacity="0.28" strokeWidth="1.5" />
        <path d="M188 16 H198 V124 H188" stroke="#4169E1" strokeOpacity="0.28" strokeWidth="1.5" />
        <text x="34" y="42" fill="#14213D" fillOpacity="0.18" fontSize="13" fontFamily="Newsreader, serif" fontStyle="italic">
          a₁₁    a₁₂    a₁₃
        </text>
        <text x="34" y="74" fill="#14213D" fillOpacity="0.18" fontSize="13" fontFamily="Newsreader, serif" fontStyle="italic">
          a₂₁    a₂₂    a₂₃
        </text>
        <text x="34" y="106" fill="#14213D" fillOpacity="0.18" fontSize="13" fontFamily="Newsreader, serif" fontStyle="italic">
          a₃₁    a₃₂    a₃₃
        </text>
      </svg>
    </div>
  );
}

/**
 * Interactive-looking scientific coordinate graph for the Hero right plate.
 */
export function HeroHarmonicPlot() {
  return (
    <div className="relative rounded-2xl bg-pure border border-hairline p-4 sm:p-5 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-navy/60 mb-3 pb-2 border-b border-hairline/80">
        <span className="font-semibold text-navy/75">HARMONIC WAVE &amp; COORDINATE PLANE</span>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-0.5 bg-royal rounded-full" />
            <span className="font-serif italic text-xs text-navy/75">sin(kx)</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-0.5 bg-skyaccent rounded-full" />
            <span className="font-serif italic text-xs text-navy/75">cos(kx)</span>
          </span>
        </div>
      </div>

      <svg
        viewBox="0 0 420 154"
        className="w-full h-32 sm:h-36 overflow-visible"
        role="img"
        aria-label="Coordinate plane illustrating sine and cosine harmonic wave functions"
      >
        <defs>
          <linearGradient id="heroWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4169E1" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#14213D" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="heroWaveFill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4169E1" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {/* Fine coordinate grid */}
        {[30, 52, 98, 120].map((yPos) => (
          <line
            key={yPos}
            x1="12"
            y1={yPos}
            x2="408"
            y2={yPos}
            stroke="#E6ECF5"
            strokeWidth="0.8"
          />
        ))}
        {[70, 140, 280, 350].map((xPos) => (
          <line
            key={xPos}
            x1={xPos}
            y1="14"
            x2={xPos}
            y2="138"
            stroke="#E6ECF5"
            strokeWidth="0.8"
          />
        ))}

        {/* Principal x and y axes */}
        <line x1="12" y1="75" x2="412" y2="75" stroke="#14213D" strokeOpacity="0.3" strokeWidth="1.1" />
        <line x1="210" y1="10" x2="210" y2="142" stroke="#14213D" strokeOpacity="0.3" strokeWidth="1.1" />

        {/* Axis tick labels */}
        <text x="404" y="69" fill="#14213D" fillOpacity="0.55" fontSize="9.5" fontFamily="Newsreader, serif" fontStyle="italic">
          x
        </text>
        <text x="216" y="18" fill="#14213D" fillOpacity="0.55" fontSize="9.5" fontFamily="Newsreader, serif" fontStyle="italic">
          u(x,t)
        </text>
        <text x="197" y="88" fill="#14213D" fillOpacity="0.45" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          0
        </text>

        {/* Secondary cosine wave */}
        <motion.path
          d="M 12 79 Q 45 48, 78 79 T 144 79 T 210 79 T 276 79 T 342 79 T 408 79"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="1.8"
          strokeOpacity="0.65"
          strokeDasharray="4 3"
          animate={{
            d: [
              'M 12 79 Q 45 48, 78 79 T 144 79 T 210 79 T 276 79 T 342 79 T 408 79',
              'M 12 79 Q 45 110, 78 79 T 144 79 T 210 79 T 276 79 T 342 79 T 408 79',
              'M 12 79 Q 45 48, 78 79 T 144 79 T 210 79 T 276 79 T 342 79 T 408 79',
            ],
          }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Primary sine wave area */}
        <motion.path
          d="M 12 75 Q 61.5 26, 111 75 T 210 75 T 309 75 T 408 75 L 408 138 L 12 138 Z"
          fill="url(#heroWaveFill)"
          animate={{
            d: [
              'M 12 75 Q 61.5 26, 111 75 T 210 75 T 309 75 T 408 75 L 408 138 L 12 138 Z',
              'M 12 75 Q 61.5 122, 111 75 T 210 75 T 309 75 T 408 75 L 408 138 L 12 138 Z',
              'M 12 75 Q 61.5 26, 111 75 T 210 75 T 309 75 T 408 75 L 408 138 L 12 138 Z',
            ],
          }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Primary sine wave */}
        <motion.path
          d="M 12 75 Q 61.5 26, 111 75 T 210 75 T 309 75 T 408 75"
          fill="none"
          stroke="url(#heroWaveGrad)"
          strokeWidth="2.8"
          strokeLinecap="round"
          animate={{
            d: [
              'M 12 75 Q 61.5 26, 111 75 T 210 75 T 309 75 T 408 75',
              'M 12 75 Q 61.5 122, 111 75 T 210 75 T 309 75 T 408 75',
              'M 12 75 Q 61.5 26, 111 75 T 210 75 T 309 75 T 408 75',
            ],
          }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Nodal points along x-axis */}
        {[111, 210, 309].map((cx) => (
          <circle key={cx} cx={cx} cy="75" r="3" fill="#FFFFFF" stroke="#4169E1" strokeWidth="1.6" />
        ))}
      </svg>
    </div>
  );
}
