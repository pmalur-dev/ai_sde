'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
} from 'lucide-react';
import { Topic } from '@/types/curriculum';
import { useTracker } from '@/hooks/useTracker';
import { getTopicProgress } from '@/lib/progress';
import { DifficultyBadge, PriorityBadge } from '@/components/common/Badges';
import { SubtopicCheckbox } from '@/components/common/SubtopicCheckbox';

interface TopicRowProps {
  topic: Topic;
  defaultExpanded?: boolean;
}

export function TopicRow({ topic, defaultExpanded = false }: TopicRowProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const { completedSet, toggleSubtopic } = useTracker();
  const stats = getTopicProgress(topic, completedSet);

  return (
    <div className="border-t border-zinc-200 dark:border-zinc-800/80 first:border-t-0">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-3.5 py-2.5 hover:bg-zinc-50 dark:hover:bg-zinc-900/40 transition-colors">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="flex items-center gap-2 text-left min-w-0 flex-1 group"
            aria-expanded={expanded}
          >
            {expanded ? (
              <ChevronDown className="h-4 w-4 text-zinc-400 shrink-0" />
            ) : (
              <ChevronRight className="h-4 w-4 text-zinc-400 shrink-0" />
            )}

            {stats.isComplete ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
            ) : (
              <Circle className="h-4 w-4 text-zinc-400 dark:text-zinc-600 shrink-0" />
            )}

            <span
              className={`text-sm font-medium truncate ${
                stats.isComplete
                  ? 'text-zinc-500 dark:text-zinc-400'
                  : 'text-zinc-900 dark:text-zinc-100 group-hover:text-orange-500'
              }`}
            >
              {topic.title}
            </span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 pl-6 sm:pl-0 shrink-0">
          <DifficultyBadge difficulty={topic.difficulty} />
          <PriorityBadge priority={topic.priority} />
          <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400 w-10 text-right">
            {stats.completed}/{stats.total}
          </span>
          <Link
            href={`/topic/${topic.id}`}
            className="inline-flex items-center gap-0.5 rounded border border-zinc-200 dark:border-zinc-800 px-2 py-0.5 text-[11px] font-medium text-zinc-600 dark:text-zinc-300 hover:border-orange-500/40 hover:text-orange-500 transition-colors"
            title="Open topic detail page"
          >
            Details
            <ArrowUpRight className="h-3 w-3" />
          </Link>
        </div>
      </div>

      {expanded && (
        <div className="bg-zinc-50/70 dark:bg-[#0d0f12]/70 border-t border-zinc-200 dark:border-zinc-800/80 px-4 py-3 pl-9 space-y-1">
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-2">
            {topic.description}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
            {topic.subtopics.map((subtopic) => (
              <SubtopicCheckbox
                key={subtopic.id}
                id={subtopic.id}
                label={subtopic.title}
                checked={completedSet.has(subtopic.id)}
                onToggle={() => toggleSubtopic(subtopic.id, topic.id)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
