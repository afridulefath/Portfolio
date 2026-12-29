import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PortfolioData } from '../types/portfolio';
import { HeroSection } from '../components/HeroSection';
import { SeoHead } from '../components/SeoHead';

interface HomePageProps {
  data: PortfolioData;
  darkMode: boolean;
  onOpenCms: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ data, darkMode, onOpenCms }) => {
  const {
    about,
    experiences,
    education,
    certificates,
    skills,
    gallery,
    contact,
    personal,
    projects = [],
    blogs = [],
  } = data;

  const previewExperiences = experiences.slice(0, 3);
  const previewEducation = education.slice(0, 2);
  const previewCerts = certificates.slice(0, 3);
  const previewSkills = skills.slice(0, 10);
  const previewGallery = gallery.slice(0, 4);
  const featuredProjects = projects
    .filter(p => p.featured)
    .slice(0, 2)
    .concat(projects.filter(p => !p.featured).slice(0, 2))
    .slice(0, 2);
  const featuredBlogs = blogs
    .filter(b => b.status === 'published' || !b.status)
    .slice(0, 3);

  return (
    <div className="pb-12">
      <SeoHead
        data={data}
        canonicalPath="/"
        breadcrumbs={[{ name: 'Home', url: '/' }]}
      />

      {/* 1. Hero */}
      <HeroSection data={data} darkMode={darkMode} onOpenCms={onOpenCms} />

      {/* 2. About Overview */}
      <section
        id="home-about-preview"
        className="max-w-5xl mx-auto px-5 sm:px-6 py-16 sm:py-20 border-t border-neutral-200 dark:border-neutral-800"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4 space-y-3">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
              {about.storyTitle || about.title || 'About'}
            </h2>
            <Link
              id="home-about-see-more"
              to="/about"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white underline underline-offset-4 decoration-neutral-300 dark:decoration-neutral-700 hover:decoration-neutral-900 dark:hover:decoration-white transition-colors"
            >
              <span>Full profile</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <p className="text-base text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl">
              {about.storySummary || about.summary || personal.bio}
            </p>

            {about.highlights && about.highlights.length > 0 && (
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-sm text-neutral-700 dark:text-neutral-300">
                {about.highlights.slice(0, 4).map((highlight, idx) => (
                  <li key={`about-highlight-${idx}`} className="flex items-start gap-2.5">
                    <span className="text-neutral-400 dark:text-neutral-500 mt-1.5 w-1 h-1 rounded-full bg-current shrink-0" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            )}

            {previewSkills.length > 0 && (
              <div className="pt-4 border-t border-neutral-100 dark:border-neutral-900">
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-2">
                  Core areas
                </p>
                <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {previewSkills.map(s => s.name).join(' · ')}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. Selected Projects */}
      {featuredProjects.length > 0 && (
        <section
          id="home-projects-preview"
          className="max-w-5xl mx-auto px-5 sm:px-6 py-16 sm:py-20 border-t border-neutral-200 dark:border-neutral-800"
        >
          <div className="flex items-end justify-between gap-4 mb-10">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
                {data.pageHeaders?.projects?.title || 'Selected Projects'}
              </h2>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                {data.pageHeaders?.projects?.subtitle || 'Case studies and shipped systems.'}
              </p>
            </div>
            <Link
              id="home-projects-see-more"
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>All projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((proj) => (
              <Link
                key={proj.id}
                to={`/project/${proj.slug || proj.id}`}
                className="group block space-y-4"
              >
                <div className="aspect-[16/10] w-full rounded-lg overflow-hidden bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
                  <img
                    src={proj.thumbnailUrl}
                    alt={proj.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                    <span>{proj.category}</span>
                    {proj.myRole && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{proj.myRole}</span>
                      </>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 group-hover:underline underline-offset-4">
                    {proj.title}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2 leading-relaxed">
                    {proj.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 4. Experience Preview */}
      <section
        id="home-experience-preview"
        className="max-w-5xl mx-auto px-5 sm:px-6 py-16 sm:py-20 border-t border-neutral-200 dark:border-neutral-800"
      >
        <div className="flex items-end justify-between gap-4 mb-10">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
              {data.pageHeaders?.experience?.title || 'Experience'}
            </h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              {data.pageHeaders?.experience?.subtitle || 'Selected roles and career history.'}
            </p>
          </div>
          <Link
            id="home-experience-see-more"
            to="/experience"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>View all</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {previewExperiences.length === 0 ? (
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            No experience entries added yet.
          </p>
        ) : (
          <div className="divide-y divide-neutral-200 dark:divide-neutral-800 border-t border-b border-neutral-200 dark:border-neutral-800">
            {previewExperiences.map((exp, expIdx) => (
              <div
                key={exp.id || `exp-preview-${expIdx}`}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8"
              >
                <div className="md:col-span-3 text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 tabular-nums">
                  <p>
                    {exp.startDate} – {exp.current || exp.isCurrent ? 'Present' : exp.endDate}
                  </p>
                  {exp.location && <p className="mt-0.5 text-xs">{exp.location}</p>}
                </div>
                <div className="md:col-span-9 space-y-1.5">
                  <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
                    {exp.position || exp.role}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 font-medium">
                    {exp.company}
                  </p>
                  {(exp.description || exp.summary) && (
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2 leading-relaxed pt-1">
                      {exp.description || exp.summary}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 5. Latest Writing */}
      {featuredBlogs.length > 0 && (
        <section
          id="home-blogs-preview"
          className="max-w-5xl mx-auto px-5 sm:px-6 py-16 sm:py-20 border-t border-neutral-200 dark:border-neutral-800"
        >
          <div className="flex items-end justify-between gap-4 mb-10">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
                {data.pageHeaders?.blogs?.title || 'Writing'}
              </h2>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                {data.pageHeaders?.blogs?.subtitle || 'Articles and engineering notes.'}
              </p>
            </div>
            <Link
              id="home-blogs-see-more"
              to="/blogs"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>All articles</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredBlogs.map((b) => (
              <Link
                key={b.id}
                to={`/blog/${b.slug || b.id}`}
                className="group block space-y-3"
              >
                <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
                  <span>
                    {new Date(b.publishDate).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{b.readTimeMinutes || 5} min read</span>
                </div>
                <h3 className="text-base font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 group-hover:underline underline-offset-4 line-clamp-2">
                  {b.title}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2 leading-relaxed">
                  {b.summary}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 6. Education & Certifications */}
      {(previewEducation.length > 0 || previewCerts.length > 0) && (
        <section
          id="home-education-preview"
          className="max-w-5xl mx-auto px-5 sm:px-6 py-16 sm:py-20 border-t border-neutral-200 dark:border-neutral-800"
        >
          <div className="flex items-end justify-between gap-4 mb-10">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
              {data.pageHeaders?.education?.title || 'Education & Certifications'}
            </h2>
            <Link
              id="home-education-see-more"
              to="/education"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>View all</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-5">
              {previewEducation.map((edu, eduIdx) => (
                <div key={edu.id || `edu-preview-${eduIdx}`} className="space-y-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
                      {edu.degree}
                    </h3>
                    <span className="text-xs text-neutral-500 dark:text-neutral-400 tabular-nums shrink-0">
                      {edu.startYear} – {edu.endYear}
                    </span>
                  </div>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    {edu.institution}
                    {edu.fieldOfStudy ? ` · ${edu.fieldOfStudy}` : ''}
                  </p>
                </div>
              ))}
            </div>

            {previewCerts.length > 0 && (
              <div className="space-y-4">
                {previewCerts.map((cert, cIdx) => (
                  <div key={cert.id || `cert-preview-${cIdx}`} className="space-y-0.5">
                    <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      {cert.issuer}
                      {cert.issueDate ? ` · ${cert.issueDate}` : ''}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 7. Gallery Preview */}
      {previewGallery.length > 0 && (
        <section
          id="home-gallery-preview"
          className="max-w-5xl mx-auto px-5 sm:px-6 py-16 sm:py-20 border-t border-neutral-200 dark:border-neutral-800"
        >
          <div className="flex items-end justify-between gap-4 mb-10">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
              {data.pageHeaders?.gallery?.title || 'Gallery'}
            </h2>
            <Link
              id="home-gallery-see-more"
              to="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>View gallery</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {previewGallery.map((item, gIdx) => (
              <Link
                key={item.id || `gal-preview-${gIdx}`}
                to="/gallery"
                className="group block aspect-[4/3] rounded-lg overflow-hidden bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800"
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 8. Contact Closing Section */}
      <section
        id="home-contact-preview"
        className="max-w-5xl mx-auto px-5 sm:px-6 py-16 sm:py-20 border-t border-neutral-200 dark:border-neutral-800"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
              {contact.title || 'Let’s work together'}
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {contact.subtitle || 'Available for advisory, project collaborations, and engineering leadership inquiries.'}
            </p>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 pt-1">
              {[contact.email || personal.email, contact.location || personal.location]
                .filter(Boolean)
                .join(' · ')}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              id="home-contact-cta-btn"
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200 transition-colors whitespace-nowrap"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
