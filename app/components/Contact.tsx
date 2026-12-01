'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Container } from './ui/Container';
import { SectionHeading } from './ui/SectionHeading';
import { ContactForm } from './ContactForm';
import { profile, resumeUrl } from '../../data/portfolio';
import { motionTokens } from './motion/motionTokens';

export const Contact = () => {
  const shouldReduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textArea = document.createElement('textarea');
      textArea.value = profile.email;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section id="contact" className="section">
      <Container>
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard }}
        >
          <SectionHeading
            index="04 / Contact"
            title="Get in Touch"
            subtitle="Have an idea, role, or engineering problem to discuss? Let's connect."
          />
        </motion.div>

        <div className="mt-12 md:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Direct Contact & Profiles */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] leading-[1.2] text-[var(--foreground)]">
                Have an idea?{' '}
                <span className="font-editorial italic font-normal text-[var(--accent)]">
                  Let&apos;s build it.
                </span>
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                Reach out directly via email, send a note using the form, or connect
                through my engineering profiles.
              </p>
            </div>

            {/* Email with copy action */}
            <div className="pt-6 border-t border-[var(--border)]">
              <span className="font-technical text-[11px] uppercase tracking-[0.14em] text-[var(--subtle)] block mb-2">
                Email
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="text-base sm:text-lg font-medium text-[var(--foreground)] hover:text-[var(--accent)] transition-colors break-all"
                >
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 font-technical text-[11px] text-[var(--muted)] border border-[var(--border)] bg-[var(--card)] rounded-[4px] hover:border-[var(--foreground)] hover:text-[var(--foreground)] transition-colors cursor-pointer"
                >
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            {/* Professional Profiles */}
            <div className="pt-6 border-t border-[var(--border)]">
              <span className="font-technical text-[11px] uppercase tracking-[0.14em] text-[var(--subtle)] block mb-3">
                Profiles
              </span>
              <div className="flex flex-col divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
                {[
                  { label: 'GitHub', meta: 'Sampath-12-alt', href: profile.githubUrl },
                  { label: 'LinkedIn', meta: 'sampath-chiluka', href: profile.linkedinUrl },
                  { label: 'Resume', meta: 'PDF / Google Drive', href: resumeUrl },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group py-3 flex items-center justify-between text-sm text-[var(--foreground)] hover:text-[var(--accent)] transition-colors"
                  >
                    <span className="font-medium">{link.label}</span>
                    <span className="inline-flex items-center gap-2 font-technical text-xs text-[var(--muted)] group-hover:text-[var(--accent)]">
                      <span>{link.meta}</span>
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      >
                        <path d="M7 17L17 7" />
                        <path d="M7 7h10v10" />
                      </svg>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: motionTokens.duration.normal,
              delay: 0.08,
              ease: motionTokens.ease.standard,
            }}
            className="lg:col-span-7"
          >
            <ContactForm />
          </motion.div>
        </div>
      </Container>
    </section>
  );
};
