import { Search, X } from 'lucide-react';

interface JobSearchProps {
  query: string;
  onQueryChange: (value: string) => void;
  resultCount: number;
}

export function JobSearch({ query, onQueryChange, resultCount }: JobSearchProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
      <div className="relative flex-1">
        <Search
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-[#084145]/65"
          aria-hidden="true"
        />
        <label htmlFor="careers-job-search" className="sr-only">
          Search by job title, skills or keyword
        </label>
        <input
          id="careers-job-search"
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search by job title, skills or keyword"
          className="w-full rounded-full border border-[#DDD3BD] bg-white pl-11 pr-10 py-3 text-[14.5px] text-[#0B2326] placeholder:text-[#7A7160] focus:border-[#084145] focus:outline-none focus:ring-2 focus:ring-[#084145]/15 transition-colors"
        />
        {query && (
          <button
            type="button"
            onClick={() => onQueryChange('')}
            aria-label="Clear search query"
            className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#625949] hover:text-[#0B2326] hover:bg-[#FAF5EB] transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div
        className="font-mono-tech text-[12px] text-[#4B4437] whitespace-nowrap px-2"
        aria-live="polite"
      >
        {resultCount} {resultCount === 1 ? 'opening' : 'openings'} published
      </div>
    </div>
  );
}
