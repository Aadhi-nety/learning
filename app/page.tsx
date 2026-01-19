'use client'

import { useState } from 'react'
import { Dashboard } from '@/components/dashboard'
import { InterviewSetup } from '@/components/interview-setup'
import { InterviewSession } from '@/components/interview-session'
import { InterviewResults } from '@/components/interview-results'

type Page = 'dashboard' | 'setup' | 'session' | 'results'

interface InterviewConfig {
  type: string
  difficulty: string
  jobRole: string
  company?: string
  focusAreas?: string[]
  durationMinutes: number
}

interface SessionResults {
  score: number
  feedback: Array<{
    questionId: string
    overallScore: number
    scores: Array<{
      category: string
      score: number
      comments: string
    }>
    strengths: string[]
    improvements: string[]
    keyTakeaways: string[]
  }>
  completionTime?: number
}

export default function Home() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard')
  const [config, setConfig] = useState<InterviewConfig | null>(null)
  const [results, setResults] = useState<SessionResults | null>(null)

  const handleDashboardStart = () => {
    setCurrentPage('setup')
  }

  const handleStartInterview = (interviewConfig: InterviewConfig) => {
    setConfig(interviewConfig)
    setCurrentPage('session')
  }

  const handleSessionComplete = (sessionResults: SessionResults) => {
    setResults(sessionResults)
    setCurrentPage('results')
  }

  const handleRestart = () => {
    setCurrentPage('dashboard')
    setConfig(null)
    setResults(null)
  }

  return (
    <>
      {currentPage === 'dashboard' && <Dashboard onStartInterview={handleDashboardStart} />}
      {currentPage === 'setup' && <InterviewSetup onStart={handleStartInterview} />}
      {currentPage === 'session' && config && (
        <InterviewSession
          config={config}
          onComplete={handleSessionComplete}
          onCancel={handleRestart}
        />
      )}
      {currentPage === 'results' && results && config && (
        <InterviewResults
          score={results.score}
          feedback={results.feedback}
          onRestart={handleRestart}
          sessionConfig={{
            type: config.type as 'behavioral' | 'technical' | 'mixed',
            jobRole: config.jobRole,
            difficulty: config.difficulty as 'junior' | 'mid' | 'senior',
          }}
          completionTime={results.completionTime}
        />
      )}
    </>
  )
}
