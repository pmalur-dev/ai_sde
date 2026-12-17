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
  createDefaultDsaState,
  createDefaultProgress,
  exportProgressJson,
  loadProgressFromStorage,
  loadThemeFromStorage,
  parseImportedProgressJson,
  saveProgressToStorage,
  saveThemeToStorage,
} from '@/lib/storage';
import {
  DsaProblemEntry,
  DsaTrackerState,
  DsaWeeklyAssessment,
  ProgressStore,
  ThemeMode,
} from '@/types/curriculum';

interface TrackerContextValue {
  store: ProgressStore;
  completedSet: Set<string>;
  theme: ThemeMode;
  isHydrated: boolean;
  toggleSubtopic: (subtopicId: string, topicId?: string) => void;
  setDurationOverride: (id: string, days: number | null) => void;
  setDsaDailyTarget: (target: number) => void;
  incrementDsaDailySolved: (delta?: number) => void;
  logDsaProblem: (entry: Omit<DsaProblemEntry, 'id' | 'loggedAt'>) => void;
  toggleDsaProblemRevision: (problemId: string) => void;
  deleteDsaProblem: (problemId: string) => void;
  addDsaAssessment: (assessment: Omit<DsaWeeklyAssessment, 'id' | 'date'>) => void;
  toggleDsaTopicRevision: (topicId: string) => void;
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

  const updateDsaState = useCallback(
    (updater: (prev: DsaTrackerState) => DsaTrackerState) => {
      const prev = getClientStore();
      const currentDsa = prev.dsa ?? createDefaultDsaState();
      const next: ProgressStore = {
        ...prev,
        version: CURRENT_PROGRESS_VERSION,
        lastUpdated: new Date().toISOString(),
        dsa: updater(currentDsa),
      };
      clientStore = next;
      saveProgressToStorage(next);
      notifyListeners();
    },
    []
  );

  const setDurationOverride = useCallback((id: string, days: number | null) => {
    const prev = getClientStore();
    const nextOverrides = { ...(prev.durationOverrides ?? {}) };
    if (days === null || !Number.isFinite(days) || days <= 0) {
      delete nextOverrides[id];
    } else {
      nextOverrides[id] = Math.round(days * 10) / 10;
    }
    const next: ProgressStore = {
      ...prev,
      version: CURRENT_PROGRESS_VERSION,
      lastUpdated: new Date().toISOString(),
      durationOverrides: nextOverrides,
    };
    clientStore = next;
    saveProgressToStorage(next);
    notifyListeners();
  }, []);

  const setDsaDailyTarget = useCallback(
    (target: number) => {
      updateDsaState((dsa) => ({
        ...dsa,
        dailyTargetProblems: Math.max(1, Math.round(target)),
      }));
    },
    [updateDsaState]
  );

  const incrementDsaDailySolved = useCallback(
    (delta = 1) => {
      const today = new Date().toISOString().slice(0, 10);
      updateDsaState((dsa) => {
        const base = dsa.lastDailyResetDate === today ? dsa.dailySolvedToday : 0;
        return {
          ...dsa,
          dailySolvedToday: Math.max(0, base + delta),
          lastDailyResetDate: today,
        };
      });
    },
    [updateDsaState]
  );

  const logDsaProblem = useCallback(
    (entry: Omit<DsaProblemEntry, 'id' | 'loggedAt'>) => {
      const today = new Date().toISOString().slice(0, 10);
      updateDsaState((dsa) => {
        const base = dsa.lastDailyResetDate === today ? dsa.dailySolvedToday : 0;
        const newEntry: DsaProblemEntry = {
          ...entry,
          id: `dsa-prob-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          loggedAt: new Date().toISOString(),
        };
        return {
          ...dsa,
          dailySolvedToday: entry.solved ? base + 1 : base,
          lastDailyResetDate: today,
          problems: [newEntry, ...dsa.problems],
        };
      });
    },
    [updateDsaState]
  );

  const toggleDsaProblemRevision = useCallback(
    (problemId: string) => {
      updateDsaState((dsa) => ({
        ...dsa,
        problems: dsa.problems.map((p) =>
          p.id === problemId ? { ...p, needsRevision: !p.needsRevision } : p
        ),
      }));
    },
    [updateDsaState]
  );

  const deleteDsaProblem = useCallback(
    (problemId: string) => {
      updateDsaState((dsa) => ({
        ...dsa,
        problems: dsa.problems.filter((p) => p.id !== problemId),
      }));
    },
    [updateDsaState]
  );

  const addDsaAssessment = useCallback(
    (assessment: Omit<DsaWeeklyAssessment, 'id' | 'date'>) => {
      updateDsaState((dsa) => ({
        ...dsa,
        assessments: [
          {
            ...assessment,
            id: `dsa-assess-${Date.now()}`,
            date: new Date().toISOString().slice(0, 10),
          },
          ...dsa.assessments,
        ],
      }));
    },
    [updateDsaState]
  );

  const toggleDsaTopicRevision = useCallback(
    (topicId: string) => {
      updateDsaState((dsa) => {
        const exists = dsa.revisionTopicIds.includes(topicId);
        return {
          ...dsa,
          revisionTopicIds: exists
            ? dsa.revisionTopicIds.filter((id) => id !== topicId)
            : [...dsa.revisionTopicIds, topicId],
        };
      });
    },
    [updateDsaState]
  );

  const value = useMemo<TrackerContextValue>(
    () => ({
      store,
      completedSet,
      theme,
      isHydrated,
      toggleSubtopic,
      setDurationOverride,
      setDsaDailyTarget,
      incrementDsaDailySolved,
      logDsaProblem,
      toggleDsaProblemRevision,
      deleteDsaProblem,
      addDsaAssessment,
      toggleDsaTopicRevision,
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
      setDurationOverride,
      setDsaDailyTarget,
      incrementDsaDailySolved,
      logDsaProblem,
      toggleDsaProblemRevision,
      deleteDsaProblem,
      addDsaAssessment,
      toggleDsaTopicRevision,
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
