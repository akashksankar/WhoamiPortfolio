import React from 'react';
import { FOOTER_DATA } from '../../data/content';
import { ArrowUpRight, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="relative py-24 px-6 md:px-12 border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] overflow-hidden">
      {/* Background ambient accent */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#d88939]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto flex flex-col justify-between min-h-[300px]">
        {/* Large Statement */}
        <div className="space-y-4">
          <p className="text-xs font-mono-code tracking-widest text-[#d88939] uppercase">
            // EPILOGUE
          </p>
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-serif-title font-normal tracking-tight text-[var(--text-primary)]">
            {FOOTER_DATA.quote}
          </h2>
        </div>

        {/* Identity & Links Grid */}
        <div className="pt-16 grid grid-cols-1 md:grid-cols-12 gap-8 items-end border-t border-[var(--border-subtle)]/60">
          <div className="md:col-span-6 space-y-2">
            <div className="font-display text-2xl tracking-widest font-bold text-[var(--text-primary)]">
              {FOOTER_DATA.name}
            </div>
            <p className="text-sm text-[var(--text-secondary)] max-w-sm">
              An interactive personal identity portfolio exploring law, philosophy, political currents, and creative technology.
            </p>
          </div>

          <div className="md:col-span-6 flex flex-wrap items-center gap-4 md:justify-end">
            {FOOTER_DATA.socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="view"
                className="group flex items-center gap-1.5 px-4 py-2 rounded-full border border-[var(--border-subtle)] hover:border-[var(--border-focus)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-elevated)] text-xs font-mono-code text-[var(--text-primary)] transition-all duration-200"
              >
                <span>{social.name}</span>
                {social.name === 'Email' ? (
                  <Mail className="w-3.5 h-3.5 text-[var(--text-tertiary)] group-hover:text-[#d88939] transition-colors" />
                ) : (
                  <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-tertiary)] group-hover:text-[#d88939] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                )}
                {social.placeholderNote && social.placeholderNote !== 'Direct Link' && (
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/5 text-[var(--text-tertiary)]">
                    {social.placeholderNote}
                  </span>
                )}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom copyright notice */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono-code text-[var(--text-tertiary)]">
          <div>{FOOTER_DATA.copyright}</div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500/80 animate-pulse" />
            <span>KERALA · INDIA · UNIVERSE OF IDEAS</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
