'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Card } from './ui/Card';
import { interests } from '../../data/portfolio';
import { motionTokens } from './motion/motionTokens';

const InterestIcon = ({ iconType }: { iconType: string }) => {
  switch (iconType) {
    case 'camera':
    case 'photography':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
          <circle cx="12" cy="13" r="3" />
        </svg>
      );
    case 'podcast':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" />
          <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
          <line x1="12" y1="19" x2="12" y2="22" />
          <line x1="8" y1="22" x2="16" y2="22" />
        </svg>
      );
    case 'music':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
        </svg>
      );
    case 'travel':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </svg>
      );
    default:
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 8v4l3 3" />
        </svg>
      );
  }
};

export const BeyondCode = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Card variant="default" className="w-full flex flex-col items-start text-left">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: motionTokens.distance.small }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard }}
        className="flex items-center justify-between w-full mb-6 flex-wrap gap-2"
      >
        <div className="flex items-center gap-3">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--primary)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707.707" />
          </svg>
          <h3 className="text-card-title text-foreground">Beyond Code</h3>
        </div>

        <span className="text-xs font-bold text-muted uppercase tracking-wider">
          Interests & Values
        </span>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 w-full">
        {interests.map((item, index) => {
          let iconBg = 'var(--primary-light)';
          let iconColor = 'var(--primary)';

          if (item.accent === 'secondary') {
            iconBg = 'var(--secondary-light)';
            iconColor = 'var(--secondary)';
          } else if (item.accent === 'muted') {
            iconBg = '#f1f5f9';
            iconColor = '#64748b';
          }

          return (
            <motion.div
              key={index}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: motionTokens.duration.normal,
                ease: motionTokens.ease.standard,
                delay: index * 0.05,
              }}
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              className="flex items-center gap-3 p-3 border border-[var(--border)] bg-[var(--card)] portfolio-radius-sm"
              style={{ boxShadow: '1.5px 1.5px 0 var(--foreground)' }}
            >
              <motion.div
                whileHover={shouldReduceMotion ? undefined : { y: -1 }}
                transition={{ duration: motionTokens.duration.fast, ease: motionTokens.ease.standard }}
                className="w-9 h-9 rounded flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: iconBg, color: iconColor }}
              >
                <InterestIcon iconType={item.iconType} />
              </motion.div>

              <span className="text-xs sm:text-sm font-bold text-foreground truncate">
                {item.title}
              </span>
            </motion.div>
          );
        })}
      </div>
    </Card>
  );
};
