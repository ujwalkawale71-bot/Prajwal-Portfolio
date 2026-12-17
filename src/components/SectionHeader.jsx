import { motion } from 'framer-motion';

export default function SectionHeader({ eyebrow, sectionNum, title, subtitle, align = 'left' }) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-2xl mb-12 ${alignment}`}
    >
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full bg-pure border border-hairline text-xs font-semibold tracking-wider uppercase text-royal mb-4 shadow-[0_1px_4px_rgba(20,33,61,0.03)] ${
            align === 'center' ? 'justify-center' : ''
          }`}
        >
          {sectionNum && (
            <span className="font-mono text-[11px] text-navy/55 border-r border-hairline pr-2">
              § {sectionNum}
            </span>
          )}
          <span className="w-1.5 h-1.5 rounded-full bg-royal" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy tracking-tight leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-navy/70 leading-relaxed">{subtitle}</p>
      )}
    </motion.div>
  );
}
