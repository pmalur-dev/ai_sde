'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from 'react';
import { CURRICULUM_MODULES } from '@/data/curriculum';
import { getAllSubtopicIds } from '@/lib/progress';
import {
  CURRENT_PROGRESS_VERSION,
  PROGRESS_STORAGE_KEY,
  THEME_STORAGE_KEY,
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

const SERVER_DEFAULT_STORE: ProgressStore = createDefaultProgress();
const SERVER_DEFAULT_THEME: ThemeMode = 'dark';
const EMPTY_COMPLETED_SET = new Set<string>();

let clientStore: ProgressStore | null = null;
let clientTheme: ThemeMode | null = null;
const listeners = new Set<() => void>();

function notifyListeners(): void {
  for (const listener of listeners) {
    listener();
  }
}

function handleStorageChange(event: StorageEvent): void {
  let changed = false;
  if (event.key === PROGRESS_STORAGE_KEY || event.key === null) {
    clientStore = loadProgressFromStorage();
    changed = true;
  }
  if (event.key === THEME_STORAGE_KEY || event.key === null) {
    clientTheme = loadThemeFromStorage();
    changed = true;
  }
  if (changed) {
    notifyListeners();
  }
}

function subscribe(listener: () => void): () => void {
  if (typeof window !== 'undefined' && listeners.size === 0) {
    window.addEventListener('storage', handleStorageChange);
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (typeof window !== 'undefined' && listeners.size === 0) {
      window.removeEventListener('storage', handleStorageChange);
      clientStore = null;
      clientTheme = null;
    }
  };
}

function getClientStore(): ProgressStore {
  if (clientStore === null) {
    clientStore = loadProgressFromStorage();
  }
  return clientStore;
}

function getServerStore(): ProgressStore {
  return SERVER_DEFAULT_STORE;
}

function getClientTheme(): ThemeMode {
  if (clientTheme === null) {
    clientTheme = loadThemeFromStorage();
  }
  return clientTheme;
}

function getServerTheme(): ThemeMode {
  return SERVER_DEFAULT_THEME;
}

const emptySubscribe = () => () => {};
const getHydratedClient = () => true;
const getHydratedServer = () => false;

export function TrackerProvider({ children }: { children: React.ReactNode }) {
  const store = useSyncExternalStore(subscribe, getClientStore, getServerStore);
  const theme = useSyncExternalStore(subscribe, getClientTheme, getServerTheme);
  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    getHydratedClient,
    getHydratedServer
  );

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
    const prev = getClientStore();
    const exists = prev.completedSubtopics.includes(subtopicId);
    const nextIds = exists
      ? prev.completedSubtopics.filter((id) => id !== subtopicId)
      : [...prev.completedSubtopics, subtopicId];

    const next: ProgressStore = {
      ...prev,
      version: CURRENT_PROGRESS_VERSION,
      completedSubtopics: nextIds,
      lastUpdated: new Date().toISOString(),
      lastActiveTopicId: topicId ?? prev.lastActiveTopicId,
    };
    clientStore = next;
    saveProgressToStorage(next);
    notifyListeners();
  }, []);

  const setTheme = useCallback((nextTheme: ThemeMode) => {
    clientTheme = nextTheme;
    saveThemeToStorage(nextTheme);
    notifyListeners();
  }, []);

  const resetProgress = useCallback(() => {
    const fresh = clearProgressInStorage();
    clientStore = fresh;
    notifyListeners();
  }, []);

  const importProgress = useCallback(
    (jsonText: string): { ok: true } | { ok: false; error: string } => {
      const validIds = getAllSubtopicIds(CURRICULUM_MODULES);
      const result = parseImportedProgressJson(jsonText, validIds);
      if (!result.ok) {
        return { ok: false, error: result.error };
      }
      clientStore = result.data;
      saveProgressToStorage(result.data);
      notifyListeners();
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
  const localHydrated = useSyncExternalStore(
    emptySubscribe,
    getHydratedClient,
    getHydratedServer
  );

  return useMemo<TrackerContextValue>(() => {
    if (localHydrated) {
      return ctx;
    }
    return {
      ...ctx,
      store: SERVER_DEFAULT_STORE,
      completedSet: EMPTY_COMPLETED_SET,
      theme: SERVER_DEFAULT_THEME,
      isHydrated: false,
    };
  }, [ctx, localHydrated]);
}
