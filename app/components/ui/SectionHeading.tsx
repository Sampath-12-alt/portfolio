import React from 'react';

interface SectionHeadingProps {
  index?: string;
  title: string;
  subtitle?: string;
  className?: string;
  align?: 'left' | 'center';
}

export const SectionHeading = ({
  index,
  title,
  subtitle,
  className = '',
  align = 'left',
}: SectionHeadingProps) => {
  const isCentered = align === 'center';

  return (
    <div
      className={`border-b border-[var(--border)] pb-6 md:pb-8 ${
        isCentered ? 'text-center' : 'text-left'
      } ${className}`}
    >
      <div
        className={`flex flex-col gap-3 ${
          isCentered
            ? 'items-center'
            : 'md:flex-row md:items-end md:justify-between md:gap-8'
        }`}
      >
        <div>
          {index && (
            <span className="font-technical text-xs uppercase tracking-[0.14em] text-[var(--accent)] block mb-2.5">
              {index}
            </span>
          )}
          <h2 className="text-3xl sm:text-4xl lg:text-[2.625rem] font-semibold tracking-[-0.025em] leading-[1.12] text-[var(--foreground)]">
            {title}
          </h2>
        </div>
        {subtitle && (
          <p
            className={`text-sm sm:text-base text-[var(--muted)] leading-relaxed ${
              isCentered ? 'max-w-xl' : 'max-w-md md:text-right'
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};
