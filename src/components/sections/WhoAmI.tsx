import React, { useState } from 'react';
import { motion } from 'motion/react';
import { WHO_AM_I_DATA, USER_IMAGES, IDENTITY_LABELS } from '../../data/content';
import { HelpCircle, ArrowRight, Compass, Sparkles, Filter, CheckCircle } from 'lucide-react';

const CATEGORIES = [
  'All',
  'Tech & AI',
  'Statecraft & Law',
  'Mind & Philosophy',
  'Culture & Society',
  'Creation & Learning'
] as const;

export const WhoAmI: React.FC = () => {
  const [activeInquiry, setActiveInquiry] = useState<number | null>(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeLabelId, setActiveLabelId] = useState<string | null>(IDENTITY_LABELS[0].id);

  const filteredLabels = selectedCategory === 'All'
    ? IDENTITY_LABELS
    : IDENTITY_LABELS.filter((item) => item.category === selectedCategory);

  const activeLabel = IDENTITY_LABELS.find((l) => l.id === activeLabelId) || IDENTITY_LABELS[0];

  return (
    <section
      id="who-am-i"
      className="relative py-24 px-6 sm:px-12 max-w-7xl mx-auto border-t border-[var(--border-subtle)] overflow-hidden"
    >
      {/* Section Tag */}
      <div className="flex items-center gap-2 mb-8 text-xs font-mono-code tracking-widest text-[#cf6d17] uppercase">
        <span className="w-6 h-[1px] bg-[#cf6d17]" />
        <span>01 // IDENTITY & CONVICTION</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-16">
        {/* Left Column: Portrait Cutout with Soft Glow Mist */}
        <div className="lg:col-span-4 relative flex flex-col items-center justify-center">
          <div className="relative w-full max-w-[300px] sm:max-w-[340px] flex items-center justify-center">
            {/* Ambient Radial Glow */}
            <div className="absolute inset-0 bg-radial from-[#cf6d17]/20 via-[#2a5288]/10 to-transparent rounded-full blur-2xl pointer-events-none" />
            
            {/* Soft Cutout Image */}
            <div className="relative z-10 cutout-soft-bottom">
              <img
                src={USER_IMAGES.profileCutout}
                alt="Akash Sankar Profile"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain cutout-glow-warm"
              />
            </div>
          </div>

          <div className="mt-4 px-4 py-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-center shadow-sm w-full max-w-[280px]">
            <p className="text-xs font-mono-code font-semibold text-[#cf6d17]">AKASH SANKAR</p>
            <p className="text-[11px] text-[var(--text-tertiary)] font-mono-code">Rooted in Bharat · Open to Truth</p>
          </div>
        </div>

        {/* Center/Right Column: Editorial Bio & Inquiries */}
        <div className="lg:col-span-8 space-y-6">
          <div className="space-y-2">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif-title tracking-tight text-[var(--text-primary)]">
              {WHO_AM_I_DATA.headline}
            </h2>
            <p className="text-sm font-mono-code tracking-wider text-[#2a5288] font-medium uppercase">
              {WHO_AM_I_DATA.lead}
            </p>
          </div>

          <div className="space-y-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed font-light">
            {WHO_AM_I_DATA.paragraphs.map((p, idx) => (
              <p key={idx} className="transition-colors hover:text-[var(--text-primary)]">
                {p}
              </p>
            ))}
          </div>

          {/* Interactive Four Core Inquiries */}
          <div className="pt-2 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono-code tracking-wider text-[var(--text-tertiary)] uppercase">
              <HelpCircle className="w-4 h-4 text-[#cf6d17]" />
              <span>THE FOUR CORE DIALECTICAL INQUIRIES</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {WHO_AM_I_DATA.inquiries.map((item, idx) => {
                const isSelected = activeInquiry === idx;
                return (
                  <motion.div
                    key={idx}
                    onClick={() => setActiveInquiry(isSelected ? null : idx)}
                    data-cursor="explore"
                    className={`p-4 rounded-2xl cursor-pointer transition-all duration-300 border ${
                      isSelected
                        ? 'bg-[var(--bg-surface-elevated)] border-[#cf6d17]/60 shadow-md ring-1 ring-[#cf6d17]/30'
                        : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:border-[#cf6d17]/40'
                    }`}
                    whileHover={{ y: -2 }}
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-base sm:text-lg font-serif-title font-semibold text-[var(--text-primary)]">
                        {item.question}
                      </h3>
                      <ArrowRight
                        className={`w-3.5 h-3.5 transition-transform duration-300 ${
                          isSelected ? 'rotate-90 text-[#cf6d17]' : 'text-[var(--text-tertiary)]'
                        }`}
                      />
                    </div>

                    {isSelected && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="pt-2 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-subtle)] mt-2"
                      >
                        {item.explanation}
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] space-y-1.5 shadow-sm">
            <p className="text-xs font-mono-code text-[#cf6d17] uppercase font-semibold flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" />
              <span>Core Tenet</span>
            </p>
            <p className="text-sm sm:text-base font-editorial italic text-[var(--text-primary)]">
              “{WHO_AM_I_DATA.closingNote}”
            </p>
          </div>
        </div>
      </div>

      {/* 20 Core Identity & Interest Archetypes Matrix */}
      <div className="p-6 sm:p-10 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono-code text-[#cf6d17] uppercase tracking-wider font-semibold">
              <Sparkles className="w-4 h-4 text-[#cf6d17]" />
              <span>CORE ARCHETYPES & INTELLECTUAL INTERESTS ({IDENTITY_LABELS.length})</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif-title font-bold text-[var(--text-primary)]">
              Labels, Roles & Vectors of Curiosity
            </h3>
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 text-xs font-mono-code rounded-full transition-all border ${
                  selectedCategory === cat
                    ? 'bg-[#cf6d17] text-white border-[#cf6d17] shadow-sm'
                    : 'bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
          {filteredLabels.map((item) => {
            const isSelected = activeLabelId === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveLabelId(item.id)}
                data-cursor="explore"
                className={`p-3 rounded-xl text-left transition-all border ${
                  isSelected
                    ? 'bg-[var(--bg-surface-elevated)] shadow-md ring-1'
                    : 'bg-[var(--bg-surface-elevated)]/60 hover:bg-[var(--bg-surface-elevated)] hover:border-[#cf6d17]/40'
                }`}
                style={{
                  borderColor: isSelected ? item.color : 'var(--border-subtle)',
                  // @ts-ignore
                  ringColor: item.color
                }}
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-[10px] font-mono-code text-[var(--text-tertiary)] truncate">
                    {item.category}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-mono-code font-bold text-[var(--text-primary)] leading-tight">
                  {item.label}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Badge Detailed Perspective Inspector */}
        {activeLabel && (
          <motion.div
            key={activeLabel.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="p-5 rounded-2xl bg-[var(--bg-surface-elevated)] border border-[#cf6d17]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: activeLabel.color }} />
                <span className="text-sm font-mono-code font-bold text-[#cf6d17]">
                  {activeLabel.label}
                </span>
                <span className="text-xs font-mono-code text-[var(--text-tertiary)] px-2 py-0.5 rounded-md bg-[var(--bg-primary)] border border-[var(--border-subtle)]">
                  {activeLabel.category}
                </span>
              </div>
              <p className="text-sm text-[var(--text-secondary)] font-light leading-relaxed">
                {activeLabel.tagline}
              </p>
            </div>
            <div className="shrink-0 flex items-center gap-1.5 text-xs font-mono-code text-[#488961] font-semibold">
              <CheckCircle className="w-4 h-4" />
              <span>ACTIVE PERSPECTIVE</span>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

