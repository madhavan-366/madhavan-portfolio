import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiSun, HiMoon, HiMenuAlt3, HiX } from 'react-icons/hi';
import { FiArrowUpRight } from 'react-icons/fi';
import { navLinks, personalInfo } from '../../data';
import { useActiveSection } from '../../hooks/useActiveSection';

export default function Navbar({ isDark, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const sectionIds = navLinks.map((l) => l.id);
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[var(--bg-main)]/92 backdrop-blur-md border-b border-[var(--border-subtle)] py-3.5 shadow-editorial-sm'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="section-container flex items-center justify-between gap-4">
          {/* Editorial Wordmark & MKM. Monogram */}
          <button
            onClick={() => scrollTo('home')}
            className="flex items-center gap-3 group shrink-0 text-left"
            aria-label="Go to home"
          >
            <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-md border border-[var(--accent-border)] bg-[var(--accent-tint)] font-mono text-xs font-bold tracking-[0.14em] text-[var(--text-primary)] group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-text-on)] transition-all duration-200">
              MKM<span className="text-[var(--accent)] group-hover:text-[var(--accent-text-on)] transition-colors duration-200">.</span>
            </span>
            <span className="h-4 w-px bg-[var(--border-strong)] hidden sm:inline-block" aria-hidden="true" />
            <span className="font-heading font-extrabold text-sm sm:text-base tracking-[0.08em] [word-spacing:0.14em] uppercase text-[var(--text-primary)] whitespace-nowrap">
              {personalInfo.name}
            </span>
          </button>

          {/* Desktop & Tablet Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 lg:gap-2"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`relative px-3 py-1.5 text-xs font-semibold tracking-wide transition-colors duration-200 whitespace-nowrap ${
                    isActive
                      ? 'text-[var(--accent)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span className="relative z-10">{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="editorial-nav-underline"
                      className="absolute left-3 right-3 -bottom-0.5 h-[2px] bg-[var(--accent)] rounded-full"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.35 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] transition-colors duration-200"
              aria-label={isDark ? 'Switch to Warm Cream light theme' : 'Switch to Espresso dark theme'}
              title={isDark ? 'Warm Cream theme' : 'Espresso Dark theme'}
            >
              {isDark ? (
                <HiSun className="w-4 h-4 text-[var(--accent)]" />
              ) : (
                <HiMoon className="w-4 h-4 text-[var(--accent)]" />
              )}
            </button>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="md:hidden p-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              {menuOpen ? <HiX className="w-5 h-5" /> : <HiMenuAlt3 className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-[72px] left-4 right-4 z-40 md:hidden card-surface rounded-2xl p-5 shadow-editorial-lg border border-[var(--border-strong)]"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {navLinks.map((link, idx) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[var(--accent-tint)] text-[var(--accent)] border border-[var(--accent-border)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]/60'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-[11px] opacity-70">
                      0{idx + 1}
                    </span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-4 pt-4 border-t border-[var(--border-subtle)] flex justify-center gap-5 text-xs font-medium text-[var(--text-secondary)]">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--accent)] transition-colors inline-flex items-center gap-1"
              >
                GitHub <FiArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--accent)] transition-colors inline-flex items-center gap-1"
              >
                LinkedIn <FiArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={`mailto:${personalInfo.email}`}
                className="hover:text-[var(--accent)] transition-colors inline-flex items-center gap-1"
              >
                Email
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
