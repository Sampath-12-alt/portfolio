'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Card } from './ui/Card';
import { SectionHeading } from './ui/SectionHeading';
import { Container } from './ui/Container';
import { skills } from '../../data/portfolio';
import { motionTokens } from './motion/motionTokens';
import { heroFloat } from './motion/heroFloat';

const TechIcon = ({ name }: { name: string }) => {
  const normalized = name.toLowerCase().replace(/[^a-z0-9]/g, '');

  switch (normalized) {
    case 'java':
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
          <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
          <path d="M6 1v3" />
          <path d="M10 1v3" />
          <path d="M14 1v3" />
        </svg>
      );
    case 'python':
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2v10H2" />
          <path d="M12 22V12h10" />
          <path d="M12 12m-9 0a9 9 0 1 0 18 0 9 9 0 1 0-18 0" />
        </svg>
      );
    case 'javascript':
      return (
        <span className="text-[10px] font-black border border-current px-0.5 rounded-sm leading-none flex items-center justify-center h-4 w-4">
          JS
        </span>
      );
    case 'typescript':
      return (
        <span className="text-[10px] font-black border border-current px-0.5 rounded-sm bg-foreground text-background leading-none flex items-center justify-center h-4 w-4">
          TS
        </span>
      );
    case 'sql':
    case 'postgresql':
    case 'mongodb':
    case 'redis':
    case 'sqlite':
    case 'databases':
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
          <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
        </svg>
      );
    case 'springboot':
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
          <path d="M12 6c-3.314 0-6 2.686-6 6s2.686 6 6 6 6-2.686 6-6-2.686-6-6-6z" />
        </svg>
      );
    case 'nodejs':
    case 'expressjs':
    case 'nestjs':
    case 'fastapi':
    case 'backend':
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
          <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
          <line x1="6" y1="6" x2="6.01" y2="6" />
          <line x1="6" y1="18" x2="6.01" y2="18" />
        </svg>
      );
    case 'react':
    case 'nextjs':
    case 'frontend':
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="12" rx="11" ry="4.5" />
          <ellipse cx="12" cy="12" rx="11" ry="4.5" transform="rotate(30 12 12)" />
          <ellipse cx="12" cy="12" rx="11" ry="4.5" transform="rotate(90 12 12)" />
          <ellipse cx="12" cy="12" rx="11" ry="4.5" transform="rotate(150 12 12)" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      );
    case 'tailwindcss':
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-8" />
          <path d="m8 10 4 4 4-4" />
        </svg>
      );
    case 'docker':
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      );
    case 'aws':
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 20h.01" />
          <path d="M17 16a5 5 0 0 0-10 0" />
          <path d="M21 12a9 9 0 0 0-18 0" />
        </svg>
      );
    case 'git':
    case 'github':
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="18" cy="18" r="3" />
          <circle cx="6" cy="6" r="3" />
          <circle cx="6" cy="18" r="3" />
          <path d="M6 9v6" />
          <path d="M9 18h6" />
        </svg>
      );
    default:
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
  }
};

