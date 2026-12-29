import React, { useState } from 'react';
import { PortfolioData, GalleryItem } from '../types/portfolio';
import { LightboxModal } from './LightboxModal';

interface GallerySectionProps {
  data: PortfolioData;
  darkMode: boolean;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ data, darkMode }) => {
  const { gallery } = data;
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const dynamicCats = Array.from(new Set(gallery.map(g => g.category).filter(Boolean)));
  const categories =
    dynamicCats.length > 0
      ? ['All', ...dynamicCats]
      : ['All', 'Projects', 'Speaking & Events', 'Workspaces', 'Awards & Life'];

  const filteredItems =
    selectedCategory === 'All'
      ? gallery
      : gallery.filter(item => item.category === selectedCategory);

  const handleOpenLightbox = (item: GalleryItem) => {
    const index = gallery.findIndex(g => g.id === item.id);
    if (index !== -1) setLightboxIndex(index);
  };

  const header = data.pageHeaders?.gallery;

  return (
    <section id="gallery" className="py-12 sm:py-16 scroll-mt-20">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <header className="space-y-4 max-w-2xl">
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              {header?.badge || 'Gallery'}
            </p>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 leading-tight">
              {header?.title || 'Visual Archive'}
            </h1>
            {header?.subtitle && (
              <p className="text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {header.subtitle}
              </p>
            )}
          </header>
        </div>

        {/* Filter Bar */}
        {gallery.length > 0 && (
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

        {filteredItems.length === 0 ? (
          <div className="pt-12 border-t border-neutral-200 dark:border-neutral-800">
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              No gallery media uploaded yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {filteredItems.map((item) => (
              <figure
                key={item.id}
                onClick={() => handleOpenLightbox(item)}
                className="group cursor-pointer space-y-3"
              >
                <div className="aspect-[4/3] rounded-lg overflow-hidden bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
                  <img
                    src={item.imageUrl}
                    alt={item.alt || item.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </div>
                <figcaption className="space-y-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 group-hover:underline underline-offset-4 truncate">
                      {item.title}
                    </h2>
                    {item.date && (
                      <span className="text-xs text-neutral-500 dark:text-neutral-400 tabular-nums shrink-0">
                        {item.date}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-2">
                    {[item.category, item.caption].filter(Boolean).join(' · ')}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>

      {lightboxIndex !== null && (
        <LightboxModal
          items={gallery}
          currentIndex={lightboxIndex}
          isOpen={lightboxIndex !== null}
          onClose={() => setLightboxIndex(null)}
          onNavigate={(newIndex) => setLightboxIndex(newIndex)}
          darkMode={darkMode}
        />
      )}
    </section>
  );
};
