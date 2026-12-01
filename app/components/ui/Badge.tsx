import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'accent';
  className?: string;
}

export const Badge = ({ children, variant = 'default', className = '' }: BadgeProps) => {
  const baseClasses =
    'inline-flex items-center px-2.5 py-1 font-technical text-[11px] tracking-[0.02em] rounded-[4px] border transition-colors';

  const variants = {
    default: 'bg-[var(--background)] text-[var(--muted)] border-[var(--border)]',
    accent: 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent)]/25',
  };

  return <span className={`${baseClasses} ${variants[variant]} ${className}`}>{children}</span>;
};
