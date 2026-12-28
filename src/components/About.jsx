import { motion } from 'framer-motion';
import { CheckCircle2, GraduationCap, Mail, MapPin } from 'lucide-react';
import { PERSONAL_INFO, SPECIALTIES } from '../data/portfolioData';
import PortraitFrame from './PortraitFrame';
import SectionHeading from './SectionHeading';

const CARD_ICONS = {
  location: MapPin,
  degree: GraduationCap,
  email: Mail,
  status: CheckCircle2,
};

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <SectionHeading
        number="01."
        title="About Me"
        subtitle="Focused on building practical AI-integrated and full stack web applications ready for production teams."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Small Circular Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-4 flex flex-col items-center lg:items-start gap-5"
        >
          <PortraitFrame variant="circle" className="w-44 h-44 sm:w-52 sm:h-52" />

          <div className="glass-card rounded-xl px-4 py-2.5 flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
            <span className="text-xs font-medium text-slate-200">
              {PERSONAL_INFO.status}
            </span>
          </div>
        </motion.div>

        {/* Bio & Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="lg:col-span-8 space-y-6"
        >
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
            {PERSONAL_INFO.summary}
          </p>

          {/* 4 Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {PERSONAL_INFO.aboutCards.map((card) => {
              const Icon = CARD_ICONS[card.type] || CheckCircle2;
              const content = (
                <div className="glass-card rounded-xl p-4 h-full transition-all duration-300 hover:-translate-y-1 flex items-start gap-3.5">
                  <div className="rounded-lg bg-gradient-to-br from-cyan-400/20 to-blue-500/20 border border-cyan-400/25 p-2.5 text-cyan-300 shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      {card.label}
                    </div>
                    <div className="mt-1 text-sm font-medium text-white break-words">
                      {card.value}
                    </div>
                  </div>
                </div>
              );

              return card.href ? (
                <a key={card.label} href={card.href} className="block">
                  {content}
                </a>
              ) : (
                <div key={card.label}>{content}</div>
              );
            })}
          </div>

          {/* Core Specialties */}
          <div className="pt-1">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block mb-2.5">
              Core Specialties
            </span>
            <div className="flex flex-wrap gap-2">
              {SPECIALTIES.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-blue-400/25 bg-blue-500/10 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-blue-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
