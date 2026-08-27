'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { SectionHeading } from './ui/SectionHeading';
import { motionTokens } from './motion/motionTokens';
import { resumeUrl } from '../../data/portfolio';

import { Education } from './Education';
import { BeyondCode } from './BeyondCode';

/* ── Inline SVG vector illustration placeholder for the About visual card ── */
const AboutIllustration = () => {
  return (
    <svg
      viewBox="0 0 400 450"
      className="w-full max-w-[340px] h-auto select-none mx-auto"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="200" cy="140" r="28" stroke="var(--foreground)" strokeWidth="3" fill="var(--card)" />
      <path d="M180 120 C180 100, 220 100, 220 120" stroke="var(--foreground)" strokeWidth="3" fill="none" />
      <path d="M185 152 C185 165, 215 165, 215 152" stroke="var(--foreground)" strokeWidth="3" fill="var(--foreground)" />

      <path
        d="M160 210 C160 170, 240 170, 240 210 L250 270 C250 280, 150 280, 150 270 Z"
        stroke="var(--foreground)"
        strokeWidth="3"
        fill="var(--secondary-light)"
      />

      <path
        d="M120 290 C120 260, 180 260, 200 290 C220 260, 280 260, 280 290 C280 320, 120 320, 120 290 Z"
        stroke="var(--foreground)"
        strokeWidth="3.5"
        fill="var(--card)"
      />

      <path
        d="M170 205 C140 215, 120 240, 140 260"
        stroke="var(--foreground)"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="140" cy="260" r="6" fill="var(--primary)" />

      <path
        d="M230 205 C260 215, 280 240, 260 260"
        stroke="var(--foreground)"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="260" cy="260" r="6" fill="var(--primary)" />

      <g transform="translate(90, 80)">
        <circle cx="15" cy="15" r="10" stroke="var(--foreground)" strokeWidth="2.5" fill="var(--card)" />
        <path d="M15 2 V5 M15 25 V28 M2 15 H5 M25 15 H28" stroke="var(--foreground)" strokeWidth="2" strokeLinecap="round" />
        <circle cx="15" cy="15" r="3" fill="var(--primary)" />
      </g>

      <g transform="translate(280, 80)">
        <circle cx="15" cy="15" r="12" stroke="var(--foreground)" strokeWidth="2.5" fill="var(--card)" />
        <path d="M10 12 L7 15 L10 18 M20 12 L23 15 L20 18" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" />
      </g>

      <g transform="translate(290, 260)">
        <rect x="5" y="10" width="30" height="20" rx="2" stroke="var(--foreground)" strokeWidth="2.5" fill="var(--card)" />
        <line x1="2" y1="30" x2="38" y2="30" stroke="var(--foreground)" strokeWidth="3" strokeLinecap="round" />
        <circle cx="20" cy="15" r="2" fill="var(--secondary)" />
      </g>

      <g transform="translate(60, 220)">
        <ellipse cx="15" cy="10" rx="10" ry="3" stroke="var(--foreground)" strokeWidth="2" fill="var(--card)" />
        <path d="M5 10 V16 C5 19 25 19 25 16 V10" stroke="var(--foreground)" strokeWidth="2" fill="none" />
        <path d="M5 16 V22 C5 25 25 25 25 22 V16" stroke="var(--foreground)" strokeWidth="2" fill="none" />
      </g>

      <g transform="translate(185, 20)">
        <path
          d="M15 0 C7 0 0 7 0 15 C0 21 3 26 8 29 L8 35 L22 35 L22 29 C27 26 30 21 30 15 C30 7 23 0 15 0 Z"
          stroke="var(--secondary)"
          strokeWidth="2"
          fill="var(--secondary-light)"
        />
        <line x1="11" y1="39" x2="19" y2="39" stroke="var(--foreground)" strokeWidth="2" />
      </g>

      <ellipse cx="200" cy="315" rx="100" ry="6" fill="var(--foreground)" opacity="0.08" />
    </svg>
  );
};

export const About = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="section bg-[var(--background)]">
      <div className="container">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: motionTokens.distance.small }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard }}
        >
          <SectionHeading
            title="About Me"
            subtitle="Background, education, and interests."
            align="center"
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mt-8">
          <div className="lg:col-span-7 flex flex-col gap-8 order-1">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: motionTokens.distance.small }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard, delay: 0.08 }}
            >
              <Card variant="default" className="flex flex-col items-start text-left">
                <div className="flex items-center gap-3 mb-4">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--primary)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                  </svg>
                  <h3 className="text-card-title text-foreground">Who I Am</h3>
                </div>

                <p className="text-body text-muted leading-relaxed mb-6">
                  I&apos;m a software engineer who loves building clean, high-performance applications. I focus on backend systems, AI integration, and full-stack products that solve real-world problems.
                </p>

                <Button variant="outline" href={resumeUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                    <polyline points="10 9 9 9 8 9" />
                  </svg>
                  VIEW RESUME
                </Button>
              </Card>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: motionTokens.distance.small }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard, delay: 0.14 }}
            >
              <Education />
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: motionTokens.distance.small }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard, delay: 0.2 }}
            >
              <BeyondCode />
            </motion.div>
          </div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98, y: motionTokens.distance.small }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: motionTokens.duration.slow, ease: motionTokens.ease.standard, delay: 0.15 }}
            className="lg:col-span-5 flex justify-center lg:justify-end order-2"
          >
            <Card variant="default" className="w-full flex items-center justify-center p-8">
              <AboutIllustration />
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
