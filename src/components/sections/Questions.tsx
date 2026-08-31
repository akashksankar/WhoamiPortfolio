import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { QUESTIONS_I_KEEP_ASKING } from '../../data/content';
import { HelpCircle, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

export const Questions: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % QUESTIONS_I_KEEP_ASKING.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % QUESTIONS_I_KEEP_ASKING.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + QUESTIONS_I_KEEP_ASKING.length) % QUESTIONS_I_KEEP_ASKING.length);
  };

  return (
    <section
      id="questions-i-keep-asking"
      className="relative py-32 px-6 sm:px-12 min-h-[700px] flex flex-col justify-between max-w-6xl mx-auto border-t border-[var(--border-subtle)] overflow-hidden"
    >
      {/* Header Tag */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-mono-code text-[#9d4256] uppercase tracking-widest">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>04 // UNRESOLVED INQUIRIES</span>
        </div>
        <div className="text-xs font-mono-code text-[var(--text-tertiary)]">
          {String(currentIndex + 1).padStart(2, '0')} / {String(QUESTIONS_I_KEEP_ASKING.length).padStart(2, '0')}
        </div>
      </div>

      {/* Main Signature Display */}
      <div className="my-16 sm:my-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -30, filter: 'blur(8px)' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            <span className="text-xs font-mono-code tracking-widest text-[#d88939] uppercase">
              QUESTION IN FOCUS
            </span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-serif-title font-normal tracking-tight text-[var(--text-primary)] leading-[1.15]">
              “{QUESTIONS_I_KEEP_ASKING[currentIndex]}”
            </h2>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Interactive Controls & Progress Indicators */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-[var(--border-subtle)]">
        {/* Scrub Dots */}
        <div className="flex items-center gap-2">
          {QUESTIONS_I_KEEP_ASKING.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setCurrentIndex(idx);
                setIsPlaying(false);
              }}
              data-cursor="hover"
              aria-label={`Jump to question ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                currentIndex === idx
                  ? 'w-8 bg-[#d88939]'
                  : 'w-2 bg-[var(--border-subtle)] hover:bg-[var(--text-tertiary)]'
              }`}
            />
          ))}
        </div>

        {/* Playback & Navigation Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            data-cursor="hover"
            aria-label={isPlaying ? 'Pause autoplay' : 'Resume autoplay'}
            className="p-2.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <button
            onClick={handlePrev}
            data-cursor="hover"
            aria-label="Previous question"
            className="p-2.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleNext}
            data-cursor="hover"
            aria-label="Next question"
            className="p-2.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
