'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'

interface InterviewSetupProps {
  onStart: (config: {
    type: string
    difficulty: string
    jobRole: string
    company?: string
    focusAreas?: string[]
    durationMinutes: number
  }) => void
}

export function InterviewSetup({ onStart }: InterviewSetupProps) {
  const [type, setType] = useState<string>('mixed')
  const [difficulty, setDifficulty] = useState<string>('mid')
  const [jobRole, setJobRole] = useState<string>('')
  const [company, setCompany] = useState<string>('')
  const [duration, setDuration] = useState<number>(30)

  const handleStart = () => {
    if (!jobRole.trim()) {
      alert('Please enter a job role')
      return
    }

    onStart({
      type,
      difficulty,
      jobRole,
      company: company || undefined,
      durationMinutes: duration,
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl shadow-lg border-0">
        <CardHeader className="space-y-2">
          <CardTitle className="text-3xl">Interview Prep Coach</CardTitle>
          <CardDescription className="text-base">
            Configure your mock interview and get real-time AI feedback
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          {/* Interview Type */}
          <div className="space-y-4">
            <Label className="text-base font-semibold">Interview Type</Label>
            <RadioGroup value={type} onValueChange={setType}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="behavioral" id="behavioral" />
                <Label htmlFor="behavioral" className="font-normal cursor-pointer">
                  Behavioral (STAR method, teamwork, experience)
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="technical" id="technical" />
                <Label htmlFor="technical" className="font-normal cursor-pointer">
                  Technical (algorithms, system design, coding)
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="mixed" id="mixed" />
                <Label htmlFor="mixed" className="font-normal cursor-pointer">
                  Mixed (combination of both)
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Difficulty Level */}
          <div className="space-y-4">
            <Label className="text-base font-semibold">Experience Level</Label>
            <RadioGroup value={difficulty} onValueChange={setDifficulty}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="junior" id="junior" />
                <Label htmlFor="junior" className="font-normal cursor-pointer">
                  Junior (0-2 years experience)
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="mid" id="mid" />
                <Label htmlFor="mid" className="font-normal cursor-pointer">
                  Mid-Level (2-5 years experience)
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="senior" id="senior" />
                <Label htmlFor="senior" className="font-normal cursor-pointer">
                  Senior (5+ years experience)
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Job Role and Company */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="jobRole" className="text-base font-semibold">
                Job Role *
              </Label>
              <Input
                id="jobRole"
                placeholder="e.g., Senior Software Engineer"
                value={jobRole}
                onChange={(e) => setJobRole(e.target.value)}
                className="h-10"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="company" className="text-base font-semibold">
                Company (Optional)
              </Label>
              <Input
                id="company"
                placeholder="e.g., Google, Microsoft"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="h-10"
              />
            </div>
          </div>

          {/* Duration */}
          <div className="space-y-4">
            <Label className="text-base font-semibold">Interview Duration</Label>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="15"
                max="60"
                step="5"
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="flex-1"
              />
              <span className="text-lg font-semibold text-primary min-w-fit">
                {duration} minutes
              </span>
            </div>
          </div>

          {/* Start Button */}
          <Button
            onClick={handleStart}
            size="lg"
            className="w-full h-11 text-base font-semibold"
          >
            Start Interview
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
