import { Module, Topic, Chapter, Subtopic } from '@/types/curriculum';
import { module01 } from './module01';
import { module02 } from './module02';
import { module03 } from './module03';
import { module04 } from './module04';
import { module05 } from './module05';
import { module06 } from './module06';
import { module07 } from './module07';
import { module08 } from './module08';

export const CURRICULUM_MODULES: Module[] = [
  module01,
  module02,
  module03,
  module04,
  module05,
  module06,
  module07,
  module08,
];

export interface TopicLocation {
  module: Module;
  chapter: Chapter;
  topic: Topic;
}

export function getModuleById(moduleId: string): Module | undefined {
  return CURRICULUM_MODULES.find((m) => m.id === moduleId);
}

export function getTopicById(topicId: string): TopicLocation | undefined {
  for (const mod of CURRICULUM_MODULES) {
    for (const chapter of mod.chapters) {
      for (const topic of chapter.topics) {
        if (topic.id === topicId) {
          return { module: mod, chapter, topic };
        }
      }
    }
  }
  return undefined;
}

export function getAllSubtopics(): Subtopic[] {
  const list: Subtopic[] = [];
  for (const mod of CURRICULUM_MODULES) {
    for (const chapter of mod.chapters) {
      for (const topic of chapter.topics) {
        list.push(...topic.subtopics);
      }
    }
  }
  return list;
}

export function getAllTopicLocations(): TopicLocation[] {
  const list: TopicLocation[] = [];
  for (const mod of CURRICULUM_MODULES) {
    for (const chapter of mod.chapters) {
      for (const topic of chapter.topics) {
        list.push({ module: mod, chapter, topic });
      }
    }
  }
  return list;
}
