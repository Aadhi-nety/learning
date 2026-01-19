// Interview configuration types
export type InterviewType = 'behavioral' | 'technical' | 'mixed'
export type DifficultyLevel = 'junior' | 'mid' | 'senior'

export interface InterviewConfig {
  type: InterviewType
  difficulty: DifficultyLevel
  jobRole: string
  company?: string
  focusAreas?: string[]
  durationMinutes: number
}

export interface InterviewQuestion {
  id: string
  question: string
  type: 'behavioral' | 'technical'
  expectedDuration: number // seconds
}

export interface CandidateAnswer {
  questionId: string
  answer: string
  durationSeconds: number
}

export interface FeedbackScore {
  category: string
  score: number // 0-100
  comments: string
}

export interface InterviewFeedback {
  questionId: string
  overallScore: number // 0-100
  scores: FeedbackScore[]
  strengths: string[]
  improvements: string[]
  keyTakeaways: string[]
}

export interface SessionProgress {
  sessionId: string
  userId?: string
  config: InterviewConfig
  questionsAsked: InterviewQuestion[]
  answersProvided: CandidateAnswer[]
  feedbackReceived: InterviewFeedback[]
  overallScore: number
  createdAt: Date
  updatedAt: Date
}
