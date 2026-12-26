import { RotateCcw } from 'lucide-react';
import {
  CAREERS_DEPARTMENTS,
  EMPLOYMENT_TYPES,
  EXPERIENCE_LEVELS,
  WORK_ARRANGEMENTS,
} from '../../data/careersData';

export interface JobFilterState {
  department: string;
  location: string;
  workArrangement: string;
  employmentType: string;
  experienceLevel: string;
}

interface JobFiltersProps {
  filters: JobFilterState;
  availableLocations: string[];
  onChange: <K extends keyof JobFilterState>(key: K, value: JobFilterState[K]) => void;
  onReset: () => void;
  hasActiveFilters: boolean;
}

export function JobFilters({
  filters,
  availableLocations,
  onChange,
  onReset,
  hasActiveFilters,
}: JobFiltersProps) {
  const selectClass =
    'w-full rounded-xl border border-[#DDD3BD] bg-white px-3.5 py-2.5 text-[13.5px] text-[#0B2326] focus:border-[#084145] focus:outline-none focus:ring-2 focus:ring-[#084145]/15 transition-colors';

  const labelClass = 'block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#4B4437] mb-1.5';

  return (
    <div className="mt-5 rounded-2xl border border-[#E7DEC8] bg-[#FAF5EB] p-4 sm:p-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        <div>
          <label htmlFor="filter-department" className={labelClass}>
            Department
          </label>
          <select
            id="filter-department"
            value={filters.department}
            onChange={(e) => onChange('department', e.target.value)}
            className={selectClass}
          >
            <option value="all">All departments</option>
            {CAREERS_DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-location" className={labelClass}>
            Location
          </label>
          <select
            id="filter-location"
            value={filters.location}
            onChange={(e) => onChange('location', e.target.value)}
            disabled={availableLocations.length === 0}
            className={`${selectClass} disabled:opacity-65 disabled:cursor-not-allowed`}
          >
            <option value="all">
              {availableLocations.length === 0 ? 'No active locations' : 'All locations'}
            </option>
            {availableLocations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-arrangement" className={labelClass}>
            Work arrangement
          </label>
          <select
            id="filter-arrangement"
            value={filters.workArrangement}
            onChange={(e) => onChange('workArrangement', e.target.value)}
            className={selectClass}
          >
            <option value="all">All arrangements</option>
            {WORK_ARRANGEMENTS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-type" className={labelClass}>
            Employment type
          </label>
          <select
            id="filter-type"
            value={filters.employmentType}
            onChange={(e) => onChange('employmentType', e.target.value)}
            className={selectClass}
          >
            <option value="all">All types</option>
            {EMPLOYMENT_TYPES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-experience" className={labelClass}>
            Experience level
          </label>
          <select
            id="filter-experience"
            value={filters.experienceLevel}
            onChange={(e) => onChange('experienceLevel', e.target.value)}
            className={selectClass}
          >
            <option value="all">All levels</option>
            {EXPERIENCE_LEVELS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      {hasActiveFilters && (
        <div className="mt-3.5 pt-3 border-t border-[#E7DEC8] flex justify-end">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#084145] hover:text-[#BD7D22] transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset filters</span>
          </button>
        </div>
      )}
    </div>
  );
}
