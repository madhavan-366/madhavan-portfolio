import { motion } from 'framer-motion';
import { FiCompass } from 'react-icons/fi';
import { currentlyExploring } from '../../data';
import { staggerContainer, staggerItem, viewportConfig } from '../../utils/animations';

export default function CurrentlyExploring() {
  return (
    <section
      aria-label="Currently Exploring"
      className="py-10 sm:py-12 border-t border-[var(--border-subtle)] bg-[var(--bg-main)]"
    >
      <div className="section-container">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="space-y-5"
        >
          <motion.div
            variants={staggerItem}
            className="flex flex-wrap items-center justify-between gap-2"
          >
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              <FiCompass className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Currently Exploring</span>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)]">
              Focus Areas · 01 — 04
            </span>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {currentlyExploring.map((item) => (
              <motion.div
                key={item.topic}
                variants={staggerItem}
                className="card-surface group rounded-2xl px-4 py-4 flex flex-col justify-between gap-2 hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold text-[var(--accent)]">
                    {item.index}
                  </span>
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[var(--border-strong)] group-hover:bg-[var(--accent)] group-hover:scale-125 transition-all duration-200"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h3 className="text-sm sm:text-[15px] font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors duration-200">
                    {item.topic}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