const SkillsIllustration = () => {
  return (
    <div className="relative w-full max-w-[320px] lg:max-w-[400px] aspect-square flex items-center justify-center">
      <div className="absolute inset-4 rounded-full bg-indigo-500/10 blur-xl dark:bg-indigo-500/5" />
      <div className="absolute inset-12 rounded-full border-4 border-dashed border-[var(--primary)] opacity-20 animate-[spin_40s_linear_infinite]" />

      <svg className="w-4/5 h-4/5 relative z-10" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="100" cy="170" rx="60" ry="12" fill="var(--foreground)" fillOpacity="0.08" />
        <circle cx="100" cy="95" r="55" fill="var(--primary)" fillOpacity="0.1" />

        <path d="M40 150C60 170 140 170 160 150C170 140 140 130 100 130C60 130 30 140 40 150Z" fill="#2d3748" />
        <path d="M75 130C75 100 85 85 100 85C115 85 125 100 125 130H75Z" fill="var(--secondary)" />

        <circle cx="100" cy="65" r="16" fill="#fbd38d" />
        <path d="M84 65C84 55 90 49 100 49C110 49 116 55 116 65C116 75 112 81 100 81C88 81 84 75 84 65Z" fill="#1a202c" />
        <circle cx="100" cy="63" r="13" fill="#fbd38d" />

        <path d="M87 60C87 50 113 50 113 60" stroke="var(--primary)" strokeWidth="3" strokeLinecap="round" />
        <rect x="83" y="57" width="6" height="12" rx="3" fill="var(--primary)" />
        <rect x="111" y="57" width="6" height="12" rx="3" fill="var(--primary)" />

        <path d="M75 105C60 115 65 135 85 135" stroke="#fbd38d" strokeWidth="6" strokeLinecap="round" />
        <path d="M125 105C140 115 135 135 115 135" stroke="#fbd38d" strokeWidth="6" strokeLinecap="round" />

        <path d="M75 135H125L130 148H70L75 135Z" fill="#a0aec0" stroke="#4a5568" strokeWidth="1.5" />
        <path d="M75 135L80 110H120L125 135H75Z" fill="#cbd5e0" stroke="#4a5568" strokeWidth="1.5" />
        <circle cx="100" cy="122" r="3" fill="var(--primary)" />

        <g>
          <circle cx="50" cy="80" r="10" fill="var(--primary)" fillOpacity="0.2" />
          <path d="M50 75v10M45 80h10" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" />
        </g>

        <g>
          <circle cx="150" cy="90" r="12" fill="var(--secondary)" fillOpacity="0.2" />
          <path d="M145 90l3-3M155 90l-3 3" stroke="var(--secondary)" strokeWidth="2" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
};

export const Skills = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="skills" className="py-20 border-b border-[var(--border)] bg-[var(--background)]">
      <Container>
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: motionTokens.distance.small }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard }}
        >
          <SectionHeading title="My Skills" subtitle="Tools and technologies I work with." />
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: motionTokens.distance.small }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard, delay: 0.08 }}
        >
          <Card variant="default" className="relative w-full overflow-hidden mt-12 p-6 sm:p-8 lg:p-12">
            <div
              className="absolute inset-0 pointer-events-none opacity-[0.35] dark:opacity-[0.25]"
              style={{
                backgroundImage: 'radial-gradient(var(--border) 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }}
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 flex flex-col gap-8">
                {skills.map((category, catIndex) => (
                  <motion.div
                    key={catIndex}
                    initial={shouldReduceMotion ? false : { opacity: 0, x: -motionTokens.distance.small }}
                    whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: motionTokens.duration.normal,
                      ease: motionTokens.ease.standard,
                      delay: catIndex * 0.08,
                    }}
                    className="flex flex-col items-start w-full"
                  >
                    <h4 className="text-xs font-bold text-muted uppercase tracking-widest mb-3">
                      {category.title}
                    </h4>

                    <div className="flex flex-wrap gap-2.5 w-full">
                      {category.items.map((item, itemIndex) => (
                        <motion.div
                          key={itemIndex}
                          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
                          whileInView={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{
                            duration: motionTokens.duration.fast,
                            ease: motionTokens.ease.standard,
                            delay: catIndex * 0.05 + itemIndex * 0.02,
                          }}
                          className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[var(--border)] bg-[var(--card)] text-sm font-semibold text-foreground portfolio-radius-sm"
                          style={{ boxShadow: '1px 1px 0 var(--foreground)' }}
                        >
                          <span className="text-muted flex-shrink-0 flex items-center justify-center">
                            <TechIcon name={item} />
                          </span>
                          <span>{item}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98, y: motionTokens.distance.small }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: motionTokens.duration.slow, ease: motionTokens.ease.standard, delay: 0.14 }}
                animate={shouldReduceMotion ? undefined : heroFloat}
                className="lg:col-span-5 flex items-center justify-center"
              >
                <SkillsIllustration />
              </motion.div>
            </div>
          </Card>
        </motion.div>
      </Container>
    </section>
  );
};

export default Skills;
