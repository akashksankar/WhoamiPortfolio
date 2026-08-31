import React, { useState } from 'react';
import { motion } from 'motion/react';
import { HOBBIES_DATA } from '../../data/content';
import { Coffee, Heart } from 'lucide-react';

export const Hobbies: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredHobbies =
    activeCategory === 'all'
      ? HOBBIES_DATA
      : HOBBIES_DATA.filter((h) => h.category === activeCategory);

  return (
    <section
      id="things-i-enjoy"
      className="relative py-28 px-6 sm:px-12 max-w-7xl mx-auto border-t border-[var(--border-subtle)]"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono-code text-[#d88939] uppercase tracking-widest">
            <Coffee className="w-3.5 h-3.5" />
            <span>12 // PERSONAL PURSUITS</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-serif-title tracking-tight text-[var(--text-primary)]">
            THINGS I ENJOY
          </h2>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          {['all', 'intellect', 'culture', 'creation', 'lifestyle'].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              data-cursor="hover"
              className={`px-3 py-1.5 rounded-full text-xs font-mono-code uppercase transition-all ${
                activeCategory === cat
                  ? 'bg-[#d88939] text-[#0b0c0e] font-bold'
                  : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Hobby Wall Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredHobbies.map((item, idx) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.3, delay: idx * 0.04 }}
            data-cursor="explore"
            className="p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-focus)] hover:bg-[var(--bg-surface-elevated)] transition-all space-y-4 group"
          >
            <div className="flex items-center justify-between">
              <span className="text-3xl filter saturate-150 group-hover:scale-110 transition-transform">
                {item.icon}
              </span>
              <span className="text-[10px] font-mono-code uppercase px-2 py-0.5 rounded-full bg-[var(--bg-surface-elevated)] text-[var(--text-tertiary)] border border-[var(--border-subtle)]">
                {item.category}
              </span>
            </div>

            <div>
              <h3 className="text-xl font-serif-title font-semibold text-[var(--text-primary)] group-hover:text-[#d88939] transition-colors">
                {item.title}
              </h3>
              <p className="text-xs font-mono-code text-[var(--text-tertiary)] mt-0.5">
                {item.subtitle}
              </p>
            </div>

            <p className="text-sm text-[var(--text-secondary)] font-light leading-relaxed border-t border-[var(--border-subtle)] pt-3">
              {item.reflection}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
