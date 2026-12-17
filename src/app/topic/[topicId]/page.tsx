'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  ExternalLink,
  GitBranch,
  Target,
} from 'lucide-react';
import { getTopicById } from '@/data/curriculum';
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
import { ProgressBar } from '@/components/common/ProgressBar';
import { SubtopicCheckbox } from '@/components/common/SubtopicCheckbox';

export default function TopicDetailPage() {
  const params = useParams<{ topicId: string }>();
  const topicId = params?.topicId ?? '';
  const location = getTopicById(topicId);

  const { store, completedSet, toggleSubtopic, setDurationOverride, isHydrated } =
    useTracker();
  const [editingDays, setEditingDays] = useState(false);
  const [draftDays, setDraftDays] = useState('');

  if (!location) {
    return (
      <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 p-8 text-center space-y-3">
        <h1 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          Topic not found
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          The requested topic could not be found in the curriculum.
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

  const { module: mod, chapter, topic } = location;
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
    <div className="space-y-6">
      {/* Breadcrumb */}
      <nav className="flex flex-wrap items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
        <Link href="/" className="hover:text-zinc-900 dark:hover:text-zinc-200">
          Dashboard
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link
          href={`/module/${mod.id}`}
          className="hover:text-zinc-900 dark:hover:text-zinc-200"
        >
          Module {mod.number}: {mod.shortTitle}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-zinc-600 dark:text-zinc-300">{chapter.title}</span>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-zinc-900 dark:text-zinc-100 font-medium">
          {topic.title}
        </span>
      </nav>

      {/* Topic Header */}
      <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111418] p-5 space-y-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            {topic.level && (
              <span className="inline-flex items-center rounded px-2 py-0.5 text-[11px] font-medium border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                {topic.level}
              </span>
            )}
            <DifficultyBadge difficulty={topic.difficulty} />
            <PriorityBadge priority={topic.priority} />
            <CompletedBadge isComplete={stats.isComplete} />
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            {topic.title}
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            {topic.description}
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-zinc-600 dark:text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-orange-500" />
              <span>Estimated time:</span>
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
                  className="w-16 rounded border border-orange-500 bg-white dark:bg-zinc-900 px-1.5 py-0.5 font-mono text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setDraftDays(String(duration.totalDays));
                    setEditingDays(true);
                  }}
                  title="Click to customize topic days"
                  className="font-mono font-semibold text-zinc-900 dark:text-zinc-100 hover:text-orange-500 underline decoration-dotted"
                >
                  {duration.totalDays} days
                </button>
              )}
            </span>
            {typeof topic.estimatedHours === 'number' && (
              <span className="font-mono">
                {topic.estimatedHours}h total ({topic.practiceHours ?? 0}h practice · {topic.revisionHours ?? 0}h revision)
              </span>
            )}
          </div>
        </div>

        <ProgressBar
          completed={isHydrated ? stats.completed : 0}
          total={stats.total}
          percentage={isHydrated ? stats.percentage : 0}
        />
      </div>

      {/* Subtopics Checklist */}
      <section className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111418] overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-orange-500" />
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Subtopics Checklist
            </h2>
          </div>
          <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            {stats.completed}/{stats.total} completed
          </span>
        </div>

        <div className="p-2 space-y-0.5">
          {topic.subtopics.map((sub) => (
            <SubtopicCheckbox
              key={sub.id}
              id={sub.id}
              label={sub.title}
              checked={completedSet.has(sub.id)}
              onToggle={() => toggleSubtopic(sub.id, topic.id)}
              days={getSubtopicDays(sub, store.durationOverrides)}
              onUpdateDays={(days) => setDurationOverride(sub.id, days)}
            />
          ))}
        </div>
      </section>

      {/* Prerequisites & Learning Objectives */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111418] p-4 space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            <GitBranch className="h-4 w-4 text-zinc-400" />
            <h2>Prerequisites</h2>
          </div>
          {topic.prerequisites.length === 0 ? (
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              None — you can start this topic directly.
            </p>
          ) : (
            <ul className="space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300 list-disc list-inside">
              {topic.prerequisites.map((pre) => (
                <li key={pre}>{pre}</li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111418] p-4 space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            <Target className="h-4 w-4 text-zinc-400" />
            <h2>Learning Objectives</h2>
          </div>
          {topic.learningObjectives.length === 0 ? (
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Complete all subtopics above to master this area.
            </p>
          ) : (
            <ul className="space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300 list-disc list-inside">
              {topic.learningObjectives.map((obj) => (
                <li key={obj}>{obj}</li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* Recommended Resources */}
      <section className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111418] p-4 space-y-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          <BookOpen className="h-4 w-4 text-zinc-400" />
          <h2>Recommended Learning Resources</h2>
        </div>

        {topic.resources.length === 0 ? (
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            No specific external links attached for this topic yet. Check the{' '}
            <Link href="/resources" className="text-orange-500 hover:underline">
              Resources page
            </Link>{' '}
            for module-level references.
          </p>
        ) : (
          <div className="divide-y divide-zinc-200 dark:divide-zinc-800 rounded-md border border-zinc-200 dark:border-zinc-800">
            {topic.resources.map((res) => (
              <a
                key={res.url + res.title}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 px-3.5 py-2.5 hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 shrink-0">
                    {res.type}
                  </span>
                  <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                    {res.title}
                  </span>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
              </a>
            ))}
          </div>
        )}
      </section>

      <div>
        <Link
          href={`/module/${mod.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-orange-600 dark:hover:text-orange-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Module {mod.number}</span>
        </Link>
      </div>
    </div>
  );
}
