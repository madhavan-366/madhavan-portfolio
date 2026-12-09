import { motion } from 'framer-motion';
import { FiArrowDown, FiArrowRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { personalInfo } from '../../data';
import { staggerContainer, staggerItem, fadeInRight } from '../../utils/animations';

export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex flex-col justify-center pt-28 pb-12 bg-grid-editorial overflow-hidden"
    >
      {/* Subtle editorial radial accent */}
      <div
        className="pointer-events-none absolute -top-24 right-0 w-[34rem] h-[34rem] rounded-full opacity-70 blur-3xl"
        style={{ background: 'radial-gradient(circle, var(--accent-tint) 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="section-container w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="min-w-0 lg:col-span-7 space-y-6 text-left"
          >
            {/* Availability Status Indicator */}
            <motion.div variants={staggerItem}>
              <span className="badge-subtle">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
                {personalInfo.availability}
              </span>
            </motion.div>

            {/* Editorial Headline Stack */}
            <motion.div variants={staggerItem} className="space-y-3.5">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[var(--accent)] shrink-0" aria-hidden="true" />
                <p className="font-mono text-xs sm:text-[13px] font-semibold tracking-[0.22em] uppercase text-[var(--accent)]">
                  {personalInfo.eyebrow}
                </p>
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-[4.25rem] font-extrabold tracking-[-0.015em] [word-spacing:0.14em] leading-[1.02] text-[var(--text-primary)]">
                {personalInfo.name}
              </h1>

              {/* Professional Title directly below Name */}
              <p className="editorial-serif font-semibold text-2xl sm:text-[1.75rem] lg:text-[1.95rem] tracking-normal leading-snug text-[var(--accent)] pt-0.5">
                {personalInfo.title}
              </p>

              {/* Personal Tagline beneath Professional Title */}
              <p className="border-l-2 border-[var(--accent-border)] pl-3.5 py-0.5 text-sm sm:text-base font-medium italic text-[var(--text-primary)]/90 max-w-xl">
                &ldquo;{personalInfo.tagline}&rdquo;
              </p>
            </motion.div>

            {/* Introduction */}
            <motion.p
              variants={staggerItem}
              className="text-base sm:text-[1.05rem] text-[var(--text-secondary)] leading-relaxed max-w-xl"
            >
              {personalInfo.intro}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              variants={staggerItem}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <button
                onClick={() => scrollTo('projects')}
                className="btn-primary group"
              >
                <span>Explore My Work</span>
                <FiArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <button
                onClick={() => scrollTo('contact')}
                className="btn-secondary"
              >
                <span>Let&apos;s Connect</span>
              </button>
            </motion.div>

            {/* Restrained Metadata & Social Strip */}
            <motion.div
              variants={staggerItem}
              className="pt-6 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4 max-w-xl"
            >
              <div className="flex items-center gap-4 text-xs font-mono text-[var(--text-secondary)]">
                <span>B.Tech AI &amp; DS · 2023–2027</span>
                <span className="text-[var(--border-strong)]" aria-hidden="true">/</span>
                <span>{personalInfo.location}</span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <FiGithub className="w-4 h-4" />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <FiLinkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  aria-label="Email"
                  className="p-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <FiMail className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Editorial Profile Composition */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            animate="visible"
            className="min-w-0 lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-sm group">
              {/* Restrained geometric offset frame */}
              <div
                className="absolute -top-3 -right-3 w-full h-full rounded-2xl border border-[var(--accent-border)] pointer-events-none transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-3 -left-3 w-24 h-24 rounded-bl-2xl border-b-2 border-l-2 border-[var(--accent)] pointer-events-none transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />

              <div className="card-surface rounded-2xl p-5 sm:p-6 relative">
                {/* Editorial Plate Header */}
                <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-[var(--text-secondary)] mb-4">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="font-bold text-[var(--text-primary)]">
                      MKM<span className="text-[var(--accent)]">.</span>
                    </span>
                    <span aria-hidden="true">—</span>
                    <span>DEVELOPER</span>
                  </span>
                  <span className="text-[var(--accent)] font-semibold">FIG. 01</span>
                </div>

                {/* Portrait Frame */}
                <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-[var(--bg-alt)] border border-[var(--border-subtle)] mb-4">
                  <img
                    src="/profile.jpeg"
                    alt="MADHAVAN K M — Aspiring Software Engineer & AI/ML Developer"
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    loading="eager"
                  />
                </div>

                {/* Editorial Caption & Technical Focus */}
                <div className="flex items-end justify-between gap-3 pt-1 border-t border-[var(--border-subtle)]">
                  <div className="pt-3">
                    <p className="font-heading font-bold text-sm tracking-[0.04em] [word-spacing:0.1em] text-[var(--text-primary)]">
                      {personalInfo.displayName}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)]">
                      Rajalakshmi Institute of Technology
                    </p>
                  </div>
                  <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-[var(--bg-alt)] border border-[var(--border-subtle)] text-[var(--text-primary)] shrink-0">
                    AI · Full-Stack
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="mt-14 pt-6 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-mono text-[var(--text-secondary)]"
        >
          <button
            onClick={() => scrollTo('about')}
            className="inline-flex items-center gap-2 hover:text-[var(--accent)] transition-colors group"
          >
            <FiArrowDown className="w-3.5 h-3.5 text-[var(--accent)] group-hover:translate-y-0.5 transition-transform" />
            <span className="tracking-widest uppercase">Scroll to explore</span>
          </button>
          <span className="hidden sm:inline tracking-widest uppercase">
            Editorial Portfolio · {new Date().getFullYear()}
          </span>
        </motion.div>
      </div>
    </section>
  );
}
