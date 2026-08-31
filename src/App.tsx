/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import Lenis from 'lenis';
import { CustomCursor } from './components/layout/CustomCursor';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

// Sections
import { Hero } from './components/sections/Hero';
import { WhoAmI } from './components/sections/WhoAmI';
import { MindMap } from './components/sections/MindMap';
import { Interests } from './components/sections/Interests';
import { Questions } from './components/sections/Questions';
import { Thinking } from './components/sections/Thinking';
import { Politics } from './components/sections/Politics';
import { Disagree } from './components/sections/Disagree';
import { LawCases } from './components/sections/LawCases';
import { Uncertainty } from './components/sections/Uncertainty';
import { Creative } from './components/sections/Creative';
import { TechBuilder } from './components/sections/TechBuilder';
import { Hobbies } from './components/sections/Hobbies';
import { Timeline } from './components/sections/Timeline';
import { RandomFacts } from './components/sections/RandomFacts';
import { Philosophy } from './components/sections/Philosophy';
import { Exploring } from './components/sections/Exploring';
import { Closing } from './components/sections/Closing';

export default function App() {
  // Set light theme attribute on mount
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'light');
  }, []);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let lenis: Lenis | null = null;
    let frameId: number;

    try {
      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });

      const raf = (time: number) => {
        lenis?.raf(time);
        frameId = requestAnimationFrame(raf);
      };

      frameId = requestAnimationFrame(raf);
    } catch {
      // Fallback gracefully to native scroll
    }

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      lenis?.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {/* Subtle Grain Overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* Custom Contextual Cursor (Desktop only) */}
      <CustomCursor />

      {/* Top Reading Progress */}
      <ScrollProgress />

      {/* Floating Minimal Navigation */}
      <Navbar />

      {/* Main Narrative Flow */}
      <main className="relative z-10">
        <Hero />
        <WhoAmI />
        <MindMap />
        <Interests />
        <Questions />
        <Thinking />
        <Politics />
        <Disagree />
        <LawCases />
        <Uncertainty />
        <Creative />
        <TechBuilder />
        <Hobbies />
        <Timeline />
        <RandomFacts />
        <Philosophy />
        <Exploring />
        <Closing />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
