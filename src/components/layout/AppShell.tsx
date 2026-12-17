'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  CheckCircle2,
  Code2,
  LayoutDashboard,
  ListChecks,
  Menu,
  Moon,
  Settings,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import { CURRICULUM_MODULES } from '@/data/curriculum';
import { useTracker } from '@/hooks/useTracker';
import {
  getMainModules,
  getModuleProgress,
  getOverallProgress,
} from '@/lib/progress';
import { ProgressStats } from '@/types/curriculum';

const NAV_ITEMS = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/roadmap', label: 'Complete Roadmap', icon: ListChecks },
  { href: '/dsa', label: 'Daily DSA Track', icon: Code2 },
  { href: '/resources', label: 'Resources', icon: BookOpen },
  { href: '/settings', label: 'Settings', icon: Settings },
];

interface SidebarContentProps {
  pathname: string;
  overall: ProgressStats;
  completedSet: Set<string>;
  isHydrated: boolean;
  onCloseMobile: () => void;
}

function SidebarContent({
  pathname,
  overall,
  completedSet,
  isHydrated,
  onCloseMobile,
}: SidebarContentProps) {
  const isNavActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 px-4 py-3.5">
        <Link
          href="/"
          onClick={onCloseMobile}
          className="flex items-center gap-2.5"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded bg-orange-500/15 text-orange-500 border border-orange-500/30">
            <Terminal className="h-4 w-4" />
          </div>
          <div>
            <div className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              AI-SDE Tracker
            </div>
            <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
              2028 Roadmap
            </div>
          </div>
        </Link>
        <button
          type="button"
          onClick={onCloseMobile}
          className="rounded p-1 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 lg:hidden"
          aria-label="Close navigation menu"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        <div className="space-y-1">
          <div className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-500">
            Navigation
          </div>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isNavActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onCloseMobile}
                className={`flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20'
                    : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800/70 border border-transparent'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>

        <div className="space-y-1">
          <div className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-500">
            Modules (01–08)
          </div>
          {CURRICULUM_MODULES.map((mod) => {
            const href = `/module/${mod.id}`;
            const active = pathname === href;
            const stats = getModuleProgress(mod, completedSet);
            return (
              <Link
                key={mod.id}
                href={href}
                onClick={onCloseMobile}
                className={`flex items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-xs transition-colors ${
                  active
                    ? 'bg-zinc-200/70 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 font-medium'
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/60 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                <span className="truncate">
                  <span className="font-mono text-zinc-400 dark:text-zinc-500 mr-1.5">
                    {mod.number}
                  </span>
                  {mod.shortTitle}
                </span>
                <span className="flex items-center gap-1 font-mono text-[11px] tabular-nums shrink-0">
                  {stats.isComplete ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <span>{isHydrated ? `${stats.percentage}%` : '—'}</span>
                  )}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>

      <div className="border-t border-zinc-200 dark:border-zinc-800 p-3">
        <div className="rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-2.5">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-zinc-500 dark:text-zinc-400">Overall</span>
            <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100">
              {isHydrated ? `${overall.completed}/${overall.total}` : '—'}
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
            <div
              className="h-full rounded-full bg-orange-500 transition-[width] duration-200"
              style={{ width: `${isHydrated ? overall.percentage : 0}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { completedSet, theme, setTheme, isHydrated } = useTracker();

  const overall = getOverallProgress(getMainModules(CURRICULUM_MODULES), completedSet);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <div className="min-h-screen bg-white text-zinc-900 dark:bg-[#0d0f12] dark:text-zinc-100 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#111418] sticky top-0 h-screen">
        <SidebarContent
          pathname={pathname}
          overall={overall}
          completedSet={completedSet}
          isHydrated={isHydrated}
          onCloseMobile={closeMobile}
        />
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div
            className="fixed inset-0 bg-black/60"
            onClick={closeMobile}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] bg-white dark:bg-[#111418] border-r border-zinc-200 dark:border-zinc-800 h-full">
            <SidebarContent
              pathname={pathname}
              overall={overall}
              completedSet={completedSet}
              isHydrated={isHydrated}
              onCloseMobile={closeMobile}
            />
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-2 border-b border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-[#0d0f12]/95 backdrop-blur-sm px-4 sm:px-6 h-14">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-md p-1.5 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 lg:hidden shrink-0"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 truncate">
              AI Software Development Engineer Sheet
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:flex items-center gap-2 rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1 text-xs">
              <span className="text-zinc-500 dark:text-zinc-400">Progress:</span>
              <span className="font-mono font-semibold text-orange-600 dark:text-orange-400">
                {isHydrated ? `${overall.percentage}%` : '—'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="rounded-md border border-zinc-200 dark:border-zinc-800 p-1.5 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              aria-label="Toggle theme"
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
