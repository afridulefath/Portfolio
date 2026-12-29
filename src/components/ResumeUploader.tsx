import React, { useState, useRef } from 'react';
import {
  Upload,
  FileText,
  Link as LinkIcon,
  Trash2,
  Download,
  Check,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';

interface ResumeUploaderProps {
  value: string;
  fileName?: string;
  onChange: (url: string, fileName?: string) => void;
  darkMode?: boolean;
}

export const ResumeUploader: React.FC<ResumeUploaderProps> = ({
  value,
  fileName,
  onChange,
}) => {
  const [mode, setMode] = useState<'device' | 'url'>('device');
  const [urlInput, setUrlInput] = useState<string>(value && !value.startsWith('data:') ? value : '');
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const hasResume = Boolean(value && value.trim() && value !== '#contact' && value !== '#');

  const processFile = (file: File) => {
    const allowedExtensions = ['.pdf', '.doc', '.docx', '.png', '.jpg', '.jpeg'];
    const nameLower = file.name.toLowerCase();
    const isAllowed =
      allowedExtensions.some((ext) => nameLower.endsWith(ext)) ||
      file.type === 'application/pdf';

    if (!isAllowed) {
      setError('Please upload a PDF, DOC, DOCX, or image file.');
      return;
    }

    if (file.size > 8 * 1024 * 1024) {
      setError('File size must be under 8 MB.');
      return;
    }

    setError(null);
    setIsProcessing(true);

    const reader = new FileReader();
    reader.onload = (event) => {
      const src = event.target?.result as string;
      onChange(src, file.name);
      setIsProcessing(false);
    };
    reader.onerror = () => {
      setError('Could not read the selected file.');
      setIsProcessing(false);
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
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
    if (file) processFile(file);
  };

  const handleApplyUrl = () => {
    if (urlInput.trim()) {
      const name = urlInput.split('/').pop()?.split('?')[0] || 'Resume_Document.pdf';
      onChange(urlInput.trim(), name);
      setError(null);
    }
  };

  const handleClear = () => {
    onChange('', '');
    setUrlInput('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="space-y-3">
      {hasResume && (
        <div className="p-3 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/60 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <FileText className="w-4 h-4 text-neutral-500 shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-medium text-neutral-900 dark:text-neutral-100 truncate">
                {fileName || (value.startsWith('data:') ? 'Uploaded_CV.pdf' : 'External Resume Link')}
              </p>
              <p className="text-[11px] text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1">
                <Check className="w-3 h-3" />
                <span>Ready</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <a
              href={value}
              download={fileName || 'Resume.pdf'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download</span>
            </a>

            <button
              type="button"
              onClick={handleClear}
              aria-label="Remove resume"
              className="p-1.5 rounded-md text-neutral-500 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      <div className="inline-flex items-center p-0.5 rounded-md border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900">
        <button
          type="button"
          onClick={() => setMode('device')}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
            mode === 'device'
              ? 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100'
              : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100'
          }`}
        >
          <Upload className="w-3 h-3" />
          <span>Upload file</span>
        </button>

        <button
          type="button"
          onClick={() => setMode('url')}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
            mode === 'url'
              ? 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100'
              : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100'
          }`}
        >
          <LinkIcon className="w-3 h-3" />
          <span>External URL</span>
        </button>
      </div>

      {mode === 'device' ? (
        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            onChange={handleFileChange}
            className="hidden"
          />

          <div
            onClick={() => fileInputRef.current?.click()}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`border border-dashed rounded-lg px-4 py-5 text-center transition-colors cursor-pointer ${
              isDragging
                ? 'border-neutral-900 dark:border-neutral-200 bg-neutral-100 dark:bg-neutral-900'
                : 'border-neutral-300 dark:border-neutral-700 bg-neutral-50/70 dark:bg-neutral-900/40 hover:border-neutral-500'
            }`}
          >
            {isProcessing ? (
              <div className="flex items-center justify-center gap-2 py-2 text-xs text-neutral-600 dark:text-neutral-300">
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Processing file...</span>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center gap-1">
                <FileText className="w-5 h-5 text-neutral-400" />
                <p className="text-xs font-medium text-neutral-700 dark:text-neutral-300">
                  Click to choose your CV (PDF / DOCX) or drag and drop
                </p>
                <p className="text-[11px] text-neutral-500 dark:text-neutral-400">Max 8 MB</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="https://drive.google.com/file/d/..."
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            className="flex-1 px-3 py-2 rounded-lg text-xs border border-neutral-300 dark:border-neutral-700 bg-transparent text-neutral-900 dark:text-neutral-100 focus:outline-none focus:border-neutral-900 dark:focus:border-neutral-300"
          />
          <button
            type="button"
            onClick={handleApplyUrl}
            className="px-3.5 py-2 rounded-lg text-xs font-medium bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200 transition-colors cursor-pointer shrink-0"
          >
            Apply
          </button>
        </div>
      )}

      {error && (
        <p className="text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
};
