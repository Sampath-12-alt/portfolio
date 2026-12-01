'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Container } from './ui/Container';
import { SectionHeading } from './ui/SectionHeading';
import { skills } from '../../data/portfolio';
import { motionTokens } from './motion/motionTokens';

export const Skills = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="skills" className="section border-b border-[var(--border)]">
      <Container>
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard }}
        >
          <SectionHeading
            index="03 / Expertise"
            title="Technical Stack"
            subtitle="Tools, languages, and infrastructure across my backend, AI, and web work."
          />
        </motion.div>

        <div className="mt-12 md:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[var(--border)]">
          {skills.map((category, index) => (
            <motion.div
              key={category.title}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: motionTokens.duration.normal,
                delay: index * 0.04,
                ease: motionTokens.ease.standard,
              }}
              className="p-6 sm:p-8 border-r border-b border-[var(--border)] bg-[var(--card)]/60 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-base font-semibold text-[var(--foreground)]">
                    {category.title}
                  </h3>
                  <span className="font-technical text-xs text-[var(--subtle)]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <li
                      key={`${category.title}-${item}`}
                      className="px-2.5 py-1 text-xs sm:text-[13px] font-medium text-[var(--foreground)] bg-[var(--background)] border border-[var(--border)] rounded-[4px]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Skills;
