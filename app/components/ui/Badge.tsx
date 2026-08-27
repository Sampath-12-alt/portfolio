import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'teal' | 'coral';
  className?: string;
}

export const Badge = ({ children, variant = 'default', className = '' }: BadgeProps) => {
  const baseClasses = "inline-flex items-center justify-center px-3 py-1 text-label portfolio-radius-sm portfolio-border";
  
  const variants = {
    default: "bg-[var(--background)] text-foreground",
    teal: "bg-[var(--primary-light)] text-[var(--primary)] border-[var(--primary)]",
    coral: "bg-[var(--secondary-light)] text-[var(--secondary)] border-[var(--secondary)]"
  };

  return (
    <span className={`${baseClasses} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};
