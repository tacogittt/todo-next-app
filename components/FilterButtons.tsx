'use client';

import { FilterType } from '@/types/todo';

interface FilterButtonsProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

const filterLabels: Record<FilterType, string> = {
  all: 'すべて',
  active: '進行中',
  completed: '完了済み',
};

export default function FilterButtons({ currentFilter, onFilterChange }: FilterButtonsProps) {
  const filters: FilterType[] = ['all', 'active', 'completed'];

  return (
    <nav className="flex bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm border-b-2 border-purple-500/20 px-3">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onFilterChange(filter)}
          className={`flex-1 py-3.5 px-4 text-sm font-semibold transition-all duration-300 border-b-3 ${
            currentFilter === filter
              ? 'text-purple-600 dark:text-purple-400 border-b-purple-600 dark:border-b-purple-400'
              : 'text-gray-600 dark:text-gray-400 border-b-transparent hover:text-gray-900 dark:hover:text-gray-100 hover:bg-white/70 dark:hover:bg-gray-700/70'
          }`}
        >
          {filterLabels[filter]}
        </button>
      ))}
    </nav>
  );
}
