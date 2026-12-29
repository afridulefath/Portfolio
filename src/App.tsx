/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { EducationPage } from './pages/EducationPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { BlogsPage } from './pages/BlogsPage';
import { CmsStudioModal } from './components/CmsStudioModal';
import { AdminLoginModal } from './components/AdminLoginModal';
import { PortfolioData } from './types/portfolio';
import { CmsService } from './services/cmsService';
import { AuthService } from './services/authService';
import { AnalyticsService } from './services/analyticsService';

function PageViewTracker() {
  const location = useLocation();

  useEffect(() => {
    let pageTitle = document.title || 'Portfolio';
    const path = location.pathname;

    if (path === '/') pageTitle = 'Home | Portfolio';
    else if (path === '/about') pageTitle = 'About | Portfolio';
    else if (path === '/projects') pageTitle = 'Projects | Portfolio';
    else if (path === '/blogs') pageTitle = 'Writing | Portfolio';
    else if (path === '/experience') pageTitle = 'Experience | Portfolio';
    else if (path === '/education') pageTitle = 'Education | Portfolio';
    else if (path === '/gallery') pageTitle = 'Gallery | Portfolio';
    else if (path === '/contact') pageTitle = 'Contact | Portfolio';

    AnalyticsService.trackPageView(path, pageTitle);
  }, [location.pathname]);

  return null;
}

const THEME_STORAGE_KEY = 'PORTFOLIO_THEME_MODE';

export default function App() {
  const [data, setData] = useState<PortfolioData>(() => CmsService.getData());
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
    }
    return false;
  });
  const [isCmsOpen, setIsCmsOpen] = useState<boolean>(false);
  const [isLoginOpen, setIsLoginOpen] = useState<boolean>(false);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  // Sync Tailwind v4 class-based dark mode and theme-color meta tag
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem(THEME_STORAGE_KEY, darkMode ? 'dark' : 'light');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', darkMode ? '#0a0a0a' : '#ffffff');
  }, [darkMode]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 450);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (data?.seo?.metaTitle) {
      document.title = data.seo.metaTitle;
    }
  }, [data]);

  useEffect(() => {
    setIsAuthenticated(AuthService.isAuthenticated());

    const handleAuthChanged = (e: any) => {
      setIsAuthenticated(Boolean(e.detail?.authenticated));
    };
    window.addEventListener('portfolio_auth_changed', handleAuthChanged);
    return () => window.removeEventListener('portfolio_auth_changed', handleAuthChanged);
  }, []);

  useEffect(() => {
    const handleUpdate = (e: any) => {
      if (e.detail) {
        setData(e.detail);
        setIsLoading(false);
      }
    };
    window.addEventListener('portfolio_data_updated', handleUpdate);
    return () => window.removeEventListener('portfolio_data_updated', handleUpdate);
  }, []);

  const handleSaveData = (newData: PortfolioData) => {
    setData(newData);
    CmsService.saveData(newData);
  };

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  const handleRequestCmsOpen = () => {
    if (AuthService.isAuthenticated()) {
      setIsAuthenticated(true);
      setIsCmsOpen(true);
    } else {
      setIsLoginOpen(true);
    }
  };

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setIsLoginOpen(false);
    setIsCmsOpen(true);
  };

  const handleLogout = () => {
    AuthService.logout();
    setIsAuthenticated(false);
    setIsCmsOpen(false);
  };

  const loadingMessage = data?.siteSettings?.loadingText || 'Loading...';
  const brandName = data?.siteSettings?.brandName || 'Portfolio';

  return (
    <BrowserRouter>
      <PageViewTracker />
      <ScrollToTop />

      {isLoading ? (
        <div className="min-h-screen bg-white dark:bg-neutral-950 flex flex-col items-center justify-center text-neutral-600 dark:text-neutral-400 p-6">
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="w-5 h-5 border-2 border-neutral-200 dark:border-neutral-800 border-t-neutral-900 dark:border-t-neutral-100 rounded-full animate-spin" />
            <div className="space-y-1">
              <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 tracking-tight">
                {brandName}
              </p>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                {loadingMessage}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="min-h-screen font-sans bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 transition-colors duration-200 flex flex-col justify-between">
          <Navbar
            data={data}
            darkMode={darkMode}
            onToggleDarkMode={toggleDarkMode}
          />

          <main className="relative flex-grow">
            <Routes>
              <Route
                path="/"
                element={
                  <HomePage
                    data={data}
                    darkMode={darkMode}
                    onOpenCms={handleRequestCmsOpen}
                  />
                }
              />
              <Route
                path="/about"
                element={<AboutPage data={data} darkMode={darkMode} />}
              />
              <Route
                path="/projects"
                element={<ProjectsPage data={data} darkMode={darkMode} />}
              />
              <Route
                path="/project/:slug"
                element={<ProjectsPage data={data} darkMode={darkMode} />}
              />
              <Route
                path="/blogs"
                element={<BlogsPage data={data} darkMode={darkMode} />}
              />
              <Route
                path="/blog/:slug"
                element={<BlogsPage data={data} darkMode={darkMode} />}
              />
              <Route
                path="/experience"
                element={<ExperiencePage data={data} darkMode={darkMode} />}
              />
              <Route
                path="/education"
                element={<EducationPage data={data} darkMode={darkMode} />}
              />
              <Route
                path="/gallery"
                element={<GalleryPage data={data} darkMode={darkMode} />}
              />
              <Route
                path="/contact"
                element={<ContactPage data={data} darkMode={darkMode} />}
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          <Footer
            data={data}
            darkMode={darkMode}
            onOpenCms={handleRequestCmsOpen}
            onLogout={handleLogout}
          />

          <AdminLoginModal
            isOpen={isLoginOpen}
            onClose={() => setIsLoginOpen(false)}
            onSuccess={handleLoginSuccess}
            darkMode={darkMode}
          />

          <CmsStudioModal
            data={data}
            isOpen={isCmsOpen}
            onClose={() => setIsCmsOpen(false)}
            onSave={handleSaveData}
            darkMode={darkMode}
            onLogout={handleLogout}
          />
        </div>
      )}
    </BrowserRouter>
  );
}
