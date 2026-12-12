import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiArrowUpRight,
  FiGithub,
  FiX,
  FiCheck,
  FiLayers,
  FiShield,
  FiCompass,
  FiTrendingUp,
  FiCheckSquare,
} from 'react-icons/fi';
import { projects } from '../../data';
import SectionHeader from '../ui/SectionHeader';
import { fadeInUp, viewportConfig } from '../../utils/animations';

function ProjectVisualPreview({ project, onInspect }) {
  const configs = {
    deepfake: {
      icon: FiShield,
      label: 'MEDIA INTEGRITY PIPELINE',
      metrics: [
        { k: 'Detector', v: 'Xception CNN' },
        { k: 'Face Crop', v: 'MTCNN' },
        { k: 'Explainability', v: 'Grad-CAM + LIME' },
      ],
      flow: ['Input Image', 'MTCNN Face Box', 'Xception Score', 'Grad-CAM / LIME'],
    },
    travel: {
      icon: FiCompass,
      label: 'AGENTIC RAG ORCHESTRATION',
      metrics: [
        { k: 'Graph Engine', v: 'LangGraph' },
        { k: 'Retrieval', v: 'ChromaDB RAG' },
        { k: 'Reasoning', v: 'Gemini API' },
      ],
      flow: ['User Brief', 'ChromaDB Context', 'LangGraph Nodes', 'Itinerary Plan'],
    },
    ltv: {
      icon: FiTrendingUp,
      label: 'PREDICTIVE VALUE ENGINE',
      metrics: [
        { k: 'Model', v: 'XGBoost' },
        { k: 'API Layer', v: 'FastAPI' },
        { k: 'Interface', v: 'React Dashboard' },
      ],
      flow: ['Customer Signals', 'Feature Pipeline', 'XGBoost Model', 'LTV Insights'],
    },
    disciplinex: {
      icon: FiCheckSquare,
      label: 'PRODUCTIVITY & ROUTINE ENGINE',
      metrics: [
        { k: 'Framework', v: 'Next.js + TS' },
        { k: 'Backend', v: 'Supabase RLS' },
        { k: 'Analytics', v: 'Recharts + Heatmap' },
      ],
      flow: ['Weekly Routine', 'Main Activities', 'Sub-Tasks', 'Analytics Report'],
    },
  };

  const cfg = configs[project.previewType] || configs.ltv;
  const Icon = cfg.icon;

  return (
    <button
      type="button"
      onClick={onInspect}
      aria-label={`Inspect ${project.title} system architecture`}
      className="w-full text-left relative h-full min-h-[280px] sm:min-h-[320px] rounded-2xl bg-[var(--bg-alt)] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] p-5 sm:p-6 flex flex-col justify-between overflow-hidden bg-grid-editorial group/preview transition-all duration-300 cursor-pointer"
    >
      {/* Top Plate Header */}
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)] w-full">
        <div className="flex items-center gap-2 min-w-0">
          <span className="p-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--accent)] group-hover/preview:border-[var(--accent-border)] transition-colors">
            <Icon className="w-3.5 h-3.5" />
          </span>
          <span className="font-mono text-[11px] font-semibold tracking-wider uppercase text-[var(--text-secondary)] truncate">
            {cfg.label}
          </span>
        </div>
        <span className="font-mono text-[11px] text-[var(--accent)] font-semibold shrink-0">
          SYS.{project.index}
        </span>
      </div>

      {/* Architectural Node Preview */}
      <div className="my-5 space-y-2.5 w-full">
        <div className="grid grid-cols-2 gap-2">
          {cfg.flow.map((step, i) => (
            <div
              key={step}
              className="rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] group-hover/preview:border-[var(--accent-border)]/70 px-3 py-2.5 flex items-center justify-between gap-2 transition-all duration-300 group-hover/preview:translate-y-[-1px]"
            >
              <span className="text-xs font-medium text-[var(--text-primary)] truncate">
                {step}
              </span>
              <span className="font-mono text-[10px] text-[var(--accent)] shrink-0">
                0{i + 1}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Key Stack Strip */}
      <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[var(--border-subtle)] w-full">
        {cfg.metrics.map((m) => (
          <div key={m.k} className="min-w-0">
            <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)] truncate">
              {m.k}
            </span>
            <span className="block text-xs font-bold text-[var(--text-primary)] truncate mt-0.5">
              {m.v}
            </span>
          </div>
        ))}
      </div>
    </button>
  );
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1B1714]/75 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
      role="presentation"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 12 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-3xl bg-[var(--bg-card)] rounded-2xl p-6 sm:p-8 my-8 shadow-editorial-lg border border-[var(--border-strong)]"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} architecture details`}
      >
        <button
          onClick={onClose}
          aria-label="Close project modal"
          className="absolute top-5 right-5 p-2 rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
        >
          <FiX className="w-4 h-4" />
        </button>

        <div className="mb-6 pr-10">
          <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] font-semibold">
            Project {project.index} · {project.category}
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] mt-2">
            {project.title}
          </h3>
          <p className="text-sm text-[var(--text-secondary)] mt-1.5">
            {project.tagline}
          </p>
        </div>

        <div className="space-y-6 text-sm text-[var(--text-secondary)]">
          <div className="p-4 rounded-xl bg-[var(--bg-alt)] border border-[var(--border-subtle)] space-y-1.5">
            <span className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              <FiLayers className="w-3.5 h-3.5" />
              System Architecture
            </span>
            <p className="font-mono text-xs text-[var(--text-primary)] leading-relaxed">
              {project.architecture}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] font-semibold">
                Problem
              </span>
              <p className="text-xs sm:text-sm leading-relaxed">
                {project.problem}
              </p>
            </div>
            <div className="space-y-1.5">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] font-semibold">
                Solution
              </span>
              <p className="text-xs sm:text-sm leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          <div>
            <span className="block font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] font-semibold mb-2.5">
              Key Highlights
            </span>
            <ul className="space-y-2">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs sm:text-sm">
                  <FiCheck className="w-4 h-4 text-[var(--accent)] mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="block font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] font-semibold mb-2">
              Technology Stack
            </span>
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="text-xs font-mono px-3 py-1 rounded-full bg-[var(--bg-alt)] border border-[var(--border-subtle)] text-[var(--text-primary)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mt-8 pt-6 border-t border-[var(--border-subtle)]">
          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex-1 justify-center"
            >
              <span>Live Demo</span>
              <FiArrowUpRight className="w-4 h-4" />
            </a>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary flex-1 justify-center"
          >
            <FiGithub className="w-4 h-4" />
            <span>GitHub</span>
          </a>
        </div>
      </motion.div>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="projects"
      className="section-wrapper section-alt border-y border-[var(--border-subtle)]"
    >
      <div className="section-container">
        <SectionHeader
          index="03"
          eyebrow="Featured Work"
          title="SELECTED"
          serifAccent="Work"
          subtitle="A collection of applications and intelligent systems I've built."
        />

        <div className="space-y-8 md:space-y-10">
          {projects.map((project, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                className="card-surface group rounded-3xl p-6 sm:p-8 lg:p-10 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  {/* Visual Preview */}
                  <div className={`min-w-0 lg:col-span-5 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                    <ProjectVisualPreview
                      project={project}
                      onInspect={() => setSelectedProject(project)}
                    />
                  </div>

                  {/* Editorial Project Details */}
                  <div className={`min-w-0 lg:col-span-7 space-y-5 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                        {project.index} / {project.category}
                      </span>
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold px-3 py-1 rounded-full bg-[var(--bg-alt)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] transition-all duration-200"
                      >
                        <FiLayers className="w-3.5 h-3.5 text-[var(--accent)]" />
                        <span>Architecture Details</span>
                      </button>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] leading-tight group-hover:text-[var(--accent)] transition-colors duration-200">
                      {project.title}
                    </h3>

                    <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                      {project.description}
                    </p>

                    {/* Key Highlights */}
                    <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-2 pt-1">
                      {project.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-primary)]"
                        >
                          <FiCheck className="w-4 h-4 text-[var(--accent)] mt-0.5 shrink-0" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-[var(--bg-alt)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--text-primary)] transition-colors duration-200"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[var(--border-subtle)]">
                      {project.liveDemo && (
                        <a
                          href={project.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary text-xs sm:text-sm"
                        >
                          <span>Live Demo</span>
                          <FiArrowUpRight className="w-4 h-4" />
                        </a>
                      )}
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary text-xs sm:text-sm"
                      >
                        <FiGithub className="w-4 h-4" />
                        <span>GitHub</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
