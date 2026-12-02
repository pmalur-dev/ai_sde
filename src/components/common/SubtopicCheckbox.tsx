'use client';

import React from 'react';
import { Check } from 'lucide-react';

interface SubtopicCheckboxProps {
  id: string;
  label: string;
  checked: boolean;
  onToggle: () => void;
}

export function SubtopicCheckbox({
  id,
  label,
  checked,
  onToggle,
}: SubtopicCheckboxProps) {
  return (
    <label
      htmlFor={id}
      className={`group flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer select-none transition-colors ${
        checked
          ? 'bg-emerald-500/5 hover:bg-emerald-500/10'
          : 'hover:bg-zinc-100 dark:hover:bg-zinc-800/60'
      }`}
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={onToggle}
        className="sr-only peer"
      />
      <span
        aria-hidden="true"
        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-orange-500 peer-focus-visible:ring-offset-1 dark:peer-focus-visible:ring-offset-[#0d0f12] ${
          checked
            ? 'bg-emerald-500 border-emerald-500 text-white'
            : 'border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-900 group-hover:border-orange-500'
        }`}
      >
        {checked && <Check className="w-3 h-3 stroke-[3]" />}
      </span>
      <span
        className={`text-sm leading-snug ${
          checked
            ? 'text-zinc-400 dark:text-zinc-500 line-through'
            : 'text-zinc-800 dark:text-zinc-200'
        }`}
      >
        {label}
      </span>
    </label>
  );
}
