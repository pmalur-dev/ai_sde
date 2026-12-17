'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Award,
  CheckCircle2,
  Code2,
  Minus,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { CURRICULUM_MODULES } from '@/data/curriculum';
import { useTracker } from '@/hooks/useTracker';
import {
  DSA_PROGRESSION_PHASES,
  getDsaModule,
  getModuleProgress,
  getModuleTopicStats,
  getTopicProgress,
} from '@/lib/progress';
import { Difficulty } from '@/types/curriculum';
import { ProgressBar } from '@/components/common/ProgressBar';
import { DifficultyBadge } from '@/components/common/Badges';

const DIFFICULTIES: Difficulty[] = ['Easy', 'Moderate', 'Hard', 'Very Hard'];

export default function DsaTrackPage() {
  const {
    store,
    completedSet,
    isHydrated,
    setDsaDailyTarget,
    incrementDsaDailySolved,
    logDsaProblem,
    toggleDsaProblemRevision,
    deleteDsaProblem,
    addDsaAssessment,
    toggleDsaTopicRevision,
  } = useTracker();

  const dsaModule = getDsaModule(CURRICULUM_MODULES);
  const allDsaTopics = useMemo(
    () => (dsaModule ? dsaModule.chapters.flatMap((c) => c.topics) : []),
    [dsaModule]
  );
  const topicById = useMemo(
    () => new Map(allDsaTopics.map((t) => [t.id, t])),
    [allDsaTopics]
  );

  const dsaStats = dsaModule
    ? getModuleProgress(dsaModule, completedSet)
    : { completed: 0, total: 0, percentage: 0, isComplete: false };
  const dsaTopicStats = dsaModule
    ? getModuleTopicStats(dsaModule, completedSet)
    : { completed: 0, pending: 0, total: 0, percentage: 0 };

  const dsa = store.dsa;
  const problems = dsa?.problems ?? [];
  const assessments = dsa?.assessments ?? [];
  const revisionTopicIds = new Set(dsa?.revisionTopicIds ?? []);

  const solvedCount = problems.filter((p) => p.solved).length;
  const totalAttempts = problems.reduce((s, p) => s + Math.max(1, p.attempts), 0);
  const accuracy =
    problems.length === 0 ? 0 : Math.round((solvedCount / totalAttempts) * 100);

  const today = new Date().toISOString().slice(0, 10);
  const solvedToday =
    dsa?.lastDailyResetDate === today ? dsa?.dailySolvedToday ?? 0 : 0;
  const dailyTarget = dsa?.dailyTargetProblems ?? 2;

  // Problem log form state
  const [probTitle, setProbTitle] = useState('');
  const [probTopicId, setProbTopicId] = useState(allDsaTopics[0]?.id ?? 'm2-arrays');
  const [probDiff, setProbDiff] = useState<Difficulty>('Moderate');
  const [probAttempts, setProbAttempts] = useState(1);
  const [probSolved, setProbSolved] = useState(true);
  const [probRevision, setProbRevision] = useState(false);

  // Weekly assessment form state
  const [weekNum, setWeekNum] = useState(1);
  const [phaseLabel, setPhaseLabel] = useState(DSA_PROGRESSION_PHASES[0].dayRange);
  const [scorePercent, setScorePercent] = useState(80);
  const [assessNotes, setAssessNotes] = useState('');

  const handleAddProblem = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = probTitle.trim();
    if (!trimmed) return;
    logDsaProblem({
      title: trimmed,
      topicId: probTopicId,
      difficulty: probDiff,
      attempts: Math.max(1, probAttempts),
      solved: probSolved,
      needsRevision: probRevision,
    });
    setProbTitle('');
    setProbAttempts(1);
    setProbRevision(false);
  };

  const handleAddAssessment = (e: React.FormEvent) => {
    e.preventDefault();
    addDsaAssessment({
      weekNumber: Math.max(1, weekNum),
      phaseLabel,
      scorePercent: Math.min(100, Math.max(0, scorePercent)),
      notes: assessNotes.trim(),
    });
    setWeekNum((w) => w + 1);
    setAssessNotes('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-[11px] font-medium bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/25 mb-2">
            <Code2 className="h-3.5 w-3.5" />
            <span>Parallel Track · Days 1–310</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Daily DSA Track
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            Continuous daily DSA practice running in parallel with the 310-day main curriculum.
          </p>
        </div>
        <Link
          href="/module/mod-02"
          className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-orange-500/50 hover:text-orange-500 shrink-0"
        >
          Open Full DSA Checklist
        </Link>
      </div>

      {/* Independent DSA Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111418] p-4">
          <div className="text-xs text-zinc-500 dark:text-zinc-400">DSA Progress</div>
          <div className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
            {isHydrated ? `${dsaStats.percentage}%` : '—'}
          </div>
          <div className="mt-2">
            <ProgressBar
              completed={isHydrated ? dsaStats.completed : 0}
              total={dsaStats.total}
              percentage={isHydrated ? dsaStats.percentage : 0}
              showCounts={false}
              size="sm"
            />
          </div>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            {isHydrated ? dsaTopicStats.completed : 0}/{dsaTopicStats.total} topics
          </p>
        </div>

        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111418] p-4">
          <div className="text-xs text-zinc-500 dark:text-zinc-400">Daily Target</div>
          <div className="mt-1.5 flex items-center justify-between gap-2">
            <span className="text-2xl font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
              {isHydrated ? `${solvedToday}/${dailyTarget}` : '—'}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => incrementDsaDailySolved(-1)}
                className="rounded border border-zinc-200 dark:border-zinc-700 p-1 hover:bg-zinc-200/60 dark:hover:bg-zinc-800"
                aria-label="Decrease today solved"
              >
                <Minus className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={() => incrementDsaDailySolved(1)}
                className="rounded border border-zinc-200 dark:border-zinc-700 p-1 hover:bg-zinc-200/60 dark:hover:bg-zinc-800"
                aria-label="Increase today solved"
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
          </div>
          <div className="mt-1 flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
            <span>Target:</span>
            <input
              type="number"
              min={1}
              max={20}
              value={dailyTarget}
              onChange={(e) => setDsaDailyTarget(Number(e.target.value) || 1)}
              className="w-12 rounded border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-1.5 py-0.5 font-mono text-xs"
            />
            <span>/day</span>
          </div>
        </div>

        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111418] p-4">
          <div className="text-xs text-zinc-500 dark:text-zinc-400">Problems & Accuracy</div>
          <div className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
            {isHydrated ? `${solvedCount} (${accuracy}%)` : '—'}
          </div>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            {isHydrated ? `${problems.length} logged · ${totalAttempts} attempts` : '—'}
          </p>
        </div>

        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111418] p-4">
          <div className="text-xs text-zinc-500 dark:text-zinc-400">Revision & Assessments</div>
          <div className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
            {isHydrated ? `${revisionTopicIds.size} / ${assessments.length}` : '—'}
          </div>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            topics to revisit · weekly tests
          </p>
        </div>
      </div>

      {/* 310-Day Progression Schedule */}
      <section className="space-y-3">
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
          310-Day DSA Progression Schedule
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {DSA_PROGRESSION_PHASES.map((phase) => (
            <div
              key={phase.id}
              className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111418] p-3.5 space-y-2.5"
            >
              <div>
                <div className="font-mono text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                  {phase.dayRange}
                </div>
                <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {phase.title}
                </div>
              </div>
              {phase.topicIds.length === 0 ? (
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Revisit marked topics, timed mock interviews, and mixed problem sets.
                </p>
              ) : (
                <div className="space-y-1.5">
                  {phase.topicIds.map((tid) => {
                    const topic = topicById.get(tid);
                    if (!topic) return null;
                    const tStats = getTopicProgress(topic, completedSet);
                    const isRev = revisionTopicIds.has(tid);
                    return (
                      <div
                        key={tid}
                        className="flex items-center justify-between gap-2 text-xs"
                      >
                        <Link
                          href={`/topic/${tid}`}
                          className={`truncate hover:text-orange-500 ${
                            tStats.isComplete
                              ? 'text-emerald-600 dark:text-emerald-400 font-medium'
                              : 'text-zinc-700 dark:text-zinc-300'
                          }`}
                        >
                          {tStats.isComplete && (
                            <CheckCircle2 className="inline h-3 w-3 mr-1" />
                          )}
                          {topic.title}
                        </Link>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="font-mono text-[11px] text-zinc-500">
                            {tStats.completed}/{tStats.total}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleDsaTopicRevision(tid)}
                            title={isRev ? 'Remove from revisit list' : 'Mark to revisit'}
                            className={`rounded px-1.5 py-0.5 text-[10px] border transition-colors ${
                              isRev
                                ? 'border-amber-500/40 bg-amber-500/15 text-amber-600 dark:text-amber-400'
                                : 'border-zinc-200 dark:border-zinc-700 text-zinc-500 hover:border-amber-500/40'
                            }`}
                          >
                            <RotateCcw className="inline h-2.5 w-2.5 mr-0.5" />
                            {isRev ? 'Revisit' : 'Revise'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Problem Log & Weekly Assessments */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Problem Log */}
        <section className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111418] p-4 space-y-4">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            DSA Problem Log
          </h2>
          <form onSubmit={handleAddProblem} className="space-y-2.5">
            <input
              type="text"
              value={probTitle}
              onChange={(e) => setProbTitle(e.target.value)}
              placeholder="Problem name (e.g. Two Sum, LRU Cache)..."
              className="w-full rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0d0f12] px-3 py-1.5 text-sm focus:outline-none focus:border-orange-500"
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              <select
                value={probTopicId}
                onChange={(e) => setProbTopicId(e.target.value)}
                className="rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0d0f12] px-2 py-1.5 text-xs"
              >
                {allDsaTopics.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title}
                  </option>
                ))}
              </select>
              <select
                value={probDiff}
                onChange={(e) => setProbDiff(e.target.value as Difficulty)}
                className="rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0d0f12] px-2 py-1.5 text-xs"
              >
                {DIFFICULTIES.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              <input
                type="number"
                min={1}
                value={probAttempts}
                onChange={(e) => setProbAttempts(Number(e.target.value) || 1)}
                title="Attempts"
                className="rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0d0f12] px-2 py-1.5 text-xs font-mono"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-4 text-xs text-zinc-600 dark:text-zinc-300">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={probSolved}
                    onChange={(e) => setProbSolved(e.target.checked)}
                  />
                  <span>Solved</span>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={probRevision}
                    onChange={(e) => setProbRevision(e.target.checked)}
                  />
                  <span>Needs revision</span>
                </label>
              </div>
              <button
                type="submit"
                className="rounded-md bg-orange-600 hover:bg-orange-500 px-3 py-1.5 text-xs font-medium text-white"
              >
                Log Problem
              </button>
            </div>
          </form>

          <div className="divide-y divide-zinc-200 dark:divide-zinc-800 max-h-72 overflow-y-auto">
            {problems.length === 0 ? (
              <p className="text-xs text-zinc-500 py-3">No problems logged yet.</p>
            ) : (
              problems.map((p) => (
                <div key={p.id} className="flex items-center justify-between gap-2 py-2 text-xs">
                  <div className="min-w-0">
                    <div className="font-medium text-zinc-900 dark:text-zinc-100 truncate">
                      {p.title}
                    </div>
                    <div className="flex items-center gap-2 mt-0.5 text-[11px] text-zinc-500">
                      <DifficultyBadge difficulty={p.difficulty} />
                      <span>{topicById.get(p.topicId)?.title ?? p.topicId}</span>
                      <span className="font-mono">{p.attempts} att</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleDsaProblemRevision(p.id)}
                      className={`rounded px-1.5 py-0.5 text-[10px] border ${
                        p.needsRevision
                          ? 'border-amber-500/40 bg-amber-500/15 text-amber-500'
                          : 'border-zinc-200 dark:border-zinc-700 text-zinc-500'
                      }`}
                    >
                      {p.needsRevision ? 'Revise' : 'OK'}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteDsaProblem(p.id)}
                      className="rounded p-1 text-zinc-400 hover:text-rose-500"
                      aria-label={`Delete ${p.title}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Weekly Assessments */}
        <section className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111418] p-4 space-y-4">
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-orange-500" />
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Weekly DSA Assessments
            </h2>
          </div>
          <form onSubmit={handleAddAssessment} className="space-y-2.5">
            <div className="grid grid-cols-3 gap-2">
              <input
                type="number"
                min={1}
                value={weekNum}
                onChange={(e) => setWeekNum(Number(e.target.value) || 1)}
                placeholder="Week #"
                className="rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0d0f12] px-2 py-1.5 text-xs font-mono"
              />
              <select
                value={phaseLabel}
                onChange={(e) => setPhaseLabel(e.target.value)}
                className="rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0d0f12] px-2 py-1.5 text-xs"
              >
                {DSA_PROGRESSION_PHASES.map((ph) => (
                  <option key={ph.id} value={ph.dayRange}>
                    {ph.dayRange}
                  </option>
                ))}
              </select>
              <input
                type="number"
                min={0}
                max={100}
                value={scorePercent}
                onChange={(e) => setScorePercent(Number(e.target.value) || 0)}
                placeholder="Score %"
                className="rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0d0f12] px-2 py-1.5 text-xs font-mono"
              />
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={assessNotes}
                onChange={(e) => setAssessNotes(e.target.value)}
                placeholder="Assessment notes (e.g. timed 2-mediums)..."
                className="flex-1 rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0d0f12] px-3 py-1.5 text-xs"
              />
              <button
                type="submit"
                className="rounded-md bg-orange-600 hover:bg-orange-500 px-3 py-1.5 text-xs font-medium text-white shrink-0"
              >
                Add
              </button>
            </div>
          </form>

          <div className="divide-y divide-zinc-200 dark:divide-zinc-800 max-h-72 overflow-y-auto">
            {assessments.length === 0 ? (
              <p className="text-xs text-zinc-500 py-3">No weekly assessments recorded yet.</p>
            ) : (
              assessments.map((a) => (
                <div key={a.id} className="flex items-center justify-between gap-2 py-2 text-xs">
                  <div className="min-w-0">
                    <div className="font-medium text-zinc-900 dark:text-zinc-100">
                      Week {a.weekNumber} &middot; {a.phaseLabel}
                    </div>
                    {a.notes && (
                      <div className="text-[11px] text-zinc-500 truncate">{a.notes}</div>
                    )}
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                      {a.scorePercent}%
                    </div>
                    <div className="text-[10px] text-zinc-400">{a.date}</div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
