import React, { useState, useEffect } from 'react';
import { ArrowLeft, ExternalLink, Code2, Share2, Check, X } from 'lucide-react';
import { ProjectItem } from '../types/portfolio';
import { AnalyticsService } from '../services/analyticsService';

interface ProjectDetailPageProps {
  project: ProjectItem;
  allProjects: ProjectItem[];
  darkMode: boolean;
  onBack: () => void;
  onSelectProject: (proj: ProjectItem) => void;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({
  project,
  allProjects = [],
  onBack,
  onSelectProject,
}) => {
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [selectedGalleryImage, setSelectedGalleryImage] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    AnalyticsService.trackPageView(
      `/project/${project.slug || project.id}`,
      `${project.title} | Case Study`,
      { projectId: project.slug || project.id }
    );
  }, [project]);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const relatedProjects = allProjects.filter(p => p.id !== project.id).slice(0, 2);
  const beforeAfterItem = project.gallery?.find(g => g.type === 'before_after');

  return (
    <div className="py-8 sm:py-12">
      <div className="max-w-4xl mx-auto px-5 sm:px-6 space-y-12">
        {/* Top Action Bar */}
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All projects</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-neutral-300 dark:border-neutral-700 text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors cursor-pointer"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copiedLink ? 'Copied' : 'Share'}</span>
            </button>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-md text-xs font-medium bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200 transition-colors"
              >
                <span>Live site</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Header */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
            <span>{project.category}</span>
            {project.status && (
              <>
                <span aria-hidden="true">·</span>
                <span>{project.status}</span>
              </>
            )}
            {project.duration && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{project.duration}</span>
              </>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 leading-tight">
            {project.title}
          </h1>

          {project.subtitle && (
            <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {project.subtitle}
            </p>
          )}
        </header>

        {/* Hero Image */}
        <div className="aspect-[16/9] w-full rounded-xl overflow-hidden bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
          <img
            src={project.bannerUrl || project.thumbnailUrl}
            alt={project.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Key Metrics */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-y border-neutral-200 dark:border-neutral-800">
            {project.metrics.map((m, idx) => (
              <div key={idx} className="space-y-1">
                <p className="text-xs text-neutral-500 dark:text-neutral-400">{m.label}</p>
                <p className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100 tabular-nums">
                  {m.value}
                </p>
                {m.description && (
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">{m.description}</p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-10">
            <section className="space-y-3">
              <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                Overview
              </h2>
              <p className="text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {project.summary}
              </p>
            </section>

            <section className="space-y-3 pt-8 border-t border-neutral-200 dark:border-neutral-800">
              <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                Role — {project.myRole}
              </h2>
              {project.roleResponsibilities && project.roleResponsibilities.length > 0 ? (
                <ul className="space-y-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
                  {project.roleResponsibilities.map((resp, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-2.5 w-1 h-1 rounded-full bg-neutral-400 shrink-0" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  Led technical direction and delivery execution.
                </p>
              )}
            </section>

            {project.objectives && project.objectives.length > 0 && (
              <section className="space-y-3 pt-8 border-t border-neutral-200 dark:border-neutral-800">
                <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                  Objectives
                </h2>
                <ul className="space-y-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
                  {project.objectives.map((obj, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-2.5 w-1 h-1 rounded-full bg-neutral-400 shrink-0" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {((project.challenges && project.challenges.length > 0) ||
              (project.solutions && project.solutions.length > 0)) && (
              <section className="space-y-5 pt-8 border-t border-neutral-200 dark:border-neutral-800">
                <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                  Challenges & Solutions
                </h2>
                <div className="divide-y divide-neutral-200 dark:divide-neutral-800">
                  {project.challenges &&
                    project.challenges.map((ch, i) => (
                      <div key={i} className="py-4 first:pt-0 space-y-2">
                        <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                          {ch}
                        </p>
                        {project.solutions && project.solutions[i] && (
                          <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                            {project.solutions[i]}
                          </p>
                        )}
                      </div>
                    ))}
                </div>
              </section>
            )}

            {project.keyAchievements && project.keyAchievements.length > 0 && (
              <section className="space-y-3 pt-8 border-t border-neutral-200 dark:border-neutral-800">
                <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                  Outcomes
                </h2>
                <ul className="space-y-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
                  {project.keyAchievements.map((ach, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-2.5 w-1 h-1 rounded-full bg-neutral-400 shrink-0" />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Before / After Comparison */}
            {beforeAfterItem && beforeAfterItem.beforeImageUrl && beforeAfterItem.afterImageUrl && (
              <section className="space-y-3 pt-8 border-t border-neutral-200 dark:border-neutral-800">
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                    Before & After
                  </h2>
                  <span className="text-xs text-neutral-500 dark:text-neutral-400">
                    Drag to compare
                  </span>
                </div>
                <div className="relative aspect-[16/9] w-full rounded-lg overflow-hidden select-none border border-neutral-200 dark:border-neutral-800 bg-neutral-950">
                  <img
                    src={beforeAfterItem.afterImageUrl}
                    alt="After"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-y-0 left-0 overflow-hidden"
                    style={{ width: `${sliderPosition}%` }}
                  >
                    <img
                      src={beforeAfterItem.beforeImageUrl}
                      alt="Before"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </div>
                  <div
                    className="absolute inset-y-0 w-0.5 bg-white"
                    style={{ left: `${sliderPosition}%` }}
                  />
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={sliderPosition}
                    onChange={(e) => setSliderPosition(Number(e.target.value))}
                    className="absolute inset-0 opacity-0 cursor-ew-resize w-full h-full"
                    aria-label="Before and after slider"
                  />
                </div>
              </section>
            )}

            {/* Project Gallery */}
            {project.gallery && project.gallery.length > 0 && (
              <section className="space-y-4 pt-8 border-t border-neutral-200 dark:border-neutral-800">
                <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                  Visuals
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.gallery.map((item) => (
                    <figure
                      key={item.id}
                      onClick={() => setSelectedGalleryImage(item.url)}
                      className="cursor-pointer space-y-2 group"
                    >
                      <div className="aspect-video rounded-lg overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900">
                        <img
                          src={item.url}
                          alt={item.caption || 'Project visual'}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                        />
                      </div>
                      {item.caption && (
                        <figcaption className="text-xs text-neutral-500 dark:text-neutral-400">
                          {item.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar Metadata */}
          <aside className="lg:col-span-4 space-y-8 text-sm">
            {project.client && (
              <div className="space-y-2">
                <h3 className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                  Client
                </h3>
                <p className="font-semibold text-neutral-900 dark:text-neutral-100">
                  {project.client.company}
                </p>
                {project.client.industry && (
                  <p className="text-neutral-600 dark:text-neutral-400">
                    {project.client.industry}
                    {project.client.country ? ` · ${project.client.country}` : ''}
                  </p>
                )}
                {project.client.website && (
                  <a
                    href={project.client.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-neutral-700 dark:text-neutral-300 hover:underline underline-offset-4"
                  >
                    <span>{project.client.website.replace(/^https?:\/\//, '')}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            )}

            {project.technologies && project.technologies.length > 0 && (
              <div className="space-y-2 pt-6 border-t border-neutral-200 dark:border-neutral-800">
                <h3 className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                  Stack
                </h3>
                <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {project.technologies.map(t => t.name).join(' · ')}
                </p>
              </div>
            )}

            {(project.liveUrl || project.githubUrl) && (
              <div className="space-y-2.5 pt-6 border-t border-neutral-200 dark:border-neutral-800">
                <h3 className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                  Links
                </h3>
                <div className="flex flex-col gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-neutral-900 dark:text-neutral-100 hover:underline underline-offset-4"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Live website</span>
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-neutral-900 dark:text-neutral-100 hover:underline underline-offset-4"
                    >
                      <Code2 className="w-4 h-4" />
                      <span>Source repository</span>
                    </a>
                  )}
                </div>
              </div>
            )}

            {project.testimonial && (
              <div className="space-y-3 pt-6 border-t border-neutral-200 dark:border-neutral-800">
                <blockquote className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  “{project.testimonial.comment}”
                </blockquote>
                <div className="text-xs text-neutral-500 dark:text-neutral-400">
                  <span className="font-medium text-neutral-900 dark:text-neutral-100">
                    {project.testimonial.clientName}
                  </span>
                  {project.testimonial.clientRole || project.testimonial.clientCompany
                    ? ` · ${[project.testimonial.clientRole, project.testimonial.clientCompany].filter(Boolean).join(', ')}`
                    : ''}
                </div>
              </div>
            )}
          </aside>
        </div>

        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <section className="pt-12 border-t border-neutral-200 dark:border-neutral-800 space-y-6">
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              More projects
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedProjects.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectProject(rel)}
                  className="text-left group space-y-1.5 cursor-pointer"
                >
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">{rel.category}</p>
                  <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100 group-hover:underline underline-offset-4">
                    {rel.title}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2">
                    {rel.summary}
                  </p>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Image Modal */}
      {selectedGalleryImage && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setSelectedGalleryImage(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedGalleryImage(null)}
            className="absolute top-4 right-4 p-2 rounded-md text-neutral-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={selectedGalleryImage}
            alt="Enlarged visual"
            referrerPolicy="no-referrer"
            className="max-w-full max-h-[85vh] rounded-lg object-contain"
          />
        </div>
      )}
    </div>
  );
};
