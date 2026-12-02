'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { CURRICULUM_MODULES } from '@/data/curriculum';
import { getAllSubtopicIds } from '@/lib/progress';
import {
  clearProgressInStorage,
  createDefaultProgress,
  exportProgressJson,
  loadProgressFromStorage,
  loadThemeFromStorage,
  parseImportedProgressJson,
  saveProgressToStorage,
  saveThemeToStorage,
} from '@/lib/storage';
import { ProgressStore, ThemeMode } from '@/types/curriculum';

interface TrackerContextValue {
  store: ProgressStore;
  completedSet: Set<string>;
  theme: ThemeMode;
  isHydrated: boolean;
  toggleSubtopic: (subtopicId: string, topicId?: string) => void;
  setTheme: (theme: ThemeMode) => void;
  resetProgress: () => void;
  importProgress: (jsonText: string) => { ok: true } | { ok: false; error: string };
  exportProgress: () => string;
}

const TrackerContext = createContext<TrackerContextValue | null>(null);

export function TrackerProvider({ children }: { children: React.ReactNode }) {
  const [store, setStore] = useState<ProgressStore>(() => createDefaultProgress());
  const [theme, setThemeState] = useState<ThemeMode>('dark');
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const loadedStore = loadProgressFromStorage();
    const loadedTheme = loadThemeFromStorage();
    setStore(loadedStore);
    setThemeState(loadedTheme);
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [theme, isHydrated]);

  const completedSet = useMemo(
    () => new Set(store.completedSubtopics),
    [store.completedSubtopics]
  );

  const toggleSubtopic = useCallback((subtopicId: string, topicId?: string) => {
    setStore((prev) => {
      const exists = prev.completedSubtopics.includes(subtopicId);
      const nextIds = exists
        ? prev.completedSubtopics.filter((id) => id !== subtopicId)
        : [...prev.completedSubtopics, subtopicId];

      const next: ProgressStore = {
        ...prev,
        completedSubtopics: nextIds,
        lastUpdated: new Date().toISOString(),
        lastActiveTopicId: topicId ?? prev.lastActiveTopicId,
      };
      saveProgressToStorage(next);
      return next;
    });
  }, []);

  const setTheme = useCallback((nextTheme: ThemeMode) => {
    setThemeState(nextTheme);
    saveThemeToStorage(nextTheme);
  }, []);

  const resetProgress = useCallback(() => {
    const fresh = clearProgressInStorage();
    setStore(fresh);
  }, []);

  const importProgress = useCallback(
    (jsonText: string): { ok: true } | { ok: false; error: string } => {
      const validIds = getAllSubtopicIds(CURRICULUM_MODULES);
      const result = parseImportedProgressJson(jsonText, validIds);
      if (!result.ok) {
        return { ok: false, error: result.error };
      }
      setStore(result.data);
      saveProgressToStorage(result.data);
      return { ok: true };
    },
    []
  );

  const exportProgress = useCallback(() => {
    return exportProgressJson(store);
  }, [store]);

  const value = useMemo<TrackerContextValue>(
    () => ({
      store,
      completedSet,
      theme,
      isHydrated,
      toggleSubtopic,
      setTheme,
      resetProgress,
      importProgress,
      exportProgress,
    }),
    [
      store,
      completedSet,
      theme,
      isHydrated,
      toggleSubtopic,
      setTheme,
      resetProgress,
      importProgress,
      exportProgress,
    ]
  );

  return (
    <TrackerContext.Provider value={value}>{children}</TrackerContext.Provider>
  );
}

export function useTracker(): TrackerContextValue {
  const ctx = useContext(TrackerContext);
  if (!ctx) {
    throw new Error('useTracker must be used within a TrackerProvider');
  }
  return ctx;
}
