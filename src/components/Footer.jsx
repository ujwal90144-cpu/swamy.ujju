import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import MagneticButton from './MagneticButton';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#070B17]/80 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <div className="font-heading text-base sm:text-lg font-bold text-white">
            {PERSONAL_INFO.name}
          </div>
          <p className="mt-1 text-xs sm:text-sm text-slate-400">
            &copy; {new Date().getFullYear()} {PERSONAL_INFO.displayName}. Built with React, Tailwind CSS &amp; Framer Motion.
          </p>
        </div>

        <MagneticButton
          as="button"
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/80 px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-200 hover:border-cyan-400/50 hover:text-cyan-300 transition-colors"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-4 h-4 text-cyan-400" />
        </MagneticButton>
      </div>
    </footer>
  );
}
