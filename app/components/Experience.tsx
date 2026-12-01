'use client';

import React from 'react';
import { experience } from '../../data/portfolio';
import { Badge } from './ui/Badge';

export const Experience = () => {
  return (
    <div id="experience" className="bg-[var(--card)] border border-[var(--border)] rounded-[6px] p-6 sm:p-8 lg:p-10">
      <div className="flex items-center justify-between pb-5 mb-7 border-b border-[var(--border)]">
        <h3 className="font-technical text-xs uppercase tracking-[0.14em] text-[var(--subtle)]">
          Experience
        </h3>
        <span className="font-technical text-xs text-[var(--accent)]">
          Professional History
        </span>
      </div>

      {experience.length === 0 ? (
        <p className="text-sm text-[var(--muted)]">
          Experience details will be added once verified information is available.
        </p>
      ) : (
        <div className="space-y-10">
          {experience.map((item, index) => (
            <article key={`${item.company}-${index}`} className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div>
                  <h4 className="text-xl sm:text-2xl font-semibold tracking-[-0.015em] text-[var(--foreground)]">
                    {item.role}
                  </h4>
                  <p className="text-base font-medium text-[var(--muted)] mt-1">
                    {item.company}
                  </p>
                </div>

                <div className="sm:text-right font-technical text-xs text-[var(--muted)] space-y-1 shrink-0">
                  <div className="text-[var(--foreground)]">
                    {item.startDate} – {item.endDate}
                  </div>
                  <div>
                    {item.employmentType} · {item.location}
                  </div>
                </div>
              </div>

              {item.description && (
                <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                  {item.description}
                </p>
              )}

              {item.responsibilities.length > 0 && (
                <ul className="space-y-3 text-sm sm:text-[15px] text-[var(--muted)] leading-[1.65]">
                  {item.responsibilities.map((responsibility, rIndex) => (
                    <li key={`${item.company}-resp-${rIndex}`} className="flex items-start gap-3">
                      <span
                        className="mt-2.5 h-px w-3 shrink-0 bg-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{responsibility}</span>
                    </li>
                  ))}
                </ul>
              )}

              {item.technologies.length > 0 && (
                <div className="pt-5 border-t border-[var(--border)] flex flex-wrap gap-2">
                  {item.technologies.map((tech) => (
                    <Badge key={`${item.company}-${tech}`}>{tech}</Badge>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
