import React from 'react';
import Link from 'next/link';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  href?: string;
  target?: string;
  rel?: string;
  className?: string;
  children: React.ReactNode;
}

export const Button = ({
  variant = 'primary',
  href,
  target,
  rel,
  className = '',
  children,
  ...props
}: ButtonProps) => {
  const baseClasses = "inline-flex items-center justify-center px-5 py-3 sm:px-6 sm:py-3 text-[11px] sm:text-sm font-bold tracking-[0.12em] transition-all active:translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground portfolio-radius-md";

  const variants = {
    primary: "bg-[var(--primary)] text-card portfolio-border hard-shadow-sm hover:hard-shadow-md hover:-translate-y-1",
    secondary: "bg-[var(--secondary)] text-card portfolio-border hard-shadow-sm hover:hard-shadow-md hover:-translate-y-1",
    outline: "bg-transparent text-[var(--primary)] border-2 border-[var(--primary)] hover:bg-[var(--primary-light)]"
  };

  const combinedClasses = `${baseClasses} ${variants[variant]} ${className}`;

  if (href) {
    if (target) {
      return (
        <a href={href} target={target} rel={rel || "noopener noreferrer"} className={combinedClasses}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
};
