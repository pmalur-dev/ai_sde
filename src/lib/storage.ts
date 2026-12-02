import { ProgressStore, ThemeMode } from '@/types/curriculum';

export const PROGRESS_STORAGE_KEY = 'ai_sde_tracker_progress_v1';
export const THEME_STORAGE_KEY = 'ai_sde_tracker_theme';
export const CURRENT_PROGRESS_VERSION = 1;

export function createDefaultProgress(): ProgressStore {
  return {
    version: CURRENT_PROGRESS_VERSION,
    completedSubtopics: [],
    lastUpdated: '',
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function sanitizeProgressStore(raw: unknown): ProgressStore | null {
  if (!isRecord(raw)) {
    return null;
  }

  const version =
    typeof raw.version === 'number' && Number.isFinite(raw.version)
      ? raw.version
      : CURRENT_PROGRESS_VERSION;
  if (!Array.isArray(raw.completedSubtopics)) {
    return null;
  }

  const uniqueIds = Array.from(
    new Set(
      raw.completedSubtopics.filter(
        (item): item is string => typeof item === 'string' && item.trim().length > 0
      )
    )
  );

  const lastUpdated =
    typeof raw.lastUpdated === 'string' && !Number.isNaN(Date.parse(raw.lastUpdated))
      ? raw.lastUpdated
      : new Date().toISOString();

  const lastActiveTopicId =
    typeof raw.lastActiveTopicId === 'string' && raw.lastActiveTopicId.trim().length > 0
      ? raw.lastActiveTopicId
      : undefined;

  return {
    version,
    completedSubtopics: uniqueIds,
    lastUpdated,
    lastActiveTopicId,
  };
}

export function loadProgressFromStorage(): ProgressStore {
  if (typeof window === 'undefined') {
    return createDefaultProgress();
  }

  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) {
      return createDefaultProgress();
    }

    const parsed: unknown = JSON.parse(raw);
    const sanitized = sanitizeProgressStore(parsed);
    if (!sanitized) {
      return createDefaultProgress();
    }

    return sanitized;
  } catch {
    return createDefaultProgress();
  }
}

export function saveProgressToStorage(store: ProgressStore): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    const payload: ProgressStore = {
      ...store,
      version: CURRENT_PROGRESS_VERSION,
      lastUpdated: new Date().toISOString(),
    };
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export function clearProgressInStorage(): ProgressStore {
  const fresh = createDefaultProgress();
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(PROGRESS_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }
  return fresh;
}

export function exportProgressJson(store: ProgressStore): string {
  return JSON.stringify(
    {
      app: 'AI-SDE Learning Tracker',
      exportedAt: new Date().toISOString(),
      ...store,
    },
    null,
    2
  );
}

export function parseImportedProgressJson(
  jsonText: string,
  validSubtopicIds?: Set<string>
): { ok: true; data: ProgressStore } | { ok: false; error: string } {
  try {
    const parsed: unknown = JSON.parse(jsonText);
    const sanitized = sanitizeProgressStore(parsed);
    if (!sanitized) {
      return {
        ok: false,
        error: 'Invalid progress file format. Expected JSON with a completedSubtopics array.',
      };
    }

    const filteredIds = validSubtopicIds
      ? sanitized.completedSubtopics.filter((id) => validSubtopicIds.has(id))
      : sanitized.completedSubtopics;

    return {
      ok: true,
      data: {
        ...sanitized,
        version: CURRENT_PROGRESS_VERSION,
        completedSubtopics: filteredIds,
        lastUpdated: new Date().toISOString(),
      },
    };
  } catch {
    return {
      ok: false,
      error: 'Could not parse JSON file. Please select a valid exported progress JSON file.',
    };
  }
}

export function loadThemeFromStorage(): ThemeMode {
  if (typeof window === 'undefined') {
    return 'dark';
  }

  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export function saveThemeToStorage(theme: ThemeMode): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage errors
  }
}
