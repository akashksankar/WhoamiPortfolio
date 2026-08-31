import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CREATIVE_WORKS } from '../../data/content';
import { CreativeWork } from '../../types';
import { Palette, Maximize2, X, Sparkles, Copy, Check } from 'lucide-react';

export const Creative: React.FC = () => {
  const [selectedWork, setSelectedWork] = useState<CreativeWork | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyPrompt = (prompt: string) => {
    navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="creative-side"
      className="relative py-28 px-6 sm:px-12 max-w-7xl mx-auto border-t border-[var(--border-subtle)]"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono-code text-[#d88939] uppercase tracking-widest">
            <Palette className="w-3.5 h-3.5" />
            <span>10 // VISUAL CRAFT & PROMPTCRAFT</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-serif-title tracking-tight text-[var(--text-primary)]">
            THE CREATIVE SIDE
          </h2>
        </div>
        <p className="text-sm text-[var(--text-secondary)] max-w-md">
          Generative AI imagecraft, cinematic 35mm aesthetics, Kerala cultural motifs, and surreal philosophical compositions.
        </p>
      </div>

      {/* Masonry / Grid Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CREATIVE_WORKS.map((work) => (
          <motion.div
            key={work.id}
            onClick={() => setSelectedWork(work)}
            data-cursor="explore"
            className="group relative rounded-3xl overflow-hidden bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-focus)] transition-all cursor-pointer flex flex-col"
            whileHover={{ y: -4 }}
          >
            {/* Image Container */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-black/40">
              <img
                src={work.imageUrl}
                alt={work.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-mono-code">
                  <Maximize2 className="w-3.5 h-3.5" /> EXPAND ARCHIVE
                </span>
              </div>
            </div>

            {/* Info Card Body */}
            <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-serif-title font-semibold text-[var(--text-primary)] group-hover:text-[#d88939] transition-colors">
                  {work.title}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] mt-1.5 line-clamp-2 font-light">
                  {work.concept}
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap gap-1.5">
                {work.tags.slice(0, 3).map((tag, i) => (
                  <span
                    key={i}
                    className="text-[10px] font-mono-code px-2 py-0.5 rounded-md bg-[var(--bg-surface-elevated)] text-[var(--text-tertiary)]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Fullscreen Lightbox & Prompt Inspector Modal */}
      <AnimatePresence>
        {selectedWork && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-lg">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-focus)] shadow-2xl grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedWork(null)}
                data-cursor="hover"
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Column: Big Image Display */}
              <div className="lg:col-span-7 bg-black flex items-center justify-center p-4 relative min-h-[320px]">
                <img
                  src={selectedWork.imageUrl}
                  alt={selectedWork.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-h-[75vh] object-contain rounded-xl"
                />
              </div>

              {/* Right Column: Prompt / Concept Inspector */}
              <div className="lg:col-span-5 p-6 sm:p-8 space-y-6 flex flex-col justify-between overflow-y-auto">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-mono-code text-[#d88939]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>VISUAL METADATA</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-serif-title font-bold text-[var(--text-primary)]">
                    {selectedWork.title}
                  </h3>

                  {/* Concept */}
                  <div className="space-y-1">
                    <span className="text-[11px] font-mono-code text-[var(--text-tertiary)] uppercase tracking-wider">
                      // CONCEPT
                    </span>
                    <p className="text-sm text-[var(--text-secondary)] font-light leading-relaxed">
                      {selectedWork.concept}
                    </p>
                  </div>

                  {/* Mood */}
                  <div className="space-y-1">
                    <span className="text-[11px] font-mono-code text-[var(--text-tertiary)] uppercase tracking-wider">
                      // MOOD & PALETTE
                    </span>
                    <p className="text-xs font-mono-code text-[#618bc3]">
                      {selectedWork.mood}
                    </p>
                  </div>

                  {/* Experiment */}
                  <div className="space-y-1">
                    <span className="text-[11px] font-mono-code text-[var(--text-tertiary)] uppercase tracking-wider">
                      // EXPERIMENTAL OBJECTIVE
                    </span>
                    <p className="text-xs text-[var(--text-secondary)] font-light">
                      {selectedWork.experiment}
                    </p>
                  </div>

                  {/* Prompt Box */}
                  <div className="p-4 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono-code text-[var(--text-tertiary)]">
                      <span>GENERATION PROMPT</span>
                      <button
                        onClick={() => handleCopyPrompt(selectedWork.prompt)}
                        className="flex items-center gap-1 text-[#d88939] hover:underline"
                      >
                        {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copied ? 'COPIED' : 'COPY'}</span>
                      </button>
                    </div>
                    <p className="text-xs font-mono-code text-[var(--text-secondary)] leading-relaxed select-all">
                      {selectedWork.prompt}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[var(--border-subtle)]">
                  {selectedWork.tags.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-xs font-mono-code text-[var(--text-secondary)]"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
