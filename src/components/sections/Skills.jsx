import { motion } from 'framer-motion';
import { FiCode, FiLayout, FiServer, FiCpu, FiDatabase } from 'react-icons/fi';
import { skillCategories } from '../../data';
import SectionHeader from '../ui/SectionHeader';
import { staggerContainer, staggerItem, viewportConfig } from '../../utils/animations';

const categoryIcons = {
  programming: FiCode,
  frontend: FiLayout,
  backend: FiServer,
  aiml: FiCpu,
  tools: FiDatabase,
};

export default function Skills() {
  return (
    <section id="skills" className="section-wrapper">
      <div className="section-container">
        <SectionHeader
          index="02"
          eyebrow="Capabilities"
          title="TOOLS OF"
          serifAccent="My Trade"
          subtitle="A focused stack spanning machine learning systems, backend APIs, modern interfaces, and data infrastructure."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5"
        >
          {skillCategories.map((category, idx) => {
            const Icon = categoryIcons[category.id] || FiCode;
            // Asymmetric editorial spans: top row 3+3 (6 cols), bottom row 2+2+2 (6 cols) on lg
            const colSpan =
              idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';

            return (
              <motion.div
                key={category.id}
                variants={staggerItem}
                className={`min-w-0 card-surface rounded-2xl p-6 sm:p-7 flex flex-col justify-between ${colSpan}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-[var(--border-subtle)]">
                    <div className="flex items-center gap-3">
                      <span className="p-2.5 rounded-xl bg-[var(--bg-alt)] border border-[var(--border-subtle)] text-[var(--accent)]">
                        <Icon className="w-4 h-4" />
                      </span>
                      <h3 className="text-lg font-bold text-[var(--text-primary)]">
                        {category.title}
                      </h3>
                    </div>
                    <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                      {category.index}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mb-5">
                    {category.subtitle}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-[var(--bg-alt)] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                      >
                        <span className="w-1 h-1 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
