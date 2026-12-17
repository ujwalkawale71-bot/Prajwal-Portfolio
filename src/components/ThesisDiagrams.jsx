import { ArrowRight } from 'lucide-react';
import { THESIS_APPROACH_STEPS } from '../data/thesisData';

/**
 * Clean horizontal/vertical methodology flowchart representing the thesis solution pipeline.
 */
export function MethodologyFlowchart() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
      {THESIS_APPROACH_STEPS.map((item, idx) => (
        <div key={item.step} className="relative flex items-stretch">
          <div className="w-full rounded-2xl bg-surface/70 border border-hairline p-4 sm:p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-pure border border-hairline font-mono text-xs font-bold text-royal">
                  {item.step}
                </span>
                {idx < THESIS_APPROACH_STEPS.length - 1 && (
                  <ArrowRight
                    className="hidden lg:block w-4 h-4 text-royal/50"
                    aria-hidden="true"
                  />
                )}
              </div>
              <h3 className="font-display font-bold text-sm sm:text-base text-navy">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs text-navy/75 leading-relaxed">{item.summary}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Recreated Thesis Figure 3.1: Geometry of the problem.
 */
export function ThesisGeometryDiagram() {
  return (
    <div className="academic-plate rounded-2xl bg-pure border border-hairline p-5 sm:p-6 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-hairline">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-royal font-semibold">
            Thesis Figure · Geometry of the Problem
          </span>
          <h3 className="font-display font-bold text-sm sm:text-base text-navy">
            Thermoelastic Stratum Overlying an Inhomogeneous Substrate with Parabolic Interface
          </h3>
        </div>
        <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-surface border border-hairline text-navy/75">
          x₃ = ε g(x₁)
        </span>
      </div>

      <div className="w-full overflow-hidden rounded-xl bg-surface/50 border border-hairline/80 p-3 sm:p-4">
        <svg
          viewBox="0 0 720 380"
          className="w-full h-auto"
          role="img"
          aria-label="Geometry of the problem showing thermoelastic stratum of thickness H, parabolic irregularity from -s to s with depth H prime, inhomogeneous substrate, and source at depth d"
        >
          <defs>
            <linearGradient id="stratumFill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#EEF4FF" />
              <stop offset="100%" stopColor="#DCE8FF" />
            </linearGradient>
            <linearGradient id="substrateGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F8FAFF" />
              <stop offset="100%" stopColor="#E6EEFA" />
            </linearGradient>
            <marker id="geoArrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="#14213D" />
            </marker>
            <marker id="geoArrowBlue" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
              <path d="M0,1 L6,3.5 L0,6 Z" fill="#4169E1" />
            </marker>
          </defs>

          <path
            d="M 80 56 H 620 V 142 H 430 Q 350 222 270 142 H 80 Z"
            fill="url(#stratumFill)"
            stroke="#4169E1"
            strokeWidth="1.5"
          />
          <path
            d="M 80 142 H 270 Q 350 222 430 142 H 620 V 336 H 80 Z"
            fill="url(#substrateGrad)"
            stroke="#14213D"
            strokeOpacity="0.35"
            strokeWidth="1.4"
          />
          <path d="M 270 142 Q 350 222 430 142" fill="none" stroke="#4169E1" strokeWidth="2.4" />

          {/* x1 axis */}
          <line
            x1="80"
            y1="142"
            x2="656"
            y2="142"
            stroke="#14213D"
            strokeOpacity="0.55"
            strokeWidth="1.2"
            strokeDasharray="4 4"
            markerEnd="url(#geoArrow)"
          />
          <text x="664" y="146" fill="#14213D" fontSize="13" fontFamily="Newsreader, serif" fontStyle="italic" fontWeight="600">
            x₁
          </text>

          {/* x3 axis */}
          <line
            x1="350"
            y1="142"
            x2="350"
            y2="348"
            stroke="#14213D"
            strokeOpacity="0.7"
            strokeWidth="1.4"
            markerEnd="url(#geoArrow)"
          />
          <text x="358" y="362" fill="#14213D" fontSize="13" fontFamily="Newsreader, serif" fontStyle="italic" fontWeight="600">
            x₃
          </text>

          {/* Thickness H */}
          <line x1="150" y1="60" x2="150" y2="138" stroke="#4169E1" strokeWidth="1.4" markerEnd="url(#geoArrowBlue)" />
          <line x1="150" y1="138" x2="150" y2="60" stroke="#4169E1" strokeWidth="1.4" markerEnd="url(#geoArrowBlue)" />
          <text x="132" y="104" fill="#14213D" fontSize="13" fontFamily="Newsreader, serif" fontStyle="italic" fontWeight="700">
            H
          </text>

          {/* Irregularity Depth H' */}
          <line x1="252" y1="142" x2="252" y2="182" stroke="#4169E1" strokeWidth="1.3" markerEnd="url(#geoArrowBlue)" />
          <line x1="246" y1="182" x2="350" y2="182" stroke="#4169E1" strokeOpacity="0.35" strokeDasharray="3 3" />
          <text x="228" y="167" fill="#14213D" fontSize="12.5" fontFamily="Newsreader, serif" fontStyle="italic" fontWeight="700">
            H′
          </text>

          {/* -s, 0, s markers */}
          <circle cx="270" cy="142" r="3" fill="#14213D" />
          <text x="262" y="132" fill="#14213D" fontSize="11.5" fontFamily="Newsreader, serif" fontStyle="italic">
            −s
          </text>
          <circle cx="350" cy="142" r="3" fill="#14213D" />
          <text x="346" y="132" fill="#14213D" fontSize="11.5" fontFamily="Newsreader, serif" fontStyle="italic">
            0
          </text>
          <circle cx="430" cy="142" r="3" fill="#14213D" />
          <text x="427" y="132" fill="#14213D" fontSize="11.5" fontFamily="Newsreader, serif" fontStyle="italic">
            s
          </text>

          {/* Source at depth d */}
          <line x1="364" y1="144" x2="364" y2="274" stroke="#4169E1" strokeWidth="1.2" strokeDasharray="3 3" />
          <text x="372" y="224" fill="#14213D" fontSize="12.5" fontFamily="Newsreader, serif" fontStyle="italic" fontWeight="700">
            d
          </text>
          <circle cx="350" cy="276" r="6" fill="#4169E1" fillOpacity="0.18" stroke="#4169E1" strokeWidth="1.5" />
          <circle cx="350" cy="276" r="2.6" fill="#4169E1" />
          <text x="364" y="280" fill="#14213D" fontSize="11.5" fontWeight="600" fontFamily="Inter, sans-serif">
            Source
          </text>

          <text x="350" y="96" textAnchor="middle" fill="#14213D" fontSize="13.5" fontWeight="700" fontFamily="Manrope, sans-serif">
            Thermoelastic Stratum
          </text>
          <text x="350" y="45" textAnchor="middle" fill="#4169E1" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">
            Stress-Free &amp; Thermally Insulated Boundary (x₃ = −H)
          </text>
          <text x="190" y="255" textAnchor="middle" fill="#14213D" fontSize="13" fontWeight="700" fontFamily="Manrope, sans-serif">
            Inhomogeneous Substrate
          </text>
          <text x="190" y="274" textAnchor="middle" fill="#14213D" fillOpacity="0.68" fontSize="11" fontFamily="Newsreader, serif" fontStyle="italic">
            μ₂ = μ₀ e^(qx₃),  ρ₂ = ρ₀ e^(qx₃)
          </text>
        </svg>
      </div>
      <p className="mt-3 text-xs text-navy/65 leading-relaxed">
        Layered problem geometry adapted from the thesis: finite thermoelastic stratum (thickness H)
        overlying an exponentially inhomogeneous substrate with parabolic irregularity [−s, s] of
        depth H′ and a substrate source at depth d.
      </p>
    </div>
  );
}

/**
 * Recreated Thesis Figures: SH-Wave Particle Motion + Isotropic vs. Inhomogeneous Medium.
 */
export function ShWaveAndMediaDiagrams() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* SH-Wave Propagation Schematic */}
      <div className="rounded-2xl bg-pure border border-hairline p-5 shadow-card">
        <span className="text-[11px] font-mono uppercase tracking-wider text-royal font-semibold">
          Thesis Figure · SH-Wave Motion
        </span>
        <h3 className="font-display font-bold text-sm sm:text-base text-navy mt-1 mb-3">
          Propagation Pattern of Horizontal Shear (SH) Wave
        </h3>
        <div className="rounded-xl bg-surface/55 border border-hairline/80 p-3">
          <svg
            viewBox="0 0 360 150"
            className="w-full h-auto"
            role="img"
            aria-label="Schematic showing SH-wave propagation along x1 with horizontal transverse particle motion along x2"
          >
            <defs>
              <marker id="shArr" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
                <path d="M0,1 L6,3.5 L0,6 Z" fill="#4169E1" />
              </marker>
            </defs>
            {/* Wave surface ribbon */}
            <path
              d="M 24 84 Q 56 48, 88 84 T 152 84 T 216 84 T 280 84"
              fill="none"
              stroke="#4169E1"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <path
              d="M 38 66 Q 70 30, 102 66 T 166 66 T 230 66 T 294 66"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {[24, 56, 88, 120, 152, 184, 216, 248, 280].map((x, idx) => {
              const yOff = idx % 2 === 0 ? 84 : idx % 4 === 1 ? 66 : 102;
              return (
                <line
                  key={x}
                  x1={x}
                  y1={yOff}
                  x2={x + 14}
                  y2={yOff - 18}
                  stroke="#14213D"
                  strokeOpacity="0.3"
                  strokeWidth="1.2"
                />
              );
            })}
            {/* Propagation direction */}
            <line x1="70" y1="126" x2="230" y2="126" stroke="#4169E1" strokeWidth="1.8" markerEnd="url(#shArr)" />
            <text x="150" y="142" textAnchor="middle" fill="#14213D" fontSize="10.5" fontWeight="600">
              Wave Propagation (x₁)
            </text>

            {/* Transverse particle motion */}
            <line x1="312" y1="86" x2="338" y2="54" stroke="#4169E1" strokeWidth="1.8" markerEnd="url(#shArr)" />
            <line x1="338" y1="54" x2="312" y2="86" stroke="#4169E1" strokeWidth="1.8" markerEnd="url(#shArr)" />
            <text x="322" y="38" textAnchor="middle" fill="#14213D" fontSize="10" fontWeight="600">
              Particle Motion (x₂)
            </text>
          </svg>
        </div>
        <p className="mt-2.5 text-xs text-navy/65 leading-relaxed">
          Particles oscillate horizontally perpendicular to both the propagation direction (x₁) and
          vertical axis (x₃).
        </p>
      </div>

      {/* Isotropic vs Inhomogeneous Medium */}
      <div className="rounded-2xl bg-pure border border-hairline p-5 shadow-card">
        <span className="text-[11px] font-mono uppercase tracking-wider text-royal font-semibold">
          Thesis Figures · Medium Comparison
        </span>
        <h3 className="font-display font-bold text-sm sm:text-base text-navy mt-1 mb-3">
          Isotropic Stratum vs. Inhomogeneous Substrate
        </h3>
        <div className="rounded-xl bg-surface/55 border border-hairline/80 p-3">
          <svg
            viewBox="0 0 360 150"
            className="w-full h-auto"
            role="img"
            aria-label="Comparison between isotropic medium with uniform directional properties and inhomogeneous medium with spatially varying properties"
          >
            {/* Isotropic circle */}
            <circle cx="90" cy="64" r="42" fill="#EBF2FF" stroke="#4169E1" strokeWidth="1.6" strokeDasharray="4 3" />
            <circle cx="90" cy="64" r="4" fill="#4169E1" />
            {[0, 60, 120, 180, 240, 300].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <line
                  key={deg}
                  x1="90"
                  y1="64"
                  x2={90 + 36 * Math.cos(rad)}
                  y2={64 + 36 * Math.sin(rad)}
                  stroke="#4169E1"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
              );
            })}
            <text x="90" y="124" textAnchor="middle" fill="#14213D" fontSize="10.5" fontWeight="700">
              Isotropic Stratum
            </text>
            <text x="90" y="138" textAnchor="middle" fill="#14213D" fillOpacity="0.65" fontSize="9.5">
              Uniform (λ₁, μ₁, ρ₁)
            </text>

            <line x1="180" y1="18" x2="180" y2="138" stroke="#E6ECF5" strokeWidth="1.2" />

            {/* Inhomogeneous irregular contour */}
            <path
              d="M 270 22 C 296 20, 314 38, 312 64 C 310 92, 292 108, 266 105 C 242 102, 224 88, 228 62 C 232 36, 248 24, 270 22 Z"
              fill="#DCE8FF"
              stroke="#14213D"
              strokeOpacity="0.55"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <circle cx="270" cy="64" r="4" fill="#14213D" />
            <text x="270" y="124" textAnchor="middle" fill="#14213D" fontSize="10.5" fontWeight="700">
              Inhomogeneous Substrate
            </text>
            <text x="270" y="138" textAnchor="middle" fill="#14213D" fillOpacity="0.65" fontSize="9.5">
              Spatially Varying (μ₂, ρ₂)
            </text>
          </svg>
        </div>
        <p className="mt-2.5 text-xs text-navy/65 leading-relaxed">
          Contrasts direction-independent stratum elasticity with depth-dependent substrate rigidity
          and density.
        </p>
      </div>
    </div>
  );
}
