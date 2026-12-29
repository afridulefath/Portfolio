import React, { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';
import { GalleryItem } from '../types/portfolio';

interface LightboxModalProps {
  items: GalleryItem[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
  darkMode: boolean;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  items,
  currentIndex,
  isOpen,
  onClose,
  onNavigate,
}) => {
  const [zoomLevel, setZoomLevel] = useState(1);
  const currentItem = items[currentIndex];

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((currentIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onNavigate((currentIndex - 1 + items.length) % items.length);
    },
    [isOpen, currentIndex, items.length, onClose, onNavigate]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    setZoomLevel(1);
  }, [currentIndex]);

  if (!isOpen || !currentItem) return null;

  return (
    <div
      id="lightbox-modal-backdrop"
      className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between p-4 sm:p-6 select-none animate-fade-in"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between w-full max-w-6xl mx-auto text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 text-xs text-neutral-300 tabular-nums">
          <span>{currentItem.category}</span>
          <span aria-hidden="true">·</span>
          <span>
            {currentIndex + 1} / {items.length}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setZoomLevel(prev => Math.min(prev + 0.25, 2.5))}
            className="p-2 rounded-md text-neutral-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            title="Zoom In"
            aria-label="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={() => setZoomLevel(prev => Math.max(prev - 0.25, 0.75))}
            className="p-2 rounded-md text-neutral-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            title="Zoom Out"
            aria-label="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            className="p-2 rounded-md text-neutral-300 hover:text-white hover:bg-white/10 transition-colors ml-2 cursor-pointer"
            title="Close (Esc)"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Image Stage */}
      <div
        className="relative flex-1 flex items-center justify-center my-4 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => onNavigate((currentIndex - 1 + items.length) % items.length)}
          className="absolute left-2 sm:left-4 z-10 p-2.5 rounded-full bg-black/60 hover:bg-white/15 text-white transition-colors cursor-pointer"
          title="Previous"
          aria-label="Previous image"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          onClick={() => onNavigate((currentIndex + 1) % items.length)}
          className="absolute right-2 sm:right-4 z-10 p-2.5 rounded-full bg-black/60 hover:bg-white/15 text-white transition-colors cursor-pointer"
          title="Next"
          aria-label="Next image"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <img
          src={currentItem.imageUrl}
          alt={currentItem.title}
          className="max-h-[75vh] max-w-full object-contain rounded-lg transition-transform duration-200"
          style={{ transform: `scale(${zoomLevel})` }}
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Caption */}
      <div
        className="w-full max-w-3xl mx-auto text-center text-white space-y-1"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-sm sm:text-base font-medium">
          {currentItem.title}
          {currentItem.date ? (
            <span className="text-neutral-400 font-normal ml-2 text-xs tabular-nums">
              {currentItem.date}
            </span>
          ) : null}
        </h3>
        {currentItem.caption && (
          <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
            {currentItem.caption}
          </p>
        )}
      </div>
    </div>
  );
};
