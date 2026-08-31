import React from 'react';
import { motion } from 'motion/react';
import { TIMELINE_PHASES } from '../../data/content';
import { Compass, Sparkles } from 'lucide-react';

export const Timeline: React.FC = () => {
  return (
    <section
      id="personal-timeline"
      className="relative py-28 px-6 sm:px-12 max-w-5xl mx-auto border-t border-[var(--border-subtle)]"
    >
      {/* Header */}
      <div className="max-w-2xl space-y-4 mb-20">
        <div className="flex items-center gap-2 text-xs font-mono-code text-[#488961] uppercase tracking-widest">
          <Compass className="w-3.5 h-3.5" />
          <span>13 // EVOLUTIONARY PHASES</span>
        </div>

        <h2 className="text-4xl sm:text-6xl font-serif-title tracking-tight text-[var(--text-primary)]">
          PERSONAL TIMELINE
        </h2>

        <p className="text-base text-[var(--text-secondary)] font-light">
          A life not charted by corporate job titles, but by unfolding shifts in consciousness, curiosity, and questions.
        </p>
      </div>

      {/* Timeline Steps */}
      <div className="relative border-l border-[var(--border-subtle)] pl-6 sm:pl-10 space-y-12 ml-2 sm:ml-4">
        {TIMELINE_PHASES.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            className="relative group"
          >
            {/* Dot marker */}
            <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-3.5 h-3.5 rounded-full bg-[var(--bg-primary)] border-2 border-[#d88939] group-hover:scale-125 transition-transform" />

            <div className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-focus)] transition-all space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <h3 className="text-xl sm:text-2xl font-serif-title font-bold tracking-tight text-[var(--text-primary)]">
                  {item.phase}
                </h3>
                <span className="text-xs font-mono-code text-[#d88939]">
                  {item.descriptor}
                </span>
              </div>

              <p className="text-sm sm:text-base text-[var(--text-secondary)] font-light leading-relaxed">
                {item.reflection}
              </p>

              <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center gap-2 text-xs font-editorial italic text-[var(--text-primary)]">
                <Sparkles className="w-3.5 h-3.5 text-[#d88939] shrink-0" />
                <span>“{item.manifesto}”</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
