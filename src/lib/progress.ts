import {
  Chapter,
  Module,
  ProgressStats,
  RoadmapFilterState,
  Subtopic,
  Topic,
} from '@/types/curriculum';

export function buildStats(completed: number, total: number): ProgressStats {
  const safeTotal = Math.max(0, total);
  const safeCompleted = Math.min(safeTotal, Math.max(0, completed));
  const percentage =
    safeTotal === 0 ? 0 : Math.round((safeCompleted / safeTotal) * 100);
  return {
    completed: safeCompleted,
    total: safeTotal,
    percentage,
    isComplete: safeTotal > 0 && safeCompleted === safeTotal,
  };
}

export function getTopicProgress(
  topic: Topic,
  completedSet: Set<string>
): ProgressStats {
  const total = topic.subtopics.length;
  let completed = 0;
  for (const subtopic of topic.subtopics) {
    if (completedSet.has(subtopic.id)) {
      completed += 1;
    }
  }
  return buildStats(completed, total);
}

export function getChapterProgress(
  chapter: Chapter,
  completedSet: Set<string>
): ProgressStats {
  let completed = 0;
  let total = 0;
  for (const topic of chapter.topics) {
    const stats = getTopicProgress(topic, completedSet);
    completed += stats.completed;
    total += stats.total;
  }
  return buildStats(completed, total);
}

export function getModuleProgress(
  moduleItem: Module,
  completedSet: Set<string>
): ProgressStats {
  let completed = 0;
  let total = 0;
  for (const chapter of moduleItem.chapters) {
    const stats = getChapterProgress(chapter, completedSet);
    completed += stats.completed;
    total += stats.total;
  }
  return buildStats(completed, total);
}

export function getOverallProgress(
  modules: Module[],
  completedSet: Set<string>
): ProgressStats {
  let completed = 0;
  let total = 0;
  for (const mod of modules) {
    const stats = getModuleProgress(mod, completedSet);
    completed += stats.completed;
    total += stats.total;
  }
  return buildStats(completed, total);
}

export interface TopicCompletionStats {
  completed: number;
  pending: number;
  total: number;
  percentage: number;
}

export function getModuleTopicStats(
  moduleItem: Module,
  completedSet: Set<string>
): TopicCompletionStats {
  let completed = 0;
  let total = 0;
  for (const chapter of moduleItem.chapters) {
    for (const topic of chapter.topics) {
      total += 1;
      if (getTopicProgress(topic, completedSet).isComplete) {
        completed += 1;
      }
    }
  }
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
  return {
    completed,
    pending: total - completed,
    total,
    percentage,
  };
}

export function getOverallTopicStats(
  modules: Module[],
  completedSet: Set<string>
): TopicCompletionStats {
  let completed = 0;
  let total = 0;
  for (const mod of modules) {
    const stats = getModuleTopicStats(mod, completedSet);
    completed += stats.completed;
    total += stats.total;
  }
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
  return {
    completed,
    pending: total - completed,
    total,
    percentage,
  };
}

export function topicMatchesFilters(
  topic: Topic,
  completedSet: Set<string>,
  filters: RoadmapFilterState
): boolean {
  if (filters.difficulty !== 'all' && topic.difficulty !== filters.difficulty) {
    return false;
  }

  if (filters.priority !== 'all' && topic.priority !== filters.priority) {
    return false;
  }

  const stats = getTopicProgress(topic, completedSet);
  if (filters.status === 'completed' && !stats.isComplete) {
    return false;
  }
  if (filters.status === 'pending' && stats.isComplete) {
    return false;
  }

  const query = filters.search.trim().toLowerCase();
  if (query.length > 0) {
    const inTitle = topic.title.toLowerCase().includes(query);
    const inDesc = topic.description.toLowerCase().includes(query);
    const inSubtopics = topic.subtopics.some((s) =>
      s.title.toLowerCase().includes(query)
    );
    if (!inTitle && !inDesc && !inSubtopics) {
      return false;
    }
  }

  return true;
}

