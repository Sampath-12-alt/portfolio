import React from 'react';
import Link from 'next/link';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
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
  const baseClasses =
    'inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium rounded-[4px] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] cursor-pointer';

  const variants = {
    primary:
      'bg-[var(--foreground)] text-[var(--card)] hover:bg-[var(--accent)] border border-transparent',
    secondary:
      'bg-transparent text-[var(--foreground)] border border-[var(--border-strong)] hover:border-[var(--foreground)] hover:bg-[var(--card)]',
    ghost:
      'bg-transparent text-[var(--muted)] hover:text-[var(--foreground)] px-0 py-1',
  };

  const combinedClasses = `${baseClasses} ${variants[variant]} ${className}`;

  if (href) {
    if (target || href.startsWith('http') || href.startsWith('mailto:')) {
      return (
        <a
          href={href}
          target={target}
          rel={target === '_blank' ? rel || 'noopener noreferrer' : rel}
          className={combinedClasses}
        >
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
