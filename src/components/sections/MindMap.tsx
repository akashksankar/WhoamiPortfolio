import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MIND_NODES } from '../../data/content';
import { MindNode } from '../../types';
import { Sparkles, Network, ArrowUpRight } from 'lucide-react';

export const MindMap: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<MindNode>(MIND_NODES[0]);
  const [hoveredNode, setHoveredNode] = useState<MindNode | null>(null);

  const activeNode = hoveredNode || selectedNode;

  return (
    <section
      id="how-my-mind-works"
      className="relative py-28 px-6 sm:px-12 max-w-7xl mx-auto border-t border-[var(--border-subtle)]"
    >
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-mono-code text-[#8e78ca] uppercase">
          <Network className="w-3.5 h-3.5" />
          <span>02 // SYNAPTIC ARCHITECTURE</span>
        </div>

        <h2 className="text-4xl sm:text-6xl font-serif-title tracking-tight text-[var(--text-primary)]">
          HOW MY MIND WORKS
        </h2>

        <p className="text-sm sm:text-base text-[var(--text-secondary)]">
          Curiosity is not a linear list; it is a central gravitation field linking law, biology, power, history, and computation.
        </p>
      </div>

      {/* Main Interactive Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Visual Graph Area (Desktop Radial / SVG Canvas) */}
        <div className="lg:col-span-7 relative flex items-center justify-center min-h-[480px] sm:min-h-[560px] rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-hidden p-6">
          {/* Ambient center aura */}
          <div className="absolute w-72 h-72 rounded-full bg-[#d88939]/10 blur-3xl pointer-events-none" />

          {/* SVG Connection Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="-250 -250 500 500">
            {/* Concentric orbital guide circles */}
            <circle r="100" fill="none" stroke="currentColor" className="text-white/5" strokeDasharray="3 3" />
            <circle r="180" fill="none" stroke="currentColor" className="text-white/5" strokeDasharray="4 4" />

            {MIND_NODES.map((node) => {
              const rad = (node.angle * Math.PI) / 180;
              const x = Math.cos(rad) * node.distance;
              const y = Math.sin(rad) * node.distance;
              const isActive = activeNode.id === node.id;

              return (
                <g key={node.id}>
                  <line
                    x1="0"
                    y1="0"
                    x2={x}
                    y2={y}
                    stroke={isActive ? '#d88939' : 'currentColor'}
                    strokeWidth={isActive ? '1.5' : '0.75'}
                    className={isActive ? 'text-[#d88939]' : 'text-white/10'}
                    strokeDasharray={isActive ? 'none' : '2 2'}
                  />
                  {isActive && (
                    <circle cx={x * 0.5} cy={y * 0.5} r="2" fill="#d88939" className="animate-ping" />
                  )}
                </g>
              );
            })}
          </svg>

          {/* Central Anchor Node: CURIOSITY */}
          <div className="absolute z-20 flex flex-col items-center justify-center w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[var(--bg-primary)] border-2 border-[#d88939] shadow-2xl shadow-[#d88939]/20 text-center select-none">
            <Sparkles className="w-4 h-4 text-[#d88939] mb-1 animate-pulse" />
            <span className="text-xs sm:text-sm font-display font-black tracking-widest text-[var(--text-primary)]">
              CURIOSITY
            </span>
            <span className="text-[9px] font-mono-code text-[var(--text-tertiary)]">NEXUS</span>
          </div>

          {/* Satellite Interactive Nodes */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-auto">
            {MIND_NODES.map((node) => {
              const rad = (node.angle * Math.PI) / 180;
              // Scale down slightly on smaller displays
              const dist = node.distance * 0.9;
              const x = Math.cos(rad) * dist;
              const y = Math.sin(rad) * dist;
              const isSelected = activeNode.id === node.id;

              return (
                <button
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  onMouseEnter={() => setHoveredNode(node)}
                  onMouseLeave={() => setHoveredNode(null)}
                  data-cursor="explore"
                  style={{
                    transform: `translate(${x}px, ${y}px)`,
                  }}
                  className={`absolute px-3 py-1.5 rounded-full text-xs font-mono-code tracking-wider transition-all duration-300 transform -translate-x-1/2 -translate-y-1/2 focus:outline-none ${
                    isSelected
                      ? 'bg-[#d88939] text-[#0b0c0e] font-bold scale-110 shadow-lg shadow-[#d88939]/30 z-30'
                      : 'bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-focus)] z-10'
                  }`}
                >
                  {node.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Dynamic Insight Card */}
        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeNode.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-focus)] shadow-2xl space-y-6 relative overflow-hidden"
            >
              {/* Subtle top accent tag */}
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full text-[11px] font-mono-code uppercase bg-[#d88939]/10 text-[#d88939] border border-[#d88939]/30">
                  {activeNode.category}
                </span>
                <span className="text-xs font-mono-code text-[var(--text-tertiary)]">
                  NODE // {activeNode.id.toUpperCase()}
                </span>
              </div>

              <div>
                <h3 className="text-3xl sm:text-4xl font-serif-title font-semibold text-[var(--text-primary)]">
                  {activeNode.label}
                </h3>
                <p className="mt-2 text-base text-[#618bc3] font-editorial italic">
                  “{activeNode.summary}”
                </p>
              </div>

              <div className="text-sm text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-subtle)] pt-4">
                {activeNode.detailedInsight}
              </div>

              <div className="space-y-2 pt-2">
                <p className="text-[11px] font-mono-code tracking-widest text-[var(--text-tertiary)] uppercase">
                  ASSOCIATED INQUIRIES
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeNode.keywords.map((kw, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-md bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-xs font-mono-code text-[var(--text-secondary)]"
                    >
                      #{kw}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs font-mono-code text-[var(--text-tertiary)]">
                <span>Select or hover any node to explore</span>
                <ArrowUpRight className="w-4 h-4 text-[#d88939]" />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
