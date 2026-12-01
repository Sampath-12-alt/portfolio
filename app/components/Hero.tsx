'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Button } from './ui/Button';
import { Container } from './ui/Container';
import { profile, experience, education } from '../../data/portfolio';
import { motionTokens } from './motion/motionTokens';

export const Hero = () => {
  const shouldReduceMotion = useReducedMotion();
  const currentRole = experience[0];
  const edu = education[0];

  return (
    <section
      id="home"
      className="pt-14 pb-16 sm:pt-20 sm:pb-20 lg:pt-28 lg:pb-24 border-b border-[var(--border)]"
    >
      <Container>
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard }}
          className="max-w-4xl"
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-6 sm:mb-8">
            <span className="font-technical text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
              {profile.name}
            </span>
            <span className="text-[var(--border-strong)]" aria-hidden="true">
              /
            </span>
            <span className="font-technical text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
              Software Engineer
            </span>
          </div>

          <h1 className="text-[2.5rem] sm:text-5xl md:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.03em] leading-[1.06] text-[var(--foreground)] mb-6 sm:mb-8">
            I build AI-powered applications{' '}
            <span className="font-editorial italic font-normal text-[var(--accent)]">
              and backend systems.
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-[var(--muted)] leading-[1.65] max-w-2xl mb-9 sm:mb-11">
            I&apos;m a software engineer focused on building AI-powered applications,
            backend systems, and practical products. I enjoy working across APIs,
            databases, AI workflows, and full-stack applications.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Button variant="primary" href="#projects">
              <span>View Selected Work</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 5v14" />
                <path d="m19 12-7 7-7-7" />
              </svg>
            </Button>

            <Button variant="secondary" href="#contact">
              Get in Touch
            </Button>

            <div className="flex items-center gap-5 sm:ml-4 pt-2 sm:pt-0">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] underline-offset-4 hover:underline transition-colors"
              >
                GitHub
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] underline-offset-4 hover:underline transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{
            duration: motionTokens.duration.normal,
            delay: 0.12,
            ease: motionTokens.ease.standard,
          }}
          className="mt-14 sm:mt-20 pt-8 border-t border-[var(--border)] grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8"
        >
          {currentRole && (
            <div>
              <p className="font-technical text-[11px] uppercase tracking-[0.14em] text-[var(--subtle)] mb-1.5">
                Currently
              </p>
              <p className="text-sm font-medium text-[var(--foreground)]">
                {currentRole.role}
              </p>
              <p className="text-sm text-[var(--muted)]">
                {currentRole.company} · {currentRole.startDate} – {currentRole.endDate}
              </p>
            </div>
          )}

          {edu && (
            <div>
              <p className="font-technical text-[11px] uppercase tracking-[0.14em] text-[var(--subtle)] mb-1.5">
                Education
              </p>
              <p className="text-sm font-medium text-[var(--foreground)]">
                {edu.institution}
              </p>
              <p className="text-sm text-[var(--muted)]">
                B.Tech, ECE · {edu.startYear} – {edu.endYear}
              </p>
            </div>
          )}

          <div>
            <p className="font-technical text-[11px] uppercase tracking-[0.14em] text-[var(--subtle)] mb-1.5">
              Focus Areas
            </p>
            <p className="text-sm font-medium text-[var(--foreground)]">
              Backend Systems &amp; Applied AI
            </p>
            <p className="text-sm text-[var(--muted)]">
              APIs, Distributed Queues, RAG &amp; Agentic Workflows
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};
