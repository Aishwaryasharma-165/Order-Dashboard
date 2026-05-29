import { Search, X } from 'lucide-react';
import { SEARCH_TYPE_OPTIONS } from '../../constants';
import { clsx } from '../../utils';
import type { SearchType } from '../../enums';

interface SearchBarProps {
  searchType: SearchType;
  searchQuery: string;
  onSearchTypeChange: (type: SearchType) => void;
  onSearchQueryChange: (query: string) => void;
  onClear: () => void;
}

export function SearchBar({
  searchType,
  searchQuery,
  onSearchTypeChange,
  onSearchQueryChange,
  onClear,
}: SearchBarProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-xs font-medium text-zinc-500 uppercase tracking-wide">
        Search
      </span>
      <div className="flex rounded-lg border border-zinc-200 bg-white overflow-hidden focus-within:ring-2 focus-within:ring-zinc-900 focus-within:border-transparent transition-all">
        <select
          value={searchType}
          onChange={(e) => onSearchTypeChange(e.target.value as SearchType)}
          aria-label="Search type"
          className={clsx(
            'border-r border-zinc-200 bg-zinc-50 px-2.5 py-2 text-xs font-medium text-zinc-600',
            'focus:outline-none cursor-pointer',
            'shrink-0'
          )}
        >
          {SEARCH_TYPE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>

        <div className="relative flex-1 flex items-center">
          <Search className="absolute left-2.5 h-3.5 w-3.5 text-zinc-400 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            placeholder={`Search by ${searchType}...`}
            aria-label={`Search by ${searchType}`}
            className="w-full pl-8 pr-8 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none bg-transparent"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={onClear}
              aria-label="Clear search"
              className="absolute right-2 p-0.5 rounded text-zinc-400 hover:text-zinc-600 hover:bg-zinc-100 transition-colors"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
