'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ProjectEntry } from '../../../data/portfolio';
import { Badge } from '../ui/Badge';
import { ProjectPreview } from './ProjectPreview';
import { motionTokens } from '../motion/motionTokens';

interface FeaturedProjectProps {
  project: ProjectEntry;
  index?: number;
}

export const FeaturedProject = ({ project, index = 0 }: FeaturedProjectProps) => {
  const shouldReduceMotion = useReducedMotion();
  const formattedIndex = String(index + 1).padStart(2, '0');
  const isReversed = index % 2 === 1;

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard }}
      className="group py-12 md:py-16 border-b border-[var(--border)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Large project thumbnail */}
        <div className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
          <a
            href={project.liveUrl || project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.name}`}
            className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-[6px]"
          >
            <ProjectPreview projectName={project.name} />
          </a>
        </div>

        {/* Project details */}
        <div className={`lg:col-span-5 flex flex-col ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="font-technical text-xs text-[var(--subtle)]">
              {formattedIndex}
            </span>
            <span className="text-[var(--border-strong)]" aria-hidden="true">
              /
            </span>
            <span className="font-technical text-xs uppercase tracking-[0.12em] text-[var(--accent)]">
              {project.featured ? 'Featured Project' : 'Selected Work'}
            </span>
            {project.status === 'building' && (
              <Badge variant="accent">Currently Building</Badge>
            )}
          </div>

          <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--foreground)] mb-2">
            {project.name}
          </h3>

          <p className="font-technical text-xs text-[var(--muted)] mb-5">
            Role: {project.role}
          </p>

          <p className="text-base text-[var(--muted)] leading-[1.65] mb-6">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-7">
            {project.technologies.map((tech) => (
              <Badge key={`${project.name}-${tech}`}>{tech}</Badge>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-[var(--border)]">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--foreground)] hover:text-[var(--accent)] transition-colors group/link"
            >
              <span>View on GitHub</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                aria-hidden="true"
              >
                <path d="M7 17L17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors group/link"
              >
                <span>Live Demo</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  aria-hidden="true"
                >
                  <path d="M7 17L17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};
