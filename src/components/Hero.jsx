import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO, REPLACEABLE_ASSETS } from '../data/portfolioData';
import MagneticButton from './MagneticButton';
import PortraitFrame from './PortraitFrame';

function useTypewriter(words, typingSpeed = 75, deletingSpeed = 45, pauseMs = 1500) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex % words.length];
    let timer;

    if (!isDeleting && text === currentWord) {
      timer = setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    } else {
      timer = setTimeout(
        () => {
          setText((prev) =>
            isDeleting
              ? currentWord.slice(0, prev.length - 1)
              : currentWord.slice(0, prev.length + 1)
          );
        },
        isDeleting ? deletingSpeed : typingSpeed
      );
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseMs]);

  return text;
}

const FLOATING_BADGES = [
  {
    label: 'React',
    dotColor: 'bg-cyan-400',
    position: 'top-4 -left-1 sm:-left-6',
    delay: 0,
    duration: 4.2,
  },
  {
    label: 'Node.js',
    dotColor: 'bg-emerald-400',
    position: 'top-14 -right-1 sm:-right-6',
    delay: 0.6,
    duration: 4.8,
  },
  {
    label: 'MongoDB',
    dotColor: 'bg-blue-400',
    position: 'bottom-16 -left-1 sm:-left-7',
    delay: 1.1,
    duration: 4.5,
  },
  {
    label: 'Python',
    dotColor: 'bg-violet-400',
    position: 'bottom-4 -right-1 sm:-right-5',
    delay: 0.3,
    duration: 5.1,
  },
];

export default function Hero() {
  const typedRole = useTypewriter(PERSONAL_INFO.typingRoles);

  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-10 pb-16 sm:pt-16 sm:pb-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">
        {/* LEFT COLUMN */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 space-y-6"
        >
          {/* Open to Work Green Dot Badge */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
            </span>
            <span className="text-xs sm:text-sm font-medium text-emerald-300">
              {PERSONAL_INFO.statusShort}
            </span>
            <span className="hidden sm:inline text-xs text-slate-400">
              • Entry-Level Software Developer
            </span>
          </div>

          {/* Headline */}
          <div className="space-y-3">
            <h1 className="font-heading text-3xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight text-white leading-[1.12]">
              Hi, I&apos;m{' '}
              <span className="text-gradient block sm:inline">
                {PERSONAL_INFO.displayName}
              </span>
            </h1>

            {/* Typing Effect Role */}
            <div className="flex items-center gap-2 min-h-[2.25rem] sm:min-h-[2.5rem]">
              <span className="font-mono text-sm sm:text-base text-cyan-400">&gt;</span>
              <p className="font-heading text-lg sm:text-2xl font-semibold text-slate-200">
                <span>{typedRole}</span>
                <span
                  aria-hidden="true"
                  className="ml-0.5 inline-block w-[2px] h-5 sm:h-6 align-middle bg-cyan-400 animate-pulse"
                />
              </p>
            </div>
          </div>

          {/* Concise 2-line Summary */}
          <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed max-w-2xl">
            {PERSONAL_INFO.heroSummary}
          </p>

          {/* Primary Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <MagneticButton
              as="a"
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-5 sm:px-6 py-3 text-sm sm:text-base font-semibold text-white shadow-[0_0_28px_-6px_rgba(34,211,238,0.65)] hover:brightness-110 transition-all"
            >
              <span>View My Projects</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>

            <MagneticButton
              as="a"
              href={REPLACEABLE_ASSETS.resumeUrl}
              download={REPLACEABLE_ASSETS.resumeFileName}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-5 sm:px-6 py-3 text-sm sm:text-base font-semibold text-slate-100 hover:border-cyan-400/50 hover:bg-slate-800/80 transition-all"
            >
              <Download className="w-4 h-4 text-cyan-400" />
              <span>Download Resume</span>
            </MagneticButton>
          </div>

          {/* Social Icons Row */}
          <div className="flex items-center gap-3 pt-1">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400 mr-1">
              Connect:
            </span>
            <a
              href={REPLACEABLE_ASSETS.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl glass-card text-slate-300 hover:text-cyan-300 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={REPLACEABLE_ASSETS.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl glass-card text-slate-300 hover:text-blue-400 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label={`Email ${PERSONAL_INFO.email}`}
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl glass-card text-slate-300 hover:text-violet-300 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          {/* Scannable Stats Row */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-4 pt-3 max-w-xl">
            {PERSONAL_INFO.stats.map((stat) => (
              <div
                key={stat.label}
                className="glass-card rounded-xl px-3 py-3 sm:px-4 sm:py-3.5 transition-all"
              >
                <div className="font-heading text-sm sm:text-lg font-bold text-white leading-tight">
                  {stat.value}
                </div>
                <div className="mt-1 text-[11px] sm:text-xs text-slate-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Rounded Arch Photo + Floating Tech Badges */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="relative w-64 h-80 sm:w-80 sm:h-[25rem] flex items-center justify-center">
            <PortraitFrame
              variant="arch"
              className="w-full h-full"
            />

            {/* Floating Tech Badges around Arch */}
            {FLOATING_BADGES.map((badge) => (
              <motion.div
                key={badge.label}
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: badge.duration,
                  repeat: Infinity,
                  repeatType: 'mirror',
                  ease: 'easeInOut',
                  delay: badge.delay,
                }}
                className={`absolute ${badge.position} z-10 glass-card rounded-full px-3 py-1.5 sm:px-3.5 sm:py-1.5 flex items-center gap-2 shadow-lg`}
              >
                <span className={`w-2 h-2 rounded-full ${badge.dotColor}`} />
                <span className="font-mono text-[11px] sm:text-xs font-medium text-slate-100">
                  {badge.label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
