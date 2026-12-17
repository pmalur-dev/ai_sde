'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';
import { Chapter, Module, Topic } from '@/types/curriculum';
import { useTracker } from '@/hooks/useTracker';
import { getModuleDurationStats, getModuleProgress } from '@/lib/progress';
import { CompletedBadge } from '@/components/common/Badges';
import { ProgressBar } from '@/components/common/ProgressBar';
import { ChapterSection } from '@/components/roadmap/ChapterSection';

export interface FilteredChapter {
  chapter: Chapter;
  topics: Topic[];
}

interface ModuleAccordionProps {
  moduleItem: Module;
  filteredChapters?: FilteredChapter[];
  completedSet: Set<string>;
  onToggleSubtopic: (subtopicId: string, topicId: string) => void;
  defaultExpanded?: boolean;
  defaultChaptersExpanded?: boolean;
  defaultTopicsExpanded?: boolean;
}

export function ModuleAccordion({
  moduleItem,
  filteredChapters,
  completedSet,
  onToggleSubtopic,
  defaultExpanded = false,
  defaultChaptersExpanded = true,
  defaultTopicsExpanded = false,
}: ModuleAccordionProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const { store } = useTracker();
  const isOpen = expanded;
  const stats = getModuleProgress(moduleItem, completedSet);
  const duration = getModuleDurationStats(
    moduleItem,
    completedSet,
    store.durationOverrides
  );

  const chaptersToRender: FilteredChapter[] =
    filteredChapters ??
    moduleItem.chapters.map((chapter) => ({
      chapter,
      topics: chapter.topics,
    }));

  return (
    <section className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111418] overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 px-4 py-3.5 hover:bg-zinc-50/70 dark:hover:bg-zinc-800/30 transition-colors">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="flex flex-1 items-start md:items-center gap-3 text-left min-w-0"
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <ChevronDown className="h-4 w-4 text-zinc-400 mt-1 md:mt-0 shrink-0" />
          ) : (
            <ChevronRight className="h-4 w-4 text-zinc-400 mt-1 md:mt-0 shrink-0" />
          )}

          <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20 shrink-0">
            M{moduleItem.number}
          </span>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-sm sm:text-base font-semibold text-zinc-900 dark:text-zinc-100">
                {moduleItem.title}
              </h2>
              <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                {duration.totalDays}d
              </span>
              {moduleItem.track === 'dsa' && (
                <span className="rounded px-1.5 py-0.5 text-[10px] font-medium bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/25">
                  Parallel Track
                </span>
              )}
              {stats.isComplete && (
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
              )}
              <CompletedBadge isComplete={stats.isComplete} />
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 line-clamp-1">
              {moduleItem.description}
            </p>
          </div>
        </button>

        <div className="flex items-center gap-2.5 sm:gap-3 pl-7 md:pl-0 w-full md:w-auto shrink-0">
          <div className="flex-1 min-w-0 md:flex-initial md:w-48">
            <ProgressBar
              completed={stats.completed}
              total={stats.total}
              percentage={stats.percentage}
              size="sm"
            />
          </div>
          <Link
            href={`/module/${moduleItem.id}`}
            className="inline-flex items-center gap-1 rounded-md border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:border-orange-500/50 hover:text-orange-600 dark:hover:text-orange-400 transition-colors shrink-0"
          >
            <span>Open</span>
            <ArrowUpRight className="h-3 w-3" />
          </Link>
        </div>
      </div>

      {isOpen && (
        <div className="border-t border-zinc-200 dark:border-zinc-800 p-3 sm:p-4 space-y-3 bg-zinc-50/40 dark:bg-[#0d0f12]">
          {chaptersToRender.map(({ chapter, topics }) => (
            <ChapterSection
              key={chapter.id}
              chapter={chapter}
              topics={topics}
              completedSet={completedSet}
              onToggleSubtopic={onToggleSubtopic}
              defaultExpanded={defaultChaptersExpanded}
              defaultTopicsExpanded={defaultTopicsExpanded}
            />
          ))}
        </div>
      )}
    </section>
  );
}
