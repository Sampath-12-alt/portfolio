'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { motionTokens } from './motion/motionTokens';

const sections = [
  { id: 'home', label: 'Go to Home' },
  { id: 'about', label: 'Go to About' },
  { id: 'skills', label: 'Go to Skills' },
  { id: 'experience', label: 'Go to Experience' },
  { id: 'projects', label: 'Go to Projects' },
  { id: 'contact', label: 'Go to Contact' },
];

export const SectionIndicator = () => {
  const [activeSection, setActiveSection] = useState('home');

  const detectActiveSection = useCallback(() => {
    /* Find which section is currently most visible in the viewport */
    const scrollY = window.scrollY;
    const viewportHeight = window.innerHeight;

    /* If near the top, default to home */
    if (scrollY < viewportHeight * 0.3) {
      setActiveSection('home');
      return;
    }

    /* Check each section from bottom to top, the first one 
       whose top is above the midpoint of the viewport wins */
    for (let i = sections.length - 1; i >= 0; i--) {
      const el = document.getElementById(sections[i].id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportHeight * 0.5) {
          setActiveSection(sections[i].id);
          return;
        }
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', detectActiveSection, { passive: true });
    /* Defer initial detection to avoid synchronous setState in effect */
    const raf = requestAnimationFrame(detectActiveSection);
    return () => {
      window.removeEventListener('scroll', detectActiveSection);
      cancelAnimationFrame(raf);
    };
  }, [detectActiveSection]);

  const handleClick = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <nav
      className="hidden lg:flex fixed right-6 xl:right-10 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-3"
      aria-label="Section navigation"
    >
      {sections.map(({ id, label }) => {
        const isActive = activeSection === id;
        return (
          <motion.button
            key={id}
            type="button"
            onClick={() => handleClick(id)}
            aria-label={label}
            aria-current={isActive ? 'true' : undefined}
            whileHover={{ scale: 1.08 }}
            animate={{
              width: isActive ? 12 : 8,
              height: isActive ? 12 : 8,
              opacity: isActive ? 1 : 0.7,
              backgroundColor: isActive ? 'var(--primary)' : '#6b7a8d',
              scale: isActive ? 1 : 0.95,
            }}
            transition={{ duration: motionTokens.duration.fast, ease: motionTokens.ease.standard }}
            className="rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
          />
        );
      })}
    </nav>
  );
};
