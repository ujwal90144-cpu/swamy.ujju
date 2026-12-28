import { motion } from 'framer-motion';
import { Megaphone, Trophy } from 'lucide-react';
import { LEADERSHIP } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function Leadership() {
  return (
    <section id="leadership" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <SectionHeading
        number="06."
        title="Leadership"
        subtitle="Cross-functional collaboration and national-level event outreach beyond core engineering."
      />

      {LEADERSHIP.map((item) => (
        <motion.div
          key={item.role}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="glass-card rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all duration-300 hover:-translate-y-1"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400/20 via-blue-500/20 to-violet-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-300 shrink-0">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-white">
                  {item.role}
                </h3>
              </div>
              <p className="mt-1 text-sm sm:text-base font-medium text-blue-300">
                {item.organization}
              </p>
              <p className="mt-3 text-sm sm:text-base text-slate-300 flex items-center gap-2">
                <Megaphone className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>{item.description}</span>
              </p>
            </div>
          </div>

          <div className="self-start md:self-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 font-mono text-xs font-semibold text-cyan-200 shrink-0">
            {item.duration}
          </div>
        </motion.div>
      ))}
    </section>
  );
}