export interface TopicContext {
  module: Module;
  chapter: Chapter;
  topic: Topic;
}

export function findTopicById(
  modules: Module[],
  topicId: string
): TopicContext | null {
  for (const mod of modules) {
    for (const chapter of mod.chapters) {
      for (const topic of chapter.topics) {
        if (topic.id === topicId) {
          return { module: mod, chapter, topic };
        }
      }
    }
  }
  return null;
}

export function findContinueLearningTopic(
  modules: Module[],
  completedSet: Set<string>,
  lastActiveTopicId?: string
): TopicContext | null {
  if (lastActiveTopicId) {
    const lastCtx = findTopicById(modules, lastActiveTopicId);
    if (lastCtx) {
      const stats = getTopicProgress(lastCtx.topic, completedSet);
      if (!stats.isComplete) {
        return lastCtx;
      }
    }
  }

  for (const mod of modules) {
    for (const chapter of mod.chapters) {
      for (const topic of chapter.topics) {
        const stats = getTopicProgress(topic, completedSet);
        if (!stats.isComplete) {
          return { module: mod, chapter, topic };
        }
      }
    }
  }

  // Fallback to first topic if everything is complete
  const firstMod = modules[0];
  const firstChap = firstMod?.chapters[0];
  const firstTopic = firstChap?.topics[0];
  if (firstMod && firstChap && firstTopic) {
    return { module: firstMod, chapter: firstChap, topic: firstTopic };
  }
  return null;
}

export function getAllSubtopicIds(modules: Module[]): Set<string> {
  const ids = new Set<string>();
  for (const mod of modules) {
    for (const chapter of mod.chapters) {
      for (const topic of chapter.topics) {
        for (const subtopic of topic.subtopics) {
          ids.add(subtopic.id);
        }
      }
    }
  }
  return ids;
}

export function getMainModules(modules: Module[]): Module[] {
  return modules.filter((m) => m.track !== 'dsa');
}

export function getDsaModule(modules: Module[]): Module | undefined {
  return modules.find((m) => m.track === 'dsa');
}

export interface DurationStats {
  totalDays: number;
  completedDays: number;
  remainingDays: number;
  percentage: number;
}

function roundDays(value: number): number {
  return Math.round(value * 10) / 10;
}

export function getSubtopicDays(
  subtopic: Subtopic,
  overrides?: Record<string, number>
): number {
  const custom = overrides?.[subtopic.id];
  if (typeof custom === 'number' && Number.isFinite(custom) && custom > 0) {
    return custom;
  }
  return subtopic.estimatedDays ?? 1;
}

export function getTopicDurationStats(
  topic: Topic,
  completedSet: Set<string>,
  overrides?: Record<string, number>
): DurationStats {
  let subtopicTotal = 0;
  let subtopicCompleted = 0;
  for (const sub of topic.subtopics) {
    const d = getSubtopicDays(sub, overrides);
    subtopicTotal += d;
    if (completedSet.has(sub.id)) {
      subtopicCompleted += d;
    }
  }

  const topicOverride = overrides?.[topic.id];
  const hasTopicOverride =
    typeof topicOverride === 'number' && Number.isFinite(topicOverride) && topicOverride > 0;

  const totalDays = roundDays(hasTopicOverride ? topicOverride : subtopicTotal);
  const completedDays = roundDays(
    hasTopicOverride
      ? subtopicTotal === 0
        ? 0
        : (subtopicCompleted / subtopicTotal) * totalDays
      : subtopicCompleted
  );
  const remainingDays = roundDays(Math.max(0, totalDays - completedDays));
  const percentage =
    totalDays === 0 ? 0 : Math.round((completedDays / totalDays) * 100);

  return { totalDays, completedDays, remainingDays, percentage };
}

