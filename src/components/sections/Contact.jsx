import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiLinkedin, FiGithub, FiCopy, FiCheck, FiArrowUpRight } from 'react-icons/fi';
import { personalInfo } from '../../data';
import SectionHeader from '../ui/SectionHeader';
import { fadeInUp, viewportConfig } from '../../utils/animations';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="contact"
      className="section-wrapper section-alt border-t border-[var(--border-subtle)]"
    >
      <div className="section-container">
        <SectionHeader
          index="05"
          eyebrow="Get In Touch"
          title="LET'S BUILD SOMETHING"
          serifAccent="Together."
          subtitle="Open to AI/ML engineering roles, full-stack software internships, and meaningful technical collaborations."
        />

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          {/* Left Primary Email Callout */}
          <div className="min-w-0 lg:col-span-7 card-surface rounded-3xl p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] font-semibold">
                Direct Inquiry
              </span>
              <h3 className="editorial-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)] leading-snug">
                Have a project, internship, or engineering role in mind? Reach out directly by email.
              </h3>
              <p className="text-sm text-[var(--text-secondary)]">
                Based in {personalInfo.location}. Typically responds within 24 hours.
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-[var(--border-subtle)]">
              <a
                href={`mailto:${personalInfo.email}`}
                className="block font-heading text-lg sm:text-2xl font-bold text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors break-all"
              >
                {personalInfo.email}
              </a>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="btn-primary text-xs sm:text-sm"
                >
                  <FiMail className="w-4 h-4" />
                  <span>Send an Email</span>
                </a>

                <button
                  onClick={copyEmail}
                  className="btn-secondary text-xs sm:text-sm"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <FiCheck className="w-4 h-4 text-[var(--accent)]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <FiCopy className="w-4 h-4" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Social Channels */}
          <div className="min-w-0 lg:col-span-5 flex flex-col gap-4">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="card-surface rounded-2xl p-6 flex items-center justify-between gap-4 group flex-1"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span className="p-3 rounded-xl bg-[var(--bg-alt)] border border-[var(--border-subtle)] text-[var(--accent)] shrink-0">
                  <FiLinkedin className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                    LinkedIn
                  </span>
                  <span className="block text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors truncate">
                    /in/madhavankm366
                  </span>
                </div>
              </div>
              <FiArrowUpRight className="w-5 h-5 text-[var(--text-secondary)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
            </a>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="card-surface rounded-2xl p-6 flex items-center justify-between gap-4 group flex-1"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span className="p-3 rounded-xl bg-[var(--bg-alt)] border border-[var(--border-subtle)] text-[var(--accent)] shrink-0">
                  <FiGithub className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                    GitHub
                  </span>
                  <span className="block text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors truncate">
                    /madhavan-366
                  </span>
                </div>
              </div>
              <FiArrowUpRight className="w-5 h-5 text-[var(--text-secondary)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
            </a>

            <a
              href={`mailto:${personalInfo.email}`}
              className="card-surface rounded-2xl p-6 flex items-center justify-between gap-4 group flex-1"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span className="p-3 rounded-xl bg-[var(--bg-alt)] border border-[var(--border-subtle)] text-[var(--accent)] shrink-0">
                  <FiMail className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                    Email
                  </span>
                  <span className="block text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors truncate">
                    {personalInfo.email}
                  </span>
                </div>
              </div>
              <FiArrowUpRight className="w-5 h-5 text-[var(--text-secondary)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
