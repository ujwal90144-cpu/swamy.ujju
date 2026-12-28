import { motion } from 'framer-motion';

export default function SectionHeading({ number, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10 sm:mb-12"
    >
      <div className="flex items-center gap-3 sm:gap-4">
        <span className="font-mono text-sm sm:text-base font-medium text-cyan-400">
          {number}
        </span>
        <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
          {title}
        </h2>
        <div className="hidden sm:block h-px flex-1 max-w-xs bg-gradient-to-r from-cyan-400/50 via-blue-500/30 to-transparent" />
      </div>
      {subtitle && (
        <p className="mt-2.5 text-sm sm:text-base text-slate-400 max-w-2xl">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
