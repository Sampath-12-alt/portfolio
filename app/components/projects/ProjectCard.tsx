'use client';

import React from 'react';
import { Badge } from '../ui/Badge';
import { ProjectEntry } from '../../../data/portfolio';

interface ProjectCardProps {
  project: ProjectEntry;
  index?: number;
}

export const ProjectCard = ({ project, index = 4 }: ProjectCardProps) => {
  const formattedIndex = String(index + 1).padStart(2, '0');

  return (
    <article className="py-7 border-b border-[var(--border)] grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
      <div className="lg:col-span-4">
        <div className="flex items-center gap-2.5 mb-1.5">
          <span className="font-technical text-xs text-[var(--subtle)]">
            {formattedIndex}
          </span>
          <span className="font-technical text-xs text-[var(--muted)]">
            {project.role}
          </span>
        </div>
        <h4 className="text-xl font-semibold text-[var(--foreground)]">
          {project.name}
        </h4>
      </div>

      <div className="lg:col-span-5">
        <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed mb-4">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <Badge key={`${project.name}-${tech}`}>{tech}</Badge>
          ))}
        </div>
      </div>

      <div className="lg:col-span-3 flex flex-wrap lg:justify-end items-center gap-5 pt-1">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--foreground)] hover:text-[var(--accent)] transition-colors"
        >
          <span>GitHub</span>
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
        </a>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
          >
            <span>Live Demo</span>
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
          </a>
        )}
      </div>
    </article>
  );
};
