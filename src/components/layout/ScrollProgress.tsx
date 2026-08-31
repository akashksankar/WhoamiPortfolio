import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001
  });

  const [percentage, setPercentage] = useState(0);

  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      setPercentage(Math.round(latest * 100));
    });
  }, [scrollYProgress]);

  return (
    <>
      {/* Top thin line */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#d88939] via-[#618bc3] to-[#8e78ca] z-[9000] origin-left"
        style={{ scaleX }}
      />

      {/* Floating Exploration Indicator (bottom-right desktop) */}
      <div className="fixed bottom-6 right-6 z-40 hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--bg-glass)] backdrop-blur-md border border-[var(--border-subtle)] text-[11px] font-mono-code text-[var(--text-tertiary)] shadow-lg">
        <span className="w-1.5 h-1.5 rounded-full bg-[#d88939] animate-pulse" />
        <span>MIND DEPTH:</span>
        <span className="text-[var(--text-primary)] font-semibold">{percentage}%</span>
      </div>
    </>
  );
};
