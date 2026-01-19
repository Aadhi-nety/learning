// Interview Agent utility for structured feedback generation
// This implements Pydantic-like structured output validation

export interface EvaluationCriteria {
  category: string
  weight: number
  maxScore: number
}

export interface StructuredFeedback {
  overallScore: number
  scores: Array<{
    category: string
    score: number
    comments: string
  }>
  strengths: string[]
  improvements: string[]
  keyTakeaways: string[]
}

const evaluationCriteria: Record<string, EvaluationCriteria[]> = {
  behavioral: [
    { category: 'Communication', weight: 0.25, maxScore: 100 },
    { category: 'Problem Solving', weight: 0.25, maxScore: 100 },
    { category: 'Leadership & Impact', weight: 0.25, maxScore: 100 },
    { category: 'Cultural Fit', weight: 0.25, maxScore: 100 },
  ],
  technical: [
    { category: 'Technical Knowledge', weight: 0.35, maxScore: 100 },
    { category: 'Problem Solving', weight: 0.35, maxScore: 100 },
    { category: 'Code Quality', weight: 0.3, maxScore: 100 },
  ],
  mixed: [
    { category: 'Technical Knowledge', weight: 0.25, maxScore: 100 },
    { category: 'Communication', weight: 0.25, maxScore: 100 },
    { category: 'Problem Solving', weight: 0.25, maxScore: 100 },
    { category: 'Leadership', weight: 0.25, maxScore: 100 },
  ],
}

/**
 * Parse and validate AI-generated feedback to ensure consistent structure
 * This acts as a Pydantic validator for the feedback response
 */
export function validateAndStructureFeedback(
  rawFeedback: unknown,
  questionType: 'behavioral' | 'technical' | 'mixed'
): StructuredFeedback {
  const feedback = rawFeedback as Record<string, unknown>

  // Validate and extract overall score
  const overallScore = validateScore(feedback.overallScore)

  // Validate and structure category scores
  const scores = validateScores(feedback.scores, questionType)

  // Validate string arrays
  const strengths = validateStringArray(feedback.strengths, 3)
  const improvements = validateStringArray(feedback.improvements, 3)
  const keyTakeaways = validateStringArray(feedback.keyTakeaways, 2)

  return {
    overallScore,
    scores,
    strengths,
    improvements,
    keyTakeaways,
  }
}

function validateScore(score: unknown): number {
  const num = Number(score)
  if (isNaN(num) || num < 0 || num > 100) {
    return 70 // Default score
  }
  return Math.round(num)
}

function validateScores(
  scores: unknown,
  questionType: 'behavioral' | 'technical' | 'mixed'
): Array<{
  category: string
  score: number
  comments: string
}> {
  if (!Array.isArray(scores)) {
    return []
  }

  const criteria = evaluationCriteria[questionType] || []
  const validatedScores: Array<{
    category: string
    score: number
    comments: string
  }> = []

  for (const score of scores) {
    const scoreObj = score as Record<string, unknown>
    const category = String(scoreObj.category || '').trim()
    const scoreValue = validateScore(scoreObj.score)
    const comments = String(scoreObj.comments || '').trim().substring(0, 200)

    if (category && comments) {
      validatedScores.push({
        category,
        score: scoreValue,
        comments,
      })
    }
  }

  // If no scores were validated, return default criteria with default scores
  if (validatedScores.length === 0) {
    return criteria.map((c) => ({
      category: c.category,
      score: 70,
      comments: 'No specific feedback provided.',
    }))
  }

  return validatedScores
}

function validateStringArray(input: unknown, minLength: number): string[] {
  if (!Array.isArray(input)) {
    return []
  }

  const validated: string[] = []
  for (const item of input) {
    const str = String(item || '').trim()
    if (str && str.length > 0) {
      validated.push(str.substring(0, 150))
    }
  }

  return validated.slice(0, minLength)
}

/**
 * Generate a summary assessment based on feedback
 */
export function generateAssessment(feedback: StructuredFeedback): string {
  if (feedback.overallScore >= 85) {
    return 'Excellent performance! You demonstrated strong technical skills and excellent communication.'
  } else if (feedback.overallScore >= 70) {
    return 'Good job! You showed solid understanding and potential. Focus on the improvement areas noted above.'
  } else if (feedback.overallScore >= 50) {
    return 'You have potential but need more practice. Review the feedback and practice your weak areas.'
  } else {
    return 'This is a good learning opportunity. Study the improvement areas and try again.'
  }
}

/**
 * Calculate weighted average score from category scores
 */
export function calculateWeightedScore(
  scores: Array<{ category: string; score: number }>,
  questionType: 'behavioral' | 'technical' | 'mixed'
): number {
  const criteria = evaluationCriteria[questionType] || []
  let totalWeighted = 0
  let totalWeight = 0

  for (const score of scores) {
    const criterion = criteria.find((c) => c.category === score.category)
    if (criterion) {
      totalWeighted += score.score * criterion.weight
      totalWeight += criterion.weight
    }
  }

  if (totalWeight === 0) {
    return Math.round(scores.reduce((sum, s) => sum + s.score, 0) / scores.length)
  }

  return Math.round(totalWeighted / totalWeight)
}

/**
 * Get evaluation categories for a given interview type
 */
export function getEvaluationCategories(type: string): string[] {
  const categories: Record<string, string[]> = {
    behavioral: [
      'Communication & Clarity',
      'Problem Solving Approach',
      'Leadership & Impact',
      'STAR Method Usage',
    ],
    technical: [
      'Technical Knowledge',
      'Problem-Solving Ability',
      'Code Quality & Design',
      'Explanation & Communication',
    ],
    mixed: [
      'Technical Knowledge',
      'Communication Skills',
      'Problem-Solving',
      'Cultural Fit & Attitude',
    ],
  }
  return categories[type] || categories.mixed
}
