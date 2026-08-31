import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DISAGREE_WITHOUT_HATING, USER_IMAGES } from '../../data/content';
import { Scale, HeartHandshake, ChevronRight, Compass, ShieldCheck } from 'lucide-react';

export const Disagree: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <section
      id="disagree-without-hating"
      className="relative py-28 px-6 sm:px-12 max-w-7xl mx-auto border-t border-[var(--border-subtle)] overflow-hidden"
    >
      {/* Header */}
      <div className="space-y-4 max-w-4xl mb-16">
        <div className="flex items-center gap-2 text-xs font-mono-code text-[#488961] uppercase tracking-widest">
          <HeartHandshake className="w-3.5 h-3.5" />
          <span>07 // INTELLECTUAL OPENNESS & CIVIL DISCOURSE</span>
        </div>

        <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif-title font-normal tracking-tight text-[var(--text-primary)] leading-[1.15]">
          {DISAGREE_WITHOUT_HATING.headline}
        </h2>

        <p className="text-base sm:text-lg text-[var(--text-secondary)] font-editorial italic">
          “{DISAGREE_WITHOUT_HATING.lead}”
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Column: Interactive Perspectives Accordion */}
        <div className="lg:col-span-7 space-y-4">
          {DISAGREE_WITHOUT_HATING.perspectives.map((item, idx) => {
            const isExpanded = expandedIndex === idx;

            return (
              <motion.div
                key={idx}
                onClick={() => setExpandedIndex(isExpanded ? null : idx)}
                data-cursor="explore"
                className={`p-5 sm:p-6 rounded-2xl cursor-pointer transition-all duration-300 border ${
                  isExpanded
                    ? 'bg-[var(--bg-surface-elevated)] border-[#488961]/60 shadow-lg ring-1 ring-[#488961]/20'
                    : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:border-[#488961]/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Scale className="w-4 h-4 text-[#488961] shrink-0" />
                    <h3 className="text-base sm:text-lg font-serif-title font-semibold text-[var(--text-primary)]">
                      {item.subject}
                    </h3>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 text-[var(--text-tertiary)] transition-transform duration-300 shrink-0 ${
                      isExpanded ? 'rotate-90 text-[#488961]' : ''
                    }`}
                  />
                </div>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="pt-4 mt-3 border-t border-[var(--border-subtle)] text-sm text-[var(--text-secondary)] leading-relaxed font-light"
                    >
                      {item.nuance}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Right Column: Editorial Portrait Card with Soft Mist & Conviction Tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 lg:sticky lg:top-28 space-y-4"
        >
          <div className="relative group rounded-3xl p-3 bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] shadow-xl overflow-hidden">
            {/* Soft Radiant Glow Mist */}
            <div className="absolute -inset-4 bg-gradient-to-br from-[#488961]/20 via-[#cf6d17]/15 to-transparent rounded-3xl blur-2xl pointer-events-none group-hover:opacity-100 transition-opacity opacity-80" />

            <div className="relative z-10 overflow-hidden rounded-2xl aspect-[4/5] bg-[#ece8df]">
              <img
                src={USER_IMAGES.photoPortrait2}
                alt="Akash Sankar - Character & Conviction"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/20 pointer-events-none" />

              {/* Floating Top Badge */}
              <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white text-[11px] font-mono-code">
                <ShieldCheck className="w-3 h-3 text-[#cf6d17]" />
                <span>INTELLECTUAL CALM</span>
              </div>

              {/* Floating Bottom Card */}
              <div className="absolute bottom-4 inset-x-4 z-20 p-3.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/15 text-white space-y-1">
                <p className="text-xs font-mono-code text-[#488961] font-semibold flex items-center gap-1">
                  <Compass className="w-3 h-3 text-[#cf6d17]" />
                  <span>DHARMA & REASON</span>
                </p>
                <p className="text-xs text-white/90 font-light leading-relaxed">
                  Engaging opposing positions not with malice, but by dismantling faulty premises with facts and strategic clarity.
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-center text-xs font-mono-code text-[var(--text-tertiary)]">
            AKASH SANKAR // DIALOGUE & CONVICTION
          </div>
        </motion.div>
      </div>
    </section>
  );
};
