import React, { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { BlogPost, SectionHeaderConfig } from '../types/portfolio';

interface BlogsSectionProps {
  blogs: BlogPost[];
  darkMode: boolean;
  onSelectBlog: (blog: BlogPost) => void;
  headerConfig?: SectionHeaderConfig;
}

export const BlogsSection: React.FC<BlogsSectionProps> = ({
  blogs = [],
  onSelectBlog,
  headerConfig,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', ...Array.from(new Set(blogs.map(b => b.category).filter(Boolean)))];
  const publishedBlogs = blogs.filter(b => b.status === 'published' || !b.status);

  const filteredBlogs = publishedBlogs.filter(b => {
    const matchesCat = selectedCategory === 'All' || b.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      q === '' ||
      b.title.toLowerCase().includes(q) ||
      b.summary.toLowerCase().includes(q) ||
      (b.tags && b.tags.some(t => t.toLowerCase().includes(q)));
    return matchesCat && matchesSearch;
  });

  return (
    <section id="blogs" className="py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <header className="space-y-4 max-w-2xl">
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              {headerConfig?.badge || 'Writing'}
            </p>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 leading-tight">
              {headerConfig?.title || 'Articles & Notes'}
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
              placeholder="Search articles..."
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

        {filteredBlogs.length === 0 ? (
          <div className="pt-12 border-t border-neutral-200 dark:border-neutral-800 space-y-2">
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              No articles found matching your filters.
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
          <div className="divide-y divide-neutral-200 dark:divide-neutral-800 border-t border-neutral-200 dark:border-neutral-800">
            {filteredBlogs.map((blog) => (
              <article
                key={blog.id}
                onClick={() => onSelectBlog(blog)}
                className="group py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start cursor-pointer"
              >
                <div className="md:col-span-8 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
                    <span>
                      {new Date(blog.publishDate).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{blog.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{blog.readTimeMinutes || 5} min read</span>
                  </div>

                  <h2 className="text-xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 group-hover:underline underline-offset-4">
                    {blog.title}
                  </h2>

                  <p className="text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2 leading-relaxed">
                    {blog.summary}
                  </p>

                  <span className="inline-flex items-center gap-1 pt-1 text-xs font-medium text-neutral-800 dark:text-neutral-200">
                    <span>Read article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>

                {blog.coverImageUrl && (
                  <div className="md:col-span-4 aspect-[16/10] rounded-lg overflow-hidden bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
                    <img
                      src={blog.coverImageUrl}
                      alt={blog.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
