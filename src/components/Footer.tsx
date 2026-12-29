import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Play, LogOut } from 'lucide-react';
import { PortfolioData } from '../types/portfolio';
import { AuthService } from '../services/authService';
import { SocialIcon } from './SocialIcon';

interface FooterProps {
  data: PortfolioData;
  darkMode: boolean;
  onOpenCms: () => void;
  onLogout?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ data, onOpenCms, onLogout }) => {
  const { siteSettings, personal, socials } = data;
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => AuthService.isAuthenticated());

  useEffect(() => {
    const checkAuth = () => setIsAuthenticated(AuthService.isAuthenticated());
    window.addEventListener('portfolio_auth_changed', checkAuth);
    window.addEventListener('storage', checkAuth);
    return () => {
      window.removeEventListener('portfolio_auth_changed', checkAuth);
      window.removeEventListener('storage', checkAuth);
    };
  }, []);

  const handleLogout = () => {
    AuthService.logout();
    setIsAuthenticated(false);
    if (onLogout) onLogout();
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const customLabels = siteSettings.navCustomLabels || {};
  const footerNavLinks = [
    { label: customLabels['home'] || 'Home', path: '/' },
    { label: customLabels['about'] || 'About', path: '/about' },
    { label: customLabels['projects'] || 'Projects', path: '/projects' },
    { label: customLabels['blogs'] || customLabels['blog'] || 'Blog', path: '/blogs' },
    { label: customLabels['experience'] || 'Experience', path: '/experience' },
    { label: customLabels['education'] || 'Education', path: '/education' },
    { label: customLabels['gallery'] || 'Gallery', path: '/gallery' },
    { label: customLabels['contact'] || 'Contact', path: '/contact' },
  ];

  const enabledSocials = socials.filter(s => s.enabled);

  return (
    <footer
      id="main-footer"
      className="border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-neutral-600 dark:text-neutral-400 transition-colors duration-200"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-6 py-12 space-y-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
          {/* Identity */}
          <div className="space-y-2 max-w-sm">
            <Link
              to="/"
              className="text-base font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 hover:opacity-75 transition-opacity"
            >
              {siteSettings.brandName || personal.fullName}
            </Link>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              {personal.designation}
              {personal.location ? ` · ${personal.location}` : ''}
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {footerNavLinks.map((nav) => (
              <Link
                key={nav.path}
                id={`footer-nav-${nav.label.toLowerCase()}`}
                to={nav.path}
                className="text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors whitespace-nowrap"
              >
                {nav.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-6 border-t border-neutral-200/80 dark:border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 dark:text-neutral-400">
          <p>
            {siteSettings.footerText ||
              `© ${new Date().getFullYear()} ${personal.fullName}. All rights reserved.`}
          </p>

          <div className="flex items-center gap-4">
            {enabledSocials.length > 0 && (
              <div className="flex items-center gap-3">
                {enabledSocials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
                    title={`${social.platform}${social.username ? ` (${social.username})` : ''}`}
                    aria-label={social.platform}
                  >
                    <SocialIcon
                      platformOrIcon={social.iconName || social.platform}
                      className="w-4 h-4"
                    />
                  </a>
                ))}
              </div>
            )}

            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors cursor-pointer"
              aria-label="Back to top"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>

            {/* Discreet Admin / CMS trigger */}
            <div className="flex items-center gap-1">
              <button
                id="footer-admin-trigger-play"
                onClick={onOpenCms}
                aria-label="Portal"
                title={isAuthenticated ? 'Dashboard Active' : ''}
                className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                  isAuthenticated
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200'
                }`}
              >
                <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
              </button>
              {isAuthenticated && (
                <button
                  id="footer-admin-logout-btn"
                  onClick={handleLogout}
                  className="p-1 text-red-500/80 hover:text-red-500 transition-colors cursor-pointer"
                  title="Logout"
                  aria-label="Logout"
                >
                  <LogOut className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
