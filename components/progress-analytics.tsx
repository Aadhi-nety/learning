'use client'

import { useEffect, useState } from 'react'
import { getProgressStats, type ProgressStats } from '@/lib/progress-tracker'
import { TrendingUp, Target, Award, Clock } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

export function ProgressAnalytics() {
  const [stats, setStats] = useState<ProgressStats | null>(null)

  useEffect(() => {
    const data = getProgressStats()
    setStats(data)
  }, [])

  if (!stats) {
    return <div className="text-center py-8">Loading analytics...</div>
  }

  if (stats.totalSessions === 0) {
    return (
      <div className="bg-muted/30 border border-border rounded-lg p-8 text-center">
        <Target className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
        <p className="text-muted-foreground">No sessions yet. Start practicing to see your progress!</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase">Sessions</p>
            <Clock className="w-4 h-4 text-primary" />
          </div>
          <p className="text-2xl font-bold">{stats.totalSessions}</p>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase">Average</p>
            <Target className="w-4 h-4 text-secondary" />
          </div>
          <p className="text-2xl font-bold text-secondary">{stats.averageScore}</p>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase">Best</p>
            <Award className="w-4 h-4 text-accent" />
          </div>
          <p className="text-2xl font-bold text-accent">{stats.bestScore}</p>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase">Growth</p>
            <TrendingUp className="w-4 h-4 text-green-600" />
          </div>
          <p className={`text-2xl font-bold ${stats.improvementRate >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {stats.improvementRate > 0 ? '+' : ''}
            {stats.improvementRate}%
          </p>
        </div>
      </div>

      {/* Score Trend Chart */}
      {stats.scoreHistory.length > 0 && (
        <div className="bg-card border border-border rounded-lg p-4">
          <h3 className="font-semibold mb-4">Score Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={stats.scoreHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="date" stroke="var(--muted-foreground)" />
              <YAxis domain={[0, 100]} stroke="var(--muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--background)',
                  border: '1px solid var(--border)',
                  borderRadius: '6px',
                }}
              />
              <Line
                type="monotone"
                dataKey="score"
                stroke="var(--primary)"
                strokeWidth={2}
                dot={{ fill: 'var(--primary)', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Interview Type Distribution */}
      {Object.keys(stats.sessionsByType).length > 0 && (
        <div className="bg-card border border-border rounded-lg p-4">
          <h3 className="font-semibold mb-4">Practice by Type</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={Object.entries(stats.sessionsByType).map(([type, count]) => ({ type, count }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="type" stroke="var(--muted-foreground)" />
              <YAxis stroke="var(--muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--background)',
                  border: '1px solid var(--border)',
                  borderRadius: '6px',
                }}
              />
              <Bar dataKey="count" fill="var(--primary)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Recent Sessions */}
      {stats.recentSessions.length > 0 && (
        <div className="bg-card border border-border rounded-lg p-4">
          <h3 className="font-semibold mb-4">Recent Sessions</h3>
          <div className="space-y-3">
            {stats.recentSessions.map((session) => (
              <div key={session.id} className="flex items-center justify-between p-3 bg-background rounded border border-border/50">
                <div>
                  <p className="font-medium capitalize">{session.type} Interview</p>
                  <p className="text-sm text-muted-foreground">
                    {session.jobRole} • {new Date(session.date).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-primary">{session.score}</p>
                  <p className="text-xs text-muted-foreground">{session.questionCount} questions</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
