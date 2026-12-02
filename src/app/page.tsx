'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  CircleDot,
  Layers,
  PlayCircle,
  Target,
} from 'lucide-react';
import { CURRICULUM_MODULES } from '@/data/curriculum';
import { useTracker } from '@/hooks/useTracker';
import {
  findContinueLearningTopic,
  getModuleProgress,
  getModuleTopicStats,
  getOverallProgress,
  getOverallTopicStats,
  getTopicProgress,
} from '@/lib/progress';
import { ProgressBar } from '@/components/common/ProgressBar';
import { DifficultyBadge, PriorityBadge } from '@/components/common/Badges';

export default function DashboardPage() {
  const { store, completedSet, isHydrated } = useTracker();

  const overall = getOverallProgress(CURRICULUM_MODULES, completedSet);
  const topicStats = getOverallTopicStats(CURRICULUM_MODULES, completedSet);
  const remainingCount = overall.total - overall.completed;

  const moduleStatsList = CURRICULUM_MODULES.map((mod) => ({
    module: mod,
    stats: getModuleProgress(mod, completedSet),
    topicStats: getModuleTopicStats(mod, completedSet),
  }));

  const completedModulesCount = moduleStatsList.filter(
    (m) => m.stats.isComplete
  ).length;

  const continueCtx = findContinueLearningTopic(
    CURRICULUM_MODULES,
    completedSet,
    store.lastActiveTopicId
  );
  const continueTopicStats = continueCtx
    ? getTopicProgress(continueCtx.topic, completedSet)
    : null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            AI-SDE Learning Tracker
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            Structured 8-module roadmap to become an AI Software Development Engineer by 2028.
          </p>
        </div>
        <Link
          href="/roadmap"
          className="inline-flex items-center justify-center gap-2 rounded-md bg-orange-600 hover:bg-orange-500 px-4 py-2 text-sm font-medium text-white transition-colors shrink-0"
        >
          Open Full Roadmap
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111418] p-4">
          <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span>Overall Completion</span>
            <Target className="h-4 w-4 text-orange-500" />
          </div>
          <div className="mt-2 text-2xl font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
            {isHydrated ? `${overall.percentage}%` : '—'}
          </div>
          <div className="mt-2">
            <ProgressBar
              completed={overall.completed}
              total={overall.total}
              percentage={overall.percentage}
              showCounts={false}
              size="sm"
            />
          </div>
          <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400">
            {isHydrated ? overall.completed : '—'} of {overall.total} subtopics
          </p>
        </div>

        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111418] p-4">
          <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span>Completed Topics</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="mt-2 text-2xl font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
            {isHydrated ? topicStats.completed : '—'}
          </div>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            of {topicStats.total} topics ({isHydrated ? overall.completed : '—'} subtopics)
          </p>
        </div>

        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111418] p-4">
          <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span>Pending Topics</span>
            <CircleDot className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-2 text-2xl font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
            {isHydrated ? topicStats.pending : '—'}
          </div>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            {isHydrated ? remainingCount : '—'} subtopics remaining
          </p>
        </div>

        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111418] p-4">
          <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span>Modules Completed</span>
            <Layers className="h-4 w-4 text-sky-500" />
          </div>
          <div className="mt-2 text-2xl font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
            {isHydrated ? `${completedModulesCount}/${CURRICULUM_MODULES.length}` : '—'}
          </div>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            sequential curriculum
          </p>
        </div>
      </div>

      {/* Continue Learning Shortcut */}
      {continueCtx && continueTopicStats && (
        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111418] p-4 sm:p-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5 min-w-0">
              <div className="flex items-center gap-2 text-xs font-medium text-orange-600 dark:text-orange-400">
                <PlayCircle className="h-4 w-4" />
                <span>Continue Learning</span>
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400">
                Module {continueCtx.module.number}: {continueCtx.module.shortTitle} &rsaquo;{' '}
                {continueCtx.chapter.title}
              </div>
              <h2 className="text-base sm:text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                {continueCtx.topic.title}
              </h2>
              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                <DifficultyBadge difficulty={continueCtx.topic.difficulty} />
                <PriorityBadge priority={continueCtx.topic.priority} />
                <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  {continueTopicStats.completed}/{continueTopicStats.total} subtopics done
                </span>
              </div>
            </div>
            <Link
              href={`/topic/${continueCtx.topic.id}`}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#161a23] hover:border-orange-500/50 hover:text-orange-500 px-4 py-2 text-sm font-medium text-zinc-800 dark:text-zinc-200 transition-colors shrink-0"
            >
              Resume Topic
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}

      {/* All 8 Modules Progress Table */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
            Module Progress (01–08)
          </h2>
          <Link
            href="/roadmap"
            className="text-xs font-medium text-orange-600 dark:text-orange-400 hover:underline"
          >
            View all topics &rarr;
          </Link>
        </div>

        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111418] divide-y divide-zinc-200 dark:divide-zinc-800 overflow-hidden">
          {moduleStatsList.map(({ module: mod, stats, topicStats: modTopicStats }) => {
            return (
              <Link
                key={mod.id}
                href={`/module/${mod.id}`}
                className="flex flex-col md:flex-row md:items-center justify-between gap-3 px-4 py-3.5 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold text-orange-600 dark:text-orange-400 shrink-0">
                      {mod.number}
                    </span>
                    <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                      {mod.title}
                    </span>
                    {stats.isComplete && (
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                    )}
                  </div>
                  <div className="mt-0.5 pl-7 text-xs text-zinc-500 dark:text-zinc-400">
                    {mod.chapters.length} chapters &middot;{' '}
                    {isHydrated ? modTopicStats.completed : 0}/{modTopicStats.total} topics done
                  </div>
                </div>

                <div className="w-full md:w-64 pl-7 md:pl-0 shrink-0">
                  <ProgressBar
                    completed={stats.completed}
                    total={stats.total}
                    percentage={stats.percentage}
                    size="sm"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
