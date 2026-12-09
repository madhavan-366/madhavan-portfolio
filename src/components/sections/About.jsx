import { motion } from 'framer-motion';
import { FiAward, FiBookOpen, FiMapPin } from 'react-icons/fi';
import { education } from '../../data';
import SectionHeader from '../ui/SectionHeader';
import { fadeInUp, staggerContainer, staggerItem, viewportConfig } from '../../utils/animations';

export default function About() {
  const [primaryEdu, secondaryEdu] = education;

  return (
    <section id="about" className="section-wrapper section-alt border-y border-[var(--border-subtle)]">
      <div className="section-container">
        <SectionHeader
          index="01"
          eyebrow="Background"
          title="A LITTLE"
          serifAccent="About Me"
          subtitle="Bridging applied artificial intelligence, machine learning research, and production full-stack engineering."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Concise Editorial Narrative */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="min-w-0 lg:col-span-6 space-y-5"
          >
            <p className="editorial-serif text-2xl sm:text-[1.7rem] leading-snug text-[var(--text-primary)] font-medium">
              Focused on turning machine learning models and agentic workflows into dependable, human-centered software.
            </p>

            <div className="space-y-4 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              <p>
                I am a final-year undergraduate pursuing a{' '}
                <strong className="font-semibold text-[var(--text-primary)]">
                  B.Tech in Artificial Intelligence and Data Science
                </strong>{' '}
                at Rajalakshmi Institute of Technology (2023–2027). My academic foundation pairs statistics, deep learning, and core computer science with practical software engineering.
              </p>

              <p>
                With a strong interest in software development, AI, and machine learning, I focus on taking ideas beyond isolated notebooks—building and deploying full-stack applications across React, Node.js, Express, Flask, and FastAPI.
              </p>

              <p>
                From explainable deepfake detection and retrieval-augmented travel agents to customer lifetime value forecasting, my work centers on practical problem-solving, clean system architecture, and continuous learning.
              </p>
            </div>

            {/* Concise Pillars */}
            <div className="pt-4 border-t border-[var(--border-subtle)] grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--accent)] font-semibold">
                  Focus
                </span>
                <span className="text-sm font-semibold text-[var(--text-primary)]">
                  Applied AI &amp; ML
                </span>
              </div>
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--accent)] font-semibold">
                  Engineering
                </span>
                <span className="text-sm font-semibold text-[var(--text-primary)]">
                  Full-Stack Web Apps
                </span>
              </div>
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--accent)] font-semibold">
                  Approach
                </span>
                <span className="text-sm font-semibold text-[var(--text-primary)]">
                  Continuous Learning
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Education Block */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="min-w-0 lg:col-span-6 space-y-5"
          >
            {/* Primary Degree Card */}
            <motion.div
              variants={staggerItem}
              className="card-surface rounded-2xl p-6 sm:p-8"
            >
              <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-[var(--border-subtle)]">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[var(--accent)] font-semibold">
                  <FiBookOpen className="w-4 h-4" />
                  <span>Education</span>
                </div>
                <span className="font-mono text-xs px-3 py-1 rounded-full bg-[var(--bg-alt)] border border-[var(--border-subtle)] text-[var(--text-primary)]">
                  {primaryEdu.period}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] leading-snug">
                {primaryEdu.institution}
              </h3>
              <p className="text-sm sm:text-base font-semibold text-[var(--accent)] mt-1">
                {primaryEdu.degree}
              </p>

              <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)] mt-2 mb-6">
                <span className="inline-flex items-center gap-1">
                  <FiMapPin className="w-3.5 h-3.5" />
                  {primaryEdu.location}
                </span>
                <span aria-hidden="true">·</span>
                <span>{primaryEdu.status}</span>
              </div>

              {/* CGPA Highlight */}
              <div className="flex items-center justify-between p-4 rounded-xl bg-[var(--bg-alt)] border border-[var(--border-subtle)] mb-6">
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                    Cumulative Grade Point Average
                  </span>
                  <span className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
                    {primaryEdu.score}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--bg-card)] border border-[var(--accent-border)] text-xs font-mono font-semibold text-[var(--accent)]">
                  <FiAward className="w-3.5 h-3.5" />
                  {primaryEdu.scoreLabel}
                </span>
              </div>

              {/* Coursework */}
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)] mb-2.5">
                  Core Coursework
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {primaryEdu.coursework.map((course) => (
                    <span
                      key={course}
                      className="text-xs px-2.5 py-1 rounded-md bg-[var(--bg-alt)] border border-[var(--border-subtle)] text-[var(--text-primary)]"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Secondary Education Compact Strip */}
            {secondaryEdu && (
              <motion.div
                variants={staggerItem}
                className="card-surface rounded-2xl px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <p className="text-sm font-bold text-[var(--text-primary)]">
                    {secondaryEdu.degree}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {secondaryEdu.institution} · {secondaryEdu.period}
                  </p>
                </div>
                <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full bg-[var(--bg-alt)] border border-[var(--border-subtle)] text-[var(--accent)] self-start sm:self-center shrink-0">
                  {secondaryEdu.score} ({secondaryEdu.scoreLabel})
                </span>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
