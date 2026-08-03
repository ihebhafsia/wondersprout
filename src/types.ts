export type TopicId =
  | 'colors' | 'shapes' | 'numbers' | 'alphabet' | 'animals' | 'food' | 'sounds'
  | 'reading' | 'addition' | 'subtraction' | 'time' | 'multiplication' | 'logic'
  | 'science' | 'grammar' | 'division' | 'geography' | 'fractions' | 'geometry' | 'history'

export type AgeGroup = '3-4' | '4-5' | '5-6' | '6-7' | '7-8' | '8-9' | '9-10'

export type VisualKind = 'color' | 'shape' | 'emoji' | 'number' | 'text'

export interface AnswerOption {
  id: string
  label: string
  visual: string
  kind: VisualKind
  color?: string
}

export interface ActivityQuestion {
  prompt: string
  spokenPrompt: string
  scene?: string
  hint: string
  success: string
  options: AnswerOption[]
  answerId: string
}

export interface LearningTopic {
  id: TopicId
  title: string
  shortTitle: string
  description: string
  emoji: string
  color: string
  pale: string
  questions: ActivityQuestion[]
}

export interface LearnerProgress {
  stars: number
  completedTopics: TopicId[]
  badges: string[]
  sessions: number
  mastery: Partial<Record<TopicId, TopicMastery>>
}

export interface QuestionResult {
  questionIndex: number
  attempts: number
  hintUsed: boolean
}

export interface LessonSummary {
  results: QuestionResult[]
}

export interface TopicMastery {
  score: number
  lessonsCompleted: number
  questionsAnswered: number
  firstTryCorrect: number
  hintsUsed: number
  lastPracticedAt: string
}

export interface AppSettings {
  ageGroup: AgeGroup
  muted: boolean
  reducedMotion: boolean
  highContrast: boolean
  dyslexicFont: boolean
  dailyMinutes: number
}
