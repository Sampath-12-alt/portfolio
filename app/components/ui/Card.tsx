import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'flat' | 'accent';
}

export const Card = ({ children, className = '', variant = 'default' }: CardProps) => {
  const baseClasses = "bg-[var(--card)] portfolio-border portfolio-radius-lg p-6 md:p-8 overflow-hidden transition-shadow";
  
  const variants = {
    default: "hard-shadow-md hover:hard-shadow-lg",
    flat: "",
    accent: "hard-shadow-md hover:hard-shadow-lg border-2 border-[var(--primary)]"
  };

  return (
    <div className={`${baseClasses} ${variants[variant]} ${className}`}>
      {children}
    </div>
  );
};
