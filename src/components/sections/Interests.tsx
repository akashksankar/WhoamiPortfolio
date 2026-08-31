import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { INTELLECTUAL_CATEGORIES } from '../../data/content';
import { BookOpen, CheckCircle2, Layers } from 'lucide-react';

export const Interests: React.FC = () => {
  const [activeCategoryId, setActiveCategoryId] = useState(INTELLECTUAL_CATEGORIES[0].id);

  const selectedCategory =
    INTELLECTUAL_CATEGORIES.find((c) => c.id === activeCategoryId) || INTELLECTUAL_CATEGORIES[0];

  const getAccentColor = (accent: string) => {
    switch (accent) {
      case 'amber': return '#d88939';
      case 'blue': return '#618bc3';
      case 'green': return '#488961';
      case 'violet': return '#8e78ca';
      case 'burgundy': return '#9d4256';
      default: return '#d88939';
    }
  };

  return (
    <section
      id="intellectual-interests"
      className="relative py-28 px-6 sm:px-12 max-w-7xl mx-auto border-t border-[var(--border-subtle)]"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono-code text-[#618bc3] uppercase tracking-widest">
            <Layers className="w-3.5 h-3.5" />
            <span>03 // THE INTELLECTUAL CONSTELLATION</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-serif-title tracking-tight text-[var(--text-primary)]">
            INTELLECTUAL INTERESTS
          </h2>
        </div>
        <p className="text-sm text-[var(--text-secondary)] max-w-md">
          Five thematic pillars where constitutional rigor, evolutionary psychology, ideological currents, and historical memory converge.
        </p>
      </div>

      {/* Interactive Tabs / Pillar Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-10">
        {INTELLECTUAL_CATEGORIES.map((cat) => {
          const isSelected = cat.id === activeCategoryId;
          const color = getAccentColor(cat.accent);

          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategoryId(cat.id)}
              data-cursor="explore"
              className={`relative p-4 rounded-2xl text-left transition-all duration-300 border ${
                isSelected
                  ? 'bg-[var(--bg-surface-elevated)] shadow-xl'
                  : 'bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-elevated)]/60'
              }`}
              style={{
                borderColor: isSelected ? color : 'var(--border-subtle)',
              }}
            >
              <div
                className="w-2 h-2 rounded-full mb-3"
                style={{ backgroundColor: color }}
              />
              <h3 className="text-xs font-mono-code font-bold tracking-wider text-[var(--text-primary)]">
                {cat.title}
              </h3>
              <p className="text-[11px] text-[var(--text-tertiary)] mt-1 truncate">
                {cat.subtitle}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Constellation Canvas */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedCategory.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.35 }}
          className="p-8 sm:p-12 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-2xl relative overflow-hidden"
        >
          {/* Ambient accent background blur */}
          <div
            className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-10 pointer-events-none"
            style={{ backgroundColor: getAccentColor(selectedCategory.accent) }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Col: Thesis & Framing */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono-code uppercase bg-white/5 border border-[var(--border-subtle)]">
                <BookOpen className="w-3.5 h-3.5" style={{ color: getAccentColor(selectedCategory.accent) }} />
                <span>PILLAR ESSENCE</span>
              </div>

              <div>
                <h3 className="text-3xl sm:text-4xl font-serif-title font-semibold text-[var(--text-primary)]">
                  {selectedCategory.title}
                </h3>
                <p className="text-sm font-mono-code text-[var(--text-secondary)] mt-1">
                  {selectedCategory.subtitle}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)]">
                <p className="text-xs font-mono-code uppercase text-[var(--text-tertiary)] mb-2">Core Observation</p>
                <p className="text-base sm:text-lg font-editorial italic text-[var(--text-primary)] leading-relaxed">
                  “{selectedCategory.thesis}”
                </p>
              </div>
            </div>

            {/* Right Col: Topic Constellation Grid */}
            <div className="lg:col-span-7 space-y-4">
              <div className="text-xs font-mono-code text-[var(--text-tertiary)] uppercase tracking-wider">
                EXPLORATORY SUB-DOMAINS ({selectedCategory.topics.length})
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedCategory.topics.map((topic, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="p-4 rounded-xl bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] hover:border-[var(--border-focus)] transition-all flex items-start gap-3 group"
                  >
                    <CheckCircle2
                      className="w-4 h-4 mt-0.5 shrink-0 transition-colors"
                      style={{ color: getAccentColor(selectedCategory.accent) }}
                    />
                    <span className="text-sm text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors leading-snug">
                      {topic}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Complete Archetypes & Vectors of Interest Cloud */}
      <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-mono-code text-[#cf6d17] uppercase tracking-wider font-semibold">
            <Layers className="w-3.5 h-3.5" />
            <span>INTERDISCIPLINARY SPECTRUM // 20 CURIOSITY VECTORS</span>
          </div>
          <span className="text-[11px] font-mono-code text-[var(--text-tertiary)]">
            AKASH SANKAR // INDEX
          </span>
        </div>

        <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-light">
          A panoramic synthesis of identities, intellectual pursuits, and civic interests that animate my thinking:
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          {[
            { label: 'Tech Student', cat: 'Tech & AI', color: '#2a5288' },
            { label: 'Political Explorer', cat: 'Statecraft & Law', color: '#cf6d17' },
            { label: 'Tech Enthusiast', cat: 'Tech & AI', color: '#2a5288' },
            { label: 'AI Explorer', cat: 'Tech & AI', color: '#2a5288' },
            { label: 'UPSC Aspirant', cat: 'Statecraft & Law', color: '#cf6d17' },
            { label: 'Constitutional Law Enthusiast', cat: 'Statecraft & Law', color: '#2a5288' },
            { label: 'History Buff', cat: 'Culture & Society', color: '#9d4256' },
            { label: 'Philosophy Curious', cat: 'Mind & Philosophy', color: '#cf6d17' },
            { label: 'Psychology Enthusiast', cat: 'Mind & Philosophy', color: '#488961' },
            { label: 'Critical Thinker', cat: 'Mind & Philosophy', color: '#2a5288' },
            { label: 'Debate Enthusiast', cat: 'Statecraft & Law', color: '#cf6d17' },
            { label: 'Creative Experimenter', cat: 'Creation & Learning', color: '#9d4256' },
            { label: 'Vibe Coder', cat: 'Tech & AI', color: '#2a5288' },
            { label: 'Visual Storyteller', cat: 'Creation & Learning', color: '#cf6d17' },
            { label: 'Indian Politics Observer', cat: 'Statecraft & Law', color: '#cf6d17' },
            { label: 'Culture & Society Explorer', cat: 'Culture & Society', color: '#488961' },
            { label: 'Human Behaviour Curious', cat: 'Mind & Philosophy', color: '#488961' },
            { label: 'Lifelong Learner', cat: 'Creation & Learning', color: '#2a5288' },
            { label: 'Idea Collector', cat: 'Creation & Learning', color: '#9d4256' },
            { label: 'Curious Mind', cat: 'Creation & Learning', color: '#cf6d17' }
          ].map((item, idx) => (
            <div
              key={idx}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono-code bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] hover:border-[#cf6d17]/50 hover:bg-[var(--bg-primary)] transition-all cursor-default shadow-2xs group"
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="font-semibold text-[var(--text-primary)] group-hover:text-[#cf6d17] transition-colors">
                {item.label}
              </span>
              <span className="text-[10px] text-[var(--text-tertiary)]">
                · {item.cat}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
