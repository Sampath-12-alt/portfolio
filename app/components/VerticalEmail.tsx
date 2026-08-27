'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { motionTokens } from './motion/motionTokens';

interface VerticalEmailProps {
  email?: string;
}

export const VerticalEmail = ({ email = 'TODO' }: VerticalEmailProps) => {
  const isTodo = !email || email === 'TODO';
  const displayEmail = isTodo ? 'placeholder@example.com' : email;

  return (
    <motion.div
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard, delay: 0.22 }}
      className="hidden lg:flex fixed right-24 xl:right-28 bottom-0 z-40 flex-col items-center gap-6"
      aria-label="Email contact"
    >
      {isTodo ? (
        <span
          className="text-sm font-mono tracking-widest select-none cursor-not-allowed"
          style={{
            writingMode: 'vertical-rl',
            color: '#526071',
          }}
        >
          {displayEmail} (TODO)
        </span>
      ) : (
        <motion.a
          href={`mailto:${email}`}
          whileHover={{ y: motionTokens.hover.lift, color: 'var(--primary)' }}
          transition={{ duration: motionTokens.duration.fast, ease: motionTokens.ease.standard }}
          className="text-sm font-mono tracking-widest"
          style={{
            writingMode: 'vertical-rl',
            color: '#526071',
          }}
        >
          {displayEmail}
        </motion.a>
      )}

      <motion.div
        initial={{ opacity: 0, scaleY: 0.2 }}
        animate={{ opacity: 1, scaleY: 1 }}
        transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard, delay: 0.28 }}
        className="w-px h-24 origin-top"
        style={{ backgroundColor: '#687383' }}
      />
    </motion.div>
  );
};
