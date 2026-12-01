import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card = ({ children, className = '' }: CardProps) => {
  return (
    <div
      className={`bg-[var(--card)] border border-[var(--border)] rounded-[6px] p-6 md:p-8 ${className}`}
    >
      {children}
    </div>
  );
};
