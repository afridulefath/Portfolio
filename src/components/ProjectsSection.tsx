import React, { useState } from 'react';
import { ArrowRight, ExternalLink, Code2, Search } from 'lucide-react';
import { ProjectItem, SectionHeaderConfig } from '../types/portfolio';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  darkMode: boolean;
  onSelectProject: (project: ProjectItem) => void;
  headerConfig?: SectionHeaderConfig;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects = [],
  onSelectProject,
  headerConfig,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', ...Array.from(new Set(projects.map(p => p.category).filter(Boolean)))];

  const filteredProjects = projects.filter(p => {
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      q === '' ||
      p.title.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.myRole.toLowerCase().includes(q) ||
      (p.technologies && p.technologies.some(t => t.name.toLowerCase().includes(q)));
    return matchesCat && matchesSearch;
  });

  return (
    <section id="projects" className="py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 space-y-12">
        {/* Header & Search */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <header className="space-y-4 max-w-2xl">
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              {headerConfig?.badge || 'Projects'}
            </p>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 leading-tight">
              {headerConfig?.title || 'Selected Work'}
            </h1>
            {headerConfig?.subtitle && (
              <p className="text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {headerConfig.subtitle}
              </p>
            )}
          </header>

          <div className="relative w-full md:w-64 shrink-0">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects..."
              className="w-full pl-9 pr-3 py-2 rounded-lg text-sm bg-transparent border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900 dark:focus:border-neutral-300 transition-colors"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        {categories.length > 1 && (
          <div className="flex flex-wrap gap-1 p-1 rounded-lg bg-neutral-100 dark:bg-neutral-900 w-fit">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 shadow-xs'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="pt-12 border-t border-neutral-200 dark:border-neutral-800 space-y-2">
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              No projects match your current filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="text-sm font-medium text-neutral-900 dark:text-neutral-100 underline underline-offset-4 cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 pt-4 border-t border-neutral-200 dark:border-neutral-800">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col justify-between space-y-4"
              >
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="block w-full aspect-[16/10] rounded-lg overflow-hidden bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 cursor-pointer text-left"
                  >
                    <img
                      src={project.thumbnailUrl}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </button>

                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                      <span>{project.category}</span>
                      {project.myRole && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{project.myRole}</span>
                        </>
                      )}
                      {project.featured && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-neutral-800 dark:text-neutral-200 font-medium">
                            Featured
                          </span>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-left cursor-pointer"
                    >
                      <h2 className="text-xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 group-hover:underline underline-offset-4">
                        {project.title}
                      </h2>
                    </button>

                    <p className="text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2 leading-relaxed">
                      {project.summary}
                    </p>

                    {project.technologies && project.technologies.length > 0 && (
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 pt-1">
                        {project.technologies.slice(0, 5).map(t => t.name).join(' · ')}
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-neutral-100 dark:border-neutral-900 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-900 dark:text-neutral-100 hover:underline underline-offset-4 cursor-pointer"
                  >
                    <span>Case study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
                        title="Live Demo"
                        aria-label="Live Demo"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
                        title="Source Code"
                        aria-label="Source Code"
                      >
                        <Code2 className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
