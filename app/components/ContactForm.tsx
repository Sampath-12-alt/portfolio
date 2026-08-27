'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Container } from './ui/Container';
import { SectionHeading } from './ui/SectionHeading';
import { motionTokens } from './motion/motionTokens';

type ContactFormState = {
  name: string;
  email: string;
  message: string;
};

type ContactFormErrors = Partial<Record<keyof ContactFormState, string>>;

/* ── Reference Engineering Line-Art SVG Illustration ── */
const ContactFormIllustration = () => (
  <svg
    viewBox="0 0 500 500"
    className="w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[440px] h-auto select-none"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Central character profile line art */}
    <circle
      cx="250"
      cy="330"
      r="60"
      stroke="var(--foreground)"
      strokeWidth="3.5"
      fill="var(--background)"
      strokeDasharray="4 4"
    />
    <path
      d="M170 450 C 170 380, 330 380, 330 450"
      stroke="var(--foreground)"
      strokeWidth="3.5"
      fill="var(--background)"
    />

    {/* Main central lightbulb representing AI/Ideas */}
    <g transform="translate(225, 140)">
      <path
        d="M25 0 C11 0 0 11 0 25 C0 34 5 42 12 46 L12 55 L38 55 L38 46 C45 42 50 34 50 25 C50 11 39 0 25 0 Z"
        stroke="var(--secondary)"
        strokeWidth="3"
        fill="var(--secondary-light)"
      />
      <line x1="18" y1="62" x2="32" y2="62" stroke="var(--foreground)" strokeWidth="3" />
      <line x1="21" y1="69" x2="29" y2="69" stroke="var(--foreground)" strokeWidth="3" />
      {/* Glow rays */}
      <line x1="25" y1="-8" x2="25" y2="-2" stroke="var(--secondary)" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="3" y1="3" x2="8" y2="8" stroke="var(--secondary)" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="47" y1="3" x2="42" y2="8" stroke="var(--secondary)" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="-8" y1="25" x2="-2" y2="25" stroke="var(--secondary)" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="58" y1="25" x2="52" y2="25" stroke="var(--secondary)" strokeWidth="2.5" strokeLinecap="round" />
    </g>

    {/* Branching connections/lines */}
    <line x1="250" y1="270" x2="250" y2="215" stroke="var(--foreground)" strokeWidth="2.5" />
    <line x1="190" y1="330" x2="110" y2="330" stroke="var(--foreground)" strokeWidth="2.5" />
    <line x1="310" y1="330" x2="390" y2="330" stroke="var(--foreground)" strokeWidth="2.5" />
    
    <line x1="208" y1="288" x2="138" y2="218" stroke="var(--foreground)" strokeWidth="2.5" />
    <line x1="292" y1="288" x2="362" y2="218" stroke="var(--foreground)" strokeWidth="2.5" />

    {/* Left node: Database/Stack */}
    <g transform="translate(75, 305)">
      <circle cx="25" cy="25" r="28" stroke="var(--foreground)" strokeWidth="3" fill="var(--card)" />
      <ellipse cx="25" cy="18" rx="12" ry="4" stroke="var(--foreground)" strokeWidth="2" fill="none" />
      <path d="M13 18 V25 C13 28 37 28 37 25 V18" stroke="var(--foreground)" strokeWidth="2" fill="none" />
      <path d="M13 25 V32 C13 35 37 35 37 32 V25" stroke="var(--foreground)" strokeWidth="2" fill="none" />
    </g>

    {/* Right node: Settings/Cog */}
    <g transform="translate(365, 305)">
      <circle cx="25" cy="25" r="28" stroke="var(--foreground)" strokeWidth="3" fill="var(--card)" />
      <circle cx="25" cy="25" r="8" stroke="var(--foreground)" strokeWidth="2.5" fill="none" />
      <path
        d="M25 10 V14 M25 36 V40 M10 25 H14 M36 25 H40 M14.4 14.4 L17.2 17.2 M32.8 32.8 L35.6 35.6 M14.4 35.6 L17.2 32.8 M32.8 14.4 L35.6 17.2"
        stroke="var(--foreground)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </g>

    {/* Top Left node: Graph/API */}
    <g transform="translate(105, 185)">
      <circle cx="25" cy="25" r="28" stroke="var(--foreground)" strokeWidth="3" fill="var(--card)" />
      <circle cx="17" cy="33" r="3" fill="var(--primary)" />
      <circle cx="33" cy="33" r="3" fill="var(--primary)" />
      <circle cx="25" cy="17" r="4" fill="var(--primary)" />
      <line x1="17" y1="33" x2="25" y2="17" stroke="var(--foreground)" strokeWidth="2" />
      <line x1="33" y1="33" x2="25" y2="17" stroke="var(--foreground)" strokeWidth="2" />
      <line x1="17" y1="33" x2="33" y2="33" stroke="var(--foreground)" strokeWidth="2" />
    </g>

    {/* Top Right node: Code brackets */}
    <g transform="translate(335, 185)">
      <circle cx="25" cy="25" r="28" stroke="var(--foreground)" strokeWidth="3" fill="var(--card)" />
      <path d="M16 20 L10 25 L16 30 M34 20 L40 25 L34 30 M22 33 L28 17" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" />
    </g>

    {/* Potted plant on left side */}
    <g transform="translate(40, 390)">
      <rect x="15" y="40" width="30" height="35" rx="4" fill="var(--foreground)" />
      <path d="M10 40 C10 10, 30 15, 30 40" stroke="var(--primary)" strokeWidth="3" fill="none" />
      <path d="M30 40 C30 5, 50 10, 50 40" stroke="var(--primary)" strokeWidth="3" fill="none" />
    </g>

    {/* Document stack on right side */}
    <g transform="translate(410, 400)">
      <rect x="0" y="20" width="40" height="25" rx="2" stroke="var(--foreground)" strokeWidth="2.5" fill="var(--card)" />
      <rect x="5" y="10" width="40" height="25" rx="2" stroke="var(--foreground)" strokeWidth="2.5" fill="var(--card)" />
      <line x1="12" y1="18" x2="28" y2="18" stroke="var(--foreground)" strokeWidth="2" />
      <line x1="12" y1="24" x2="38" y2="24" stroke="var(--foreground)" strokeWidth="2" />
    </g>
  </svg>
);

