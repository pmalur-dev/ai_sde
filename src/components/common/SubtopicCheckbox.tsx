'use client';

import React, { useState } from 'react';
import { Check } from 'lucide-react';

interface SubtopicCheckboxProps {
  id: string;
  label: string;
  checked: boolean;
  onToggle: () => void;
  days?: number;
  onUpdateDays?: (days: number | null) => void;
}

export function SubtopicCheckbox({
  id,
  label,
  checked,
  onToggle,
  days,
  onUpdateDays,
}: SubtopicCheckboxProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState('');

  const startEdit = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDraft(String(days ?? 1));
    setEditing(true);
  };

  const commitEdit = () => {
    setEditing(false);
    if (!onUpdateDays) return;
    const parsed = Number.parseFloat(draft);
    if (!Number.isFinite(parsed) || parsed <= 0) {
      onUpdateDays(null);
    } else {
      onUpdateDays(parsed);
    }
  };

  return (
    <div
      className={`group flex items-center justify-between gap-2 px-3 py-2 rounded-md transition-colors ${
        checked
          ? 'bg-emerald-500/5 hover:bg-emerald-500/10'
          : 'hover:bg-zinc-100 dark:hover:bg-zinc-800/60'
      }`}
    >
      <label
        htmlFor={id}
        className="flex flex-1 items-center gap-3 cursor-pointer select-none min-w-0"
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

      {typeof days === 'number' && (
        <div className="shrink-0">
          {editing ? (
            <input
              type="number"
              step="0.5"
              min="0.5"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onBlur={commitEdit}
              onKeyDown={(e) => {
                if (e.key === 'Enter') commitEdit();
                if (e.key === 'Escape') setEditing(false);
              }}
              autoFocus
              aria-label={`Edit estimated days for ${label}`}
              className="w-16 rounded border border-orange-500 bg-white dark:bg-zinc-900 px-1.5 py-0.5 text-right font-mono text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none"
            />
          ) : onUpdateDays ? (
            <button
              type="button"
              onClick={startEdit}
              title="Click to customize estimated days"
              className="rounded px-1.5 py-0.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 hover:text-orange-500 transition-colors"
            >
              {days}d
            </button>
          ) : (
            <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
              {days}d
            </span>
          )}
        </div>
      )}
    </div>
  );
}
