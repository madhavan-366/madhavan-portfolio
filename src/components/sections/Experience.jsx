import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiBriefcase,
  FiCalendar,
  FiMapPin,
  FiCheck,
  FiFileText,
  FiArrowUpRight,
  FiAward,
} from 'react-icons/fi';
import { experience, certificates, events } from '../../data';
import SectionHeader from '../ui/SectionHeader';
import { staggerContainer, staggerItem, viewportConfig } from '../../utils/animations';

export default function Experience() {
  const [credentialFilter, setCredentialFilter] = useState('all');

  const allCredentials = [
    ...certificates.map((c) => ({
      ...c,
      kind: 'certification',
      link: `/certificates/${c.file}`,
      subtitle: c.issuer,
      detail: c.skillsCovered,
      tag: c.category,
    })),
    ...events.map((e) => ({
      ...e,
      kind: 'event',
      link: e.file ? `/hackathons/${e.file}` : null,
      subtitle: e.organizer,
      detail: e.description,
      tag: e.badge,
    })),
  ];

  const visibleCredentials =
    credentialFilter === 'all'
      ? allCredentials
      : credentialFilter === 'certifications'
      ? allCredentials.filter((item) => item.kind === 'certification')
      : allCredentials.filter((item) => item.kind === 'event');

  const tabs = [
    { id: 'all', label: `All (${allCredentials.length})` },
    { id: 'certifications', label: `Certifications (${certificates.length})` },
    { id: 'events', label: `Hackathons (${events.length})` },
  ];

  return (
    <section id="experience" className="section-wrapper">
      <div className="section-container space-y-16">
        <div>
          <SectionHeader
            index="04"
            eyebrow="Career & Credentials"
            title="EXPERIENCE &"
            serifAccent="Learning"
            subtitle="Industry internship experience alongside verified technical certifications and competition participation."
          />

          {/* Editorial Experience Timeline */}
          <div className="space-y-6">
            {experience.map((exp) => (
              <motion.div
                key={exp.id}
                variants={staggerItem}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                className="card-surface rounded-2xl p-6 sm:p-8 lg:p-10"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Left Timeline Meta */}
                  <div className="min-w-0 lg:col-span-4 space-y-3 lg:border-r lg:border-[var(--border-subtle)] lg:pr-6">
                    <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                      <FiBriefcase className="w-4 h-4" />
                      <span>Internship</span>
                    </div>

                    <div>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
                        {exp.company}
                      </h3>
                      <p className="text-base font-semibold text-[var(--accent)] mt-0.5">
                        {exp.role}
                      </p>
                    </div>

                    <div className="space-y-1.5 pt-2 text-xs font-mono text-[var(--text-secondary)]">
                      <div className="flex items-center gap-2">
                        <FiCalendar className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FiMapPin className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
                        <span>{exp.location}</span>
                      </div>
                      {exp.recognition && (
                        <div className="flex items-center gap-2 text-[var(--text-primary)] font-semibold">
                          <FiAward className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
                          <span>{exp.recognition}</span>
                        </div>
                      )}
                    </div>

                    {exp.certFile && (
                      <div className="pt-3">
                        <a
                          href={exp.certFile}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary text-xs py-2 px-4"
                        >
                          <FiFileText className="w-3.5 h-3.5 text-[var(--accent)]" />
                          <span>Internship Certificate</span>
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Right Verified Deliverables */}
                  <div className="min-w-0 lg:col-span-8 space-y-5">
                    <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                      {exp.summary}
                    </p>

                    <div className="space-y-2.5">
                      <span className="block font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] font-semibold">
                        Responsibilities &amp; Deliverables
                      </span>
                      <ul className="space-y-2">
                        {exp.contributions.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] leading-relaxed"
                          >
                            <FiCheck className="w-4 h-4 text-[var(--accent)] mt-1 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-[var(--bg-alt)] border border-[var(--border-subtle)] text-[var(--text-primary)]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Integrated Verified Certifications & Hackathons */}
        <div className="pt-8 border-t border-[var(--border-subtle)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] font-semibold">
                Verified Credentials
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] mt-1">
                Certifications &amp; Hackathons
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {tabs.map((tab) => {
                const isActive = credentialFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setCredentialFilter(tab.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-[var(--accent)] text-[var(--accent-text-on)]'
                        : 'bg-[var(--bg-card)] text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:text-[var(--text-primary)] hover:border-[var(--accent-border)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={credentialFilter}
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {visibleCredentials.map((item, idx) => (
                <motion.div
                  key={`${item.title}-${idx}`}
                  variants={staggerItem}
                  className="card-surface rounded-2xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[var(--bg-alt)] border border-[var(--border-subtle)] text-[var(--accent)] font-semibold">
                        {item.tag}
                      </span>
                      {item.date && (
                        <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                          {item.date}
                        </span>
                      )}
                    </div>

                    <h4 className="text-base font-bold text-[var(--text-primary)] leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-xs font-semibold text-[var(--accent)] mt-1 mb-2.5">
                      {item.subtitle}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-4">
                      {item.detail}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[var(--border-subtle)]">
                    {item.link ? (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-between w-full text-xs font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <FiFileText className="w-3.5 h-3.5" />
                          View Certificate (PDF)
                        </span>
                        <FiArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="text-xs font-mono text-[var(--text-secondary)]">
                        Verified Participation
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
