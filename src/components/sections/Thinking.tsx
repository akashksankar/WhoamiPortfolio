import React from 'react';
import { motion } from 'motion/react';
import { THINKING_METHODOLOGY, USER_IMAGES } from '../../data/content';
import { GitCommit, ArrowDown, Sparkles, Brain } from 'lucide-react';

export const Thinking: React.FC = () => {
  return (
    <section
      id="my-way-of-thinking"
      className="relative py-28 px-6 sm:px-12 max-w-7xl mx-auto border-t border-[var(--border-subtle)] overflow-hidden"
    >
      {/* Header */}
      <div className="max-w-3xl space-y-4 mb-16">
        <div className="flex items-center gap-2 text-xs font-mono-code text-[#cf6d17] uppercase tracking-widest">
          <GitCommit className="w-3.5 h-3.5" />
          <span>05 // EPISTEMOLOGY & METHOD</span>
        </div>
        <h2 className="text-4xl sm:text-6xl font-serif-title tracking-tight text-[var(--text-primary)]">
          MY WAY OF THINKING
        </h2>
        <p className="text-base text-[var(--text-secondary)] font-light">
          A disciplined intellectual pipeline designed to guard against confirmation bias and premature certainty.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Column: Contemplative Portrait Card with Ambient Glow Mist */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 lg:sticky lg:top-28 space-y-4"
        >
          <div className="relative group rounded-3xl p-3 bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] shadow-xl overflow-hidden">
            {/* Ambient Warm Radiant Glow */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#cf6d17]/25 via-[#2a5288]/15 to-transparent rounded-3xl blur-2xl pointer-events-none group-hover:opacity-100 transition-opacity opacity-75" />

            <div className="relative z-10 overflow-hidden rounded-2xl aspect-[4/5] bg-[#ece8df]">
              <img
                src={USER_IMAGES.photoPortrait1}
                alt="Akash Sankar - Contemplative Study"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />

              {/* Floating Top Tag */}
              <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white text-[11px] font-mono-code">
                <Brain className="w-3 h-3 text-[#cf6d17]" />
                <span>FIRST PRINCIPLES</span>
              </div>

              {/* Floating Bottom Annotation */}
              <div className="absolute bottom-4 inset-x-4 z-20 p-3.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/15 text-white space-y-1">
                <p className="text-xs font-mono-code text-[#cf6d17] font-semibold flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>DIALECTICAL RIGOUR</span>
                </p>
                <p className="text-xs text-white/90 font-light leading-relaxed">
                  Steelmaning counter-hypotheses before arriving at any conviction.
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-center text-xs font-mono-code text-[var(--text-tertiary)]">
            AKASH SANKAR // EPISTEMIC ARCHIVE
          </div>
        </motion.div>

        {/* Right Column: Vertical Step Timeline */}
        <div className="lg:col-span-7 space-y-8">
          <div className="relative pl-6 sm:pl-10 border-l border-[var(--border-subtle)] space-y-8">
            {THINKING_METHODOLOGY.steps.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative group"
              >
                {/* Step Node Marker */}
                <div className="absolute -left-[31px] sm:-left-[47px] top-2 w-4 h-4 rounded-full bg-[var(--bg-primary)] border-2 border-[#cf6d17] group-hover:scale-125 transition-transform" />

                <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[#cf6d17]/50 hover:bg-[var(--bg-surface-elevated)] transition-all space-y-2 shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono-code text-[#cf6d17] font-bold">
                      STAGE {step.number}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-serif-title font-semibold text-[var(--text-primary)]">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed font-light">
                    {step.description}
                  </p>
                </div>

                {/* Connecting Arrow for intermediate steps */}
                {idx < THINKING_METHODOLOGY.steps.length - 1 && (
                  <div className="flex justify-start pl-6 pt-3 text-[var(--text-tertiary)] opacity-30">
                    <ArrowDown className="w-4 h-4" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Epistemic Humility Callout Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-surface-elevated)] border border-[#cf6d17]/30 text-center space-y-3 shadow-md"
          >
            <p className="text-xs font-mono-code tracking-widest text-[#cf6d17] uppercase font-semibold">
              EPISTEMIC HUMILITY
            </p>
            <p className="text-lg sm:text-xl font-editorial italic text-[var(--text-primary)] leading-relaxed">
              {THINKING_METHODOLOGY.quote}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
