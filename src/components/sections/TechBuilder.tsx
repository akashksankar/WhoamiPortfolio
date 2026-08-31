import React from 'react';
import { motion } from 'motion/react';
import { TECH_BUILDER_DATA, USER_IMAGES } from '../../data/content';
import { Code, Cpu, Layers, Sparkles, Terminal, Laptop } from 'lucide-react';

export const TechBuilder: React.FC = () => {
  return (
    <section
      id="technology-builder"
      className="relative py-28 px-6 sm:px-12 max-w-7xl mx-auto border-t border-[var(--border-subtle)] overflow-hidden"
    >
      {/* Header */}
      <div className="max-w-3xl space-y-4 mb-16">
        <div className="flex items-center gap-2 text-xs font-mono-code text-[#2a5288] uppercase tracking-widest">
          <Terminal className="w-3.5 h-3.5" />
          <span>11 // COMPUTATIONAL MEDIUM & TECH EXPERIMENTS</span>
        </div>

        <h2 className="text-4xl sm:text-6xl font-serif-title tracking-tight text-[var(--text-primary)]">
          {TECH_BUILDER_DATA.title}
        </h2>

        <p className="text-base sm:text-lg font-editorial italic text-[#cf6d17]">
          “{TECH_BUILDER_DATA.subtitle}”
        </p>

        <p className="text-sm sm:text-base text-[var(--text-secondary)] font-light leading-relaxed">
          {TECH_BUILDER_DATA.lead}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Column: Portrait of Modern Builder in Element with Ambient Glow Mist */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 lg:sticky lg:top-28 space-y-4"
        >
          <div className="relative group rounded-3xl p-3 bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] shadow-xl overflow-hidden">
            {/* Ambient Sapphire & Saffron Glow Mist */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#2a5288]/25 via-[#cf6d17]/15 to-transparent rounded-3xl blur-2xl pointer-events-none group-hover:opacity-100 transition-opacity opacity-80" />

            <div className="relative z-10 overflow-hidden rounded-2xl aspect-[4/5] bg-[#ece8df]">
              <img
                src={USER_IMAGES.photoPortrait3}
                alt="Akash Sankar - In Everyday Element"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/20 pointer-events-none" />

              {/* Floating Top Badge */}
              <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white text-[11px] font-mono-code">
                <Laptop className="w-3 h-3 text-[#2a5288]" />
                <span>BUILDER ARCHIVE</span>
              </div>

              {/* Floating Bottom Card */}
              <div className="absolute bottom-4 inset-x-4 z-20 p-3.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/15 text-white space-y-1">
                <p className="text-xs font-mono-code text-[#cf6d17] font-semibold flex items-center gap-1">
                  <Terminal className="w-3 h-3 text-[#cf6d17]" />
                  <span>MODERN TOOLS · TIMELESS INQUIRY</span>
                </p>
                <p className="text-xs text-white/90 font-light leading-relaxed">
                  Leveraging AI, code, and systems design to experiment and turn complex ideas into tangible artifacts.
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-center text-xs font-mono-code text-[var(--text-tertiary)]">
            AKASH SANKAR // COMPUTATION & CREATIVITY
          </div>
        </motion.div>

        {/* Right Column: Grid of builder explorations */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {TECH_BUILDER_DATA.explorations.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[#2a5288]/40 hover:bg-[var(--bg-surface-elevated)] transition-all space-y-3 shadow-sm"
            >
              <div className="w-10 h-10 rounded-2xl bg-[#2a5288]/10 border border-[#2a5288]/30 flex items-center justify-center text-[#2a5288]">
                {idx === 0 ? <Cpu className="w-5 h-5" /> : idx === 1 ? <Sparkles className="w-5 h-5" /> : idx === 2 ? <Layers className="w-5 h-5" /> : <Code className="w-5 h-5" />}
              </div>

              <h3 className="text-lg font-serif-title font-semibold text-[var(--text-primary)]">
                {item.title}
              </h3>

              <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-light leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
