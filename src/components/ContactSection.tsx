import React, { useState, useEffect } from 'react';
import { Copy, Check, AlertCircle, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PortfolioData } from '../types/portfolio';
import { SocialIcon } from './SocialIcon';
import { MessageService } from '../services/messageService';

interface ContactSectionProps {
  data: PortfolioData;
  darkMode: boolean;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ data }) => {
  const { contact, siteSettings, socials } = data;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: '',
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [userLocalTime, setUserLocalTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      try {
        const timeString = new Intl.DateTimeFormat('en-US', {
          timeZone: 'America/Los_Angeles',
          hour: 'numeric',
          minute: 'numeric',
          hour12: true,
        }).format(new Date());
        setUserLocalTime(timeString);
      } catch {
        setUserLocalTime(new Date().toLocaleTimeString());
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleCopy = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const validate = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = 'Please enter your name';
    if (!formData.email.trim()) {
      errors.email = 'Please enter your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    if (!formData.subject.trim()) errors.subject = 'Please enter a subject';
    if (!formData.message.trim()) {
      errors.message = 'Please enter your message';
    } else if (formData.message.trim().length < 15) {
      errors.message = 'Message must be at least 15 characters long';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.honeypot) return;
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      MessageService.addMessage({
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
      });

      await new Promise((resolve) => setTimeout(resolve, 400));
      setIsSubmitted(true);
      setIsSubmitting(false);

      if (siteSettings.enableConfetti) {
        try {
          confetti({ particleCount: 50, spread: 60, origin: { y: 0.65 } });
        } catch {
          // ignore
        }
      }
    } catch {
      setIsSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setFormData({ name: '', email: '', subject: '', message: '', honeypot: '' });
    setFormErrors({});
    setIsSubmitted(false);
  };

  const header = data.pageHeaders?.contact;
  const enabledSocials = socials ? socials.filter(s => s.enabled) : [];

  const inputBase =
    'w-full px-3.5 py-2.5 rounded-lg text-sm bg-transparent border text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none transition-colors';
  const inputNormal =
    'border-neutral-300 dark:border-neutral-700 focus:border-neutral-900 dark:focus:border-neutral-300';
  const inputError = 'border-red-500';

  return (
    <section id="contact" className="py-12 sm:py-16 scroll-mt-20">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 space-y-12">
        <header className="space-y-4 max-w-2xl">
          <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
            {header?.badge || 'Contact'}
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 leading-tight">
            {header?.title || 'Get in Touch'}
          </h1>
          {header?.subtitle && (
            <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {header.subtitle}
            </p>
          )}
        </header>

        <div className="pt-12 border-t border-neutral-200 dark:border-neutral-800 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Direct Details */}
          <div className="lg:col-span-5 space-y-8 text-sm">
            {contact.email && (
              <div className="space-y-1">
                <p className="text-xs text-neutral-500 dark:text-neutral-400">Email</p>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${contact.email}`}
                    className="font-medium text-neutral-900 dark:text-neutral-100 hover:underline underline-offset-4 truncate"
                  >
                    {contact.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(contact.email, 'email')}
                    className="p-1.5 rounded text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors cursor-pointer shrink-0"
                    title="Copy email"
                    aria-label="Copy email"
                  >
                    {copiedEmail ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            {contact.phone && (
              <div className="space-y-1">
                <p className="text-xs text-neutral-500 dark:text-neutral-400">Phone</p>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`tel:${contact.phone}`}
                    className="font-medium text-neutral-900 dark:text-neutral-100 hover:underline underline-offset-4 tabular-nums"
                  >
                    {contact.phone}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(contact.phone, 'phone')}
                    className="p-1.5 rounded text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors cursor-pointer shrink-0"
                    title="Copy phone"
                    aria-label="Copy phone"
                  >
                    {copiedPhone ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            {(contact.location || contact.timezone || contact.workingHours) && (
              <div className="space-y-1 pt-6 border-t border-neutral-200 dark:border-neutral-800">
                <p className="text-xs text-neutral-500 dark:text-neutral-400">Location & Hours</p>
                <p className="font-medium text-neutral-900 dark:text-neutral-100">
                  {contact.location}
                </p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
                  {[
                    contact.timezone,
                    userLocalTime ? `Local: ${userLocalTime}` : '',
                    contact.workingHours,
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              </div>
            )}

            {enabledSocials.length > 0 && (
              <div className="space-y-3 pt-6 border-t border-neutral-200 dark:border-neutral-800">
                <p className="text-xs text-neutral-500 dark:text-neutral-400">Elsewhere</p>
                <div className="flex flex-wrap gap-4">
                  {enabledSocials.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
                    >
                      <SocialIcon
                        platformOrIcon={social.iconName || social.platform}
                        className="w-4 h-4"
                      />
                      <span>{social.platform}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7">
            {isSubmitted ? (
              <div className="py-10 space-y-4 border-t lg:border-t-0 border-neutral-200 dark:border-neutral-800">
                <CheckCircle2 className="w-6 h-6 text-neutral-900 dark:text-neutral-100" />
                <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
                  Message sent
                </h2>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-md">
                  Thanks for reaching out, {formData.name}. Your message regarding “{formData.subject}” has been received.
                </p>
                <button
                  type="button"
                  onClick={handleResetForm}
                  className="px-5 py-2.5 rounded-lg text-sm font-medium bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200 transition-colors cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <input
                  type="text"
                  name="honeypot"
                  value={formData.honeypot}
                  onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-form-name"
                      className="block text-xs font-medium text-neutral-700 dark:text-neutral-300"
                    >
                      Name
                    </label>
                    <input
                      id="contact-form-name"
                      type="text"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (formErrors.name) setFormErrors({ ...formErrors, name: '' });
                      }}
                      className={`${inputBase} ${formErrors.name ? inputError : inputNormal}`}
                    />
                    {formErrors.name && (
                      <p className="text-xs text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {formErrors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-form-email"
                      className="block text-xs font-medium text-neutral-700 dark:text-neutral-300"
                    >
                      Email
                    </label>
                    <input
                      id="contact-form-email"
                      type="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (formErrors.email) setFormErrors({ ...formErrors, email: '' });
                      }}
                      className={`${inputBase} ${formErrors.email ? inputError : inputNormal}`}
                    />
                    {formErrors.email && (
                      <p className="text-xs text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {formErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-form-subject"
                    className="block text-xs font-medium text-neutral-700 dark:text-neutral-300"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-form-subject"
                    type="text"
                    placeholder="What is this regarding?"
                    value={formData.subject}
                    onChange={(e) => {
                      setFormData({ ...formData, subject: e.target.value });
                      if (formErrors.subject) setFormErrors({ ...formErrors, subject: '' });
                    }}
                    className={`${inputBase} ${formErrors.subject ? inputError : inputNormal}`}
                  />
                  {formErrors.subject && (
                    <p className="text-xs text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {formErrors.subject}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-form-message"
                    className="block text-xs font-medium text-neutral-700 dark:text-neutral-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-form-message"
                    rows={5}
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (formErrors.message) setFormErrors({ ...formErrors, message: '' });
                    }}
                    className={`${inputBase} resize-none ${formErrors.message ? inputError : inputNormal}`}
                  />
                  {formErrors.message && (
                    <p className="text-xs text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {formErrors.message}
                    </p>
                  )}
                </div>

                <button
                  id="contact-form-submit-btn"
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2.5 rounded-lg text-sm font-medium bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200 disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  {isSubmitting ? 'Sending...' : 'Send message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
