export type Difficulty = 'Easy' | 'Moderate' | 'Hard' | 'Very Hard';

export type LearningLevel = 'Beginner' | 'Intermediate' | 'Advanced';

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
  estimatedDays?: number;
}

export interface Topic {
  id: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  level?: LearningLevel;
  priority: Priority;
  estimatedHours?: number;
  practiceHours?: number;
  revisionHours?: number;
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
  track?: 'main' | 'dsa';
  chapters: Chapter[];
}

export interface DsaProblemEntry {
  id: string;
  title: string;
  topicId: string;
  difficulty: Difficulty;
  attempts: number;
  solved: boolean;
  needsRevision: boolean;
  loggedAt: string;
}

export interface DsaWeeklyAssessment {
  id: string;
  weekNumber: number;
  phaseLabel: string;
  scorePercent: number;
  notes: string;
  date: string;
}

export interface DsaTrackerState {
  dailyTargetProblems: number;
  dailySolvedToday: number;
  lastDailyResetDate: string;
  problems: DsaProblemEntry[];
  assessments: DsaWeeklyAssessment[];
  revisionTopicIds: string[];
}

export interface ProgressStore {
  version: number;
  completedSubtopics: string[];
  lastUpdated: string;
  lastActiveTopicId?: string;
  durationOverrides?: Record<string, number>;
  dsa?: DsaTrackerState;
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
