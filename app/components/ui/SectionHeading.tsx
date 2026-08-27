import React from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  align?: 'left' | 'center' | 'right';
}

export const SectionHeading = ({ 
  title, 
  subtitle, 
  className = '',
  align = 'center'
}: SectionHeadingProps) => {
  const alignmentClass = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  }[align];

  return (
    <div className={`mb-12 md:mb-16 ${alignmentClass} ${className}`}>
      <h2 className="text-section text-foreground mb-4">{title}</h2>
      {subtitle && (
        <p className="text-subheading max-w-2xl mx-auto">{subtitle}</p>
      )}
    </div>
  );
};
