'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { motionTokens } from './motion/motionTokens';
import { resumeUrl } from '../../data/portfolio';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

/* ── Inline SVG logo matching the reference's geometric wing/V mark ── */
const Logo = () => (
  <Link href="/" aria-label="Home" className="flex items-center">
    <svg
      width="40"
      height="36"
      viewBox="0 0 40 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Left wing */}
      <path
        d="M2 2L14 28L20 18"
        stroke="var(--primary)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Right wing */}
      <path
        d="M38 2L26 28L20 18"
        stroke="var(--primary)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Center diamond */}
      <path
        d="M20 8L23 14L20 18L17 14Z"
        fill="var(--primary)"
      />
    </svg>
  </Link>
);

/* ── Moon icon for the theme toggle ── */
const MoonIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

/* ── Hamburger / Close icon for mobile ── */
const MenuIcon = ({ isOpen }: { isOpen: boolean }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {isOpen ? (
      <>
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </>
    ) : (
      <>
        <line x1="3" y1="6" x2="21" y2="6" />
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="3" y1="18" x2="21" y2="18" />
      </>
    )}
  </svg>
);

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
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
        threshold: [0.2, 0.4, 0.6],
        rootMargin: '-10% 0px -40% 0px',
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  /* Lock body scroll when mobile menu is open */
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <motion.header
        initial={{ y: -12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled
            ? 'rgba(38, 53, 72, 0.95)'
            : 'rgba(38, 53, 72, 0.90)',
          backdropFilter: scrolled ? 'blur(12px)' : 'blur(4px)',
        }}
      >
        <nav
          className="container flex items-center justify-between h-16 md:h-[72px]"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Logo />

          {/* Desktop navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map(({ label, href }) => {
              const sectionId = href.replace('#', '');
              const isActive = activeSection === sectionId;

              return (
                <motion.a
                  key={label}
                  href={href}
                  whileHover={{ y: -1 }}
                  transition={{ duration: motionTokens.duration.fast, ease: motionTokens.ease.standard }}
                  className="relative text-sm font-medium transition-colors duration-200"
                  style={{ color: isActive ? 'var(--primary)' : '#e8eaed' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--primary)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = isActive ? 'var(--primary)' : '#e8eaed')}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      className="absolute left-0 right-0 -bottom-2 h-px bg-[var(--primary)]"
                      transition={{ duration: motionTokens.duration.fast, ease: motionTokens.ease.standard }}
                    />
                  )}
                  {label}
                </motion.a>
              );
            })}

            {/* Theme toggle */}
            <button
              type="button"
              aria-label="Toggle theme"
              className="w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-200"
              style={{ border: '1px solid rgba(255,255,255,0.2)', color: '#e8eaed' }}
            >
              <MoonIcon />
            </button>

            {/* Resume button */}
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-5 py-2 text-sm font-semibold transition-all duration-200"
              style={{
                color: 'var(--primary)',
                border: '1px solid var(--primary)',
                borderRadius: 'var(--radius-sm)',
              }}
            >
              Resume
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden w-10 h-10 flex items-center justify-center transition-colors duration-200"
            style={{ color: '#e8eaed' }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            <MenuIcon isOpen={mobileMenuOpen} />
          </button>
        </nav>
      </motion.header>

      {/* Mobile menu overlay - rendered outside header to avoid z-index stacking issues */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-[60] overflow-y-auto"
          style={{
            backgroundColor: '#263548',
            paddingTop: '64px',
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          {/* Close button at the top */}
          <div className="fixed top-0 left-0 right-0 z-[70] h-16 flex items-center justify-between px-6"
               style={{ backgroundColor: '#263548' }}>
            <Logo />
            <button
              type="button"
              className="w-10 h-10 flex items-center justify-center"
              style={{ color: '#e8eaed' }}
              onClick={closeMobileMenu}
              aria-label="Close menu"
            >
              <MenuIcon isOpen={true} />
            </button>
          </div>

          <div className="flex flex-col items-center gap-8 pt-12 pb-24">
            {navLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={closeMobileMenu}
                className="text-2xl font-bold transition-colors duration-200"
                style={{ color: '#e8eaed' }}
              >
                {label}
              </a>
            ))}

            {/* Theme toggle (mobile) */}
            <button
              type="button"
              aria-label="Toggle theme"
              className="w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-200"
              style={{ border: '1px solid rgba(255,255,255,0.2)', color: '#e8eaed' }}
            >
              <MoonIcon />
            </button>

            {/* Resume (mobile) */}
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMobileMenu}
              className="inline-flex items-center px-8 py-3 text-base font-semibold transition-all duration-200"
              style={{
                color: 'var(--primary)',
                border: '1px solid var(--primary)',
                borderRadius: 'var(--radius-sm)',
              }}
            >
              Resume
            </a>
          </div>
        </div>
      )}
    </>
  );
};
