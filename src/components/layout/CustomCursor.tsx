import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [cursorType, setCursorType] = useState<string>('default');
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Check touch devices
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      setIsTouchDevice(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      // Check cursor data attribute
      const target = e.target as HTMLElement | null;
      const interactiveEl = target?.closest('[data-cursor]');
      if (interactiveEl) {
        const type = interactiveEl.getAttribute('data-cursor') || 'hover';
        setCursorType(type);
      } else if (target?.closest('a, button, input, [role="button"]')) {
        setCursorType('hover');
      } else {
        setCursorType('default');
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible]);

  if (isTouchDevice || !isVisible) return null;

  const getLabel = () => {
    switch (cursorType) {
      case 'view': return 'VIEW';
      case 'explore': return 'EXPLORE';
      case 'read': return 'READ';
      case 'expand': return 'EXPAND';
      case 'inquire': return 'INQUIRE';
      default: return '';
    }
  };

  const isTextCursor = ['view', 'explore', 'read', 'expand', 'inquire'].includes(cursorType);

  return (
    <>
      {/* Precision Dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[10000] mix-blend-difference"
        animate={{
          x: position.x - 3,
          y: position.y - 3,
          opacity: cursorType === 'hover' || isTextCursor ? 0 : 1,
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 450, mass: 0.1 }}
      >
        <div className="w-1.5 h-1.5 rounded-full bg-white" />
      </motion.div>

      {/* Outer Follower Circle */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] flex items-center justify-center rounded-full"
        animate={{
          x: position.x - (isTextCursor ? 36 : cursorType === 'hover' ? 24 : 12),
          y: position.y - (isTextCursor ? 36 : cursorType === 'hover' ? 24 : 12),
          width: isTextCursor ? 72 : cursorType === 'hover' ? 48 : 24,
          height: isTextCursor ? 72 : cursorType === 'hover' ? 48 : 24,
          backgroundColor: isTextCursor
            ? 'rgba(216, 137, 57, 0.92)'
            : cursorType === 'hover'
            ? 'rgba(255, 255, 255, 0.12)'
            : 'rgba(255, 255, 255, 0.04)',
          borderColor: isTextCursor
            ? 'rgba(216, 137, 57, 1)'
            : cursorType === 'hover'
            ? 'rgba(255, 255, 255, 0.4)'
            : 'rgba(255, 255, 255, 0.25)',
          scale: 1,
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 350, mass: 0.15 }}
        style={{
          borderWidth: '1px',
          borderStyle: 'solid',
        }}
      >
        {isTextCursor && (
          <span className="text-[10px] font-mono-code font-bold tracking-widest text-[#0b0c0e] uppercase">
            {getLabel()}
          </span>
        )}
      </motion.div>
    </>
  );
};
