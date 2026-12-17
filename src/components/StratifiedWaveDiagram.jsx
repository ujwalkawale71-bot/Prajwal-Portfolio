import { useState } from 'react';
import { motion } from 'framer-motion';

const LAYER_HIGHLIGHTS = [
  { id: 'all', label: 'Full Structure' },
  { id: 'thermal', label: 'Thermal Insulation' },
  { id: 'nonuniform', label: 'Non-Uniform Layer' },
  { id: 'wave', label: 'Transverse Surface Wave' },
];

export default function StratifiedWaveDiagram() {
  const [focusLayer, setFocusLayer] = useState('all');

  const isDimmed = (target) => focusLayer !== 'all' && focusLayer !== target;

  return (
    <div className="academic-plate rounded-2xl bg-pure border border-hairline p-5 sm:p-6 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-hairline">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-royal font-semibold">
            Figure 1 · Conceptual Scientific Schematic
          </span>
          <h4 className="font-display font-bold text-sm sm:text-base text-navy">
            Transverse Surface Wave in a Non-Uniform Thermally Insulated Stratified Structure
          </h4>
        </div>

        {/* Interactive layer focus controls */}
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Diagram layer focus">
          {LAYER_HIGHLIGHTS.map((item) => {
            const active = focusLayer === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFocusLayer(item.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-royal ${
                  active
                    ? 'bg-royal text-pure shadow-sm'
                    : 'bg-surface text-navy/70 border border-hairline hover:border-royal/35 hover:text-navy'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="w-full overflow-hidden rounded-xl bg-surface/55 border border-hairline/80 p-3 sm:p-4">
        <svg
          viewBox="0 0 760 365"
          className="w-full h-auto"
          role="img"
          aria-label="Conceptual schematic of a transverse surface wave propagating across a non-uniform thermally insulated stratified medium with depth attenuation"
        >
          <defs>
            {/* Non-uniform vertical material variation gradient */}
            <linearGradient id="nonUniformLayer" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#EBF2FF" />
              <stop offset="50%" stopColor="#D7E5FF" />
              <stop offset="100%" stopColor="#C2D7FF" />
            </linearGradient>

            <linearGradient id="substrateLayer" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F5F8FF" />
              <stop offset="100%" stopColor="#E6ECF5" />
            </linearGradient>

            <linearGradient id="insulationBand" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.28" />
              <stop offset="50%" stopColor="#4169E1" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.28" />
            </linearGradient>

            {/* Hatching pattern for thermal insulation boundary */}
            <pattern
              id="thermalHatch"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <line x1="0" y1="0" x2="0" y2="10" stroke="#38BDF8" strokeWidth="1.4" strokeOpacity="0.55" />
            </pattern>

            <marker id="arrowRoyal" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="#4169E1" />
            </marker>
            <marker id="arrowNavy" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
              <path d="M0,1 L6,3.5 L0,6 Z" fill="#14213D" />
            </marker>
          </defs>

          {/* Fine Cartesian grid inside diagram */}
          {[80, 125, 175, 225, 275].map((yPos) => (
            <line key={yPos} x1="120" y1={yPos} x2="670" y2={yPos} stroke="#4169E1" strokeOpacity="0.06" />
          ))}

          {/* Coordinate Axes */}
          <line
            x1="120"
            y1="38"
            x2="682"
            y2="38"
            stroke="#14213D"
            strokeWidth="1.2"
            strokeOpacity="0.48"
            markerEnd="url(#arrowNavy)"
          />
          <text x="690" y="42" fill="#14213D" fontSize="12" fontFamily="Newsreader, serif" fontStyle="italic">
            x (Propagation)
          </text>

          <line
            x1="120"
            y1="38"
            x2="120"
            y2="336"
            stroke="#14213D"
            strokeWidth="1.2"
            strokeOpacity="0.48"
            markerEnd="url(#arrowNavy)"
          />
          <text x="95" y="352" fill="#14213D" fontSize="12" fontFamily="Newsreader, serif" fontStyle="italic">
            z (Depth)
          </text>

          {/* Left Margin: Conceptual Depth Attenuation Profile */}
          <g opacity={isDimmed('wave') ? 0.3 : 1}>
            <line x1="58" y1="80" x2="58" y2="295" stroke="#4169E1" strokeOpacity="0.25" strokeDasharray="3 3" />
            <path
              d="M 105 84 C 82 118, 68 165, 62 215 C 59 245, 58 275, 58 296"
              fill="none"
              stroke="#4169E1"
              strokeWidth="1.8"
              strokeDasharray="4 3"
            />
            <text
              x="22"
              y="186"
              fill="#4169E1"
              fontSize="10"
              fontWeight="600"
              fontFamily="Inter, sans-serif"
              transform="rotate(-90 22 186)"
              textAnchor="middle"
            >
              Amplitude Attenuation with Depth
            </text>
          </g>

          {/* Thermally Insulated Top Boundary Layer */}
          <g opacity={isDimmed('thermal') ? 0.25 : 1}>
            <rect
              x="132"
              y="62"
              width="538"
              height="16"
              rx="3"
              fill="url(#insulationBand)"
              stroke="#38BDF8"
              strokeWidth="1.1"
              strokeDasharray="5 3"
            />
            <rect x="132" y="62" width="538" height="16" rx="3" fill="url(#thermalHatch)" />
            <text
              x="401"
              y="55"
              textAnchor="middle"
              fill="#14213D"
              fontSize="11.5"
              fontWeight="700"
              fontFamily="Inter, sans-serif"
            >
              Thermally Insulated Boundary Surface (z = 0)
            </text>
          </g>

          {/* Non-Uniform Stratified Upper Layer */}
          <g opacity={isDimmed('nonuniform') ? 0.25 : 1}>
            <rect
              x="132"
              y="78"
              width="538"
              height="98"
              fill="url(#nonUniformLayer)"
              stroke="#4169E1"
              strokeOpacity="0.4"
              strokeWidth="1.2"
            />

            {/* Internal stratification laminae */}
            <line x1="132" y1="104" x2="670" y2="104" stroke="#4169E1" strokeOpacity="0.22" strokeDasharray="3 5" />
            <line x1="132" y1="129" x2="670" y2="129" stroke="#4169E1" strokeOpacity="0.24" strokeDasharray="3 5" />
            <line x1="132" y1="153" x2="670" y2="153" stroke="#4169E1" strokeOpacity="0.26" strokeDasharray="3 5" />

            {/* Non-uniformity gradient bracket on right */}
            <line x1="684" y1="80" x2="684" y2="174" stroke="#4169E1" strokeWidth="1.4" />
            <line x1="679" y1="80" x2="689" y2="80" stroke="#4169E1" strokeWidth="1.4" />
            <line x1="679" y1="174" x2="689" y2="174" stroke="#4169E1" strokeWidth="1.4" />
            <text
              x="704"
              y="128"
              fill="#14213D"
              fontSize="10"
              fontWeight="600"
              fontFamily="Inter, sans-serif"
              transform="rotate(90 704 128)"
              textAnchor="middle"
            >
              Material Non-Uniformity
            </text>
          </g>

          {/* Lower Stratified Layer / Substrate */}
          <g opacity={isDimmed('nonuniform') ? 0.35 : 1}>
            <rect
              x="132"
              y="176"
              width="538"
              height="128"
              fill="url(#substrateLayer)"
              stroke="#14213D"
              strokeOpacity="0.22"
              strokeWidth="1.2"
            />
            <line x1="132" y1="218" x2="670" y2="218" stroke="#14213D" strokeOpacity="0.09" strokeDasharray="4 6" />
            <line x1="132" y1="260" x2="670" y2="260" stroke="#14213D" strokeOpacity="0.09" strokeDasharray="4 6" />
          </g>

          {/* Interface boundary highlight */}
          <line x1="132" y1="176" x2="670" y2="176" stroke="#14213D" strokeWidth="1.8" strokeOpacity="0.6" />

          {/* Animated Transverse Surface Wave */}
          <g opacity={isDimmed('wave') ? 0.2 : 1}>
            {/* Primary transverse wave near surface */}
            <motion.path
              d="M 132 100 Q 177 70, 222 100 T 312 100 T 402 100 T 492 100 T 582 100 T 670 100"
              fill="none"
              stroke="#4169E1"
              strokeWidth="3.2"
              strokeLinecap="round"
              animate={{
                d: [
                  'M 132 100 Q 177 70, 222 100 T 312 100 T 402 100 T 492 100 T 582 100 T 670 100',
                  'M 132 100 Q 177 130, 222 100 T 312 100 T 402 100 T 492 100 T 582 100 T 670 100',
                  'M 132 100 Q 177 70, 222 100 T 312 100 T 402 100 T 492 100 T 582 100 T 670 100',
                ],
              }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Intermediate attenuated harmonic */}
            <motion.path
              d="M 132 146 Q 177 130, 222 146 T 312 146 T 402 146 T 492 146 T 582 146 T 670 146"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2.2"
              strokeLinecap="round"
              animate={{
                d: [
                  'M 132 146 Q 177 130, 222 146 T 312 146 T 402 146 T 492 146 T 582 146 T 670 146',
                  'M 132 146 Q 177 162, 222 146 T 312 146 T 402 146 T 492 146 T 582 146 T 670 146',
                  'M 132 146 Q 177 130, 222 146 T 312 146 T 402 146 T 492 146 T 582 146 T 670 146',
                ],
              }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Deep decaying oscillation */}
            <motion.path
              d="M 132 212 Q 177 204, 222 212 T 312 212 T 402 212 T 492 212 T 582 212 T 670 212"
              fill="none"
              stroke="#14213D"
              strokeOpacity="0.4"
              strokeWidth="1.5"
              strokeDasharray="5 4"
              animate={{
                d: [
                  'M 132 212 Q 177 204, 222 212 T 312 212 T 402 212 T 492 212 T 582 212 T 670 212',
                  'M 132 212 Q 177 220, 222 212 T 312 212 T 402 212 T 492 212 T 582 212 T 670 212',
                  'M 132 212 Q 177 204, 222 212 T 312 212 T 402 212 T 492 212 T 582 212 T 670 212',
                ],
              }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Transverse displacement indicator */}
            <line x1="177" y1="84" x2="177" y2="118" stroke="#4169E1" strokeWidth="1.5" strokeOpacity="0.8" />
            <circle cx="177" cy="100" r="3.5" fill="#4169E1" />
            <rect x="186" y="88" width="126" height="17" rx="4" fill="#FFFFFF" fillOpacity="0.9" />
            <text
              x="249"
              y="100"
              textAnchor="middle"
              fill="#4169E1"
              fontSize="9.5"
              fontWeight="600"
              fontFamily="Inter, sans-serif"
            >
              Transverse Displacement
            </text>

            {/* Propagation Direction Arrow */}
            <line
              x1="340"
              y1="118"
              x2="492"
              y2="118"
              stroke="#4169E1"
              strokeWidth="2.1"
              markerEnd="url(#arrowRoyal)"
            />
            <rect x="348" y="123" width="144" height="17" rx="4" fill="#FFFFFF" fillOpacity="0.92" />
            <text
              x="420"
              y="135"
              textAnchor="middle"
              fill="#4169E1"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="Inter, sans-serif"
            >
              Wave Propagation Direction
            </text>
          </g>

          {/* Clean Layer Annotations */}
          <rect x="498" y="85" width="160" height="22" rx="5" fill="#FFFFFF" fillOpacity="0.92" />
          <text
            x="578"
            y="100"
            textAnchor="middle"
            fill="#14213D"
            fontSize="10.5"
            fontWeight="600"
            fontFamily="Inter, sans-serif"
          >
            Non-Uniform Stratified Layer
          </text>

          <rect x="512" y="165" width="146" height="21" rx="4" fill="#FFFFFF" fillOpacity="0.95" />
          <text
            x="585"
            y="179"
            textAnchor="middle"
            fill="#14213D"
            fontSize="10"
            fontWeight="700"
            fontFamily="Inter, sans-serif"
          >
            Stratified Layer Interface
          </text>

          <text
            x="401"
            y="268"
            textAnchor="middle"
            fill="#14213D"
            fillOpacity="0.78"
            fontSize="11.5"
            fontWeight="600"
            fontFamily="Inter, sans-serif"
          >
            Underlying Stratified Medium (Surface Wave Attenuation Region)
          </text>
        </svg>
      </div>

      {/* Mathematical Modelling Pipeline Strip */}
      <div className="mt-4 pt-4 border-t border-hairline grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {[
          { step: '01', label: 'Layered & Insulated Geometry' },
          { step: '02', label: 'Governing Equations' },
          { step: '03', label: 'Boundary Conditions' },
          { step: '04', label: 'Analytical Investigation' },
        ].map((item) => (
          <div
            key={item.step}
            className="flex items-center gap-2 rounded-xl bg-surface/75 border border-hairline px-3 py-2"
          >
            <span className="font-mono text-[11px] font-bold text-royal">{item.step}</span>
            <span className="text-xs font-semibold text-navy leading-tight">{item.label}</span>
          </div>
        ))}
      </div>

      <p className="mt-3 text-xs text-navy/60 leading-relaxed">
        Conceptual diagram illustrating transverse surface wave propagation across a non-uniform,
        thermally insulated stratified structure. Visual proportions are schematic and do not
        represent specific numerical plots.
      </p>
    </div>
  );
}
