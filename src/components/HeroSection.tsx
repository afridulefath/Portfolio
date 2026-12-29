import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download } from 'lucide-react';
import { PortfolioData } from '../types/portfolio';
import { SocialIcon } from './SocialIcon';

interface HeroSectionProps {
  data: PortfolioData;
  darkMode: boolean;
  onOpenCms: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ data }) => {
  const { personal, socials, siteSettings } = data;
  const [avatarError, setAvatarError] = useState(false);

  const showResume =
    personal.showResumeButton !== false &&
    Boolean(personal.resumeUrl && personal.resumeUrl.trim());
  const isDirectFile = personal.resumeUrl?.startsWith('data:');
  const resumeDownloadName =
    personal.resumeFileName ||
    `${personal.fullName.replace(/\s+/g, '_')}_CV.pdf`;

  const primaryLink = personal.heroCtaPrimaryLink?.startsWith('#')
    ? personal.heroCtaPrimaryLink.replace('#', '/')
    : personal.heroCtaPrimaryLink || '/contact';

  const secondaryLink = personal.heroCtaSecondaryLink?.startsWith('#')
    ? personal.heroCtaSecondaryLink.replace('#', '/')
    : personal.heroCtaSecondaryLink || '/projects';

  const isPrimaryExternal = primaryLink.startsWith('http');
  const isSecondaryExternal = secondaryLink.startsWith('http');
  const enabledSocials = socials.filter(s => s.enabled);

  const metrics = [
    { label: 'Experience', value: `${data.experiences.length} Roles`, to: '/experience' },
    { label: 'Projects', value: `${(data.projects || []).length} Works`, to: '/projects' },
    { label: 'Articles', value: `${(data.blogs || []).filter(b => b.status === 'published' || !b.status).length} Essays`, to: '/blogs' },
    { label: 'Credentials', value: `${data.certificates.length} Certs`, to: '/education' },
  ].filter(m => !m.value.startsWith('0 '));

  const primaryBtnClass =
    'inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200 transition-colors cursor-pointer whitespace-nowrap';

  const secondaryBtnClass =
    'inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium bg-white/85 dark:bg-neutral-950/75 backdrop-blur-xs border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-neutral-100 hover:bg-white dark:hover:bg-neutral-900 transition-colors cursor-pointer whitespace-nowrap';

  return (
    <section id="home-hero" className="pt-16">
      {/* Full-bleed Hero Banner */}
      <div className="relative w-full min-h-[520px] sm:min-h-[560px] lg:min-h-[640px] flex items-center overflow-hidden bg-neutral-100 dark:bg-neutral-900">
        {/* Background Image */}
        {personal.avatarUrl && !avatarError && (
          <img
            src={personal.avatarUrl}
            alt={personal.fullName}
            referrerPolicy="no-referrer"
            onError={() => setAvatarError(true)}
            className="absolute inset-0 w-full h-full object-cover object-[78%_25%]"
          />
        )}

        {/* Directional Scrim for Crisp Left-Side Readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-white/75 dark:bg-neutral-950/75 sm:bg-transparent dark:sm:bg-transparent sm:bg-gradient-to-r from-white via-white/88 via-45% to-white/5 dark:from-neutral-950 dark:via-neutral-950/88 dark:via-45% dark:to-neutral-950/10"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white/70 to-transparent dark:from-neutral-950/70"
        />

        {/* Left-Aligned Foreground Content */}
        <div className="relative z-10 w-full max-w-5xl mx-auto px-5 sm:px-6 py-16 sm:py-20">
          <div className="max-w-xl space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-sm text-neutral-600 dark:text-neutral-300">
              <span className="font-medium text-neutral-900 dark:text-neutral-100">
                {personal.fullName}
              </span>
              {personal.location && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{personal.location}</span>
                </>
              )}
              {siteSettings.showAvailabilityBadge && personal.availabilityStatus && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{personal.availabilityStatus}</span>
                </>
              )}
            </div>

            <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.12] text-neutral-900 dark:text-neutral-100">
              {personal.headline || personal.designation}
            </h1>

            <p className="text-base sm:text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-lg">
              {personal.subHeadline || personal.tagline || personal.shortBio}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {isPrimaryExternal ? (
                <a
                  id="hero-cta-primary"
                  href={primaryLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={primaryBtnClass}
                >
                  <span>{personal.heroCtaPrimaryText || 'Get in Touch'}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              ) : (
                <Link
                  id="hero-cta-primary"
                  to={primaryLink}
                  className={primaryBtnClass}
                >
                  <span>{personal.heroCtaPrimaryText || 'Get in Touch'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}

              {showResume && (
                <a
                  id="hero-cta-resume"
                  href={personal.resumeUrl}
                  download={isDirectFile ? resumeDownloadName : undefined}
                  target={isDirectFile ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className={secondaryBtnClass}
                >
                  <Download className="w-4 h-4" />
                  <span>{personal.resumeButtonText || 'Download CV'}</span>
                </a>
              )}

              {isSecondaryExternal ? (
                <a
                  id="hero-cta-secondary"
                  href={secondaryLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2 py-2.5 text-sm font-medium text-neutral-800 dark:text-neutral-200 hover:text-neutral-900 dark:hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>{personal.heroCtaSecondaryText || 'Explore Work'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              ) : (
                <Link
                  id="hero-cta-secondary"
                  to={secondaryLink}
                  className="inline-flex items-center gap-1.5 px-2 py-2.5 text-sm font-medium text-neutral-800 dark:text-neutral-200 hover:text-neutral-900 dark:hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>{personal.heroCtaSecondaryText || 'Explore Work'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>

            {/* Social Links */}
            {enabledSocials.length > 0 && (
              <div className="flex flex-wrap items-center gap-4 pt-3">
                {enabledSocials.map((social) => (
                  <a
                    key={social.id}
                    id={`hero-social-${social.platform.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors"
                    title={social.username ? `${social.platform} (${social.username})` : social.platform}
                  >
                    <SocialIcon
                      platformOrIcon={social.iconName || social.platform}
                      className="w-4 h-4"
                    />
                    <span>{social.platform}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quiet Full-Width Metrics Row Below Hero */}
      {metrics.length > 0 && (
        <div className="max-w-5xl mx-auto px-5 sm:px-6 py-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {metrics.map((metric) => (
              <Link
                key={metric.label}
                to={metric.to}
                className="group space-y-1 focus:outline-none"
              >
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  {metric.label}
                </p>
                <p className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 tabular-nums group-hover:underline underline-offset-4">
                  {metric.value}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
