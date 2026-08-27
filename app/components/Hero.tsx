'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Button } from './ui/Button';
import { motionTokens } from './motion/motionTokens';
import { motionVariants } from './motion/motionVariants';
import { Stagger } from './motion/Stagger';
import { heroFloat } from './motion/heroFloat';

/* ── Hand-drawn engineering/AI themed SVG illustration placeholder ── */
const HeroIllustration = () => {
  return (
    <svg
      viewBox="0 0 500 500"
      className="w-full max-w-[420px] h-auto select-none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Central character placeholder profile */}
      <circle
        cx="250"
        cy="330"
        r="60"
        stroke="var(--foreground)"
        strokeWidth="3.5"
        fill="var(--background)"
        strokeDasharray="4 4"
      />
      <path
        d="M170 450 C 170 380, 330 380, 330 450"
        stroke="var(--foreground)"
        strokeWidth="3.5"
        fill="var(--background)"
      />

      {/* Main central lightbulb representing AI/Ideas */}
      <g transform="translate(225, 140)">
        <path
          d="M25 0 C11 0 0 11 0 25 C0 34 5 42 12 46 L12 55 L38 55 L38 46 C45 42 50 34 50 25 C50 11 39 0 25 0 Z"
          stroke="var(--secondary)"
          strokeWidth="3"
          fill="var(--secondary-light)"
        />
        <line x1="18" y1="62" x2="32" y2="62" stroke="var(--foreground)" strokeWidth="3" />
        <line x1="21" y1="69" x2="29" y2="69" stroke="var(--foreground)" strokeWidth="3" />
        {/* Glow rays */}
        <line x1="25" y1="-8" x2="25" y2="-2" stroke="var(--secondary)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="3" y1="3" x2="8" y2="8" stroke="var(--secondary)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="47" y1="3" x2="42" y2="8" stroke="var(--secondary)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="-8" y1="25" x2="-2" y2="25" stroke="var(--secondary)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="58" y1="25" x2="52" y2="25" stroke="var(--secondary)" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Branching connections/lines */}
      <line x1="250" y1="270" x2="250" y2="215" stroke="var(--foreground)" strokeWidth="2.5" />
      <line x1="190" y1="330" x2="110" y2="330" stroke="var(--foreground)" strokeWidth="2.5" />
      <line x1="310" y1="330" x2="390" y2="330" stroke="var(--foreground)" strokeWidth="2.5" />
      
      <line x1="208" y1="288" x2="138" y2="218" stroke="var(--foreground)" strokeWidth="2.5" />
      <line x1="292" y1="288" x2="362" y2="218" stroke="var(--foreground)" strokeWidth="2.5" />

      {/* Left node: Database/Stack */}
      <g transform="translate(75, 305)">
        <circle cx="25" cy="25" r="28" stroke="var(--foreground)" strokeWidth="3" fill="var(--card)" />
        {/* Database Cylinders */}
        <ellipse cx="25" cy="18" rx="12" ry="4" stroke="var(--foreground)" strokeWidth="2" fill="none" />
        <path d="M13 18 V25 C13 28 37 28 37 25 V18" stroke="var(--foreground)" strokeWidth="2" fill="none" />
        <path d="M13 25 V32 C13 35 37 35 37 32 V25" stroke="var(--foreground)" strokeWidth="2" fill="none" />
      </g>

      {/* Right node: Settings/Cog */}
      <g transform="translate(365, 305)">
        <circle cx="25" cy="25" r="28" stroke="var(--foreground)" strokeWidth="3" fill="var(--card)" />
        {/* Gear icon */}
        <circle cx="25" cy="25" r="8" stroke="var(--foreground)" strokeWidth="2.5" fill="none" />
        <path
          d="M25 10 V14 M25 36 V40 M10 25 H14 M36 25 H40 M14.4 14.4 L17.2 17.2 M32.8 32.8 L35.6 35.6 M14.4 35.6 L17.2 32.8 M32.8 14.4 L35.6 17.2"
          stroke="var(--foreground)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </g>

      {/* Top Left node: Graph/API */}
      <g transform="translate(105, 185)">
        <circle cx="25" cy="25" r="28" stroke="var(--foreground)" strokeWidth="3" fill="var(--card)" />
        {/* Network dots & lines */}
        <circle cx="17" cy="33" r="3" fill="var(--primary)" />
        <circle cx="33" cy="33" r="3" fill="var(--primary)" />
        <circle cx="25" cy="17" r="4" fill="var(--primary)" />
        <line x1="17" y1="33" x2="25" y2="17" stroke="var(--foreground)" strokeWidth="2" />
        <line x1="33" y1="33" x2="25" y2="17" stroke="var(--foreground)" strokeWidth="2" />
        <line x1="17" y1="33" x2="33" y2="33" stroke="var(--foreground)" strokeWidth="2" />
      </g>

      {/* Top Right node: Code brackets */}
      <g transform="translate(335, 185)">
        <circle cx="25" cy="25" r="28" stroke="var(--foreground)" strokeWidth="3" fill="var(--card)" />
        {/* Code tag < /> */}
        <path d="M16 20 L10 25 L16 30 M34 20 L40 25 L34 30 M22 33 L28 17" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Potted plant on left side */}
      <g transform="translate(40, 390)">
        <rect x="15" y="40" width="30" height="35" rx="4" fill="var(--foreground)" />
        <path d="M10 40 C10 10, 30 15, 30 40" stroke="var(--primary)" strokeWidth="3" fill="none" />
        <path d="M30 40 C30 5, 50 10, 50 40" stroke="var(--primary)" strokeWidth="3" fill="none" />
      </g>

      {/* Document stack on right side */}
      <g transform="translate(410, 400)">
        <rect x="0" y="20" width="40" height="25" rx="2" stroke="var(--foreground)" strokeWidth="2.5" fill="var(--card)" />
        <rect x="5" y="10" width="40" height="25" rx="2" stroke="var(--foreground)" strokeWidth="2.5" fill="var(--card)" />
        <line x1="12" y1="18" x2="28" y2="18" stroke="var(--foreground)" strokeWidth="2" />
        <line x1="12" y1="24" x2="38" y2="24" stroke="var(--foreground)" strokeWidth="2" />
      </g>
    </svg>
  );
};

