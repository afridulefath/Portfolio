import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { PortfolioData } from '../types/portfolio';

interface NavbarProps {
  data: PortfolioData;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  data,
  darkMode,
  onToggleDarkMode,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const location = useLocation();

  const customLabels = data.siteSettings.navCustomLabels || {};

  const navLinks = [
    { key: 'home', label: customLabels['home'] || 'Home', path: '/' },
    { key: 'about', label: customLabels['about'] || 'About', path: '/about' },
    { key: 'projects', label: customLabels['projects'] || 'Projects', path: '/projects' },
    { key: 'blogs', label: customLabels['blogs'] || customLabels['blog'] || 'Blog', path: '/blogs' },
    { key: 'experience', label: customLabels['experience'] || 'Experience', path: '/experience' },
    { key: 'education', label: customLabels['education'] || 'Education', path: '/education' },
    { key: 'gallery', label: customLabels['gallery'] || 'Gallery', path: '/gallery' },
    { key: 'contact', label: customLabels['contact'] || 'Contact', path: '/contact' },
  ];

  const brandName = data.siteSettings.brandName || data.personal.fullName || 'Portfolio';
  const brandLogo = data.siteSettings.brandLogoUrl;

  return (
    <header
      id="main-header"
      className="fixed top-0 left-0 right-0 z-40 bg-white/90 dark:bg-neutral-950/90 backdrop-blur-md border-b border-neutral-200/80 dark:border-neutral-800/80 transition-colors duration-200"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-6">
        {/* Brand Zone */}
        <Link
          id="brand-logo-link"
          to="/"
          className="flex items-center gap-2.5 text-neutral-900 dark:text-neutral-100 hover:opacity-75 transition-opacity whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 rounded-sm"
        >
          {brandLogo && !logoError && (
            <img
              src={brandLogo}
              alt={brandName}
              className="w-6 h-6 rounded object-contain"
              onError={() => setLogoError(true)}
              referrerPolicy="no-referrer"
            />
          )}
          <span className="font-semibold tracking-tight text-base">
            {brandName}
          </span>
        </Link>

        {/* Navigation Links */}
        <nav id="desktop-nav" className="hidden lg:flex items-center gap-5">
          {navLinks.map((link) => {
            const isActive =
              link.path === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(link.path);
            return (
              <Link
                key={link.key}
                id={`nav-link-${link.label.toLowerCase()}`}
                to={link.path}
                className={`text-sm whitespace-nowrap shrink-0 py-1 transition-colors border-b ${
                  isActive
                    ? 'text-neutral-900 dark:text-neutral-100 font-medium border-neutral-900 dark:border-neutral-100'
                    : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 border-transparent'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            id="theme-toggle-btn"
            onClick={onToggleDarkMode}
            aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="w-9 h-9 rounded-md flex items-center justify-center text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors cursor-pointer"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden w-9 h-9 rounded-md flex items-center justify-center text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 px-5 py-3 space-y-1"
        >
          {navLinks.map((link) => {
            const isActive =
              link.path === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(link.path);
            return (
              <Link
                key={link.key}
                id={`mobile-link-${link.label.toLowerCase()}`}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2.5 rounded-md text-sm transition-colors ${
                  isActive
                    ? 'bg-neutral-100 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 font-medium'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-50 dark:hover:bg-neutral-900/60'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
};
