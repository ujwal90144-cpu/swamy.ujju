import { motion } from 'framer-motion';
import { Briefcase, Calendar, ChevronRight } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <SectionHeading
        number="03."
        title="Experience"
        subtitle="Hands-on industry internship building full-stack, database-backed, and AI-integrated web applications."
      />

      {/* Vertical Timeline */}
      <div className="relative pl-7 sm:pl-10">
        {/* Vertical glowing timeline line */}
        <div
          aria-hidden="true"
          className="absolute left-2.5 sm:left-3.5 top-2 bottom-2 w-[2px] bg-gradient-to-b from-cyan-400 via-blue-500 to-violet-500/30"
        />

        <div className="space-y-8">
          {EXPERIENCE.map((item) => (
            <motion.article
              key={`${item.company}-${item.role}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="relative"
            >
              {/* Timeline Node */}
              <div
                aria-hidden="true"
                className="absolute -left-[27px] sm:-left-[35px] top-6 flex h-5 w-5 items-center justify-center rounded-full bg-[#0A0F1E] border-2 border-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.85)]"
              >
                <span className="h-2 w-2 rounded-full bg-cyan-300" />
              </div>

              <div className="glass-card rounded-2xl p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300 mb-2">
                      <Briefcase className="w-3.5 h-3.5" />
                      <span>Internship Experience</span>
                    </div>
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-white">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-base font-medium text-blue-300">
                      {item.company}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1.5 self-start rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-mono font-medium text-cyan-200 shrink-0">
                    <Calendar className="w-3.5 h-3.5 text-cyan-300" />
                    <span>{item.duration}</span>
                  </div>
                </div>

                <ul className="mt-6 space-y-3">
                  {item.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-slate-300 leading-relaxed"
                    >
                      <ChevronRight className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-900/90 border border-white/10 px-2.5 py-1 font-mono text-xs text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
