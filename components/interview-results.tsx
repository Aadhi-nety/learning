'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { ChevronDown, ChevronUp, Download, RotateCcw } from 'lucide-react'
import { recordSession } from '@/lib/progress-tracker'

interface ScoreItem {
  category: string
  score: number
  comments: string
}

interface Feedback {
  questionId: string
  overallScore: number
  scores: ScoreItem[]
  strengths: string[]
  improvements: string[]
  keyTakeaways: string[]
  assessment?: string
}

interface InterviewResultsProps {
  score: number
  feedback: Feedback[]
  onRestart: () => void
  sessionConfig?: {
    type: 'behavioral' | 'technical' | 'mixed'
    jobRole: string
    difficulty: 'junior' | 'mid' | 'senior'
  }
  completionTime?: number
}

export function InterviewResults({ score, feedback, onRestart, sessionConfig, completionTime = 0 }: InterviewResultsProps) {
  const [expandedQuestions, setExpandedQuestions] = useState<Set<number>>(
    new Set([0])
  )

  // Record session on mount
  useEffect(() => {
    if (sessionConfig) {
      recordSession({
        type: sessionConfig.type,
        jobRole: sessionConfig.jobRole,
        difficulty: sessionConfig.difficulty,
        score,
        questionCount: feedback.length,
        completionTime,
        date: Date.now(),
        scores: feedback.flatMap(f => f.scores),
      })
    }
  }, [])

  const toggleQuestion = (index: number) => {
    const newSet = new Set(expandedQuestions)
    if (newSet.has(index)) {
      newSet.delete(index)
    } else {
      newSet.add(index)
    }
    setExpandedQuestions(newSet)
  }

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-green-600'
    if (score >= 70) return 'text-blue-600'
    if (score >= 50) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreBg = (score: number) => {
    if (score >= 85) return 'bg-green-50 border-green-200'
    if (score >= 70) return 'bg-blue-50 border-blue-200'
    if (score >= 50) return 'bg-yellow-50 border-yellow-200'
    return 'bg-red-50 border-red-200'
  }

  const handleDownload = () => {
    // Generate a text report
    const report = generateReport()
    const element = document.createElement('a')
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(report))
    element.setAttribute('download', 'interview-feedback.txt')
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const generateReport = () => {
    let report = 'INTERVIEW PREP COACH - FEEDBACK REPORT\n'
    report += '='.repeat(50) + '\n\n'
    report += `Overall Score: ${score}/100\n\n`

    feedback.forEach((f, index) => {
      report += `Question ${index + 1}: Score ${f.overallScore}/100\n`
      report += '-'.repeat(30) + '\n'

      report += 'Strengths:\n'
      f.strengths.forEach((s) => {
        report += `  • ${s}\n`
      })

      report += '\nAreas for Improvement:\n'
      f.improvements.forEach((i) => {
        report += `  • ${i}\n`
      })

      report += '\nKey Takeaways:\n'
      f.keyTakeaways.forEach((k) => {
        report += `  • ${k}\n`
      })

      report += '\n'
    })

    return report
  }

  const allStrengths = feedback
    .flatMap((f) => f.strengths)
    .filter((v, i, a) => a.indexOf(v) === i)
    .slice(0, 5)

  const allImprovements = feedback
    .flatMap((f) => f.improvements)
    .filter((v, i, a) => a.indexOf(v) === i)
    .slice(0, 5)

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5 p-4">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Overall Score Card */}
        <Card className="shadow-lg border-0 overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-primary to-secondary text-primary-foreground">
            <CardTitle className="text-2xl">Interview Complete!</CardTitle>
            <CardDescription className="text-primary-foreground/80">
              Here's your detailed feedback and performance analysis
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-8 space-y-6">
            {/* Score Display */}
            <div className="text-center space-y-2">
              <div className={`text-5xl font-bold ${getScoreColor(score)}`}>{score}</div>
              <p className="text-lg text-muted-foreground">Overall Interview Score</p>
              <div className="flex gap-2 justify-center text-sm text-muted-foreground flex-wrap">
                {score >= 85 && <span className="font-semibold text-green-600">Excellent performance!</span>}
                {score >= 70 && score < 85 && <span className="font-semibold text-blue-600">Good job! Keep practicing.</span>}
                {score >= 50 && score < 70 && <span className="font-semibold text-yellow-600">Room for improvement.</span>}
                {score < 50 && <span className="font-semibold text-red-600">Practice more and try again.</span>}
              </div>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <Progress value={score} className="h-3" />
            </div>
          </CardContent>
        </Card>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Strengths */}
          <Card className="shadow-lg border-0 border-l-4 border-l-green-500">
            <CardHeader>
              <CardTitle className="text-lg">Key Strengths</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {allStrengths.map((strength, i) => (
                  <li key={i} className="text-sm flex gap-2">
                    <span className="text-green-600 font-bold">+</span>
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Areas for Improvement */}
          <Card className="shadow-lg border-0 border-l-4 border-l-blue-500">
            <CardHeader>
              <CardTitle className="text-lg">Areas to Improve</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {allImprovements.map((improvement, i) => (
                  <li key={i} className="text-sm flex gap-2">
                    <span className="text-blue-600 font-bold">→</span>
                    <span>{improvement}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Feedback */}
        <Card className="shadow-lg border-0">
          <CardHeader>
            <CardTitle>Question-by-Question Feedback</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {feedback.map((f, index) => (
                <div
                  key={index}
                  className={`border rounded-lg p-4 cursor-pointer transition-all ${getScoreBg(f.overallScore)}`}
                  onClick={() => toggleQuestion(index)}
                >
                  <div className="flex justify-between items-center">
                    <div className="flex-1">
                      <p className="font-semibold text-sm">Question {index + 1}</p>
                      <p className={`text-lg font-bold ${getScoreColor(f.overallScore)}`}>
                        {f.overallScore}/100
                      </p>
                    </div>
                    {expandedQuestions.has(index) ? (
                      <ChevronUp className="w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </div>

                  {expandedQuestions.has(index) && (
                    <div className="mt-4 space-y-4 pt-4 border-t">
                      {/* Category Scores */}
                      <div>
                        <p className="font-semibold text-sm mb-3">Score Breakdown</p>
                        <div className="space-y-3">
                          {f.scores.map((score, i) => (
                            <div key={i}>
                              <div className="flex justify-between mb-1">
                                <span className="text-sm font-medium">{score.category}</span>
                                <span className="text-sm font-bold">{score.score}%</span>
                              </div>
                              <Progress value={score.score} className="h-2" />
                              <p className="text-xs text-muted-foreground mt-1">
                                {score.comments}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Strengths for this question */}
                      {f.strengths.length > 0 && (
                        <div>
                          <p className="font-semibold text-sm mb-2">Strengths</p>
                          <ul className="text-sm space-y-1">
                            {f.strengths.map((s, i) => (
                              <li key={i} className="text-green-700">
                                ✓ {s}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Improvements */}
                      {f.improvements.length > 0 && (
                        <div>
                          <p className="font-semibold text-sm mb-2">Areas for Improvement</p>
                          <ul className="text-sm space-y-1">
                            {f.improvements.map((imp, i) => (
                              <li key={i} className="text-blue-700">
                                → {imp}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Key Takeaways */}
                      {f.keyTakeaways.length > 0 && (
                        <div>
                          <p className="font-semibold text-sm mb-2">Key Takeaways</p>
                          <ul className="text-sm space-y-1">
                            {f.keyTakeaways.map((k, i) => (
                              <li key={i} className="text-accent">
                                ⭐ {k}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Assessment */}
                      {f.assessment && (
                        <div className="bg-primary/5 border border-primary/20 rounded p-3 text-sm text-primary">
                          {f.assessment}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button onClick={handleDownload} variant="outline" className="flex-1 bg-transparent">
            <Download className="w-4 h-4 mr-2" />
            Download Report
          </Button>
          <Button onClick={onRestart} className="flex-1">
            <RotateCcw className="w-4 h-4 mr-2" />
            Practice Again
          </Button>
        </div>
      </div>
    </div>
  )
}
