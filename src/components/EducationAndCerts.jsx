import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

export default function EducationAndCerts() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <SectionHeading
        number="05."
        title="Education & Certifications"
        subtitle="Academic foundation in Computer Science (Data Science) alongside verified Python and communication credentials."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Column 1: Education */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="glass-card rounded-2xl p-6 sm:p-7 space-y-5"
        >
          <div className="flex items-center gap-3 pb-3 border-b border-white/10">
            <div className="w-10 h-10 rounded-xl bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h3 className="font-heading text-xl font-bold text-white">
              Education
            </h3>
          </div>

          <div className="space-y-4">
            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className={`rounded-xl border p-4 transition-colors ${
                  edu.highlight
                    ? 'border-cyan-400/30 bg-cyan-400/[0.04]'
                    : 'border-white/10 bg-slate-900/50'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h4 className="font-heading text-base font-semibold text-white">
                    {edu.degree}
                  </h4>
                  <span className="rounded-full bg-blue-500/15 border border-blue-400/30 px-2.5 py-0.5 font-mono text-xs font-semibold text-cyan-200 shrink-0">
                    {edu.score}
                  </span>
                </div>

                {edu.institution && (
                  <p className="mt-1.5 text-sm text-slate-300">
                    {edu.institution}
                  </p>
                )}

                {edu.period && (
                  <p className="mt-1 font-mono text-xs text-slate-400">
                    {edu.period}
                  </p>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Column 2: Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="glass-card rounded-2xl p-6 sm:p-7 space-y-5 flex flex-col"
        >
          <div className="flex items-center gap-3 pb-3 border-b border-white/10">
            <div className="w-10 h-10 rounded-xl bg-violet-500/15 border border-violet-400/30 flex items-center justify-center text-violet-300">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="font-heading text-xl font-bold text-white">
              Certifications
            </h3>
          </div>

          <div className="space-y-4 flex-1">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                className="rounded-xl border border-white/10 bg-slate-900/50 p-5 hover:border-violet-400/35 transition-colors"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h4 className="font-heading text-base sm:text-lg font-semibold text-white">
                    {cert.title}
                  </h4>
                  <span className="rounded-full bg-violet-500/15 border border-violet-400/30 px-3 py-0.5 font-mono text-xs text-violet-200">
                    {cert.dateOrBadge}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-300">{cert.issuer}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
