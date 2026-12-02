export type Difficulty = 'Easy' | 'Moderate' | 'Hard' | 'Very Hard';

export type Priority = 'Core' | 'AI Specialization' | 'Advanced / Optional';

export type ResourceType = 'Docs' | 'Guide' | 'Course' | 'Video' | 'Practice';

export interface ResourceLink {
  title: string;
  url: string;
  type: ResourceType;
}

export interface Subtopic {
  id: string;
  title: string;
}

export interface Topic {
  id: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  priority: Priority;
  prerequisites: string[];
  learningObjectives: string[];
  subtopics: Subtopic[];
  resources: ResourceLink[];
}

export interface Chapter {
  id: string;
  title: string;
  description?: string;
  topics: Topic[];
}

export interface Module {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  chapters: Chapter[];
}

export interface ProgressStore {
  version: number;
  completedSubtopics: string[];
  lastUpdated: string;
  lastActiveTopicId?: string;
}

export type ThemeMode = 'dark' | 'light';

export type StatusFilter = 'all' | 'completed' | 'pending';

export interface RoadmapFilterState {
  search: string;
  status: StatusFilter;
  difficulty: 'all' | Difficulty;
  priority: 'all' | Priority;
}

export interface ProgressStats {
  completed: number;
  total: number;
  percentage: number;
  isComplete: boolean;
}
