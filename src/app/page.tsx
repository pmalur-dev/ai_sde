'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Code2,
  Layers,
  PlayCircle,
  Target,
} from 'lucide-react';
import { CURRICULUM_MODULES } from '@/data/curriculum';
import { useTracker } from '@/hooks/useTracker';
import {
  findContinueLearningTopic,
  getDsaModule,
  getEstimatedCompletionDate,
  getMainCurriculumDurationStats,
  getMainModules,
  getModuleDurationStats,
  getModuleProgress,
  getModuleTopicStats,
  getOverallProgress,
  getOverallTopicStats,
  getTopicDurationStats,
  getTopicProgress,
} from '@/lib/progress';
import { ProgressBar } from '@/components/common/ProgressBar';
import { DifficultyBadge, PriorityBadge } from '@/components/common/Badges';

export default function DashboardPage() {
  const { store, completedSet, isHydrated } = useTracker();

  const mainModules = getMainModules(CURRICULUM_MODULES);
  const dsaModule = getDsaModule(CURRICULUM_MODULES);

  const overall = getOverallProgress(mainModules, completedSet);
  const topicStats = getOverallTopicStats(mainModules, completedSet);
  const mainDuration = getMainCurriculumDurationStats(
    CURRICULUM_MODULES,
    completedSet,
    store.durationOverrides
  );
  const estimatedFinishDate = getEstimatedCompletionDate(mainDuration.remainingDays);

  const dsaStats = dsaModule
    ? getModuleProgress(dsaModule, completedSet)
    : { completed: 0, total: 0, percentage: 0, isComplete: false };
  const dsaProblems = store.dsa?.problems ?? [];
  const dsaSolvedCount = dsaProblems.filter((p) => p.solved).length;
  const dsaTotalAttempts = dsaProblems.reduce((sum, p) => sum + Math.max(1, p.attempts), 0);
  const dsaAccuracy =
    dsaProblems.length === 0
      ? 0
      : Math.round((dsaSolvedCount / dsaTotalAttempts) * 100);
  const today = new Date().toISOString().slice(0, 10);
  const dsaSolvedToday =
    store.dsa?.lastDailyResetDate === today ? store.dsa?.dailySolvedToday ?? 0 : 0;
  const dsaDailyTarget = store.dsa?.dailyTargetProblems ?? 2;

  const moduleStatsList = CURRICULUM_MODULES.map((mod) => ({
    module: mod,
    stats: getModuleProgress(mod, completedSet),
    topicStats: getModuleTopicStats(mod, completedSet),
    durationStats: getModuleDurationStats(mod, completedSet, store.durationOverrides),
  }));

  const completedModulesCount = moduleStatsList.filter(
    (m) => m.module.track !== 'dsa' && m.stats.isComplete
  ).length;

  const continueCtx = findContinueLearningTopic(
    mainModules,
    completedSet,
    store.lastActiveTopicId
  );
  const continueTopicStats = continueCtx
    ? getTopicProgress(continueCtx.topic, completedSet)
    : null;
  const continueTopicDuration = continueCtx
    ? getTopicDurationStats(continueCtx.topic, completedSet, store.durationOverrides)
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

      {/* Summary Stats — Main 310-Day Curriculum */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111418] p-4">
          <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span>Main Curriculum</span>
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
            <span>Learning Days (310d)</span>
            <CalendarClock className="h-4 w-4 text-sky-500" />
          </div>
          <div className="mt-2 text-2xl font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
            {isHydrated ? `${mainDuration.completedDays}/${mainDuration.totalDays}d` : '—'}
          </div>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            {isHydrated ? `${mainDuration.remainingDays}d left · Est. ${estimatedFinishDate}` : '—'}
          </p>
        </div>

        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111418] p-4">
          <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span>Completed / Pending</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="mt-2 text-2xl font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
            {isHydrated ? `${topicStats.completed} / ${topicStats.pending}` : '—'}
          </div>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            of {topicStats.total} main topics
          </p>
        </div>

        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111418] p-4">
          <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span>Modules Completed</span>
            <Layers className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-2 text-2xl font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
            {isHydrated ? `${completedModulesCount}/${mainModules.length}` : '—'}
          </div>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            sequential main track
          </p>
        </div>
      </div>

      {/* Parallel Daily DSA Track */}
      <div className="rounded-lg border border-amber-500/25 bg-amber-500/5 p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-600 dark:text-amber-400">
              <Code2 className="h-4 w-4" />
              <span>Parallel Daily DSA Track (Days 1–310 · Independent)</span>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-600 dark:text-zinc-300">
              <span>
                Progress: <strong className="font-mono">{isHydrated ? `${dsaStats.percentage}%` : '—'}</strong> ({isHydrated ? `${dsaStats.completed}/${dsaStats.total}` : '—'} subtopics)
              </span>
              <span>
                Daily Target: <strong className="font-mono">{isHydrated ? `${dsaSolvedToday}/${dsaDailyTarget}` : '—'}</strong>
              </span>
              <span>
                Problems Solved: <strong className="font-mono">{isHydrated ? dsaSolvedCount : '—'}</strong>
              </span>
              <span>
                Accuracy: <strong className="font-mono">{isHydrated ? `${dsaAccuracy}%` : '—'}</strong>
              </span>
            </div>
          </div>
          <Link
            href="/dsa"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-amber-500/40 bg-white dark:bg-[#161a23] hover:border-amber-500 px-4 py-2 text-sm font-medium text-zinc-800 dark:text-zinc-200 transition-colors shrink-0"
          >
            Open DSA Track
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Continue Learning Shortcut */}
      {continueCtx && continueTopicStats && continueTopicDuration && (
        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111418] p-4 sm:p-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5 min-w-0">
              <div className="flex items-center gap-2 text-xs font-medium text-orange-600 dark:text-orange-400">
                <PlayCircle className="h-4 w-4" />
                <span>Continue Learning (Main Track)</span>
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
                  {continueTopicStats.completed}/{continueTopicStats.total} subtopics &middot;{' '}
                  {isHydrated ? `${continueTopicDuration.remainingDays}d` : '—'} remaining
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
          {moduleStatsList.map(({ module: mod, stats, topicStats: modTopicStats, durationStats: modDur }) => {
            return (
              <Link
                key={mod.id}
                href={mod.track === 'dsa' ? '/dsa' : `/module/${mod.id}`}
                className="flex flex-col md:flex-row md:items-center justify-between gap-3 px-4 py-3.5 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="font-mono text-xs font-semibold text-orange-600 dark:text-orange-400 shrink-0">
                      {mod.number}
                    </span>
                    <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                      {mod.title}
                    </span>
                    {mod.track === 'dsa' && (
                      <span className="rounded px-1.5 py-0.5 text-[10px] font-medium bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/25 shrink-0">
                        Parallel Track
                      </span>
                    )}
                    {stats.isComplete && (
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                    )}
                  </div>
                  <div className="mt-0.5 pl-7 text-xs text-zinc-500 dark:text-zinc-400">
                    {mod.chapters.length} chapters &middot;{' '}
                    {isHydrated ? modTopicStats.completed : 0}/{modTopicStats.total} topics done &middot;{' '}
                    {mod.track === 'dsa' ? 'Days 1–310 parallel' : `${modDur.completedDays}/${modDur.totalDays}d`}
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