export const ContactForm = () => {
  const shouldReduceMotion = useReducedMotion();
  const [formData, setFormData] = useState<ContactFormState>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [statusMessage, setStatusMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateField = (name: keyof ContactFormState, value: string) => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'Name is required.';
        return '';
      case 'email': {
        if (!value.trim()) return 'Email is required.';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value.trim())) return 'Please enter a valid email address.';
        return '';
      }
      case 'message':
        if (!value.trim()) return 'Message is required.';
        if (value.trim().length < 10) return 'Message should be at least 10 characters long.';
        return '';
      default:
        return '';
    }
  };

  const handleFieldChange = (fieldName: keyof ContactFormState, value: string) => {
    setFormData((current) => ({ ...current, [fieldName]: value }));

    const fieldError = validateField(fieldName, value);
    setErrors((current) => ({
      ...current,
      [fieldName]: fieldError || undefined,
    }));

    if (statusMessage) {
      setStatusMessage('');
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: ContactFormErrors = {};
    (Object.keys(formData) as Array<keyof ContactFormState>).forEach((fieldName) => {
      const fieldError = validateField(fieldName, formData[fieldName]);
      if (fieldError) {
        nextErrors[fieldName] = fieldError;
      }
    });

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatusMessage('Please review the highlighted fields and try again.');
      return;
    }

    // Clear form and display confirmation state
    setIsSubmitted(true);
    setStatusMessage('Thank you! Your message has been received.');
    setFormData({ name: '', email: '', message: '' });
  };

  const inputClasses =
    'w-full rounded-md border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-base text-[var(--foreground)] placeholder:text-[#94a3b8] focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 transition-all';

  return (
    <section id="contact" className="py-20 md:py-28 bg-[var(--background)]">
      <Container>
        {/* Title */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: motionTokens.duration.normal, ease: motionTokens.ease.standard }}
        >
          <SectionHeading
            title="Contact Me"
            subtitle="Let's build something together."
            align="center"
          />
        </motion.div>

        {/* Main Grid: Illustration Left, Form Card Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mt-6 md:mt-10">
          {/* Left: Illustration */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: motionTokens.duration.normal, delay: 0.08, ease: motionTokens.ease.standard }}
            className="lg:col-span-5 flex justify-center items-center order-1 lg:order-1"
          >
            <ContactFormIllustration />
          </motion.div>

          {/* Right: Form Card */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: motionTokens.duration.normal, delay: 0.14, ease: motionTokens.ease.standard }}
            className="lg:col-span-7 order-2 lg:order-2"
          >
            <div className="bg-[var(--card)] border border-[var(--foreground)] rounded-2xl p-6 sm:p-8 lg:p-10 shadow-[6px_6px_0px_0px_var(--foreground)]">
              <form noValidate onSubmit={handleSubmit} className="space-y-5">
                {/* Name & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="form-name" className="mb-2 block text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--foreground)]">
                      Name
                    </label>
                    <input
                      id="form-name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={(event) => handleFieldChange('name', event.target.value)}
                      placeholder="Your Name"
                      className={`${inputClasses} ${errors.name ? 'border-[var(--secondary)] focus:border-[var(--secondary)] focus:ring-[var(--secondary)]/20' : ''}`}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                    />
                    {errors.name && (
                      <p id="name-error" role="alert" className="mt-2 text-sm text-[var(--secondary)] font-medium">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="form-email" className="mb-2 block text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--foreground)]">
                      Email
                    </label>
                    <input
                      id="form-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={(event) => handleFieldChange('email', event.target.value)}
                      placeholder="Your Email"
                      className={`${inputClasses} ${errors.email ? 'border-[var(--secondary)] focus:border-[var(--secondary)] focus:ring-[var(--secondary)]/20' : ''}`}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                    {errors.email && (
                      <p id="email-error" role="alert" className="mt-2 text-sm text-[var(--secondary)] font-medium">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Message Textarea */}
                <div>
                  <label htmlFor="form-message" className="mb-2 block text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--foreground)]">
                    Message
                  </label>
                  <textarea
                    id="form-message"
                    name="message"
                    value={formData.message}
                    onChange={(event) => handleFieldChange('message', event.target.value)}
                    rows={6}
                    placeholder="Your Message"
                    className={`${inputClasses} resize-none ${errors.message ? 'border-[var(--secondary)] focus:border-[var(--secondary)] focus:ring-[var(--secondary)]/20' : ''}`}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                  />
                  {errors.message && (
                    <p id="message-error" role="alert" className="mt-2 text-sm text-[var(--secondary)] font-medium">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <motion.button
                    type="submit"
                    whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                    whileTap={shouldReduceMotion ? undefined : { y: 1 }}
                    transition={{ duration: 0.15, ease: 'easeOut' }}
                    className="w-full py-3.5 px-6 bg-[var(--primary)] hover:bg-[#0ca698] text-white font-bold tracking-wider text-sm sm:text-base uppercase rounded-md border border-[var(--foreground)] shadow-[4px_4px_0px_0px_var(--foreground)] flex items-center justify-center gap-2.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--primary)] cursor-pointer"
                  >
                    <span>SEND MESSAGE</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                  </motion.button>

                  {statusMessage && (
                    <p
                      className={`mt-3.5 text-sm font-semibold ${isSubmitted ? 'text-[var(--primary)]' : 'text-[var(--secondary)]'}`}
                      aria-live="polite"
                    >
                      {statusMessage}
                    </p>
                  )}
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};
