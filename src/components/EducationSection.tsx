import React from 'react';
import { ExternalLink } from 'lucide-react';
import { PortfolioData } from '../types/portfolio';

interface EducationSectionProps {
  data: PortfolioData;
  darkMode: boolean;
}

export const EducationSection: React.FC<EducationSectionProps> = ({ data }) => {
  const { education = [], certificates = [] } = data;
  const header = data.pageHeaders?.education;

  return (
    <section id="education" className="py-12 sm:py-16 scroll-mt-20">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 space-y-16">
        <header className="space-y-4 max-w-2xl">
          <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
            {header?.badge || 'Education'}
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 leading-tight">
            {header?.title || 'Education & Certifications'}
          </h1>
          {header?.subtitle && (
            <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {header.subtitle}
            </p>
          )}
        </header>

        {/* Academic Degrees */}
        <div className="pt-12 border-t border-neutral-200 dark:border-neutral-800 space-y-8">
          <h2 className="text-xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
            {header?.degreesTitle || header?.educationSubtitle || 'Academic Background'}
          </h2>

          {education.length === 0 ? (
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              No academic background listed yet.
            </p>
          ) : (
            <div className="divide-y divide-neutral-200 dark:divide-neutral-800 border-t border-neutral-200 dark:border-neutral-800">
              {education.map((edu) => (
                <article
                  key={edu.id}
                  className="py-8 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-10"
                >
                  <div className="md:col-span-3 text-sm text-neutral-500 dark:text-neutral-400 tabular-nums space-y-1">
                    <p className="font-medium text-neutral-700 dark:text-neutral-300">
                      {edu.startYear} – {edu.endYear}
                    </p>
                    {edu.grade && edu.grade.trim() !== '' && (
                      <p className="text-xs">{edu.grade}</p>
                    )}
                  </div>

                  <div className="md:col-span-9 space-y-2">
                    <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                      <span className="font-medium text-neutral-900 dark:text-neutral-100">
                        {edu.institution}
                      </span>
                      {edu.fieldOfStudy ? ` · ${edu.fieldOfStudy}` : ''}
                    </p>
                    {edu.description && (
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed pt-1">
                        {edu.description}
                      </p>
                    )}
                    {edu.honors && edu.honors.length > 0 && (
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 pt-1">
                        {edu.honors.join(' · ')}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Certifications */}
        <div className="pt-12 border-t border-neutral-200 dark:border-neutral-800 space-y-8">
          <h2 className="text-xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
            {header?.certificationsTitle || 'Certifications'}
          </h2>

          {certificates.length === 0 ? (
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              No certifications listed yet.
            </p>
          ) : (
            <div className="divide-y divide-neutral-200 dark:divide-neutral-800 border-t border-neutral-200 dark:border-neutral-800">
              {certificates.map((cert) => (
                <div
                  key={cert.id}
                  className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div className="space-y-0.5">
                    <h3 className="text-sm sm:text-base font-medium text-neutral-900 dark:text-neutral-100">
                      {cert.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
                      {cert.issuer}
                      {cert.issueDate ? ` · ${cert.issueDate}` : ''}
                    </p>
                  </div>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white underline underline-offset-4 decoration-neutral-300 dark:decoration-neutral-700 shrink-0"
                    >
                      <span>Verify</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
