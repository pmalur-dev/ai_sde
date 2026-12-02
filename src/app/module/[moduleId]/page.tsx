'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import { CURRICULUM_MODULES, getModuleById } from '@/data/curriculum';
import { useTracker } from '@/hooks/useTracker';
import { getModuleProgress, topicMatchesFilters } from '@/lib/progress';
import { RoadmapFilterState } from '@/types/curriculum';
import { CompletedBadge } from '@/components/common/Badges';
import { ProgressBar } from '@/components/common/ProgressBar';
import { ChapterSection } from '@/components/roadmap/ChapterSection';
import { RoadmapFiltersBar } from '@/components/roadmap/RoadmapFiltersBar';

function isFilterActive(f: RoadmapFilterState): boolean {
  return (
    f.search.trim().length > 0 ||
    f.status !== 'all' ||
    f.difficulty !== 'all' ||
    f.priority !== 'all'
  );
}

export default function ModuleDetailPage() {
  const params = useParams<{ moduleId: string }>();
  const moduleId = params?.moduleId ?? '';
  const mod = getModuleById(moduleId);

  const { completedSet, toggleSubtopic, isHydrated } = useTracker();
  const [filters, setFilters] = useState<RoadmapFilterState>({
    search: '',
    status: 'all',
    difficulty: 'all',
    priority: 'all',
  });
  const [expandTopicsForFilter, setExpandTopicsForFilter] = useState(false);
  const [expandVersion, setExpandVersion] = useState(0);

  const handleFiltersChange = (nextFilters: RoadmapFilterState) => {
    const prevActive = isFilterActive(filters);
    const nextActive = isFilterActive(nextFilters);
    setFilters(nextFilters);

    if (nextActive) {
      setExpandTopicsForFilter(true);
      setExpandVersion((v) => v + 1);
    } else if (prevActive) {
      setExpandTopicsForFilter(false);
      setExpandVersion((v) => v + 1);
    }
  };

  const filteredChapters = useMemo(() => {
    if (!mod) return [];
    return mod.chapters
      .map((chapter) => ({
        chapter,
        topics: chapter.topics.filter((t) =>
          topicMatchesFilters(t, completedSet, filters)
        ),
      }))
      .filter((entry) => entry.topics.length > 0);
  }, [mod, completedSet, filters]);

  const totalMatchingTopics = useMemo(
    () => filteredChapters.reduce((sum, ch) => sum + ch.topics.length, 0),
    [filteredChapters]
  );

  if (!mod) {
    return (
      <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 p-8 text-center space-y-3">
        <h1 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          Module not found
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          The requested module does not exist in the curriculum.
        </p>
        <Link
          href="/roadmap"
          className="inline-flex items-center gap-1.5 rounded-md bg-orange-500 px-3.5 py-2 text-xs font-medium text-white hover:bg-orange-600"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Roadmap
        </Link>
      </div>
    );
  }

  const currentIdx = CURRICULUM_MODULES.findIndex((m) => m.id === mod.id);
  const prevMod = currentIdx > 0 ? CURRICULUM_MODULES[currentIdx - 1] : null;
  const nextMod =
    currentIdx >= 0 && currentIdx < CURRICULUM_MODULES.length - 1
      ? CURRICULUM_MODULES[currentIdx + 1]
      : null;

  const stats = getModuleProgress(mod, completedSet);

  return (
    <div className="space-y-5">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
        <Link href="/" className="hover:text-zinc-900 dark:hover:text-zinc-200">
          Dashboard
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link
          href="/roadmap"
          className="hover:text-zinc-900 dark:hover:text-zinc-200"
        >
          Roadmap
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-zinc-900 dark:text-zinc-200 font-medium">
          Module {mod.number}
        </span>
      </nav>

      {/* Module Header */}
      <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111418] p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20">
                MODULE {mod.number}
              </span>
              <CompletedBadge isComplete={stats.isComplete} />
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
              {mod.title}
            </h1>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {mod.description}
            </p>
          </div>
        </div>

        <ProgressBar
          completed={isHydrated ? stats.completed : 0}
          total={stats.total}
          percentage={isHydrated ? stats.percentage : 0}
        />
      </div>

      {/* Filters */}
      <RoadmapFiltersBar
        filters={filters}
        onChange={handleFiltersChange}
        totalMatchingTopics={totalMatchingTopics}
      />

      {/* Chapters */}
      {filteredChapters.length === 0 ? (
        <div className="rounded-lg border border-dashed border-zinc-300 dark:border-zinc-700 p-8 text-center">
          <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            No topics in this module match your filters.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredChapters.map(({ chapter, topics }) => (
            <ChapterSection
              key={`${chapter.id}-${expandVersion}`}
              chapter={chapter}
              topics={topics}
              completedSet={completedSet}
              onToggleSubtopic={toggleSubtopic}
              defaultExpanded={true}
              defaultTopicsExpanded={expandTopicsForFilter}
            />
          ))}
        </div>
      )}

      {/* Prev / Next Module Navigation */}
      <div className="flex items-center justify-between pt-3 border-t border-zinc-200 dark:border-zinc-800">
        {prevMod ? (
          <Link
            href={`/module/${prevMod.id}`}
            className="inline-flex items-center gap-2 rounded-md border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>
              M{prevMod.number}: {prevMod.shortTitle}
            </span>
          </Link>
        ) : (
          <div />
        )}

        {nextMod ? (
          <Link
            href={`/module/${nextMod.id}`}
            className="inline-flex items-center gap-2 rounded-md border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <span>
              M{nextMod.number}: {nextMod.shortTitle}
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
}
