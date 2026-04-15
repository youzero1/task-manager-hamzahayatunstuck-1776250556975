'use client';

import { FilterType } from '@/types';

export default function TodoFilter({
  filter,
  onFilterChange,
  counts,
}: {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  counts: { all: number; active: number; completed: number };
}) {
  const filters: { key: FilterType; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'active', label: 'Active' },
    { key: 'completed', label: 'Completed' },
  ];

  return (
    <div className="flex items-center justify-between">
      <div className="flex gap-1 rounded-lg bg-gray-100 p-1">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => onFilterChange(f.key)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
              filter === f.key
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {f.label} ({counts[f.key]})
          </button>
        ))}
      </div>
      <p className="text-xs text-gray-400">
        {counts.active} item{counts.active !== 1 ? 's' : ''} left
      </p>
    </div>
  );
}
