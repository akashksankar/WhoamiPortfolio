import React from 'react';
import { motion } from 'motion/react';
import { PHILOSOPHY_QUOTES } from '../../data/content';
import { Quote } from 'lucide-react';

export const Philosophy: React.FC = () => {
  return (
    <section
      id="personal-philosophy"
      className="relative py-32 px-6 sm:px-12 max-w-6xl mx-auto border-t border-[var(--border-subtle)]"
    >
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4 mb-20">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-mono-code text-[#618bc3] uppercase">
          <Quote className="w-3 h-3" />
          <span>15 // OPERATING MAXIMS</span>
        </div>

        <h2 className="text-4xl sm:text-6xl font-serif-title tracking-tight text-[var(--text-primary)]">
          PERSONAL PHILOSOPHY
        </h2>

        <p className="text-sm text-[var(--text-secondary)]">
          Six foundational principles governing inquiry, dialogue, and ethical posture.
        </p>
      </div>

      {/* High-Contrast Aphorisms List */}
      <div className="space-y-8">
        {PHILOSOPHY_QUOTES.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: idx * 0.08 }}
            className="p-8 sm:p-12 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-focus)] transition-all flex flex-col md:flex-row md:items-center justify-between gap-6 group"
          >
            <h3 className="text-2xl sm:text-4xl md:text-5xl font-serif-title font-normal tracking-tight text-[var(--text-primary)] group-hover:text-[#d88939] transition-colors">
              {item.quote}
            </h3>

            <span className="text-xs font-mono-code tracking-widest text-[var(--text-tertiary)] uppercase border-t md:border-t-0 md:border-l border-[var(--border-subtle)] pt-3 md:pt-0 md:pl-6 shrink-0">
              // {item.author}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
