import React, { useState, useRef } from 'react';
import {
  Upload,
  Link as LinkIcon,
  Trash2,
  Check,
  AlertCircle,
  RefreshCw,
  FileImage,
  FolderOpen,
} from 'lucide-react';
import { PortfolioData } from '../types/portfolio';
import { MediaPickerModal } from './media/MediaPickerModal';
import { CmsService } from '../services/cmsService';

interface ImageUploaderProps {
  id?: string;
  value: string;
  onChange: (url: string) => void;
  label?: string;
  sublabel?: string;
  darkMode?: boolean;
  aspectRatio?: 'square' | 'banner' | 'auto' | 'video' | 'wide' | 'landscape';
  previewHeight?: string;
  placeholder?: string;
  portfolioData?: PortfolioData;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  id,
  value,
  onChange,
  label = 'Image Upload',
  sublabel = 'Upload directly from your device or paste an image URL',
  darkMode = true,
  aspectRatio = 'auto',
  portfolioData,
}) => {
  const [mode, setMode] = useState<'device' | 'url'>('device');
  const [urlInput, setUrlInput] = useState<string>(value && !value.startsWith('data:') ? value : '');
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [pickerOpen, setPickerOpen] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activePortfolioData = portfolioData || CmsService.getData();

  const processImageFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file (PNG, JPG, WebP, GIF, SVG).');
      return;
    }

    setError(null);
    setIsProcessing(true);

    const reader = new FileReader();
    reader.onload = (event) => {
      const src = event.target?.result as string;

      if (file.type === 'image/svg+xml') {
        onChange(src);
        setIsProcessing(false);
        return;
      }

      const img = new Image();
      img.onload = () => {
        const maxWidth = aspectRatio === 'square' ? 600 : 1080;
        const maxHeight = aspectRatio === 'square' ? 600 : 1080;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        try {
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(img, 0, 0, width, height);

            let compressedDataUrl = '';
            try {
              compressedDataUrl = canvas.toDataURL('image/webp', 0.80);
              if (!compressedDataUrl.startsWith('data:image/webp')) {
                compressedDataUrl = canvas.toDataURL('image/jpeg', 0.80);
              }
            } catch {
              compressedDataUrl = canvas.toDataURL('image/jpeg', 0.80);
            }

            onChange(compressedDataUrl || src);
          } else {
            onChange(src);
          }
        } catch {
          onChange(src);
        }
        setIsProcessing(false);
      };
      img.onerror = () => {
        onChange(src);
        setIsProcessing(false);
      };
      img.src = src;
    };
    reader.onerror = () => {
      setError('Could not read the selected file. Please try another.');
      setIsProcessing(false);
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processImageFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processImageFile(file);
    }
  };

  const handleApplyUrl = () => {
    if (urlInput.trim()) {
      onChange(urlInput.trim());
      setError(null);
    }
  };

  const handleClear = () => {
    onChange('');
    setUrlInput('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div id={id} className="space-y-2.5 w-full">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <label className="block text-xs font-medium text-neutral-900 dark:text-neutral-100">
            {label}
          </label>
          {sublabel && (
            <p className="text-xs text-neutral-500 dark:text-neutral-400">{sublabel}</p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPickerOpen(true)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
            title="Select from Media Library"
          >
            <FolderOpen className="w-3.5 h-3.5" />
            <span>Library</span>
          </button>

          <div className="inline-flex items-center p-0.5 rounded-md border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900">
            <button
              type="button"
              onClick={() => setMode('device')}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                mode === 'device'
                  ? 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100'
                  : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100'
              }`}
            >
              <Upload className="w-3 h-3" />
              <span>Upload</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('url')}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                mode === 'url'
                  ? 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100'
                  : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100'
              }`}
            >
              <LinkIcon className="w-3 h-3" />
              <span>URL</span>
            </button>
          </div>
        </div>
      </div>

      {mode === 'device' ? (
        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png, image/jpeg, image/jpg, image/webp, image/svg+xml, image/gif"
            onChange={handleFileChange}
            className="hidden"
          />

          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`w-full px-4 py-5 rounded-lg border border-dashed transition-colors cursor-pointer flex flex-col items-center justify-center text-center gap-1.5 ${
              isDragging
                ? 'border-neutral-900 dark:border-neutral-200 bg-neutral-100 dark:bg-neutral-900'
                : 'border-neutral-300 dark:border-neutral-700 bg-neutral-50/70 dark:bg-neutral-900/40 hover:border-neutral-500 dark:hover:border-neutral-500'
            }`}
          >
            {isProcessing ? (
              <div className="flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-300 py-1">
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Processing image...</span>
              </div>
            ) : (
              <>
                <FileImage className="w-5 h-5 text-neutral-400" />
                <p className="text-xs font-medium text-neutral-700 dark:text-neutral-300">
                  Click to choose a file or drag and drop
                </p>
                <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
                  PNG, JPG, WebP, SVG, GIF
                </p>
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="https://example.com/image.jpg"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleApplyUrl()}
            className="flex-1 px-3 py-2 rounded-lg text-xs border border-neutral-300 dark:border-neutral-700 bg-transparent text-neutral-900 dark:text-neutral-100 font-mono focus:outline-none focus:border-neutral-900 dark:focus:border-neutral-300"
          />
          <button
            type="button"
            onClick={handleApplyUrl}
            className="px-3 py-2 rounded-lg text-xs font-medium bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200 transition-colors cursor-pointer"
          >
            Apply
          </button>
        </div>
      )}

      {error && (
        <div className="flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {value && (
        <div className="p-2.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/60 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-md overflow-hidden border border-neutral-200 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-950 shrink-0">
              <img
                src={value}
                alt="Preview"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </div>
            <div className="min-w-0">
              <p className="inline-flex items-center gap-1 text-xs font-medium text-neutral-900 dark:text-neutral-100">
                <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                <span>{value.startsWith('data:') ? 'Device image attached' : 'Image URL attached'}</span>
              </p>
              <p className="text-[11px] text-neutral-500 dark:text-neutral-400 truncate max-w-xs">
                {value.startsWith('data:') ? 'Stored locally as optimized image' : value}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="p-1.5 rounded-md text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-200/60 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
              title="Replace image"
              aria-label="Replace image"
            >
              <Upload className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="p-1.5 rounded-md text-neutral-500 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer"
              title="Remove image"
              aria-label="Remove image"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      <MediaPickerModal
        isOpen={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onSelect={(selectedUrl) => {
          onChange(selectedUrl);
          setUrlInput(selectedUrl);
        }}
        portfolioData={activePortfolioData}
        darkMode={darkMode}
        title={`Select Image for ${label}`}
      />
    </div>
  );
};
