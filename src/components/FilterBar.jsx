import React from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'urgent', label: '🔴 Urgent' },
  { id: 'warning', label: '🟡 This Week' },
  { id: 'expired', label: '💀 Expired' },
  { id: 'ok', label: '✅ Good' },
];

const SORTS = [
  { id: 'days_asc', label: 'Expiry (soonest)' },
  { id: 'days_desc', label: 'Expiry (latest)' },
  { id: 'name_asc', label: 'Name (A–Z)' },
  { id: 'name_desc', label: 'Name (Z–A)' },
  { id: 'date_desc', label: 'Newest Added' },
];

const FilterBar = ({ search, onSearch, filter, onFilter, sort, onSort }) => {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      {/* Search */}
      <div className="relative flex-1">
        <Search
          size={16}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
        />
        <input
          type="text"
          className="input-field pl-10"
          placeholder="Search by name, supplement, phone…"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>

      {/* Sort */}
      <div className="relative">
        <SlidersHorizontal
          size={15}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
        />
        <select
          className="input-field pl-8 pr-8 min-w-[180px]"
          value={sort}
          onChange={(e) => onSort(e.target.value)}
        >
          {SORTS.map((s) => (
            <option key={s.id} value={s.id}>{s.label}</option>
          ))}
        </select>
      </div>

      {/* Filter pills */}
      <div className="flex gap-2 flex-wrap sm:flex-nowrap">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            onClick={() => onFilter(f.id)}
            className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
              filter === f.id
                ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterBar;
