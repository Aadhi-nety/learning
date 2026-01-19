export interface SessionRecord {
  id: string
  date: number
  type: 'behavioral' | 'technical' | 'mixed'
  jobRole: string
  difficulty: 'junior' | 'mid' | 'senior'
  score: number
  questionCount: number
  completionTime: number
  scores?: Array<{
    category: string
    score: number
  }>
}

export interface ProgressStats {
  totalSessions: number
  averageScore: number
  bestScore: number
  improvementRate: number
  sessionsByType: Record<string, number>
  recentSessions: SessionRecord[]
  scoreHistory: Array<{ date: string; score: number }>
}

const STORAGE_KEY = 'interview_sessions'

export function recordSession(session: Omit<SessionRecord, 'id'>): SessionRecord {
  const record: SessionRecord = {
    ...session,
    id: Date.now().toString(),
  }

  try {
    const sessions = getAllSessions()
    sessions.push(record)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions))
  } catch (e) {
    console.error('Failed to save session:', e)
  }

  return record
}

export function getAllSessions(): SessionRecord[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch (e) {
    console.error('Failed to load sessions:', e)
    return []
  }
}

export function getProgressStats(): ProgressStats {
  const sessions = getAllSessions()

  if (sessions.length === 0) {
    return {
      totalSessions: 0,
      averageScore: 0,
      bestScore: 0,
      improvementRate: 0,
      sessionsByType: {},
      recentSessions: [],
      scoreHistory: [],
    }
  }

  const sorted = [...sessions].sort((a, b) => b.date - a.date)
  const recent = sorted.slice(0, 5)
  const scores = sessions.map((s) => s.score)
  const avgScore = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
  const bestScore = Math.max(...scores)

  // Calculate improvement rate (comparing first 5 sessions with last 5)
  const firstFive = sorted.slice(-5).map((s) => s.score)
  const lastFive = sorted.slice(0, 5).map((s) => s.score)
  const firstAvg = firstFive.length > 0 ? firstFive.reduce((a, b) => a + b, 0) / firstFive.length : 0
  const lastAvg = lastFive.length > 0 ? lastFive.reduce((a, b) => a + b, 0) / lastFive.length : 0
  const improvementRate = firstAvg > 0 ? Math.round(((lastAvg - firstAvg) / firstAvg) * 100) : 0

  // Count by type
  const byType: Record<string, number> = {}
  sessions.forEach((s) => {
    byType[s.type] = (byType[s.type] || 0) + 1
  })

  // Score history for last 10 sessions
  const scoreHistory = sorted
    .slice(0, 10)
    .reverse()
    .map((s) => ({
      date: new Date(s.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      score: s.score,
    }))

  return {
    totalSessions: sessions.length,
    averageScore: avgScore,
    bestScore,
    improvementRate,
    sessionsByType: byType,
    recentSessions: recent,
    scoreHistory,
  }
}

export function clearAllSessions(): void {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch (e) {
    console.error('Failed to clear sessions:', e)
  }
}
