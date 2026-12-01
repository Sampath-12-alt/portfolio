'use client';

import React from 'react';
import { interests } from '../../data/portfolio';

export const BeyondCode = () => {
  return (
    <div className="pt-8 border-t border-[var(--border)]">
      <h3 className="font-technical text-xs uppercase tracking-[0.14em] text-[var(--subtle)] mb-4">
        Beyond Code
      </h3>
      <div className="flex flex-wrap gap-2">
        {interests.map((item) => (
          <span
            key={item.title}
            className="px-3 py-1.5 text-xs font-medium text-[var(--muted)] bg-[var(--card)] border border-[var(--border)] rounded-[4px]"
          >
            {item.title}
          </span>
        ))}
      </div>
    </div>
  );
};
