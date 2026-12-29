import React, { useEffect, useState } from 'react';
import Markdown from 'react-markdown';
import { ArrowLeft, Share2, Check } from 'lucide-react';
import { BlogPost } from '../types/portfolio';
import { AnalyticsService } from '../services/analyticsService';

interface BlogDetailPageProps {
  blog: BlogPost;
  allBlogs: BlogPost[];
  darkMode: boolean;
  onBack: () => void;
  onSelectBlog: (blog: BlogPost) => void;
}

export const BlogDetailPage: React.FC<BlogDetailPageProps> = ({
  blog,
  allBlogs = [],
  onBack,
  onSelectBlog,
}) => {
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    AnalyticsService.trackPageView(
      `/blog/${blog.slug || blog.id}`,
      `${blog.title} | Blog`,
      { blogSlug: blog.slug || blog.id }
    );
  }, [blog]);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const relatedPosts = allBlogs.filter(b => b.id !== blog.id).slice(0, 2);
  const currentUrl = typeof window !== 'undefined' ? encodeURIComponent(window.location.href) : '';
  const shareText = encodeURIComponent(`${blog.title} by ${blog.authorName}`);

  return (
    <article className="py-8 sm:py-12">
      <div className="max-w-3xl mx-auto px-5 sm:px-6 space-y-10">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All articles</span>
          </button>

          <div className="flex items-center gap-3 text-xs">
            <a
              href={`https://twitter.com/intent/tweet?text=${shareText}&url=${currentUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
            >
              X
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${currentUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
            >
              LinkedIn
            </a>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-neutral-300 dark:border-neutral-700 font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors cursor-pointer"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copiedLink ? 'Copied' : 'Copy link'}</span>
            </button>
          </div>
        </div>

        {/* Header */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
            <span>{blog.category}</span>
            <span aria-hidden="true">·</span>
            <span>
              {new Date(blog.publishDate).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
            <span aria-hidden="true">·</span>
            <span>{blog.readTimeMinutes || 5} min read</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 leading-tight">
            {blog.title}
          </h1>

          {blog.subtitle && (
            <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {blog.subtitle}
            </p>
          )}

          <div className="flex items-center gap-3 pt-4 border-t border-neutral-200 dark:border-neutral-800">
            {blog.authorAvatarUrl ? (
              <img
                src={blog.authorAvatarUrl}
                alt={blog.authorName}
                referrerPolicy="no-referrer"
                className="w-9 h-9 rounded-full object-cover border border-neutral-200 dark:border-neutral-800"
              />
            ) : (
              <div className="w-9 h-9 rounded-full bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-medium flex items-center justify-center text-xs">
                {blog.authorName.charAt(0)}
              </div>
            )}
            <div className="text-sm">
              <p className="font-medium text-neutral-900 dark:text-neutral-100">{blog.authorName}</p>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                {blog.authorRole || 'Author'}
              </p>
            </div>
          </div>
        </header>

        {/* Cover Image */}
        {blog.coverImageUrl && (
          <div className="aspect-[16/9] w-full rounded-xl overflow-hidden bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
            <img
              src={blog.coverImageUrl}
              alt={blog.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Markdown Body */}
        <div className="text-base text-neutral-700 dark:text-neutral-300 leading-relaxed space-y-5 [&_h1]:text-2xl [&_h1]:font-semibold [&_h1]:text-neutral-900 dark:[&_h1]:text-neutral-100 [&_h1]:mt-8 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-neutral-900 dark:[&_h2]:text-neutral-100 [&_h2]:mt-8 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-neutral-900 dark:[&_h3]:text-neutral-100 [&_h3]:mt-6 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-1.5 [&_a]:underline [&_a]:underline-offset-4 [&_code]:font-mono [&_code]:text-sm [&_code]:bg-neutral-100 dark:[&_code]:bg-neutral-900 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_pre]:bg-neutral-100 dark:[&_pre]:bg-neutral-900 [&_pre]:p-4 [&_pre]:rounded-lg [&_pre]:overflow-x-auto [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_blockquote]:pl-4 [&_blockquote]:border-l [&_blockquote]:border-neutral-300 dark:[&_blockquote]:border-neutral-700 [&_blockquote]:text-neutral-600 dark:[&_blockquote]:text-neutral-400">
          <Markdown>{blog.content}</Markdown>
        </div>

        {/* Gallery Diagrams */}
        {blog.galleryImages && blog.galleryImages.length > 0 && (
          <div className="pt-8 border-t border-neutral-200 dark:border-neutral-800 space-y-4">
            <h2 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
              Figures
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {blog.galleryImages.map((img) => (
                <figure key={img.id} className="space-y-2">
                  <div className="rounded-lg overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900">
                    <img
                      src={img.url}
                      alt={img.caption || 'Figure'}
                      referrerPolicy="no-referrer"
                      className="w-full aspect-video object-cover"
                    />
                  </div>
                  {img.caption && (
                    <figcaption className="text-xs text-neutral-500 dark:text-neutral-400">
                      {img.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </div>
        )}

        {/* Tags */}
        {blog.tags && blog.tags.length > 0 && (
          <p className="pt-6 border-t border-neutral-200 dark:border-neutral-800 text-xs text-neutral-500 dark:text-neutral-400">
            {blog.tags.join(' · ')}
          </p>
        )}

        {/* Related */}
        {relatedPosts.length > 0 && (
          <section className="pt-10 border-t border-neutral-200 dark:border-neutral-800 space-y-6">
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              More articles
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedPosts.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectBlog(rel)}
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
    </article>
  );
};