export function getChapterDurationStats(
  chapter: Chapter,
  completedSet: Set<string>,
  overrides?: Record<string, number>
): DurationStats {
  let totalDays = 0;
  let completedDays = 0;
  for (const topic of chapter.topics) {
    const s = getTopicDurationStats(topic, completedSet, overrides);
    totalDays += s.totalDays;
    completedDays += s.completedDays;
  }
  totalDays = roundDays(totalDays);
  completedDays = roundDays(completedDays);
  const remainingDays = roundDays(Math.max(0, totalDays - completedDays));
  const percentage =
    totalDays === 0 ? 0 : Math.round((completedDays / totalDays) * 100);
  return { totalDays, completedDays, remainingDays, percentage };
}

export function getModuleDurationStats(
  moduleItem: Module,
  completedSet: Set<string>,
  overrides?: Record<string, number>
): DurationStats {
  let totalDays = 0;
  let completedDays = 0;
  for (const chapter of moduleItem.chapters) {
    const s = getChapterDurationStats(chapter, completedSet, overrides);
    totalDays += s.totalDays;
    completedDays += s.completedDays;
  }
  totalDays = roundDays(totalDays);
  completedDays = roundDays(completedDays);
  const remainingDays = roundDays(Math.max(0, totalDays - completedDays));
  const percentage =
    totalDays === 0 ? 0 : Math.round((completedDays / totalDays) * 100);
  return { totalDays, completedDays, remainingDays, percentage };
}

export function getMainCurriculumDurationStats(
  modules: Module[],
  completedSet: Set<string>,
  overrides?: Record<string, number>
): DurationStats {
  let totalDays = 0;
  let completedDays = 0;
  for (const mod of getMainModules(modules)) {
    const s = getModuleDurationStats(mod, completedSet, overrides);
    totalDays += s.totalDays;
    completedDays += s.completedDays;
  }
  totalDays = roundDays(totalDays);
  completedDays = roundDays(completedDays);
  const remainingDays = roundDays(Math.max(0, totalDays - completedDays));
  const percentage =
    totalDays === 0 ? 0 : Math.round((completedDays / totalDays) * 100);
  return { totalDays, completedDays, remainingDays, percentage };
}

export function getEstimatedCompletionDate(remainingDays: number): string {
  const days = Math.max(0, Math.ceil(remainingDays));
  const target = new Date(Date.now() + days * 24 * 60 * 60 * 1000);
  return target.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export interface DsaPhase {
  id: string;
  dayRange: string;
  title: string;
  topicIds: string[];
}

export const DSA_PROGRESSION_PHASES: DsaPhase[] = [
  { id: 'phase-1', dayRange: 'Days 1–30', title: 'Complexity, Arrays & Strings', topicIds: ['m2-complexity', 'm2-arrays', 'm2-strings'] },
  { id: 'phase-2', dayRange: 'Days 31–60', title: 'Hashing, Sorting & Binary Search', topicIds: ['m2-hashing', 'm2-sorting', 'm2-binary-search'] },
  { id: 'phase-3', dayRange: 'Days 61–90', title: 'Two Pointers, Sliding Window, Prefix Sums & Linked Lists', topicIds: ['m2-two-pointers', 'm2-sliding-window', 'm2-prefix-sums', 'm2-linked-lists'] },
  { id: 'phase-4', dayRange: 'Days 91–120', title: 'Stacks, Queues, Recursion & Backtracking', topicIds: ['m2-stacks', 'm2-queues', 'm2-recursion', 'm2-backtracking'] },
  { id: 'phase-5', dayRange: 'Days 121–160', title: 'Trees, BST & Heaps', topicIds: ['m2-trees', 'm2-bst', 'm2-heaps'] },
  { id: 'phase-6', dayRange: 'Days 161–200', title: 'Graphs & Greedy Algorithms', topicIds: ['m2-graphs', 'm2-greedy'] },
  { id: 'phase-7', dayRange: 'Days 201–240', title: 'Dynamic Programming', topicIds: ['m2-dp'] },
  { id: 'phase-8', dayRange: 'Days 241–270', title: 'Tries & Advanced Patterns', topicIds: ['m2-tries', 'm2-advanced-patterns'] },
  { id: 'phase-9', dayRange: 'Days 271–310', title: 'Mixed Interview Practice & Revision', topicIds: [] },
];
