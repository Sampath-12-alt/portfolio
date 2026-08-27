'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Container } from './ui/Container';
import { SectionHeading } from './ui/SectionHeading';
import { experience } from '../../data/portfolio';
import { motionTokens } from './motion/motionTokens';

export const Experience = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="experience" className="section bg-[var(--background)]">
      <Container>
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: motionTokens.distance.small }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard }}
        >
          <SectionHeading
            title="Experience"
            subtitle="Where I've worked and what I've built."
            align="center"
          />
        </motion.div>

        <div className="mt-10 md:mt-12">
          {experience.length === 0 ? (
            <Card variant="default" className="w-full">
              <p className="text-body text-muted">
                Experience details will be added once verified information is available.
              </p>
            </Card>
          ) : (
            <div className="relative mx-auto max-w-5xl">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, scaleY: 0 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, scaleY: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard }}
                className="absolute left-[86px] top-2 bottom-2 hidden w-px origin-top bg-[var(--border)] md:block"
              />

              <div className="space-y-8 md:space-y-10">
                {experience.map((item, index) => (
                  <motion.div
                    key={`${item.company}-${index}`}
                    initial={shouldReduceMotion ? false : { opacity: 0, x: index % 2 === 0 ? -12 : 12, y: 10 }}
                    whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: motionTokens.duration.normal,
                      ease: motionTokens.ease.standard,
                      delay: index * 0.08,
                    }}
                    className="flex gap-4 md:gap-6"
                  >
                    <div className="relative hidden w-[88px] shrink-0 pt-7 text-right md:block">
                      <div className="text-meta font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
                        {item.startDate}
                        <span className="mx-1">–</span>
                        {item.endDate}
                      </div>
                    </div>

                    <div className="relative flex-1 pl-0 md:pl-8">
                      <motion.div
                        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.85 }}
                        whileInView={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: motionTokens.duration.fast, ease: motionTokens.ease.standard, delay: index * 0.08 + 0.06 }}
                        className="absolute left-[-1px] top-9 hidden h-3 w-3 rounded-full border-2 border-[var(--foreground)] bg-[var(--primary)] md:block"
                      />

                      <Card
                        variant="default"
                        className="relative w-full overflow-hidden border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6 md:p-7"
                      >
                        <div className="flex flex-col gap-4">
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                            <div>
                              <div className="mb-2 flex flex-wrap items-center gap-2">
                                <span className="text-label text-[11px] uppercase tracking-[0.14em] text-[var(--primary)]">
                                  {item.employmentType}
                                </span>
                              </div>
                              <h3 className="text-card-title text-foreground leading-tight">
                                {item.role}
                              </h3>
                              <p className="mt-1 text-lg font-semibold text-[var(--foreground)]">
                                {item.company}
                              </p>
                            </div>

                            <div className="rounded-md border border-[var(--foreground)] bg-[var(--background)] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--foreground)] shadow-[2px_2px_0_var(--foreground)]">
                              {item.location}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 text-meta font-medium md:hidden">
                            <span>{item.startDate}</span>
                            <span className="text-[var(--muted)]">–</span>
                            <span>{item.endDate}</span>
                          </div>

                          {item.description && (
                            <p className="text-body leading-relaxed text-[var(--muted)]">
                              {item.description}
                            </p>
                          )}

                          {item.responsibilities.length > 0 && (
                            <ul className="space-y-2 text-body text-[var(--muted)]">
                              {item.responsibilities.map((responsibility, responsibilityIndex) => (
                                <li key={`${item.company}-resp-${responsibilityIndex}`} className="flex gap-3">
                                  <span className="mt-[0.45rem] h-1.5 w-1.5 rounded-full bg-[var(--secondary)]" aria-hidden="true" />
                                  <span>{responsibility}</span>
                                </li>
                              ))}
                            </ul>
                          )}

                          {item.technologies.length > 0 && (
                            <div className="pt-2">
                              <div className="mb-3 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--muted)]">
                                Technologies
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {item.technologies.map((technology, techIndex) => (
                                  <Badge key={`${technology}-${techIndex}`} variant={techIndex % 2 === 0 ? 'teal' : 'coral'}>
                                    {technology}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </Card>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
};
