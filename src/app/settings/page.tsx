'use client';

import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Moon,
  RotateCcw,
  Sun,
  Upload,
} from 'lucide-react';
import { CURRICULUM_MODULES } from '@/data/curriculum';
import { useTracker } from '@/hooks/useTracker';
import { getOverallProgress } from '@/lib/progress';

export default function SettingsPage() {
  const {
    theme,
    setTheme,
    completedSet,
    isHydrated,
    exportProgress,
    importProgress,
    resetProgress,
  } = useTracker();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const overall = getOverallProgress(CURRICULUM_MODULES, completedSet);

  const handleExport = () => {
    const json = exportProgress();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStamp = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `ai-sde-tracker-progress-${dateStamp}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setFeedback({
      type: 'success',
      message: `Exported ${overall.completed} completed subtopics to JSON.`,
    });
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const result = importProgress(text);
      if (result.ok) {
        setFeedback({
          type: 'success',
          message: 'Progress imported and saved to localStorage successfully.',
        });
      } else {
        setFeedback({ type: 'error', message: result.error });
      }
    } catch {
      setFeedback({
        type: 'error',
        message: 'Failed to read the selected file.',
      });
    } finally {
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleConfirmReset = () => {
    resetProgress();
    setConfirmResetOpen(false);
    setFeedback({
      type: 'success',
      message: 'All saved learning progress has been reset.',
    });
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          Settings
        </h1>
        <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          Manage appearance, backup/restore your localStorage progress, or reset completion data.
        </p>
      </div>

      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className={`flex items-center gap-2 rounded-md border px-3.5 py-2.5 text-xs font-medium ${
            feedback.type === 'success'
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
              : 'border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400'
          }`}
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <AlertTriangle className="h-4 w-4 shrink-0" />
          )}
          <span>{feedback.message}</span>
        </div>
      )}

      {/* Appearance */}
      <section className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111418] p-4 space-y-3">
        <div>
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Appearance
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Choose between dark mode (default) and light mode.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTheme('dark')}
            className={`inline-flex items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-medium transition-colors ${
              theme === 'dark'
                ? 'border-orange-500 bg-orange-500/10 text-orange-500'
                : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
            }`}
          >
            <Moon className="h-3.5 w-3.5" />
            <span>Dark Theme</span>
          </button>
          <button
            type="button"
            onClick={() => setTheme('light')}
            className={`inline-flex items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-medium transition-colors ${
              theme === 'light'
                ? 'border-orange-500 bg-orange-500/10 text-orange-600'
                : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
            }`}
          >
            <Sun className="h-3.5 w-3.5" />
            <span>Light Theme</span>
          </button>
        </div>
      </section>

      {/* Backup & Restore */}
      <section className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111418] p-4 space-y-3">
        <div>
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Export &amp; Import Progress
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Your progress is stored locally in this browser. Export a JSON backup to transfer or restore it anytime.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-2 rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0d0f12] px-3.5 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:border-orange-500/50 transition-colors"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export Progress JSON</span>
          </button>

          <label className="inline-flex items-center gap-2 rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0d0f12] px-3.5 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:border-orange-500/50 cursor-pointer transition-colors">
            <Upload className="h-3.5 w-3.5" />
            <span>Import Progress JSON</span>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleImportFile}
              className="sr-only"
            />
          </label>
        </div>
      </section>

      {/* Reset Progress */}
      <section className="rounded-lg border border-rose-500/25 bg-rose-500/5 p-4 space-y-3">
        <div>
          <h2 className="text-sm font-semibold text-rose-600 dark:text-rose-400">
            Reset Learning Progress
          </h2>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
            Clears all checked subtopics ({isHydrated ? overall.completed : '—'} currently completed) from localStorage. The curriculum itself is not affected.
          </p>
        </div>

        {!confirmResetOpen ? (
          <button
            type="button"
            onClick={() => setConfirmResetOpen(true)}
            className="inline-flex items-center gap-2 rounded-md border border-rose-500/40 bg-rose-500/10 px-3.5 py-2 text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-500/20 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Progress</span>
          </button>
        ) : (
          <div className="rounded-md border border-rose-500/40 bg-white dark:bg-[#0d0f12] p-3.5 space-y-3">
            <div className="flex items-start gap-2 text-xs text-zinc-700 dark:text-zinc-300">
              <AlertTriangle className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
              <span>
                Are you sure you want to clear all {overall.completed} completed subtopics? This action cannot be undone unless you exported a JSON backup.
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleConfirmReset}
                className="rounded-md bg-rose-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-rose-700"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="rounded-md border border-zinc-200 dark:border-zinc-700 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
