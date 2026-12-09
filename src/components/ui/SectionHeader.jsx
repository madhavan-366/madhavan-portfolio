import { motion } from 'framer-motion';
import { fadeInUp, viewportConfig } from '../../utils/animations';

export default function SectionHeader({
  index,
  eyebrow,
  title,
  serifAccent,
  subtitle,
  centered = false,
}) {
  return (
    <motion.div
      className={`mb-12 md:mb-16 ${
        centered ? 'text-center max-w-2xl mx-auto' : 'max-w-3xl'
      }`}
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
    >
      <div
        className={`flex items-center gap-3 mb-4 ${
          centered ? 'justify-center' : ''
        }`}
      >
        {index && (
          <span className="font-mono text-xs font-semibold tracking-widest text-[var(--accent)]">
            {index}
          </span>
        )}
        {index && eyebrow && (
          <span className="h-px w-8 bg-[var(--border-strong)]" aria-hidden="true" />
        )}
        {eyebrow && (
          <span className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-[var(--text-secondary)]">
            {eyebrow}
          </span>
        )}
      </div>

      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[var(--text-primary)] leading-[1.08]">
        {title}
        {serifAccent && (
          <>
            {' '}
            <span className="editorial-serif italic font-semibold text-[var(--accent)]">
              {serifAccent}
            </span>
          </>
        )}
      </h2>

      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed font-normal max-w-2xl">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
