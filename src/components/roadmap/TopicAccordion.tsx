'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, ChevronDown, ChevronRight } from 'lucide-react';
import { Topic } from '@/types/curriculum';
import { useTracker } from '@/hooks/useTracker';
import {
  getSubtopicDays,
  getTopicDurationStats,
  getTopicProgress,
} from '@/lib/progress';
import {
  CompletedBadge,
  DifficultyBadge,
  PriorityBadge,
} from '@/components/common/Badges';
import { SubtopicCheckbox } from '@/components/common/SubtopicCheckbox';

interface TopicAccordionProps {
  topic: Topic;
  completedSet: Set<string>;
  onToggleSubtopic: (subtopicId: string, topicId: string) => void;
  defaultExpanded?: boolean;
}

export function TopicAccordion({
  topic,
  completedSet,
  onToggleSubtopic,
  defaultExpanded = false,
}: TopicAccordionProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [editingDays, setEditingDays] = useState(false);
  const [draftDays, setDraftDays] = useState('');
  const { store, setDurationOverride } = useTracker();
  const isOpen = expanded;
  const stats = getTopicProgress(topic, completedSet);
  const duration = getTopicDurationStats(
    topic,
    completedSet,
    store.durationOverrides
  );

  const commitTopicDays = () => {
    setEditingDays(false);
    const parsed = Number.parseFloat(draftDays);
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setDurationOverride(topic.id, null);
    } else {
      setDurationOverride(topic.id, parsed);
    }
  };

  return (
    <div className="rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0d0f12] overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-3 py-2.5 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="flex w-full sm:w-auto sm:flex-1 items-start sm:items-center gap-2.5 text-left min-w-0"
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <ChevronDown className="h-4 w-4 text-zinc-400 mt-0.5 sm:mt-0 shrink-0" />
          ) : (
            <ChevronRight className="h-4 w-4 text-zinc-400 mt-0.5 sm:mt-0 shrink-0" />
          )}

          {stats.isComplete && (
            <CheckCircle2 className="h-4 w-4 text-emerald-500 mt-0.5 sm:mt-0 shrink-0" />
          )}

          <span
            className={`text-sm font-medium leading-snug sm:truncate ${
              stats.isComplete
                ? 'text-zinc-500 dark:text-zinc-400'
                : 'text-zinc-900 dark:text-zinc-100'
            }`}
          >
            {topic.title}
          </span>
        </button>

        <div className="flex flex-wrap items-center gap-1.5 pl-6 sm:pl-0 shrink-0">
          {topic.level && (
            <span className="inline-flex items-center rounded px-1.5 py-0.5 text-[11px] font-medium border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800/70 text-zinc-600 dark:text-zinc-300">
              {topic.level}
            </span>
          )}
          <DifficultyBadge difficulty={topic.difficulty} />
          <PriorityBadge priority={topic.priority} />
          <CompletedBadge isComplete={stats.isComplete} label="Done" />
          {editingDays ? (
            <input
              type="number"
              step="0.5"
              min="0.5"
              value={draftDays}
              onChange={(e) => setDraftDays(e.target.value)}
              onBlur={commitTopicDays}
              onKeyDown={(e) => {
                if (e.key === 'Enter') commitTopicDays();
                if (e.key === 'Escape') setEditingDays(false);
              }}
              autoFocus
              aria-label={`Edit estimated days for ${topic.title}`}
              className="w-16 rounded border border-orange-500 bg-white dark:bg-zinc-900 px-1.5 py-0.5 text-right font-mono text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none"
            />
          ) : (
            <button
              type="button"
              onClick={() => {
                setDraftDays(String(duration.totalDays));
                setEditingDays(true);
              }}
              title="Click to customize topic days"
              className="rounded px-1.5 py-0.5 font-mono text-xs text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-orange-500 transition-colors"
            >
              {duration.totalDays}d
            </button>
          )}
          {typeof topic.estimatedHours === 'number' && (
            <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
              {topic.estimatedHours}h
            </span>
          )}
          <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400 ml-1">
            {stats.completed}/{stats.total}
          </span>
          <Link
            href={`/topic/${topic.id}`}
            className="ml-1 inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-xs text-zinc-500 hover:text-orange-600 dark:text-zinc-400 dark:hover:text-orange-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            title={`Open ${topic.title} details`}
          >
            <span>Details</span>
            <ArrowUpRight className="h-3 w-3" />
          </Link>
        </div>
      </div>

      {isOpen && (
        <div className="border-t border-zinc-200 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-[#0b0d10] px-3 py-2 space-y-0.5">
          {topic.subtopics.map((sub) => (
            <SubtopicCheckbox
              key={sub.id}
              id={sub.id}
              label={sub.title}
              checked={completedSet.has(sub.id)}
              onToggle={() => onToggleSubtopic(sub.id, topic.id)}
              days={getSubtopicDays(sub, store.durationOverrides)}
              onUpdateDays={(days) => setDurationOverride(sub.id, days)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
