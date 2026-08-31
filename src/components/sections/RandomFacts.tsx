import React from 'react';
import { motion } from 'motion/react';
import { RANDOM_FACTS } from '../../data/content';
import { Smile, Sparkles } from 'lucide-react';

export const RandomFacts: React.FC = () => {
  return (
    <section
      id="random-facts"
      className="relative py-28 px-6 sm:px-12 max-w-6xl mx-auto border-t border-[var(--border-subtle)]"
    >
      {/* Header */}
      <div className="space-y-4 max-w-2xl mb-16">
        <div className="flex items-center gap-2 text-xs font-mono-code text-[#d88939] uppercase tracking-widest">
          <Smile className="w-3.5 h-3.5" />
          <span>14 // AUTHENTIC QUIRKS</span>
        </div>

        <h2 className="text-4xl sm:text-6xl font-serif-title tracking-tight text-[var(--text-primary)]">
          RANDOM FACTS ABOUT ME
        </h2>

        <p className="text-base text-[var(--text-secondary)] font-light">
          A few candid truths, intellectual habits, and conversational hazards.
        </p>
      </div>

      {/* Grid of playful cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {RANDOM_FACTS.map((fact, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            whileHover={{ scale: 1.02 }}
            data-cursor="explore"
            className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[#d88939]/50 hover:bg-[var(--bg-surface-elevated)] transition-all flex flex-col justify-between space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono-code text-[#d88939] font-bold">
                #{String(idx + 1).padStart(2, '0')}
              </span>
              <Sparkles className="w-3.5 h-3.5 text-[var(--text-tertiary)]" />
            </div>

            <p className="text-sm sm:text-base text-[var(--text-primary)] font-light leading-relaxed">
              {fact}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
