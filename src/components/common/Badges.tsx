import React from 'react';
import { Difficulty, Priority } from '@/types/curriculum';
import { CheckCircle2 } from 'lucide-react';

const DIFFICULTY_STYLES: Record<Difficulty, string> = {
  Easy: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25',
  Moderate: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/25',
  Hard: 'bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/25',
  'Very Hard': 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/25',
};

const PRIORITY_STYLES: Record<Priority, string> = {
  Core: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/25',
  'AI Specialization': 'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/25',
  'Advanced / Optional': 'bg-zinc-500/10 text-zinc-600 dark:text-zinc-400 border-zinc-500/25',
};

export function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  return (
    <span
      className={`inline-flex items-center rounded px-2 py-0.5 text-[11px] font-medium border ${DIFFICULTY_STYLES[difficulty]}`}
    >
      {difficulty}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: Priority }) {
  return (
    <span
      className={`inline-flex items-center rounded px-2 py-0.5 text-[11px] font-medium border ${PRIORITY_STYLES[priority]}`}
    >
      {priority}
    </span>
  );
}

export function CompletedBadge({
  isComplete,
  label = 'Completed',
}: {
  isComplete: boolean;
  label?: string;
}) {
  if (!isComplete) return null;
  return (
    <span className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
      <CheckCircle2 className="h-3 w-3" />
      {label}
    </span>
  );
}
