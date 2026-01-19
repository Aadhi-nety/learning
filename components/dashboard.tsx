'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowRight, Zap, Target, TrendingUp, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { ProgressAnalytics } from '@/components/progress-analytics'

interface DashboardProps {
  onStartInterview: () => void
}

export function Dashboard({ onStartInterview }: DashboardProps) {
  const [showAnalytics, setShowAnalytics] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      {/* Hero Section */}
      <div className="px-4 pt-16 pb-12">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <div className="space-y-2">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-balance">
              Master Your Next <span className="text-primary">Interview</span>
            </h1>
            <p className="text-xl text-muted-foreground text-balance">
              AI-powered mock interviews with real-time feedback. Practice behavioral, technical, or mixed interviews tailored to your target role.
            </p>
          </div>

          <Button
            size="lg"
            onClick={onStartInterview}
            className="gap-2 h-12 text-base font-semibold mx-auto"
          >
            Start Practicing Now
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Features Section */}
      <div className="px-4 py-16 bg-gradient-to-b from-transparent to-accent/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Why Interview Prep Coach?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Real-Time Feedback */}
            <Card className="shadow-lg border-0 hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Real-Time Feedback</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Get instant AI-powered feedback on your answers with detailed scores and actionable improvements.
                </p>
              </CardContent>
            </Card>

            {/* Personalized Practice */}
            <Card className="shadow-lg border-0 hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-secondary" />
                </div>
                <CardTitle>Personalized Practice</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Customize interviews by role, level, and company. Practice behavioral, technical, or mixed interviews.
                </p>
              </CardContent>
            </Card>

            {/* Track Progress */}
            <Card className="shadow-lg border-0 hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-accent" />
                </div>
                <CardTitle>Track Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Monitor your improvement over time with detailed analytics and performance insights.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="px-4 py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                number: '1',
                title: 'Configure',
                description: 'Choose your interview type, role, and difficulty level'
              },
              {
                number: '2',
                title: 'Practice',
                description: 'Answer AI-generated questions with a timer'
              },
              {
                number: '3',
                title: 'Get Feedback',
                description: 'Receive detailed scores and improvement suggestions'
              },
              {
                number: '4',
                title: 'Improve',
                description: 'Practice again and track your progress'
              },
            ].map((step, i) => (
              <div key={i} className="relative">
                <Card className="shadow-lg border-0 h-full">
                  <CardContent className="pt-8 space-y-4">
                    <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg">
                      {step.number}
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">{step.title}</h3>
                      <p className="text-sm text-muted-foreground">{step.description}</p>
                    </div>
                  </CardContent>
                </Card>
                {i < 3 && (
                  <div className="hidden md:block absolute -right-3 top-1/2 transform -translate-y-1/2">
                    <ArrowRight className="w-6 h-6 text-muted-foreground" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interview Types */}
      <div className="px-4 py-16 bg-gradient-to-b from-accent/5 to-transparent">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Interview Types</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Behavioral',
                description: 'Master the STAR method. Learn to tell compelling stories about your experience and demonstrate key competencies.',
                examples: ['Tell me about a challenge you overcame', 'Describe your leadership style']
              },
              {
                title: 'Technical',
                description: 'Practice coding problems, system design, and technical explanations. Build confidence for engineering interviews.',
                examples: ['Solve algorithmic problems', 'Design a scalable system']
              },
              {
                title: 'Mixed',
                description: 'Combine behavioral and technical questions. Simulate real interview scenarios with a mix of topics.',
                examples: ['Complete interview simulation', 'Realistic assessment']
              },
            ].map((type, i) => (
              <Card key={i} className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle>{type.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{type.description}</p>
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground mb-2">Example Questions:</p>
                    <ul className="text-sm space-y-1">
                      {type.examples.map((ex, j) => (
                        <li key={j} className="text-muted-foreground">• {ex}</li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <Card className="shadow-lg border-0 bg-gradient-to-r from-primary/10 to-secondary/10">
            <CardContent className="pt-12 pb-12 text-center space-y-6">
              <h2 className="text-3xl font-bold">Ready to Ace Your Interview?</h2>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                Start practicing now and get real-time feedback from our AI coach. Your next great opportunity is just a practice session away.
              </p>
              <Button
                size="lg"
                onClick={onStartInterview}
                className="gap-2 h-12 text-base font-semibold"
              >
                Start Your Interview
                <ArrowRight className="w-4 h-4" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Analytics Section */}
      <div className="px-4 py-12 bg-muted/30">
        <div className="max-w-5xl mx-auto">
          <button
            onClick={() => setShowAnalytics(!showAnalytics)}
            className="w-full flex items-center justify-between p-4 bg-card border border-border rounded-lg hover:bg-card/80 transition-colors"
          >
            <h2 className="text-xl font-bold">Your Progress</h2>
            <ChevronDown className={`w-5 h-5 transition-transform ${showAnalytics ? 'rotate-180' : ''}`} />
          </button>
          
          {showAnalytics && (
            <div className="mt-6">
              <ProgressAnalytics />
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 py-8 border-t">
        <div className="max-w-5xl mx-auto text-center text-sm text-muted-foreground">
          <p>
            Powered by AI-driven interview coaching. Built to help you succeed.
          </p>
        </div>
      </div>
    </div>
  )
}
