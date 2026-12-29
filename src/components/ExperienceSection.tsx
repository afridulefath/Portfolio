import React from 'react';
import { ExternalLink } from 'lucide-react';
import { PortfolioData } from '../types/portfolio';

interface ExperienceSectionProps {
  data: PortfolioData;
  darkMode: boolean;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ data }) => {
  const { experiences } = data;
  const header = data.pageHeaders?.experience;

  return (
    <section id="experience" className="py-12 sm:py-16 scroll-mt-20">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 space-y-12">
        <header className="space-y-4 max-w-2xl">
          <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
            {header?.badge || 'Career'}
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 leading-tight">
            {header?.title || 'Professional Experience'}
          </h1>
          {header?.subtitle && (
            <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {header.subtitle}
            </p>
          )}
        </header>

        {experiences.length === 0 ? (
          <div className="pt-12 border-t border-neutral-200 dark:border-neutral-800">
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              No career positions have been added yet.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-neutral-200 dark:divide-neutral-800 border-t border-neutral-200 dark:border-neutral-800">
            {experiences.map((exp) => (
              <article
                key={exp.id}
                id={`experience-item-${exp.id}`}
                className="py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10"
              >
                {/* Date & Location */}
                <div className="md:col-span-3 space-y-1 text-sm text-neutral-500 dark:text-neutral-400">
                  <p className="tabular-nums font-medium text-neutral-700 dark:text-neutral-300">
                    {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                  </p>
                  {(exp.location || exp.address) && (
                    <p className="text-xs">{exp.location || exp.address}</p>
                  )}
                  {exp.employmentType && (
                    <p className="text-xs">{exp.employmentType}</p>
                  )}
                </div>

                {/* Details */}
                <div className="md:col-span-9 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <h2 className="text-xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
                        {exp.role}
                      </h2>
                      <div className="flex flex-wrap items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
                        {exp.companyUrl ? (
                          <a
                            href={exp.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-neutral-900 dark:text-neutral-100 hover:underline underline-offset-4"
                          >
                            <span>{exp.company}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          <span className="font-medium text-neutral-900 dark:text-neutral-100">
                            {exp.company}
                          </span>
                        )}
                        {exp.current && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-xs text-neutral-500 dark:text-neutral-400">
                              Current
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    {exp.logoUrl && (
                      <img
                        src={exp.logoUrl}
                        alt={exp.company}
                        className="w-10 h-10 rounded-md object-cover border border-neutral-200 dark:border-neutral-800 shrink-0"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    )}
                  </div>

                  {exp.summary && (
                    <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      {exp.summary}
                    </p>
                  )}

                  {exp.responsibilities && exp.responsibilities.length > 0 && (
                    <div className="space-y-2 pt-1">
                      <h3 className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                        Responsibilities
                      </h3>
                      <ul className="space-y-1.5 text-sm text-neutral-700 dark:text-neutral-300">
                        {exp.responsibilities.map((resp, rIdx) => (
                          <li key={rIdx} className="flex items-start gap-2.5">
                            <span className="mt-2 w-1 h-1 rounded-full bg-neutral-400 shrink-0" />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {exp.achievements && exp.achievements.length > 0 && (
                    <div className="space-y-2 pt-1">
                      <h3 className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                        Key Impact
                      </h3>
                      <ul className="space-y-1.5 text-sm text-neutral-700 dark:text-neutral-300">
                        {exp.achievements.map((ach, aIdx) => (
                          <li key={aIdx} className="flex items-start gap-2.5">
                            <span className="mt-2 w-1 h-1 rounded-full bg-neutral-400 shrink-0" />
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {exp.technologies && exp.technologies.length > 0 && (
                    <p className="pt-2 text-xs text-neutral-500 dark:text-neutral-400">
                      {exp.technologies.join(' · ')}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
