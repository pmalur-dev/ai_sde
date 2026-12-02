import React from 'react';

interface ProgressBarProps {
  completed: number;
  total: number;
  percentage: number;
  showCounts?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}

export function ProgressBar({
  completed,
  total,
  percentage,
  showCounts = true,
  size = 'md',
  className = '',
}: ProgressBarProps) {
  const heightClass = size === 'sm' ? 'h-1.5' : 'h-2';
  const fillColor =
    percentage === 100
      ? 'bg-emerald-500'
      : percentage > 0
      ? 'bg-orange-500'
      : 'bg-zinc-400 dark:bg-zinc-600';

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div
        className={`flex-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800 ${heightClass}`}
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`h-full rounded-full transition-[width] duration-200 ${fillColor}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showCounts && (
        <div className="flex items-center gap-2 text-xs font-mono tabular-nums text-zinc-600 dark:text-zinc-400 shrink-0">
          <span>
            {completed}/{total}
          </span>
          <span className="text-zinc-900 dark:text-zinc-200 font-semibold w-9 text-right">
            {percentage}%
          </span>
        </div>
      )}
    </div>
  );
}
