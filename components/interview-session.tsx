'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Progress } from '@/components/ui/progress'
import { AlertCircle, CheckCircle, Loader2 } from 'lucide-react'

interface Question {
  id: string
  question: string
  type: 'behavioral' | 'technical'
  expectedDuration: number
}

interface Feedback {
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
  assessment?: string
}

interface InterviewSessionProps {
  config: {
    type: string
    difficulty: string
    jobRole: string
    company?: string
    durationMinutes: number
  }
  onComplete: (results: { score: number; feedback: Feedback[]; completionTime?: number }) => void
  onCancel: () => void
}

export function InterviewSession({ config, onComplete, onCancel }: InterviewSessionProps) {
  const [questions, setQuestions] = useState<Question[]>([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answer, setAnswer] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [feedback, setFeedback] = useState<Feedback[]>([])
  const [error, setError] = useState<string>('')
  const [timeLeft, setTimeLeft] = useState(config.durationMinutes * 60)
  const [sessionStartTime] = useState(Date.now())

  // Generate questions on mount
  useEffect(() => {
    const generateQuestions = async () => {
      try {
        const response = await fetch('/api/interview/generate-questions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: config.type,
            difficulty: config.difficulty,
            jobRole: config.jobRole,
            company: config.company,
          }),
        })

        if (!response.ok) throw new Error('Failed to generate questions')
        const data = await response.json()
        setQuestions(data.questions || [])
      } catch (err) {
        setError('Failed to load questions. Please try again.')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    generateQuestions()
  }, [config])

  // Timer countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          handleFinish()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [currentQuestionIndex])

  const handleSubmitAnswer = async () => {
    if (!answer.trim()) {
      alert('Please provide an answer')
      return
    }

    setSubmitting(true)
    try {
      const currentQuestion = questions[currentQuestionIndex]
      const response = await fetch('/api/interview/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: currentQuestion.question,
          answer: answer,
          config: {
            type: config.type,
            difficulty: config.difficulty,
            jobRole: config.jobRole,
          },
        }),
      })

      if (!response.ok) throw new Error('Failed to get feedback')
      const feedbackData = await response.json()
      feedbackData.questionId = currentQuestion.id
      setFeedback([...feedback, feedbackData])
      setAnswer('')

      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1)
      } else {
        handleFinish()
      }
    } catch (err) {
      setError('Failed to submit answer. Please try again.')
      console.error(err)
    } finally {
      setSubmitting(false)
    }
  }

  const handleFinish = () => {
    const avgScore =
      feedback.length > 0
        ? Math.round(feedback.reduce((sum, f) => sum + f.overallScore, 0) / feedback.length)
        : 0

    const completionTime = Math.round((Date.now() - sessionStartTime) / 1000)

    onComplete({
      score: avgScore,
      feedback: feedback,
      completionTime: completionTime,
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5 flex items-center justify-center">
        <Card className="w-full max-w-2xl shadow-lg border-0">
          <CardContent className="py-12 flex flex-col items-center gap-4">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <p className="text-lg text-muted-foreground">Generating interview questions...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl shadow-lg border-0">
          <CardContent className="py-12 flex flex-col items-center gap-4">
            <AlertCircle className="w-8 h-8 text-destructive" />
            <p className="text-lg text-muted-foreground">No questions generated</p>
            <Button onClick={onCancel}>Back to Setup</Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const currentQuestion = questions[currentQuestionIndex]
  const progress = ((currentQuestionIndex + feedback.length) / questions.length) * 100
  const minutesLeft = Math.floor(timeLeft / 60)
  const secondsLeft = timeLeft % 60

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-6 space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold">Interview in Progress</h1>
              <p className="text-muted-foreground">
                Question {currentQuestionIndex + 1} of {questions.length}
              </p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-primary">
                {minutesLeft}:{secondsLeft.toString().padStart(2, '0')}
              </div>
              <p className="text-sm text-muted-foreground">Time remaining</p>
            </div>
          </div>

          {/* Progress */}
          <div className="space-y-2">
            <Progress value={progress} className="h-2" />
            <p className="text-xs text-muted-foreground">
              {Math.round(progress)}% complete
            </p>
          </div>
        </div>

        {/* Question Card */}
        <Card className="mb-6 shadow-lg border-0">
          <CardHeader>
            <CardDescription className="text-xs uppercase tracking-wider">
              {currentQuestion.type} question
            </CardDescription>
            <CardTitle className="text-xl">{currentQuestion.question}</CardTitle>
          </CardHeader>
        </Card>

        {/* Error Message */}
        {error && (
          <Card className="mb-6 border-destructive/50 bg-destructive/5">
            <CardContent className="flex gap-3 py-4">
              <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
              <p className="text-sm text-destructive">{error}</p>
            </CardContent>
          </Card>
        )}

        {/* Answer Input */}
        <Card className="shadow-lg border-0">
          <CardContent className="pt-6 space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold">Your Answer</label>
              <Textarea
                placeholder="Type your answer here... (Aim for 2-3 minutes of speaking time)"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                className="min-h-48 resize-none"
                disabled={submitting}
              />
              <p className="text-xs text-muted-foreground">
                Expected duration: {Math.floor(currentQuestion.expectedDuration / 60)} minutes
              </p>
            </div>

            {/* Feedback from Previous Answer */}
            {feedback.length > currentQuestionIndex && (
              <div className="bg-gradient-to-r from-accent/10 to-accent/5 border border-accent/30 rounded-lg p-4 space-y-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-accent" />
                  <p className="font-semibold">
                    Your Score: <span className="text-accent">{feedback[currentQuestionIndex]?.overallScore || 0}</span>/100
                  </p>
                </div>

                {/* Score Breakdown */}
                {feedback[currentQuestionIndex]?.scores && feedback[currentQuestionIndex].scores.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-muted-foreground uppercase">Evaluation Breakdown</p>
                    {feedback[currentQuestionIndex].scores.map((score, i) => (
                      <div key={i} className="text-sm">
                        <div className="flex justify-between mb-1">
                          <span className="font-medium">{score.category}</span>
                          <span className="text-accent font-semibold">{score.score}%</span>
                        </div>
                        <div className="bg-white/50 rounded-full h-1.5">
                          <div
                            className="bg-accent rounded-full h-1.5 transition-all"
                            style={{ width: `${score.score}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Strengths and Improvements Summary */}
                <div className="grid grid-cols-2 gap-3">
                  {feedback[currentQuestionIndex]?.strengths && feedback[currentQuestionIndex].strengths.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold text-green-700 mb-2">Strengths</p>
                      <ul className="text-xs space-y-1">
                        {feedback[currentQuestionIndex].strengths.slice(0, 2).map((s, i) => (
                          <li key={i} className="text-green-700">✓ {s}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {feedback[currentQuestionIndex]?.improvements && feedback[currentQuestionIndex].improvements.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold text-blue-700 mb-2">Improve</p>
                      <ul className="text-xs space-y-1">
                        {feedback[currentQuestionIndex].improvements.slice(0, 2).map((imp, i) => (
                          <li key={i} className="text-blue-700">→ {imp}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <Button variant="outline" onClick={onCancel} className="flex-1 bg-transparent">
                Cancel Interview
              </Button>
              <Button
                onClick={handleSubmitAnswer}
                disabled={submitting || !answer.trim()}
                className="flex-1"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Evaluating...
                  </>
                ) : currentQuestionIndex === questions.length - 1 ? (
                  'Finish Interview'
                ) : (
                  'Next Question'
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