export const Hero = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative flex flex-col justify-center min-h-[calc(100vh-72px)] py-16 md:py-24 lg:py-28 overflow-hidden"
    >
      <div className="w-full max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center w-full">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: motionTokens.distance.medium }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard, delay: 0.08 }}
            className="lg:col-span-7 xl:col-span-7 flex flex-col items-start text-left order-2 lg:order-1"
          >
            <Stagger className="w-full">
              <motion.span
                variants={motionVariants.fade}
                className="text-label mb-3 md:mb-4 block text-xs sm:text-sm font-bold tracking-widest text-primary"
              >
                HELLO, I&apos;M
              </motion.span>

              <motion.h1
                variants={motionVariants.softRise}
                className="text-hero text-foreground mb-4 md:mb-6 leading-[0.92] text-5xl sm:text-7xl lg:text-[5.5rem] xl:text-[6.25rem] font-black"
              >
                Sampath
              </motion.h1>

              <motion.h2
                variants={motionVariants.softRise}
                className="text-2xl sm:text-3xl lg:text-4xl xl:text-[2.65rem] font-extrabold text-foreground leading-[1.12] mb-5 md:mb-7 max-w-xl lg:max-w-2xl"
              >
                I build AI-powered applications and backend systems.
              </motion.h2>

              <motion.p
                variants={motionVariants.fade}
                className="text-body text-muted leading-relaxed mb-8 md:mb-10 max-w-lg lg:max-w-xl text-base sm:text-lg lg:text-xl"
              >
                I&apos;m a software engineer focused on building AI-powered applications, backend systems, and practical products. I enjoy working across APIs, databases, AI workflows, and full-stack applications.
              </motion.p>

              <motion.div variants={motionVariants.fade} className="flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-6 w-full sm:w-auto">
                <motion.div
                  whileHover={{ y: motionTokens.hover.lift, transition: { duration: motionTokens.duration.fast } }}
                  whileTap={{ y: 1 }}
                  className="w-full sm:w-auto"
                >
                  <Button variant="primary" href="#projects" className="w-full sm:w-auto px-7 py-3.5 text-sm sm:text-base min-w-[180px] lg:min-w-[195px]">
                    VIEW MY WORK
                  </Button>
                </motion.div>

                <motion.div
                  whileHover={{ y: motionTokens.hover.lift, transition: { duration: motionTokens.duration.fast } }}
                  whileTap={{ y: 1 }}
                  className="w-full sm:w-auto"
                >
                  <Button variant="secondary" href="#contact" className="w-full sm:w-auto px-7 py-3.5 text-sm sm:text-base min-w-[180px] lg:min-w-[195px]">
                    GET IN TOUCH
                  </Button>
                </motion.div>
              </motion.div>
            </Stagger>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.985, y: motionTokens.distance.medium }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: motionTokens.duration.slow, delay: 0.16, ease: motionTokens.ease.standard }}
            className="lg:col-span-5 xl:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2"
          >
            <motion.div
              animate={shouldReduceMotion ? undefined : heroFloat}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full max-w-[340px] sm:max-w-[420px] md:max-w-[480px] lg:max-w-[540px] xl:max-w-[620px]"
            >
              <HeroIllustration />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Restored Bottom Scroll Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1.5 text-muted hover:text-primary transition-colors cursor-pointer group z-20"
        aria-label="Scroll to About section"
      >
        <span className="text-[11px] font-bold tracking-widest uppercase text-muted group-hover:text-primary transition-colors">SCROLL</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="animate-bounce text-muted group-hover:text-primary transition-colors">
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
      </motion.a>
    </section>
  );
};
