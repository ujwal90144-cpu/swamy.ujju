import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO, REPLACEABLE_ASSETS } from '../data/portfolioData';
import MagneticButton from './MagneticButton';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-[#0A0F1E]/85 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_30px_-15px_rgba(2,6,23,0.9)]'
          : 'bg-[#0A0F1E]/40 backdrop-blur-md border-b border-white/[0.04]'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 sm:h-[4.5rem] max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Logo */}
        <a
          href="#top"
          className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-0.5 group"
        >
          <span>MES</span>
          <span className="text-gradient group-hover:scale-125 transition-transform">.</span>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-cyan-300 transition-colors relative py-1 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-cyan-400 after:to-violet-500 after:transition-all hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Actions: Resume Download + Hire Me */}
        <div className="flex items-center gap-2 sm:gap-3">
          <MagneticButton
            as="a"
            href={REPLACEABLE_ASSETS.resumeUrl}
            download={REPLACEABLE_ASSETS.resumeFileName}
            className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/35 bg-cyan-400/10 px-3 py-2 text-xs sm:text-sm font-medium text-cyan-200 hover:bg-cyan-400/20 hover:border-cyan-300 transition-colors"
            aria-label="Download Resume PDF"
          >
            <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-300" />
            <span>Resume</span>
          </MagneticButton>

          <MagneticButton
            as="a"
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-4 py-2 text-sm font-semibold text-white shadow-[0_0_24px_-6px_rgba(59,130,246,0.75)] hover:brightness-110 transition-all"
          >
            Hire Me
          </MagneticButton>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 p-2 text-slate-200 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden border-t border-white/10 bg-[#0B1224]/95 backdrop-blur-xl"
          >
            <div className="mx-auto max-w-6xl px-4 py-4 flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-cyan-300 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-2 mt-1 border-t border-white/10 flex gap-2">
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center rounded-lg bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-4 py-2.5 text-sm font-semibold text-white"
                >
                  Hire Me
                </a>
                <a
                  href={REPLACEABLE_ASSETS.resumeUrl}
                  download={REPLACEABLE_ASSETS.resumeFileName}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-cyan-400/40 bg-cyan-400/10 px-4 py-2.5 text-sm font-medium text-cyan-200"
                >
                  <Download className="w-4 h-4" />
                  <span>PDF</span>
                </a>
              </div>
              <p className="pt-1 text-center text-[11px] text-slate-400">
                {PERSONAL_INFO.status}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
