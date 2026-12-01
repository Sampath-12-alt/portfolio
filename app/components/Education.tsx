'use client';

import React from 'react';
import { education } from '../../data/portfolio';

export const Education = () => {
  return (
    <div className="pt-8 border-t border-[var(--border)]">
      <h3 className="font-technical text-xs uppercase tracking-[0.14em] text-[var(--subtle)] mb-5">
        Education
      </h3>

      <div className="space-y-6">
        {education.map((item, index) => (
          <div key={`${item.institution}-${index}`} className="space-y-1.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="text-base font-semibold text-[var(--foreground)]">
                {item.institution}
              </h4>
              <span className="font-technical text-xs text-[var(--subtle)]">
                {item.startYear} – {item.endYear}
              </span>
            </div>
            <p className="text-sm text-[var(--muted)]">{item.degree}</p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-technical text-xs text-[var(--muted)] pt-0.5">
              {item.location && <span>{item.location}</span>}
              {item.details && (
                <>
                  <span className="text-[var(--border-strong)]" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[var(--accent)]">{item.details}</span>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
