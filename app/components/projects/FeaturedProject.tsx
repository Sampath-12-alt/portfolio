'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { ProjectEntry } from '../../../data/portfolio';
import { motionTokens } from '../motion/motionTokens';

interface FeaturedProjectProps {
  project: ProjectEntry;
}

const DocuLensVisual = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98, y: 8 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard, delay: 0.08 }}
      className="relative w-full max-w-[420px] rounded-[12px] border border-[var(--border)] bg-[var(--background)] p-4 shadow-[4px_4px_0_var(--foreground)] md:p-5"
    >
      <div className="rounded-[10px] border border-[var(--border)] bg-white p-3">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--secondary)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--primary)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--foreground)] opacity-80" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--muted)]">
            AI DOCS
          </span>
        </div>

        <div className="grid grid-cols-[1.2fr_1fr] gap-3">
          <div className="rounded-[8px] border border-[var(--border)] bg-[var(--background)] p-3">
            <div className="mb-2 h-2 w-24 rounded bg-[var(--border)]" />
            <div className="space-y-2">
              {[1, 2, 3].map((row) => (
                <div key={row} className="flex gap-2">
                  <div className="h-2 w-2 rounded-full bg-[var(--primary)] opacity-70" />
                  <div className="h-2 flex-1 rounded bg-[var(--border)]" />
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-[6px] border border-[var(--primary)] bg-[var(--primary-light)] p-2">
              <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--primary)]">
                Query
              </div>
              <div className="mt-1 h-2 w-16 rounded bg-[var(--primary)] opacity-70" />
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="rounded-[8px] border border-[var(--border)] bg-[var(--background)] p-2">
              <div className="mb-2 text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--muted)]">
                Retrieval
              </div>
              <div className="space-y-1.5">
                <div className="h-2 w-full rounded bg-[var(--primary)] opacity-70" />
                <div className="h-2 w-4/5 rounded bg-[var(--primary)] opacity-45" />
                <div className="h-2 w-3/5 rounded bg-[var(--primary)] opacity-25" />
              </div>
            </div>

            <div className="rounded-[8px] border border-[var(--border)] bg-[var(--background)] p-2">
              <div className="mb-2 text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--muted)]">
                Citations
              </div>
              <div className="flex gap-1.5">
                {[1, 2, 3].map((dot) => (
                  <span
                    key={dot}
                    className="h-7 w-7 rounded-[6px] border border-[var(--border)] bg-white"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const FeaturedProject = ({ project }: FeaturedProjectProps) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: motionTokens.distance.small }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard, delay: 0.1 }}
      whileHover={shouldReduceMotion ? undefined : { y: -2 }}
    >
      <Card variant="default" className="relative w-full overflow-hidden p-5 sm:p-6 md:p-8 lg:p-10">
        <div className="mb-5 flex items-center gap-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--primary)]">
            Featured Project
          </span>
        </div>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: -motionTokens.distance.small }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard, delay: 0.14 }}
            >
              <h3 className="text-card-title text-foreground md:text-[2rem]">
                {project.name}
              </h3>
            </motion.div>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: motionTokens.distance.small }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard, delay: 0.18 }}
              className="max-w-xl text-body leading-relaxed text-[var(--muted)]"
            >
              {project.description}
            </motion.p>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: motionTokens.distance.small }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard, delay: 0.22 }}
              className="flex flex-wrap gap-2"
            >
              {project.technologies.map((technology, index) => (
                <Badge key={`${technology}-${index}`} variant={index % 2 === 0 ? 'teal' : 'coral'}>
                  {technology}
                </Badge>
              ))}
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: motionTokens.distance.small }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard, delay: 0.28 }}
              className="flex flex-wrap items-center gap-4"
            >
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.12em] text-[var(--foreground)] underline-offset-4 transition-transform duration-200 hover:translate-x-0.5 hover:underline"
              >
                GitHub
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.12em] text-[var(--foreground)] underline-offset-4 transition-transform duration-200 hover:translate-x-0.5 hover:underline"
                >
                  Live Demo
                </a>
              )}
            </motion.div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <DocuLensVisual />
          </div>
        </div>
      </Card>
    </motion.div>
  );
};
