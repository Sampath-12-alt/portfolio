'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Container } from './ui/Container';
import { SectionHeading } from './ui/SectionHeading';
import { Button } from './ui/Button';
import { Education } from './Education';
import { BeyondCode } from './BeyondCode';
import { Experience } from './Experience';
import { resumeUrl } from '../../data/portfolio';
import { motionTokens } from './motion/motionTokens';

export const About = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="section border-b border-[var(--border)]">
      <Container>
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard }}
        >
          <SectionHeading
            index="02 / Background"
            title="About & Experience"
            subtitle="Engineering systems with clear architecture, reliable state, and practical AI integration."
          />
        </motion.div>

        <div className="mt-12 md:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Narrative, Education & Personal Interests */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="space-y-5">
              <p className="text-base sm:text-lg text-[var(--foreground)] leading-[1.7] font-normal">
                I&apos;m a software engineer who loves building clean, high-performance
                applications. I focus on backend systems, AI integration, and
                full-stack products that solve real-world problems.
              </p>
              <p className="text-sm sm:text-base text-[var(--muted)] leading-[1.7]">
                From event-driven backend queues and real-time operational workflows
                to retrieval-augmented LLM pipelines, I care about building software
                that is structured, resilient, and straightforward to reason about.
              </p>

              <div className="pt-2">
                <Button variant="secondary" href={resumeUrl} target="_blank" rel="noopener noreferrer">
                  <span>View Resume</span>
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 17L17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </Button>
              </div>
            </div>

            <Education />
            <BeyondCode />
          </motion.div>

          {/* Experience */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: motionTokens.duration.normal,
              delay: 0.08,
              ease: motionTokens.ease.standard,
            }}
            className="lg:col-span-7"
          >
            <Experience />
          </motion.div>
        </div>
      </Container>
    </section>
  );
};
