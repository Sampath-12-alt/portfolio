'use client';

import React, { useState } from 'react';

type ContactFormState = {
  name: string;
  email: string;
  message: string;
};

type ContactFormErrors = Partial<Record<keyof ContactFormState, string>>;

export const ContactForm = () => {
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
      setIsSubmitted(false);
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
      setIsSubmitted(false);
      setStatusMessage('Please review the highlighted fields and try again.');
      return;
    }

    setIsSubmitted(true);
    setStatusMessage('Thank you. Your message has been received.');
    setFormData({ name: '', email: '', message: '' });
  };

  const inputBase =
    'w-full rounded-[4px] border border-[var(--border)] bg-[var(--background)] px-3.5 py-2.5 text-sm text-[var(--foreground)] placeholder:text-[var(--subtle)] focus:border-[var(--accent)] focus:bg-[var(--card)] focus:outline-none transition-colors';

  return (
    <div className="bg-[var(--card)] border border-[var(--border)] rounded-[6px] p-6 sm:p-8">
      <form noValidate onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="form-name"
              className="mb-2 block font-technical text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]"
            >
              Name
            </label>
            <input
              id="form-name"
              name="name"
              type="text"
              value={formData.name}
              onChange={(event) => handleFieldChange('name', event.target.value)}
              placeholder="Your name"
              className={`${inputBase} ${errors.name ? 'border-[var(--error)] focus:border-[var(--error)]' : ''}`}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'name-error' : undefined}
            />
            {errors.name && (
              <p id="name-error" role="alert" className="mt-1.5 text-xs text-[var(--error)]">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="form-email"
              className="mb-2 block font-technical text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]"
            >
              Email
            </label>
            <input
              id="form-email"
              name="email"
              type="email"
              value={formData.email}
              onChange={(event) => handleFieldChange('email', event.target.value)}
              placeholder="you@example.com"
              className={`${inputBase} ${errors.email ? 'border-[var(--error)] focus:border-[var(--error)]' : ''}`}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            {errors.email && (
              <p id="email-error" role="alert" className="mt-1.5 text-xs text-[var(--error)]">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="form-message"
            className="mb-2 block font-technical text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]"
          >
            Message
          </label>
          <textarea
            id="form-message"
            name="message"
            value={formData.message}
            onChange={(event) => handleFieldChange('message', event.target.value)}
            rows={5}
            placeholder="Tell me about the project or role..."
            className={`${inputBase} resize-none ${errors.message ? 'border-[var(--error)] focus:border-[var(--error)]' : ''}`}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'message-error' : undefined}
          />
          {errors.message && (
            <p id="message-error" role="alert" className="mt-1.5 text-xs text-[var(--error)]">
              {errors.message}
            </p>
          )}
        </div>

        <div className="pt-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-medium bg-[var(--foreground)] text-[var(--card)] hover:bg-[var(--accent)] rounded-[4px] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 cursor-pointer"
          >
            <span>Send Message</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </button>

          {statusMessage && (
            <p
              className={`text-xs font-medium ${
                isSubmitted ? 'text-[var(--accent)]' : 'text-[var(--error)]'
              }`}
              aria-live="polite"
            >
              {statusMessage}
            </p>
          )}
        </div>
      </form>
    </div>
  );
};
