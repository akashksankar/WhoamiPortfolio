import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HERO_DATA, USER_IMAGES, IDENTITY_LABELS } from '../../data/content';
import { MindScene } from '../three/MindScene';
import { ChevronDown, Sparkles, Compass, ShieldCheck, Tag } from 'lucide-react';

export const Hero: React.FC = () => {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % HERO_DATA.rotatingWords.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  const handleScrollDown = () => {
    const nextSection = document.getElementById('who-am-i');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[95vh] w-full flex flex-col justify-between items-center px-6 sm:px-12 pt-28 pb-6 overflow-hidden"
    >
      {/* Interactive 3D Mind Scene in Background */}
      <MindScene theme="light" className="z-0 opacity-70" />

      {/* Atmospheric Warm Radiant Glow Mist */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[650px] h-[650px] bg-gradient-to-tr from-[#cf6d17]/15 via-[#2a5288]/10 to-transparent rounded-full blur-3xl pointer-events-none z-0" />

      {/* Top Tagline / Domain Marker */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.1 }}
        className="z-10 flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass)] text-[11px] font-mono-code tracking-widest text-[var(--text-secondary)] shadow-sm"
      >
        <Sparkles className="w-3.5 h-3.5 text-[#cf6d17]" />
        <span>BHARAT // CIVILISATION · STATECRAFT · INTELLECT</span>
      </motion.div>

      {/* Main Hero Split Grid */}
      <div className="z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center my-auto py-2">
        {/* Left Column: Bold Typography & Manifesto */}
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-3"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#cf6d17]/10 border border-[#cf6d17]/30 text-xs font-mono-code text-[#cf6d17] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>INDIAN NATIONALIST & THINKER</span>
            </div>

            <h1 className="text-5xl sm:text-7xl md:text-8xl font-display font-black tracking-tight text-[var(--text-primary)] leading-[0.95]">
              {HERO_DATA.name}
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-lg sm:text-2xl font-editorial italic text-[var(--text-secondary)] leading-relaxed max-w-2xl"
          >
            “{HERO_DATA.tagline}”
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-sm sm:text-base text-[var(--text-secondary)] font-light leading-relaxed max-w-xl"
          >
            {HERO_DATA.subtitle}
          </motion.p>

          {/* Rotating Domains Pill */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1"
          >
            <span className="text-xs font-mono-code text-[var(--text-tertiary)] uppercase tracking-wider">
              CORE FOCUS //
            </span>
            <div className="h-9 flex items-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={HERO_DATA.rotatingWords[wordIndex]}
                  initial={{ y: 20, opacity: 0, filter: 'blur(3px)' }}
                  animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                  exit={{ y: -20, opacity: 0, filter: 'blur(3px)' }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="px-4 py-1 rounded-full bg-[var(--bg-surface-elevated)] border border-[#cf6d17]/40 shadow-sm"
                >
                  <span className="text-xs sm:text-sm font-mono-code font-bold tracking-wider text-[#cf6d17]">
                    {HERO_DATA.rotatingWords[wordIndex]}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Hero PNG Cutout with Soft Glow Mist & Ambient Framing */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          className="lg:col-span-5 relative flex items-center justify-center"
        >
          {/* Circular halo background aura */}
          <div className="absolute w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-gradient-to-b from-[#cf6d17]/20 via-[#2a5288]/15 to-transparent blur-2xl pointer-events-none" />

          {/* Decorative subtle border aura */}
          <div className="absolute w-[280px] sm:w-[360px] h-[280px] sm:h-[360px] rounded-full border border-[#cf6d17]/25 animate-pulse pointer-events-none" />

          {/* Cutout Image with soft bottom mask and drop shadow */}
          <div className="relative z-10 max-w-[340px] sm:max-w-[420px] cutout-soft-bottom">
            <img
              src={USER_IMAGES.heroCutout}
              alt="Akash Sankar"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-contain cutout-glow-warm select-none"
            />
          </div>

          {/* Subtle floating badge */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="absolute bottom-6 right-2 sm:right-6 z-20 px-3 py-1.5 rounded-2xl bg-[var(--bg-glass)] border border-[var(--border-subtle)] shadow-lg backdrop-blur-md flex items-center gap-2 text-xs font-mono-code text-[var(--text-primary)]"
          >
            <Compass className="w-3.5 h-3.5 text-[#cf6d17]" />
            <span>AKASH SANKAR // ARCHIVE</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Identity Badges Marquee Strip */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="z-10 w-full max-w-7xl mx-auto my-3 overflow-hidden py-2 border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 backdrop-blur-sm rounded-2xl"
      >
        <div className="flex items-center gap-4 animate-marquee whitespace-nowrap">
          {IDENTITY_LABELS.concat(IDENTITY_LABELS).map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono-code bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] hover:border-[#cf6d17]/40 transition-colors shrink-0 cursor-default"
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="font-semibold text-[var(--text-primary)]">{item.label}</span>
              <span className="text-[10px] text-[var(--text-tertiary)]">• {item.category}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Bottom Scroll Prompt */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="z-10 flex flex-col items-center gap-2 pt-1"
      >
        <button
          onClick={handleScrollDown}
          data-cursor="explore"
          className="group flex flex-col items-center gap-1 text-xs font-mono-code tracking-widest text-[var(--text-tertiary)] hover:text-[#cf6d17] transition-colors focus:outline-none"
        >
          <span>{HERO_DATA.scrollIndicator}</span>
          <ChevronDown className="w-4 h-4 text-[#cf6d17] group-hover:translate-y-1 transition-transform animate-bounce" />
        </button>
      </motion.div>
    </section>
  );
};

