import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PERSONAL_INFO, REPLACEABLE_ASSETS } from '../data/portfolioData';
import MagneticButton from './MagneticButton';
import SectionHeading from './SectionHeading';

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', text: '' });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API fallback ignored cleanly
    }
  };

  const openMailtoFallback = () => {
    const subject = encodeURIComponent(
      `Hiring Inquiry from ${formState.name || 'Recruiter'}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'submitting', text: '' });

    try {
      const response = await fetch(`${API_BASE}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        if (response.status >= 400 && response.status < 500 && data?.error) {
          setStatus({ type: 'error', text: data.error });
          return;
        }
        throw new Error('Backend unavailable');
      }

      setStatus({
        type: 'success',
        text: data?.message || 'Message received! Thank you for reaching out.',
      });
      setFormState({ name: '', email: '', message: '' });
    } catch {
      // Graceful fallback when running frontend standalone without backend server
      setStatus({
        type: 'fallback',
        text: `Opening your email client to send directly to ${PERSONAL_INFO.email}.`,
      });
      openMailtoFallback();
    }
  };

  const isSubmitting = status.type === 'submitting';

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <SectionHeading number="07." title="Contact" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Side: Big Heading & Direct Recruiter Contact Links */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-6 space-y-6"
        >
          <div>
            <h3 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              Let&apos;s Work{' '}
              <span className="text-gradient">Together</span>
            </h3>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-lg">
              {PERSONAL_INFO.status}. Reach out directly via email or phone for entry-level Software Developer or Full Stack Developer opportunities.
            </p>
          </div>

          {/* Direct Contact Cards */}
          <div className="space-y-3">
            {/* Clickable Email + Copy */}
            <div className="glass-card rounded-xl p-4 flex items-center justify-between gap-3">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-3.5 min-w-0 group"
              >
                <div className="w-10 h-10 rounded-lg bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center text-cyan-300 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-mono text-slate-400">Email</div>
                  <div className="text-sm sm:text-base font-medium text-white group-hover:text-cyan-300 transition-colors truncate">
                    {PERSONAL_INFO.email}
                  </div>
                </div>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-slate-900/80 px-2.5 py-1.5 text-xs text-slate-300 hover:border-cyan-400/40 hover:text-cyan-200 transition-colors shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Clickable Phone */}
            <a
              href={PERSONAL_INFO.phoneHref}
              className="glass-card rounded-xl p-4 flex items-center gap-3.5 group transition-all"
            >
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-400/30 flex items-center justify-center text-blue-300 shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-mono text-slate-400">Phone</div>
                <div className="text-sm sm:text-base font-medium text-white group-hover:text-blue-300 transition-colors">
                  {PERSONAL_INFO.phone}
                </div>
              </div>
            </a>

            {/* Location */}
            <div className="glass-card rounded-xl p-4 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-violet-500/10 border border-violet-400/30 flex items-center justify-center text-violet-300 shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-mono text-slate-400">Location</div>
                <div className="text-sm sm:text-base font-medium text-white">
                  {PERSONAL_INFO.location}
                </div>
              </div>
            </div>
          </div>

          {/* Primary Email CTA + Social Links */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <MagneticButton
              as="a"
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_24px_-6px_rgba(34,211,238,0.65)] hover:brightness-110 transition-all"
            >
              <Mail className="w-4 h-4" />
              <span>Email Me Directly</span>
            </MagneticButton>

            <a
              href={REPLACEABLE_ASSETS.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/75 px-4 py-3 text-sm font-medium text-slate-200 hover:border-cyan-400/40 hover:text-cyan-300 transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>

            <a
              href={REPLACEABLE_ASSETS.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/75 px-4 py-3 text-sm font-medium text-slate-200 hover:border-blue-400/40 hover:text-blue-300 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>

        {/* Right Side: Contact Form backed by Express API (with mailto fallback) */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="lg:col-span-6 glass-card rounded-2xl p-6 sm:p-8 space-y-5"
        >
          <div>
            <label
              htmlFor="contact-name"
              className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
            >
              Your Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              minLength={2}
              value={formState.name}
              onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
              placeholder="Recruiter / Hiring Manager Name"
              className="w-full rounded-xl border border-white/10 bg-[#070B17]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400/50 transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
            >
              Your Email
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={formState.email}
              onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
              placeholder="recruiter@company.com"
              className="w-full rounded-xl border border-white/10 bg-[#070B17]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400/50 transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              minLength={5}
              value={formState.message}
              onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
              placeholder="Hi Matam, we'd love to discuss an entry-level Software Developer opportunity..."
              className="w-full rounded-xl border border-white/10 bg-[#070B17]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400/50 transition-colors resize-none"
            />
          </div>

          <MagneticButton
            as="button"
            type="submit"
            disabled={isSubmitting}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_-6px_rgba(59,130,246,0.7)] hover:brightness-110 transition-all disabled:opacity-65 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </>
            )}
          </MagneticButton>

          {status.text && (
            <p
              className={`text-xs text-center ${
                status.type === 'error' ? 'text-rose-300' : 'text-emerald-300'
              }`}
            >
              {status.text}
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}
