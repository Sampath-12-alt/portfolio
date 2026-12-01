'use client';

import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { profile, resumeUrl } from '../../data/portfolio';
import { motionTokens } from './motion/motionTokens';

const navLinks = [
  { label: 'Work', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar = () => {
  const shouldReduceMotion = useReducedMotion();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const elements = navLinks
      .map(({ href }) => document.querySelector(href))
      .filter(Boolean) as HTMLElement[];

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          setActiveSection(visible.target.id);
        }
      },
      {
        threshold: [0.15, 0.35, 0.6],
        rootMargin: '-12% 0px -45% 0px',
      }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <motion.header
        initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
        animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard }}
        className={`fixed top-0 left-0 right-0 z-50 bg-[var(--background)] transition-colors duration-200 ${
          scrolled ? 'border-b border-[var(--border)]' : 'border-b border-transparent'
        }`}
      >
        <nav
          className="container flex items-center justify-between h-16 md:h-[72px]"
          aria-label="Main navigation"
        >
          <a
            href="#home"
            className="inline-flex items-baseline gap-2 text-base font-semibold tracking-[-0.02em] text-[var(--foreground)] hover:text-[var(--accent)] transition-colors"
          >
            <span>{profile.name}</span>
            <span className="hidden sm:inline font-technical text-[11px] font-normal text-[var(--subtle)]">
              / SWE
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(({ label, href }) => {
              const sectionId = href.replace('#', '');
              const isActive = activeSection === sectionId;

              return (
                <a
                  key={label}
                  href={href}
                  className={`relative py-1 text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? 'text-[var(--foreground)]'
                      : 'text-[var(--muted)] hover:text-[var(--foreground)]'
                  }`}
                >
                  {label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[var(--accent)]"
                      transition={{ duration: 0.2, ease: motionTokens.ease.standard }}
                    />
                  )}
                </a>
              );
            })}

            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-sm font-medium text-[var(--foreground)] border border-[var(--border-strong)] rounded-[4px] hover:border-[var(--foreground)] hover:bg-[var(--card)] transition-colors duration-150"
            >
              <span>Resume</span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17L17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </a>
          </div>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 -mr-2 text-[var(--foreground)]"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {mobileMenuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="4" y1="8" x2="20" y2="8" />
                  <line x1="4" y1="16" x2="20" y2="16" />
                </>
              )}
            </svg>
          </button>
        </nav>
      </motion.header>

      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-[var(--background)] pt-20 px-6 pb-10 flex flex-col justify-between"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col divide-y divide-[var(--border)] border-t border-b border-[var(--border)] mt-4">
            {navLinks.map(({ label, href }, idx) => (
              <a
                key={label}
                href={href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-baseline justify-between py-5 text-2xl font-medium text-[var(--foreground)] hover:text-[var(--accent)] transition-colors"
              >
                <span>{label}</span>
                <span className="font-technical text-xs text-[var(--subtle)]">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 w-full py-3 text-sm font-medium bg-[var(--foreground)] text-[var(--card)] rounded-[4px]"
            >
              <span>View Resume</span>
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17L17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="text-center font-technical text-xs text-[var(--muted)]"
            >
              {profile.email}
            </a>
          </div>
        </div>
      )}
    </>
  );
};
