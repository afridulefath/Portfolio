import React, { useState } from 'react';
import { PortfolioData } from '../types/portfolio';

interface AboutSectionProps {
  data: PortfolioData;
  darkMode: boolean;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ data }) => {
  const { about, skills } = data;
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const availableCategories = Array.from(
    new Set(skills.map(s => s.category?.trim()).filter(Boolean))
  );
  const categories = ['All', ...availableCategories];

  const filteredSkills =
    selectedCategory === 'All'
      ? skills
      : skills.filter(s => s.category === selectedCategory);

  const header = data.pageHeaders?.about;

  return (
    <section id="about" className="py-12 sm:py-16 scroll-mt-20">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 space-y-16">
        {/* Page Header */}
        <header className="space-y-4 max-w-2xl">
          <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
            {header?.badge || 'About'}
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 leading-tight">
            {header?.title || about.storyTitle || 'Background & Approach'}
          </h1>
          {(header?.subtitle || about.storySummary) && (
            <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {header?.subtitle || about.storySummary}
            </p>
          )}
        </header>

        {/* Biography & Highlights */}
        <div className="pt-12 border-t border-neutral-200 dark:border-neutral-800 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              Biography
            </h2>
            <div className="text-base text-neutral-600 dark:text-neutral-400 leading-relaxed whitespace-pre-line">
              {about.biography}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              Highlights
            </h2>
            {about.highlights && about.highlights.length > 0 ? (
              <ul className="space-y-3 text-sm text-neutral-700 dark:text-neutral-300">
                {about.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-xs text-neutral-400 tabular-nums mt-0.5 shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="leading-relaxed">{highlight}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                No highlights added yet.
              </p>
            )}
          </div>
        </div>

        {/* Guiding Principles */}
        {(about.corePillars || []).length > 0 && (
          <div className="pt-12 border-t border-neutral-200 dark:border-neutral-800 space-y-8">
            <div className="space-y-1.5 max-w-2xl">
              <h2 className="text-xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
                {about.philosophyTitle || 'Guiding Principles'}
              </h2>
              {about.philosophyDescription && (
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  {about.philosophyDescription}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
              {(about.corePillars || []).map((pillar, idx) => (
                <div key={idx} className="space-y-1.5">
                  <p className="text-xs text-neutral-400 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </p>
                  <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        <div className="pt-12 border-t border-neutral-200 dark:border-neutral-800 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
                {about.skillsTitle || 'Skills & Proficiencies'}
              </h2>
              {about.skillsSubtitle && (
                <p className="text-sm text-neutral-500 dark:text-neutral-400">
                  {about.skillsSubtitle}
                </p>
              )}
            </div>

            {categories.length > 1 && (
              <div className="flex flex-wrap gap-1 p-1 rounded-lg bg-neutral-100 dark:bg-neutral-900 w-fit">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      selectedCategory === cat
                        ? 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 shadow-xs'
                        : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>

          {filteredSkills.length === 0 ? (
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              No skills listed yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
              {filteredSkills.map((skill, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                      {skill.name}
                    </span>
                    <span className="text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="w-full h-1 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-neutral-900 dark:bg-neutral-100 rounded-full transition-all duration-300"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    {skill.category}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
