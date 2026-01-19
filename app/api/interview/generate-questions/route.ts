import { NextRequest, NextResponse } from 'next/server'

interface GenerateRequestBody {
  type: string
  difficulty: string
  jobRole: string
  company?: string
  focusAreas?: string[]
}

interface Question {
  id: string
  question: string
  type: 'behavioral' | 'technical'
  expectedDuration: number
}

export async function POST(request: NextRequest) {
  try {
    const body: GenerateRequestBody = await request.json()

    const focusAreasText = body.focusAreas?.length
      ? `Focus on: ${body.focusAreas.join(', ')}`
      : ''

    const prompt = `Generate 5 interview questions for a ${body.difficulty} level ${body.jobRole} position.
${body.company ? `Company: ${body.company}` : ''}
Interview Type: ${body.type}
${focusAreasText}

Provide a mix of ${body.type === 'mixed' ? 'behavioral and technical' : body.type} questions.
Each question should be realistic and fair for the ${body.difficulty} level.

Return as JSON array with this format:
[
  {
    "id": "q1",
    "question": "the question text",
    "type": "behavioral" or "technical",
    "expectedDuration": number in seconds (typically 120-300)
  }
]

Only return the JSON array, no other text.`

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'HTTP-Referer': process.env.OPENROUTER_REFERER || 'http://localhost:3000',
      },
      body: JSON.stringify({
        model: 'meta-llama/llama-3-8b-instruct:free',
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.8,
        max_tokens: 1500,
      }),
    })

    if (!response.ok) {
      const error = await response.text()
      console.error('OpenRouter API error:', error)
      return NextResponse.json(
        { error: 'Failed to generate questions' },
        { status: response.status }
      )
    }

    const data = await response.json()
    const content = data.choices[0]?.message?.content || ''

    let questions: Question[]
    try {
      // Extract JSON from the response
      const jsonMatch = content.match(/\[[\s\S]*\]/)
      if (!jsonMatch) {
        throw new Error('No JSON array found in response')
      }
      questions = JSON.parse(jsonMatch[0])
    } catch (parseError) {
      console.error('Failed to parse questions:', parseError)
      // Return fallback questions
      questions = [
        {
          id: 'q1',
          question: `Tell me about your experience with ${body.jobRole}.`,
          type: 'behavioral',
          expectedDuration: 180,
        },
        {
          id: 'q2',
          question: `Why are you interested in the ${body.jobRole} role?`,
          type: 'behavioral',
          expectedDuration: 120,
        },
      ]
    }

    return NextResponse.json({ questions })
  } catch (error) {
    console.error('Error in generate questions API:', error)
    return NextResponse.json(
      { error: 'Failed to generate questions' },
      { status: 500 }
    )
  }
}
