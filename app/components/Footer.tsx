import React from 'react';
import { Container } from './ui/Container';
import { profile, resumeUrl } from '../../data/portfolio';

const footerNavLinks = [
  { label: 'Work', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background)]">
      <Container className="py-10 md:py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-base font-semibold tracking-[-0.02em] text-[var(--foreground)]">
              {profile.name}
            </span>
            <span className="font-technical text-xs text-[var(--subtle)]">
              Software Engineer · Built with Next.js &amp; TypeScript
            </span>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
            {footerNavLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-[var(--subtle)]">
          <p>© {year} {profile.name}. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--foreground)] transition-colors"
            >
              GitHub
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--foreground)] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--foreground)] transition-colors"
            >
              Resume
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="hover:text-[var(--foreground)] transition-colors"
            >
              {profile.email}
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
};
