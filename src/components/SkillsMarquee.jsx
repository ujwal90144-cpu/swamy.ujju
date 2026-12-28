import { MARQUEE_SKILLS } from '../data/portfolioData';

export default function SkillsMarquee() {
  const trackItems = [...MARQUEE_SKILLS, ...MARQUEE_SKILLS];

  return (
    <div
      aria-label="Core technology stack strip"
      className="relative w-full border-y border-white/[0.07] bg-slate-950/50 backdrop-blur-sm py-3.5 overflow-hidden marquee-wrapper"
    >
      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-[#0A0F1E] to-transparent z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-[#0A0F1E] to-transparent z-10"
      />

      <div className="flex w-max animate-marquee marquee-track">
        {trackItems.map((skill, idx) => (
          <div
            key={`${skill}-${idx}`}
            className="flex items-center gap-5 sm:gap-7 px-3 sm:px-5 whitespace-nowrap"
          >
            <span className="font-heading text-sm sm:text-base font-semibold tracking-wide text-slate-200 hover:text-cyan-300 transition-colors">
              {skill}
            </span>
            <span className="text-cyan-400/70 text-xs">•</span>
          </div>
        ))}
      </div>
    </div>
  );
}
