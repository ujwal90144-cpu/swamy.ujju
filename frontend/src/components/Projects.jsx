import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Compass,
  Database,
  ExternalLink,
  Github,
  MapPin,
  Search,
  Sparkles,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import MagneticButton from './MagneticButton';
import SectionHeading from './SectionHeading';

function SkillScannerMockup() {
  return (
    <div className="relative h-full w-full bg-gradient-to-br from-[#0F2147] via-[#131B3A] to-[#231547] p-4 sm:p-5 flex flex-col justify-between overflow-hidden">
      {/* Decorative glow */}
      <div
        aria-hidden="true"
        className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-cyan-400/20 blur-2xl"
      />

      {/* Browser Chrome Bar */}
      <div className="flex items-center justify-between rounded-lg bg-[#0A0F1E]/85 border border-white/10 px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <span className="font-mono text-[10px] sm:text-xs text-slate-400">
          ai-skill-scanner.app/dashboard
        </span>
        <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
      </div>

      {/* Miniature Dashboard UI */}
      <div className="mt-3 grid grid-cols-12 gap-2.5 flex-1 items-stretch min-w-0">
        <div className="col-span-7 min-w-0 rounded-xl bg-[#0A0F1E]/80 border border-white/10 p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-1">
            <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-300 truncate">
              Skill Gap Analysis
            </span>
            <span className="rounded bg-cyan-400/15 px-1.5 py-0.5 font-mono text-[10px] text-cyan-200 shrink-0">
              AI Engine
            </span>
          </div>

          <div className="space-y-2 my-2">
            {[
              { name: 'React & JS', width: 'w-[86%]', color: 'from-cyan-400 to-blue-500' },
              { name: 'Node & Express', width: 'w-[78%]', color: 'from-blue-400 to-indigo-500' },
              { name: 'Python & APIs', width: 'w-[72%]', color: 'from-violet-400 to-cyan-400' },
            ].map((bar) => (
              <div key={bar.name}>
                <div className="flex justify-between text-[10px] text-slate-300 mb-1">
                  <span>{bar.name}</span>
                  <span className="font-mono text-cyan-300">Ready</span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                  <div className={`h-full ${bar.width} rounded-full bg-gradient-to-r ${bar.color}`} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-5 min-w-0 rounded-xl bg-[#0A0F1E]/80 border border-white/10 p-3 flex flex-col justify-between">
          <span className="font-mono text-[10px] uppercase tracking-wider text-violet-300">
            Roadmap
          </span>
          <div className="space-y-1.5 my-1.5">
            {['Assess Skills', 'Gap Report', 'Learning Path'].map((step) => (
              <div
                key={step}
                className="flex items-center gap-1.5 rounded-md bg-white/[0.04] border border-white/[0.06] px-2 py-1 text-[10px] text-slate-200"
              >
                <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                <span className="truncate">{step}</span>
              </div>
            ))}
          </div>
          <div className="text-[10px] font-mono text-slate-400 truncate">
            Python • MongoDB
          </div>
        </div>
      </div>
    </div>
  );
}

function PgFinderMockup() {
  return (
    <div className="relative h-full w-full bg-gradient-to-br from-[#0B253A] via-[#0F1E3F] to-[#1A1642] p-4 sm:p-5 flex flex-col justify-between overflow-hidden">
      {/* Decorative glow */}
      <div
        aria-hidden="true"
        className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-blue-500/20 blur-2xl"
      />

      {/* Browser Chrome Bar */}
      <div className="flex items-center justify-between rounded-lg bg-[#0A0F1E]/85 border border-white/10 px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <span className="font-mono text-[10px] sm:text-xs text-slate-400">
          pg-finder.app/explore
        </span>
        <Compass className="w-3.5 h-3.5 text-blue-400" />
      </div>

      {/* Search Bar & Nearby PG Cards */}
      <div className="mt-3 flex-1 flex flex-col justify-between gap-2.5 min-w-0">
        <div className="flex items-center justify-between gap-2 rounded-lg bg-[#0A0F1E]/80 border border-cyan-400/25 px-3 py-2 min-w-0">
          <div className="flex items-center gap-2 text-xs text-slate-200 min-w-0">
            <Search className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span className="truncate">Search PGs near campus &amp; tech hubs...</span>
          </div>
          <span className="hidden sm:inline rounded bg-blue-500/20 px-2 py-0.5 font-mono text-[10px] text-blue-200 shrink-0">
            Nearby
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 min-w-0">
          {[
            { name: 'Student Residency PG', distance: '0.4 km away', badge: 'Verified' },
            { name: 'Tech Park Stay PG', distance: '0.9 km away', badge: 'Available' },
          ].map((pg) => (
            <div
              key={pg.name}
              className="min-w-0 rounded-xl bg-[#0A0F1E]/80 border border-white/10 p-2.5 space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                <span className="rounded-full bg-emerald-400/15 px-1.5 py-0.5 text-[9px] font-mono text-emerald-300">
                  {pg.badge}
                </span>
              </div>
              <div className="text-[11px] font-semibold text-white truncate">
                {pg.name}
              </div>
              <div className="flex items-center justify-between text-[10px] text-slate-400">
                <span>{pg.distance}</span>
                <span className="inline-flex items-center gap-1 text-blue-300 font-mono">
                  <Database className="w-2.5 h-2.5" />
                  MongoDB
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <SectionHeading
        number="04."
        title="Featured Projects"
        subtitle="Full-stack web applications solving real student and commuter problems with AI and location-based search."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {PROJECTS.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass-card rounded-2xl overflow-hidden flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1.5"
          >
            <div>
              {/* Gradient Mockup Preview Area with Hover Zoom */}
              <div className="relative h-56 sm:h-64 overflow-hidden border-b border-white/10">
                <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105">
                  {project.mockupType === 'skill-scanner' ? (
                    <SkillScannerMockup />
                  ) : (
                    <PgFinderMockup />
                  )}
                </div>
              </div>

              {/* Project Body */}
              <div className="p-6 sm:p-7">
                <span className="inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-[11px] font-medium text-cyan-300">
                  {project.badge}
                </span>

                <h3 className="mt-3 font-heading text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-200 transition-colors">
                  {project.title}
                </h3>

                <ul className="mt-4 space-y-2.5">
                  {project.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm sm:text-[15px] text-slate-300 leading-relaxed"
                    >
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack Tags */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((techItem) => (
                    <span
                      key={techItem}
                      className="rounded-md border border-white/10 bg-slate-900/80 px-2.5 py-1 font-mono text-xs text-slate-300"
                    >
                      {techItem}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Project Footer Action Buttons */}
            <div className="px-6 pb-6 sm:px-7 sm:pb-7 pt-2 flex flex-wrap items-center gap-3">
              <MagneticButton
                as="a"
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_0_20px_-6px_rgba(59,130,246,0.75)] hover:brightness-110 transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demo</span>
              </MagneticButton>

              <MagneticButton
                as="a"
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-sm font-semibold text-slate-200 hover:border-cyan-400/50 hover:text-cyan-200 transition-all"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </MagneticButton>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
