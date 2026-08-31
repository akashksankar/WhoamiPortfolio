import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LANDMARK_CASES } from '../../data/content';
import { LawCase } from '../../types';
import { Scale, X, Quote, Sparkles, BookOpen } from 'lucide-react';

export const LawCases: React.FC = () => {
  const [selectedCase, setSelectedCase] = useState<LawCase | null>(null);

  return (
    <section
      id="law-cases"
      className="relative py-28 px-6 sm:px-12 max-w-7xl mx-auto border-t border-[var(--border-subtle)]"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono-code text-[#618bc3] uppercase tracking-widest">
            <Scale className="w-3.5 h-3.5" />
            <span>08 // CONSTITUTIONAL JURISPRUDENCE</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-serif-title tracking-tight text-[var(--text-primary)]">
            CASES THAT INTEREST ME
          </h2>
        </div>
        <p className="text-sm text-[var(--text-secondary)] max-w-md">
          Judgments are not dry statutes; they are epic philosophical battles over personal dignity, federal balance, and the limits of state power.
        </p>
      </div>

      {/* Case Study Wall Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {LANDMARK_CASES.map((item) => (
          <motion.div
            key={item.id}
            onClick={() => setSelectedCase(item)}
            data-cursor="read"
            className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[#618bc3]/60 hover:bg-[var(--bg-surface-elevated)] transition-all cursor-pointer flex flex-col justify-between group shadow-sm hover:shadow-xl"
            whileHover={{ y: -4 }}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono-code text-[var(--text-tertiary)]">
                <span className="text-[#618bc3] font-bold">{item.year}</span>
                <span>{item.citation}</span>
              </div>
              <h3 className="text-lg font-serif-title font-semibold text-[var(--text-primary)] group-hover:text-[#618bc3] transition-colors leading-snug">
                {item.caseName}
              </h3>
              <p className="text-xs text-[var(--text-secondary)] line-clamp-3 leading-relaxed font-light">
                {item.coreIssue}
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-mono-code text-[var(--text-tertiary)] group-hover:text-[var(--text-primary)]">
              <span>EXPLORE CASE</span>
              <BookOpen className="w-3.5 h-3.5 text-[#618bc3]" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Interactive Case Detail Modal / Drawer */}
      <AnimatePresence>
        {selectedCase && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-focus)] p-6 sm:p-10 shadow-2xl space-y-6"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedCase(null)}
                data-cursor="hover"
                aria-label="Close dialog"
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-[var(--text-primary)] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Case Header */}
              <div className="space-y-2 pr-10">
                <div className="flex items-center gap-2 text-xs font-mono-code text-[#618bc3]">
                  <span>{selectedCase.year}</span>
                  <span>·</span>
                  <span>{selectedCase.citation}</span>
                </div>
                <h3 className="text-2xl sm:text-4xl font-serif-title font-bold text-[var(--text-primary)]">
                  {selectedCase.caseName}
                </h3>
              </div>

              {/* Core Issue */}
              <div className="p-5 rounded-2xl bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] space-y-1.5">
                <span className="text-xs font-mono-code text-[#d88939] uppercase tracking-wider">
                  // CORE ISSUE
                </span>
                <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed font-light">
                  {selectedCase.coreIssue}
                </p>
              </div>

              {/* Why it interests me */}
              <div className="space-y-1.5">
                <span className="text-xs font-mono-code text-[#618bc3] uppercase tracking-wider">
                  // WHY IT INTERESTS ME
                </span>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed font-light">
                  {selectedCase.whyItInterestsMe}
                </p>
              </div>

              {/* Constitutional Principle */}
              <div className="space-y-1.5">
                <span className="text-xs font-mono-code text-[#488961] uppercase tracking-wider">
                  // CONSTITUTIONAL PRINCIPLE
                </span>
                <p className="text-sm sm:text-base text-[var(--text-primary)] font-semibold leading-relaxed">
                  {selectedCase.constitutionalPrinciple}
                </p>
              </div>

              {/* Bench Quote */}
              {selectedCase.benchQuote && (
                <div className="p-5 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] flex items-start gap-3">
                  <Quote className="w-5 h-5 text-[#d88939] shrink-0 mt-1" />
                  <p className="text-sm sm:text-base font-editorial italic text-[var(--text-primary)]">
                    “{selectedCase.benchQuote}”
                  </p>
                </div>
              )}

              {/* Articles Tagged */}
              <div className="pt-2 flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono-code text-[var(--text-tertiary)] mr-2 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#d88939]" /> ARTICLES / DOCTRINES:
                </span>
                {selectedCase.keyArticles.map((art, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-full bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-xs font-mono-code text-[var(--text-secondary)]"
                  >
                    {art}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
