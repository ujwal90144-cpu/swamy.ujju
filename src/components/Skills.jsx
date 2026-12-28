import { motion } from 'framer-motion';
import { Database, Layout, Server, Sparkles } from 'lucide-react';
import { SPECIALTIES, TECHNICAL_SKILLS } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const CATEGORY_ICONS = {
  Layout,
  Server,
  Database,
  Sparkles,
};

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <SectionHeading
        number="02."
        title="Technical Skills"
        subtitle="Core full-stack technologies, databases, and AI-assisted development tools I build with."
      />

      {/* 4 Skill Category Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {TECHNICAL_SKILLS.map((group, index) => {
          const Icon = CATEGORY_ICONS[group.icon] || Layout;
          return (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="glass-card rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 group relative overflow-hidden"
            >
              {/* Top subtle gradient accent */}
              <div
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${group.accent} opacity-60 pointer-events-none`}
              />

              <div className="relative">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-slate-900/90 border border-white/10 flex items-center justify-center text-cyan-300 group-hover:border-cyan-400/50 group-hover:scale-105 transition-all">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs text-slate-400">
                    {group.skills.length} skills
                  </span>
                </div>

                <h3 className="font-heading text-xl font-bold text-white">
                  {group.category}
                </h3>
                <p className="mt-1 text-xs text-slate-400">{group.subtitle}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-200 group-hover:border-cyan-400/30 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Specialties Strip */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45, delay: 0.15 }}
        className="mt-6 glass-card rounded-2xl p-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-cyan-400">
            Specialties
          </span>
          <p className="text-sm text-slate-300 mt-0.5">
            Core engineering strengths applied across internship &amp; full-stack projects
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {SPECIALTIES.map((specialty) => (
            <span
              key={specialty}
              className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-medium text-cyan-200"
            >
              {specialty}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
