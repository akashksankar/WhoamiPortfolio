import React from 'react';
import { motion } from 'motion/react';
import { UNCERTAINTIES } from '../../data/content';
import { Compass, Sparkles } from 'lucide-react';

export const Uncertainty: React.FC = () => {
  return (
    <section
      id="ideas-still-figuring-out"
      className="relative py-28 px-6 sm:px-12 max-w-6xl mx-auto border-t border-[var(--border-subtle)]"
    >
      {/* Header */}
      <div className="space-y-4 max-w-3xl mb-16">
        <div className="flex items-center gap-2 text-xs font-mono-code text-[#9d4256] uppercase tracking-widest">
          <Compass className="w-3.5 h-3.5" />
          <span>09 // EPISTEMIC UNCERTAINTY</span>
        </div>

        <h2 className="text-4xl sm:text-6xl font-serif-title tracking-tight text-[var(--text-primary)]">
          NOT EVERYTHING HAS AN ANSWER YET.
        </h2>

        <p className="text-base text-[var(--text-secondary)] font-light">
          A section dedicated to unresolved tensions. Pretending to possess settled dogma on everything is intellectual stagnation; holding honest paradoxes is where growth happens.
        </p>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d88939]/10 text-[#d88939] border border-[#d88939]/30 text-xs font-mono-code">
          <Sparkles className="w-3 h-3" />
          <span>CURIOSITY &gt; CERTAINTY</span>
        </div>
      </div>

      {/* Tension Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {UNCERTAINTIES.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-focus)] space-y-4 transition-all"
          >
            {/* Pole Badges */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-code text-[var(--text-tertiary)]">
              <span className="px-2.5 py-1 rounded-full bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-[#618bc3]">
                {item.poleA}
              </span>
              <span className="text-[var(--text-tertiary)]">vs</span>
              <span className="px-2.5 py-1 rounded-full bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-[#d88939]">
                {item.poleB}
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-serif-title font-semibold text-[var(--text-primary)] leading-snug">
              “{item.question}”
            </h3>

            <p className="text-sm text-[var(--text-secondary)] font-light leading-relaxed border-t border-[var(--border-subtle)] pt-3">
              {item.exploration}
            </p>

            <div className="flex items-center justify-between text-[10px] font-mono-code uppercase tracking-widest text-[var(--text-tertiary)]">
              <span>STATUS:</span>
              <span className="text-[#8e78ca] font-bold">{item.status}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
