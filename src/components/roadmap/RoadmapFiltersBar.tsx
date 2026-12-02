'use client';

import React from 'react';
import { RotateCcw, Search } from 'lucide-react';
import {
  Difficulty,
  Priority,
  RoadmapFilterState,
  StatusFilter,
} from '@/types/curriculum';

interface RoadmapFiltersBarProps {
  filters: RoadmapFilterState;
  onChange: (next: RoadmapFilterState) => void;
  totalMatchingTopics?: number;
}

const STATUS_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'completed', label: 'Completed' },
];

const DIFFICULTIES: ('all' | Difficulty)[] = [
  'all',
  'Easy',
  'Moderate',
  'Hard',
  'Very Hard',
];

const PRIORITIES: ('all' | Priority)[] = [
  'all',
  'Core',
  'AI Specialization',
  'Advanced / Optional',
];

export function RoadmapFiltersBar({
  filters,
  onChange,
  totalMatchingTopics,
}: RoadmapFiltersBarProps) {
  const hasActiveFilters =
    filters.search.trim().length > 0 ||
    filters.status !== 'all' ||
    filters.difficulty !== 'all' ||
    filters.priority !== 'all';

  const resetFilters = () => {
    onChange({
      search: '',
      status: 'all',
      difficulty: 'all',
      priority: 'all',
    });
  };

  return (
    <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111418] p-3.5 space-y-3">
      <div className="flex flex-col sm:flex-row gap-2.5">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => onChange({ ...filters, search: e.target.value })}
            placeholder="Search topics or subtopics (e.g. RAG, Trees, JWT, PyTorch)..."
            aria-label="Search topics or subtopics"
            className="w-full rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0d0f12] pl-9 pr-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-orange-500"
          />
        </div>

        <div className="flex items-center gap-1 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0d0f12] p-1">
          {STATUS_OPTIONS.map((opt) => {
            const active = filters.status === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChange({ ...filters, status: opt.value })}
                className={`px-2.5 py-1 rounded text-xs font-medium transition-colors ${
                  active
                    ? 'bg-orange-500 text-white'
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <label className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
            <span>Difficulty:</span>
            <select
              value={filters.difficulty}
              onChange={(e) =>
                onChange({
                  ...filters,
                  difficulty: e.target.value as 'all' | Difficulty,
                })
              }
              className="rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0d0f12] px-2 py-1 text-xs text-zinc-800 dark:text-zinc-200 focus:outline-none focus:border-orange-500"
            >
              {DIFFICULTIES.map((d) => (
                <option key={d} value={d}>
                  {d === 'all' ? 'All Difficulties' : d}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
            <span>Priority:</span>
            <select
              value={filters.priority}
              onChange={(e) =>
                onChange({
                  ...filters,
                  priority: e.target.value as 'all' | Priority,
                })
              }
              className="rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0d0f12] px-2 py-1 text-xs text-zinc-800 dark:text-zinc-200 focus:outline-none focus:border-orange-500"
            >
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {p === 'all' ? 'All Priorities' : p}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex items-center gap-3">
          {typeof totalMatchingTopics === 'number' && (
            <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
              {totalMatchingTopics} {totalMatchingTopics === 1 ? 'topic' : 'topics'}
            </span>
          )}
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-xs text-orange-600 dark:text-orange-400 hover:underline"
            >
              <RotateCcw className="h-3 w-3" />
              Clear filters
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
