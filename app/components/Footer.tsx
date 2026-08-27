'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Container } from './ui/Container';
import { motionTokens } from './motion/motionTokens';

const footerLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const Footer = () => {
  const shouldReduceMotion = useReducedMotion();
  const year = new Date().getFullYear();

  return (
    <motion.footer
      initial={shouldReduceMotion ? false : { opacity: 0, y: motionTokens.distance.small }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard }}
      className="border-t border-[var(--border)] bg-[var(--background)]"
    >
      <Container className="py-8 md:py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: motionTokens.distance.small }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard, delay: 0.05 }}
            className="space-y-3"
          >
            <p className="text-xl font-black tracking-[-0.03em] text-[var(--foreground)]">Sampath</p>
            <p className="text-body text-[var(--muted)]">
              Built with Next.js / React / TypeScript
            </p>
          </motion.div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-3 md:gap-5">
            {footerLinks.map(({ label, href }, index) => (
              <motion.a
                key={label}
                href={href}
                initial={shouldReduceMotion ? false : { opacity: 0, y: motionTokens.distance.small }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: motionTokens.duration.normal,
                  ease: motionTokens.ease.standard,
                  delay: 0.08 + index * 0.03,
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -1 }}
                className="text-sm font-medium text-[var(--muted)] transition-colors duration-200 hover:text-[var(--primary)]"
              >
                {label}
              </motion.a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-[var(--border)] pt-5 md:flex-row md:items-center md:justify-between">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: motionTokens.distance.small }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard, delay: 0.12 }}
            className="flex flex-wrap items-center gap-4 text-sm text-[var(--muted)]"
          >
            <a
              href="https://github.com/Sampath-12-alt"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-200 hover:text-[var(--primary)]"
            >
              GitHub
            </a>
          </motion.div>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: motionTokens.distance.small }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard, delay: 0.14 }}
            className="text-sm text-[var(--muted)]"
          >
            © {year} Sampath. All rights reserved.
          </motion.p>
        </div>
      </Container>
    </motion.footer>
  );
};
