'use client';

import { FilterType } from '@/types';

interface TodoFilterProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  activeCount: number;
  completedCount: number;
  totalCount: number;
}

export default function TodoFilter({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
  totalCount,
}: TodoFilterProps) {
  const tabs: { label: string; value: FilterType; count: number }[] = [
    { label: 'All', value: 'all', count: totalCount },
    { label: 'Active', value: 'active', count: activeCount },
    { label: 'Completed', value: 'completed', count: completedCount },
  ];

  return (
    <div className="flex gap-1">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onFilterChange(tab.value)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            filter === tab.value
              ? 'bg-indigo-500 text-white shadow-sm'
              : 'text-gray-500 hover:bg-gray-200'
          }`}
        >
          {tab.label}
          <span
            className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-xs ${
              filter === tab.value
                ? 'bg-white/20 text-white'
                : 'bg-gray-200 text-gray-600'
            }`}
          >
            {tab.count}
          </span>
        </button>
      ))}
    </div>
  );
}
