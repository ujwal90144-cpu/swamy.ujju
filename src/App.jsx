import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import About from './components/About';
import Contact from './components/Contact';
import EducationAndCerts from './components/EducationAndCerts';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Leadership from './components/Leadership';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import Skills from './components/Skills';
import SkillsMarquee from './components/SkillsMarquee';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const [cursorPos, setCursorPos] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const onMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0A0F1E] text-slate-100 overflow-x-clip">
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 z-[60]"
      />

      {/* Ambient Grid + Dot Matrix & Navy Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-grid-dots opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(circle at 18% 12%, rgba(34, 211, 238, 0.11), transparent 36%), radial-gradient(circle at 82% 24%, rgba(59, 130, 246, 0.13), transparent 40%), radial-gradient(circle at 50% 85%, rgba(139, 92, 246, 0.09), transparent 45%)',
        }}
      />

      {/* Brittany Chiang-inspired Interactive Cursor Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 transition-opacity duration-300 hidden lg:block"
        style={{
          background: `radial-gradient(560px at ${cursorPos.x}px ${cursorPos.y}px, rgba(34, 211, 238, 0.07), transparent 75%)`,
        }}
      />

      {/* Content Shell */}
      <div className="relative z-20 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <SkillsMarquee />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <EducationAndCerts />
          <Leadership />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
