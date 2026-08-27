'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Card } from './ui/Card';
import { education } from '../../data/portfolio';
import { motionTokens } from './motion/motionTokens';

export const Education = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Card variant="default" className="w-full flex flex-col items-start text-left">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, x: -motionTokens.distance.small }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard }}
        className="flex items-center gap-3 mb-6"
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--secondary)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
        </svg>
        <h3 className="text-card-title text-foreground">Education</h3>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
        {education.map((item, index) => {
          const markerColor = index % 2 === 0 ? 'var(--secondary)' : 'var(--primary)';

          return (
            <motion.div
              key={index}
              initial={shouldReduceMotion ? false : { opacity: 0, x: index % 2 === 0 ? -12 : 12, y: 8 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: motionTokens.duration.normal,
                ease: motionTokens.ease.standard,
                delay: index * 0.1,
              }}
              className="flex gap-4 relative"
            >
              <div className="flex flex-col items-center">
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.8 }}
                  whileInView={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: motionTokens.duration.fast, ease: motionTokens.ease.standard, delay: index * 0.08 }}
                  className="w-3 h-3 rounded-full border-2 border-foreground"
                  style={{ backgroundColor: markerColor }}
                />
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, scaleY: 0 }}
                  whileInView={shouldReduceMotion ? undefined : { opacity: 1, scaleY: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard, delay: 0.08 + index * 0.08 }}
                  className="w-0.5 flex-grow mt-1 origin-top"
                  style={{ backgroundColor: '#d9dde0' }}
                />
              </div>

              <div className="flex flex-col items-start gap-1 pb-4">
                <h4 className="font-bold text-base md:text-lg text-foreground leading-snug">
                  {item.degree}
                </h4>
                <p className="text-sm text-muted">
                  {item.institution}
                  {item.location && ` – ${item.location}`}
                </p>
                {item.details && (
                  <p className="text-xs font-semibold text-[var(--primary)] mt-1">
                    {item.details}
                  </p>
                )}

                <div
                  className="inline-flex items-center px-3 py-1 text-xs font-bold border border-foreground bg-background mt-3 portfolio-radius-sm"
                  style={{ boxShadow: '1.5px 1.5px 0 var(--foreground)' }}
                >
                  {item.startYear} – {item.endYear}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Card>
  );
};
