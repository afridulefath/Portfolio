import React, { useState, KeyboardEvent } from 'react';
import { Plus, X } from 'lucide-react';

export interface TagInputProps {
  id?: string;
  label?: string;
  sublabel?: string;
  placeholder?: string;
  items?: string[];
  onChange: (items: string[]) => void;
  darkMode: boolean;
  colorScheme?: 'indigo' | 'sky' | 'emerald' | 'purple' | 'amber';
  suggestions?: string[];
  maxItems?: number;
}

export const TagInput: React.FC<TagInputProps> = ({
  id,
  label,
  sublabel,
  placeholder = 'Type an item and press Enter...',
  items = [],
  onChange,
  suggestions = [],
  maxItems,
}) => {
  const [inputValue, setInputValue] = useState('');

  const handleAddItem = (valueToAdd?: string) => {
    const text = (valueToAdd !== undefined ? valueToAdd : inputValue).trim();
    if (!text) return;

    const splitItems = text
      .split(/[,\n]/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    const newItems = [...items];
    for (const item of splitItems) {
      if (!newItems.includes(item)) {
        if (maxItems && newItems.length >= maxItems) break;
        newItems.push(item);
      }
    }

    onChange(newItems);
    setInputValue('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddItem();
    } else if (e.key === ',' && inputValue.trim()) {
      e.preventDefault();
      handleAddItem();
    } else if (e.key === 'Backspace' && !inputValue && items.length > 0) {
      handleRemoveItem(items.length - 1);
    }
  };

  const handleRemoveItem = (indexToRemove: number) => {
    onChange(items.filter((_, idx) => idx !== indexToRemove));
  };

  const filteredSuggestions = suggestions.filter((s) => !items.includes(s));

  return (
    <div id={id} className="space-y-2">
      {label && (
        <div className="flex items-center justify-between gap-2">
          <label className="block text-xs font-medium text-neutral-900 dark:text-neutral-100">
            {label}
          </label>
          <span className="text-[11px] tabular-nums text-neutral-500 dark:text-neutral-400">
            {items.length} added
          </span>
        </div>
      )}
      {sublabel && (
        <p className="text-xs text-neutral-500 dark:text-neutral-400">{sublabel}</p>
      )}

      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className="w-full pl-3 pr-8 py-2 rounded-lg text-xs border border-neutral-300 dark:border-neutral-700 bg-transparent text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900 dark:focus:border-neutral-300 transition-colors"
          />
          {inputValue && (
            <button
              type="button"
              onClick={() => setInputValue('')}
              aria-label="Clear input"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 cursor-pointer p-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => handleAddItem()}
          disabled={!inputValue.trim()}
          className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add</span>
        </button>
      </div>

      {filteredSuggestions.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] text-neutral-500 dark:text-neutral-400">Suggestions:</span>
          {filteredSuggestions.slice(0, 6).map((suggestion, sIdx) => (
            <button
              key={sIdx}
              type="button"
              onClick={() => handleAddItem(suggestion)}
              className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-md border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors cursor-pointer"
            >
              <Plus className="w-2.5 h-2.5" />
              <span>{suggestion}</span>
            </button>
          ))}
        </div>
      )}

      {items.length > 0 ? (
        <div className="p-2.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50 flex flex-wrap gap-1.5 items-center min-h-[40px]">
          {items.map((item, index) => (
            <span
              key={index}
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-medium border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200"
            >
              <span className="break-all">{item}</span>
              <button
                type="button"
                onClick={() => handleRemoveItem(index)}
                className="text-neutral-400 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer"
                title={`Remove ${item}`}
                aria-label={`Remove ${item}`}
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}

          {items.length > 1 && (
            <button
              type="button"
              onClick={() => onChange([])}
              className="text-[11px] text-neutral-500 hover:text-red-600 dark:hover:text-red-400 px-1.5 py-0.5 ml-auto cursor-pointer"
            >
              Clear all
            </button>
          )}
        </div>
      ) : (
        <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
          No items yet. Type above and press Enter to add.
        </p>
      )}
    </div>
  );
};
