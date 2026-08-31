import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowDown } from 'lucide-react';

export const Closing: React.FC = () => {
  return (
    <section
      id="conclusion"
      className="relative py-36 px-6 sm:px-12 max-w-5xl mx-auto text-center border-t border-[var(--border-subtle)] overflow-hidden"
    >
      {/* Background ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#d88939]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 space-y-8 max-w-3xl mx-auto">
        {/* Progression summary pill */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-mono-code tracking-widest text-[#d88939]"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>DESTINATION: UNKNOWN // PURSUIT: ENDLESS</span>
        </motion.div>

        {/* Big Climax Statement */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif-title font-normal tracking-tight text-[var(--text-primary)] leading-[1.1]"
        >
          “I'M STILL FIGURING IT OUT.”
        </motion.h2>

        {/* Poetic subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="text-lg sm:text-2xl font-editorial italic text-[var(--text-secondary)]"
        >
          “And that's probably the most interesting part.”
        </motion.p>
      </div>
    </section>
  );
};
