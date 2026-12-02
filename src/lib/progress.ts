import {
  Chapter,
  Module,
  ProgressStats,
  RoadmapFilterState,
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
