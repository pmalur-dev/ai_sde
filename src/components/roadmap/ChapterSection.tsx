'use client';

import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronRight } from 'lucide-react';
import { Chapter, Topic } from '@/types/curriculum';
import { useTracker } from '@/hooks/useTracker';
import { getChapterDurationStats, getChapterProgress } from '@/lib/progress';
import { CompletedBadge } from '@/components/common/Badges';
import { ProgressBar } from '@/components/common/ProgressBar';
import { TopicAccordion } from '@/components/roadmap/TopicAccordion';

interface ChapterSectionProps {
  chapter: Chapter;
  topics?: Topic[];
  completedSet: Set<string>;
  onToggleSubtopic: (subtopicId: string, topicId: string) => void;
  defaultExpanded?: boolean;
  defaultTopicsExpanded?: boolean;
}

export function ChapterSection({
  chapter,
  topics,
  completedSet,
  onToggleSubtopic,
  defaultExpanded = true,
  defaultTopicsExpanded = false,
}: ChapterSectionProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const { store } = useTracker();
  const isOpen = expanded;
  const visibleTopics = topics ?? chapter.topics;
  const stats = getChapterProgress(chapter, completedSet);
  const duration = getChapterDurationStats(
    chapter,
    completedSet,
    store.durationOverrides
  );

  return (
    <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#111418] overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 py-3 text-left hover:bg-zinc-100/70 dark:hover:bg-zinc-800/40 transition-colors"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          {isOpen ? (
            <ChevronDown className="h-4 w-4 text-zinc-400 shrink-0" />
          ) : (
            <ChevronRight className="h-4 w-4 text-zinc-400 shrink-0" />
          )}
          {stats.isComplete && (
            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
          )}
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {chapter.title}
              </span>
              <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                {duration.totalDays}d
              </span>
              <CompletedBadge isComplete={stats.isComplete} />
            </div>
            {chapter.description && (
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 line-clamp-1">
                {chapter.description}
              </p>
            )}
          </div>
        </div>

        <div className="w-full sm:w-48 pl-6 sm:pl-0 shrink-0">
          <ProgressBar
            completed={stats.completed}
            total={stats.total}
            percentage={stats.percentage}
            size="sm"
          />
        </div>
      </button>

      {isOpen && (
        <div className="border-t border-zinc-200 dark:border-zinc-800 p-3 space-y-2">
          {visibleTopics.map((topic) => (
            <TopicAccordion
              key={topic.id}
              topic={topic}
              completedSet={completedSet}
              onToggleSubtopic={onToggleSubtopic}
              defaultExpanded={defaultTopicsExpanded}
            />
          ))}
        </div>
      )}
    </div>
  );
}
