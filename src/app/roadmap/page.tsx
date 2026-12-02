'use client';

import React, { useMemo, useState } from 'react';
import { ChevronsDownUp, ChevronsUpDown } from 'lucide-react';
import { CURRICULUM_MODULES } from '@/data/curriculum';
import { useTracker } from '@/hooks/useTracker';
import {
  getOverallProgress,
  topicMatchesFilters,
} from '@/lib/progress';
import { RoadmapFilterState } from '@/types/curriculum';
import { ProgressBar } from '@/components/common/ProgressBar';
import { RoadmapFiltersBar } from '@/components/roadmap/RoadmapFiltersBar';
import {
  FilteredChapter,
  ModuleAccordion,
} from '@/components/roadmap/ModuleAccordion';

function isFilterActive(f: RoadmapFilterState): boolean {
  return (
    f.search.trim().length > 0 ||
    f.status !== 'all' ||
    f.difficulty !== 'all' ||
    f.priority !== 'all'
  );
}

export default function RoadmapPage() {
  const { completedSet, toggleSubtopic, isHydrated } = useTracker();
  const [filters, setFilters] = useState<RoadmapFilterState>({
    search: '',
    status: 'all',
    difficulty: 'all',
    priority: 'all',
  });
  const [expandAllMode, setExpandAllMode] = useState<
    'default' | 'all' | 'none' | 'filtered'
  >('default');
  const [collapseVersion, setCollapseVersion] = useState(0);

  const overall = getOverallProgress(CURRICULUM_MODULES, completedSet);

  const hasActiveFilters = isFilterActive(filters);

  const handleFiltersChange = (nextFilters: RoadmapFilterState) => {
    const prevActive = isFilterActive(filters);
    const nextActive = isFilterActive(nextFilters);
    setFilters(nextFilters);

    if (nextActive) {
      setExpandAllMode('filtered');
      setCollapseVersion((v) => v + 1);
    } else if (prevActive) {
      setExpandAllMode('default');
      setCollapseVersion((v) => v + 1);
    }
  };

  const filteredModules = useMemo(() => {
    const result: {
      moduleItem: (typeof CURRICULUM_MODULES)[number];
      chapters: FilteredChapter[];
    }[] = [];

    for (const mod of CURRICULUM_MODULES) {
      const chapters: FilteredChapter[] = [];
      for (const chapter of mod.chapters) {
        const matchingTopics = chapter.topics.filter((topic) =>
          topicMatchesFilters(topic, completedSet, filters)
        );
        if (matchingTopics.length > 0) {
          chapters.push({ chapter, topics: matchingTopics });
        }
      }
      if (chapters.length > 0) {
        result.push({ moduleItem: mod, chapters });
      }
    }

    return result;
  }, [completedSet, filters]);

  const totalMatchingTopics = useMemo(
    () =>
      filteredModules.reduce(
        (sum, m) =>
          sum + m.chapters.reduce((cSum, ch) => cSum + ch.topics.length, 0),
        0
      ),
    [filteredModules]
  );

  const handleExpandAll = () => {
    setExpandAllMode('all');
    setCollapseVersion((v) => v + 1);
  };

  const handleCollapseAll = () => {
    setExpandAllMode('none');
    setCollapseVersion((v) => v + 1);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Complete AI-SDE Roadmap
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            Module → Chapter → Topic → Subtopic. Tick subtopics to track your progress.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleExpandAll}
            className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111418] px-2.5 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <ChevronsUpDown className="h-3.5 w-3.5" />
            <span>Expand All</span>
          </button>
          <button
            type="button"
            onClick={handleCollapseAll}
            className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111418] px-2.5 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <ChevronsDownUp className="h-3.5 w-3.5" />
            <span>Collapse All</span>
          </button>
        </div>
      </div>

      {/* Overall Progress Bar */}
      <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111418] px-4 py-3">
        <div className="flex items-center justify-between text-xs mb-1.5">
          <span className="font-medium text-zinc-700 dark:text-zinc-300">
            Overall Roadmap Progress
          </span>
          <span className="text-zinc-500 dark:text-zinc-400">
            {isHydrated ? `${overall.completed} of ${overall.total} subtopics completed` : 'Loading...'}
          </span>
        </div>
        <ProgressBar
          completed={isHydrated ? overall.completed : 0}
          total={overall.total}
          percentage={isHydrated ? overall.percentage : 0}
        />
      </div>

      {/* Search & Filters */}
      <RoadmapFiltersBar
        filters={filters}
        onChange={handleFiltersChange}
        totalMatchingTopics={totalMatchingTopics}
      />

      {/* Modules List */}
      {filteredModules.length === 0 ? (
        <div className="rounded-lg border border-dashed border-zinc-300 dark:border-zinc-700 p-8 text-center">
          <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            No topics match your current search or filters.
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            Try clearing your search query or switching difficulty/priority filters.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredModules.map(({ moduleItem, chapters }, idx) => (
            <ModuleAccordion
              key={`${moduleItem.id}-${collapseVersion}`}
              moduleItem={moduleItem}
              filteredChapters={chapters}
              completedSet={completedSet}
              onToggleSubtopic={toggleSubtopic}
              defaultExpanded={
                expandAllMode === 'all' || expandAllMode === 'filtered'
                  ? true
                  : expandAllMode === 'none'
                  ? false
                  : idx === 0
              }
              defaultChaptersExpanded={true}
              defaultTopicsExpanded={
                expandAllMode === 'filtered' ||
                (expandAllMode === 'all' && hasActiveFilters)
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}
