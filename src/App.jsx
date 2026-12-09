import { useTheme } from './hooks/useTheme';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollProgress from './components/ui/ScrollProgress';

import Hero from './components/sections/Hero';
import CurrentlyExploring from './components/sections/CurrentlyExploring';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Experience from './components/sections/Experience';
import Contact from './components/sections/Contact';

export default function App() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="relative min-h-screen bg-[var(--bg-main)] text-[var(--text-primary)] selection:bg-[#8B6246]/20 selection:text-[var(--text-primary)]">
      <ScrollProgress />
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />

      <main className="relative z-10">
        <Hero />
        <CurrentlyExploring />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
