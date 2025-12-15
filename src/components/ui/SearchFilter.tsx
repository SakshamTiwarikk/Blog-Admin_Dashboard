import { Search, X, Filter } from 'lucide-react';
import { BlogFilters, CATEGORIES, STATUSES } from '@/types/blog';
import { cn } from '@/lib/utils';

interface SearchFilterProps {
  filters: BlogFilters;
  onFilterChange: (filters: BlogFilters) => void;
  authors: string[];
}

export function SearchFilter({ filters, onFilterChange, authors }: SearchFilterProps) {
  const hasActiveFilters = filters.category || filters.status || filters.author;

  const handleChange = (key: keyof BlogFilters, value: string) => {
    onFilterChange({ ...filters, [key]: value });
  };

  const clearFilters = () => {
    onFilterChange({ search: '', category: '', status: '', author: '' });
  };

  return (
    <div className="space-y-4 p-4 bg-card rounded-xl border border-border animate-fade-in">
      {/* Search Bar */}
      <div className="relative">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search blogs..."
          value={filters.search}
          onChange={(e) => handleChange('search', e.target.value)}
          className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all"
        />
        {filters.search && (
          <button
            onClick={() => handleChange('search', '')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Filter size={16} />
          <span>Filters:</span>
        </div>

        <select
          value={filters.category}
          onChange={(e) => handleChange('category', e.target.value)}
          className={cn(
            "px-3 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all",
            filters.category
              ? "border-primary bg-primary/10 text-foreground"
              : "border-border bg-background text-foreground"
          )}
        >
          <option value="">All Categories</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={filters.status}
          onChange={(e) => handleChange('status', e.target.value)}
          className={cn(
            "px-3 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all",
            filters.status
              ? "border-primary bg-primary/10 text-foreground"
              : "border-border bg-background text-foreground"
          )}
        >
          <option value="">All Statuses</option>
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </option>
          ))}
        </select>

        {authors.length > 0 && (
          <select
            value={filters.author}
            onChange={(e) => handleChange('author', e.target.value)}
            className={cn(
              "px-3 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all",
              filters.author
                ? "border-primary bg-primary/10 text-foreground"
                : "border-border bg-background text-foreground"
            )}
          >
            <option value="">All Authors</option>
            {authors.map((author) => (
              <option key={author} value={author}>
                {author}
              </option>
            ))}
          </select>
        )}

        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-1 px-3 py-2 text-sm text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
          >
            <X size={14} />
            Clear all
          </button>
        )}
      </div>
    </div>
  );
}
