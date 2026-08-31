import React, { useState } from 'react';
import { POLITICAL_DIMENSIONS } from '../../data/content';
import { SlidersHorizontal, Shield, Flag, Landmark } from 'lucide-react';

export const Politics: React.FC = () => {
  // Store exploratory slider values from 0 to 100 for each dimension
  const [sliderValues, setSliderValues] = useState<Record<string, number>>({
    'civilisational-state': 20,
    'national-security': 20,
    'dharmic-pluralism': 20,
    'economic-nationalism': 20,
  });

  const handleSliderChange = (id: string, value: number) => {
    setSliderValues((prev) => ({ ...prev, [id]: value }));
  };

  return (
    <section
      id="politics-worldview"
      className="relative py-28 px-6 sm:px-12 max-w-6xl mx-auto border-t border-[var(--border-subtle)]"
    >
      {/* Header */}
      <div className="max-w-3xl space-y-4 mb-16">
        <div className="flex items-center gap-2 text-xs font-mono-code text-[#cf6d17] uppercase tracking-widest">
          <Flag className="w-3.5 h-3.5" />
          <span>06 // POLITICAL PHILOSOPHY & NATIONAL IDENTITY</span>
        </div>
        <h2 className="text-4xl sm:text-6xl font-serif-title tracking-tight text-[var(--text-primary)]">
          POLITICS, SOVEREIGNTY & STATECRAFT
        </h2>
        <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
          <p className="text-base sm:text-lg font-editorial italic text-[var(--text-primary)]">
            “Grounded in Indian civilisational ethos, strategic realism, and unapologetic national interest.”
          </p>
        </div>
        <p className="text-sm text-[var(--text-secondary)] font-light leading-relaxed">
          My political stance is anchored in Indian right-wing nationalism: affirming Bharat as an ancient civilisational state, championing national security, decolonising institutions, advocating Uniform Civil Code (UCC) with genuine Dharmic equality, and driving rapid free-market economic growth.
        </p>
      </div>

      {/* Interactive Dimensional Sliders / Explorations */}
      <div className="space-y-8">
        {POLITICAL_DIMENSIONS.map((dim) => {
          const val = sliderValues[dim.id] ?? 20;

          return (
            <div
              key={dim.id}
              className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-6 hover:border-[#cf6d17]/40 transition-all shadow-sm"
            >
              {/* Dimension Title */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h3 className="text-lg sm:text-xl font-mono-code font-bold tracking-wider text-[var(--text-primary)]">
                  {dim.dimension}
                </h3>
                <span className="text-xs font-mono-code text-[#cf6d17] flex items-center gap-1.5 font-medium">
                  <Shield className="w-3.5 h-3.5 text-[#cf6d17]" />
                  <span>CORE PILLAR</span>
                </span>
              </div>

              {/* Slider Control */}
              <div className="space-y-2">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={val}
                  onChange={(e) => handleSliderChange(dim.id, Number(e.target.value))}
                  className="w-full h-1.5 bg-[var(--bg-surface-elevated)] rounded-lg appearance-none cursor-pointer accent-[#cf6d17]"
                  aria-label={`Explore ${dim.dimension}`}
                />
                <div className="flex justify-between text-xs font-mono-code text-[var(--text-tertiary)]">
                  <span className={val < 50 ? 'text-[#cf6d17] font-bold' : ''}>{dim.leftPole}</span>
                  <span className={val >= 50 ? 'text-[#2a5288] font-bold' : ''}>{dim.rightPole}</span>
                </div>
              </div>

              {/* Two Poles Explanations */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="p-4 rounded-xl bg-[var(--bg-surface-elevated)] border border-[#cf6d17]/30 space-y-1">
                  <span className="font-mono-code text-[#cf6d17] font-bold uppercase">{dim.leftPole}</span>
                  <p className="text-[var(--text-secondary)]">{dim.leftConcept}</p>
                </div>
                <div className="p-4 rounded-xl bg-[var(--bg-surface-elevated)]/60 border border-[var(--border-subtle)] space-y-1">
                  <span className="font-mono-code text-[var(--text-tertiary)] uppercase">{dim.rightPole}</span>
                  <p className="text-[var(--text-secondary)]">{dim.rightConcept}</p>
                </div>
              </div>

              {/* Inquiry Note */}
              <div className="p-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] flex items-start gap-3">
                <span className="text-xs font-mono-code text-[#cf6d17] font-bold shrink-0">KEY INQUIRY:</span>
                <p className="text-xs sm:text-sm text-[var(--text-primary)] font-editorial italic">
                  “{dim.akashsInquiry}”
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
