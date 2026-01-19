import { NextRequest, NextResponse } from 'next/server'
import { validateAndStructureFeedback, generateAssessment, getEvaluationCategories } from '@/lib/interview-agent'

interface AskRequestBody {
  question: string
  answer: string
  config: {
    type: string
    difficulty: string
    jobRole: string
  }
}

interface FeedbackResponse {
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
  assessment: string
}

export async function POST(request: NextRequest) {
  try {
    const body: AskRequestBody = await request.json()

    // Build evaluation prompt based on interview type
    const evaluationCategories = getEvaluationCategories(body.config.type)
    
    // Call OpenRouter API with structured prompting for feedback
    const feedbackPrompt = `You are an expert interview coach and hiring manager. Analyze this interview answer and provide detailed, constructive feedback.

Interview Context:
- Position: ${body.config.jobRole}
- Interview Type: ${body.config.type}
- Candidate Level: ${body.config.difficulty}

Question: ${body.question}

Candidate's Answer:
${body.answer}

Evaluation Criteria:
${evaluationCategories.map((c) => `- ${c}`).join('\n')}

Provide feedback as a JSON object with this exact structure:
{
  "overallScore": <number from 0-100>,
  "scores": [
    {
      "category": "<category name>",
      "score": <number 0-100>,
      "comments": "<specific actionable feedback>"
    }
  ],
  "strengths": [<list of 2-3 specific strengths demonstrated>],
  "improvements": [<list of 2-3 specific areas to improve>],
  "keyTakeaways": [<list of 2-3 key takeaways for the candidate>]
}

Only return valid JSON. No additional text.`

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'HTTP-Referer': process.env.OPENROUTER_REFERER || 'http://localhost:3000',
      },
      body: JSON.stringify({
        model: 'meta-llama/llama-3-8b-instruct:free', // Free model from OpenRouter
        messages: [
          {
            role: 'user',
            content: feedbackPrompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 800,
      }),
    })

    if (!response.ok) {
      const error = await response.text()
      console.error('OpenRouter API error:', error)
      return NextResponse.json(
        { error: 'Failed to get AI feedback' },
        { status: response.status }
      )
    }

    const data = await response.json()
    const content = data.choices[0]?.message?.content || ''

    // Parse the feedback from the response
    let feedback: FeedbackResponse
    try {
      // Extract JSON from the response
      const jsonMatch = content.match(/\{[\s\S]*\}/)
      if (!jsonMatch) {
        throw new Error('No JSON found in response')
      }
      const rawFeedback = JSON.parse(jsonMatch[0])
      const structured = validateAndStructureFeedback(rawFeedback, body.config.type as any)
      
      feedback = {
        questionId: Date.now().toString(),
        overallScore: structured.overallScore,
        scores: structured.scores,
        strengths: structured.strengths,
        improvements: structured.improvements,
        keyTakeaways: structured.keyTakeaways,
        assessment: generateAssessment(structured),
      }
    } catch (parseError) {
      console.error('Failed to parse feedback:', parseError)
      // Return fallback structured feedback
      feedback = {
        questionId: Date.now().toString(),
        overallScore: 70,
        scores: [
          {
            category: 'Communication',
            score: 70,
            comments: 'Your answer covered the main points. Consider adding more specific examples.',
          },
          {
            category: 'Problem Solving',
            score: 70,
            comments: 'You demonstrated good thinking. Try to explain your reasoning more clearly.',
          },
        ],
        strengths: ['Clear communication', 'Good structure'],
        improvements: ['Add more specific examples', 'Strengthen your conclusions'],
        keyTakeaways: ['Practice storytelling technique', 'Build confidence in your answers'],
        assessment: 'Good job! You showed solid understanding. Focus on the improvement areas noted above.',
      }
    }

    return NextResponse.json(feedback)
  } catch (error) {
    console.error('Error in interview API:', error)
    return NextResponse.json(
      { error: 'Failed to process feedback' },
      { status: 500 }
    )
  }
}
