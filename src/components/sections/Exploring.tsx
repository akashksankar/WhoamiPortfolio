import React from 'react';
import { motion } from 'motion/react';
import { CURRENTLY_EXPLORING } from '../../data/content';
import { Compass, ArrowRight, Radio } from 'lucide-react';

export const Exploring: React.FC = () => {
  return (
    <section
      id="currently-exploring"
      className="relative py-28 px-6 sm:px-12 max-w-7xl mx-auto border-t border-[var(--border-subtle)]"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono-code text-[#d88939] uppercase tracking-widest">
            <Radio className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
            <span>16 // ACTIVE HORIZONS</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-serif-title tracking-tight text-[var(--text-primary)]">
            CURRENTLY EXPLORING
          </h2>
        </div>
        <div className="text-xs font-mono-code text-[var(--text-secondary)] flex items-center gap-2">
          <span>CURRENTLY CURIOUS ABOUT</span>
          <ArrowRight className="w-4 h-4 text-[#d88939]" />
        </div>
      </div>

      {/* Grid of Dynamic Exploration Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CURRENTLY_EXPLORING.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            data-cursor="explore"
            className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[#d88939]/50 hover:bg-[var(--bg-surface-elevated)] transition-all space-y-4 flex flex-col justify-between group"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono-code uppercase px-2.5 py-1 rounded-full bg-[var(--bg-surface-elevated)] text-[#618bc3] border border-[var(--border-subtle)]">
                  {item.domain}
                </span>
                <span className="text-[10px] font-mono-code text-emerald-500 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  {item.status}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-serif-title font-bold text-[var(--text-primary)] group-hover:text-[#d88939] transition-colors">
                {item.topic}
              </h3>

              <p className="text-sm text-[var(--text-secondary)] font-light leading-relaxed">
                {item.currentInquiry}
              </p>
            </div>

            <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-mono-code text-[var(--text-tertiary)] group-hover:text-[var(--text-primary)]">
              <span>INQUIRY ACTIVE</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#d88939] group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
