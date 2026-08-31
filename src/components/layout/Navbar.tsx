import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Compass, Sparkles } from 'lucide-react';

interface NavbarProps {
  // No theme toggle needed for permanent refined light theme
}

const NAV_ITEMS = [
  { label: 'HOME', targetId: 'hero' },
  { label: 'IDENTITY', targetId: 'who-am-i' },
  { label: 'MIND', targetId: 'how-my-mind-works' },
  { label: 'IDEAS', targetId: 'intellectual-interests' },
  { label: 'POLITICS', targetId: 'politics-worldview' },
  { label: 'LAW', targetId: 'law-cases' },
  { label: 'CREATIVE', targetId: 'creative-side' },
  { label: 'TECH', targetId: 'technology-builder' },
  { label: 'NOW', targetId: 'currently-exploring' },
];

export const Navbar: React.FC<NavbarProps> = () => {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Section intersection detection
      const sectionElements = NAV_ITEMS.map((item) => document.getElementById(item.targetId));
      const scrollPosition = window.scrollY + 250;

      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const el = sectionElements[i];
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(NAV_ITEMS[i].targetId);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setIsMobileOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="fixed top-5 left-0 right-0 z-50 flex justify-center px-4 sm:px-6 pointer-events-none">
        <motion.nav
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={`pointer-events-auto flex items-center justify-between gap-2 sm:gap-6 px-5 sm:px-7 py-2.5 rounded-full transition-all duration-300 ${
            isScrolled
              ? 'bg-[var(--bg-glass)] backdrop-blur-xl border border-[#cf6d17]/30 shadow-lg'
              : 'bg-[var(--bg-surface)]/80 backdrop-blur-md border border-[var(--border-subtle)] shadow-sm'
          }`}
        >
          {/* Logo / Monogram */}
          <button
            onClick={() => scrollTo('hero')}
            className="flex items-center gap-2 text-left group focus:outline-none"
            data-cursor="hover"
            aria-label="Akash Sankar Home"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#cf6d17] group-hover:scale-150 transition-transform duration-300 shadow-sm" />
            <span className="font-display text-sm tracking-wider font-bold text-[var(--text-primary)]">
              AKASH SANKAR
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.targetId;
              return (
                <button
                  key={item.targetId}
                  onClick={() => scrollTo(item.targetId)}
                  data-cursor="hover"
                  className={`relative px-3 py-1 text-xs font-mono-code tracking-wider rounded-full transition-colors duration-200 ${
                    isActive
                      ? 'text-[#cf6d17] font-bold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-[#cf6d17]/10 rounded-full -z-10 border border-[#cf6d17]/30"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Mobile Hamburger */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="p-1.5 rounded-full text-[var(--text-primary)] hover:bg-[#cf6d17]/10 transition-colors"
              aria-label="Open menu"
            >
              {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </motion.nav>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-4 top-20 z-50 p-6 rounded-3xl bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] shadow-2xl backdrop-blur-xl lg:hidden flex flex-col gap-3"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)] text-xs font-mono-code text-[#cf6d17]">
              <span>NAVIGATION ARCHIVE</span>
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.targetId}
                onClick={() => scrollTo(item.targetId)}
                className={`py-2 text-left text-sm font-mono-code tracking-wider transition-colors ${
                  activeSection === item.targetId ? 'text-[#cf6d17] font-bold' : 'text-[var(--text-secondary)]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
