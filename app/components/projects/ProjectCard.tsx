'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { ProjectEntry } from '../../../data/portfolio';
import { motionTokens } from '../motion/motionTokens';

interface ProjectCardProps {
  project: ProjectEntry;
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
  const projectTitle = project.name;
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={shouldReduceMotion ? undefined : { y: -2 }}
      transition={{ duration: motionTokens.duration.fast, ease: motionTokens.ease.standard }}
    >
      <Card variant="default" className="flex h-full flex-col p-5 sm:p-6">
        {project.status === 'building' && (
          <motion.div
            animate={shouldReduceMotion ? undefined : { opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 2.8, ease: 'easeInOut', repeat: Infinity }}
            className="mb-4 inline-flex items-center gap-2 self-start rounded-sm border border-[var(--primary)] bg-[var(--primary-light)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--primary)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--primary)]" aria-hidden="true" />
            Currently Building
          </motion.div>
        )}

        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h4 className="text-xl font-bold text-[var(--foreground)] leading-tight break-words">
              {projectTitle}
            </h4>
          </div>
        </div>

        <p className="mb-5 text-body leading-relaxed text-[var(--muted)]">
          {project.description}
        </p>

        <div className="mt-auto flex flex-wrap gap-2">
          {project.technologies.map((technology, index) => (
            <Badge key={`${project.name}-${technology}-${index}`} variant={index % 2 === 0 ? 'teal' : 'coral'}>
              {technology}
            </Badge>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-4">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-sm font-bold uppercase tracking-[0.12em] text-[var(--foreground)] underline-offset-4 transition-transform duration-200 hover:translate-x-0.5 hover:underline"
          >
            GitHub
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-sm font-bold uppercase tracking-[0.12em] text-[var(--foreground)] underline-offset-4 transition-transform duration-200 hover:translate-x-0.5 hover:underline"
            >
              Live Demo
            </a>
          )}
        </div>
      </Card>
    </motion.div>
  );
};
