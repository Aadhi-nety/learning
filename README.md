# Interview Prep Coach

An AI-powered interview preparation platform that helps candidates practice and improve their interviewing skills with real-time feedback and progress tracking.

## Features

- **Multiple Interview Types**: Behavioral, Technical, and Mixed interviews
- **Difficulty Levels**: Junior, Mid, and Senior level questions
- **Real-Time Feedback**: AI-powered analysis of your answers with scoring across multiple dimensions
- **Progress Tracking**: Track your interview practice sessions over time
- **Structured Evaluation**: Detailed feedback including strengths, areas for improvement, and actionable takeaways
- **Customizable Configuration**: Choose job role, company, interview type, and duration

## Getting Started

### Prerequisites

- Node.js 18+ 
- An OpenRouter API key (free models available)

### Setup

1. Clone or download this project
2. Add your OpenRouter API key to the environment variables:
   - Go to the "Vars" section in the v0 sidebar
   - Add `OPENROUTER_API_KEY` with your API key value

3. Deploy or run locally with `npm run dev`

### Getting an OpenRouter API Key

1. Visit [openrouter.ai](https://openrouter.ai)
2. Sign up for a free account
3. Generate an API key from your dashboard
4. Add it to your project's environment variables

## How to Use

### 1. Dashboard
Start on the dashboard where you can:
- View your interview practice history
- See progress statistics
- Start a new interview practice session

### 2. Configure Your Interview
Choose:
- **Interview Type**: Behavioral, Technical, or Mixed
- **Difficulty**: Junior, Mid-level, or Senior
- **Job Role**: The position you're interviewing for
- **Company** (optional): The company name
- **Duration**: How many minutes you want to practice

### 3. Answer Questions
- Read each interview question carefully
- Provide your best answer in the text field
- Click "Submit Answer" to receive AI feedback
- Review the feedback before moving to the next question

### 4. Review Results
After completing all questions:
- See your overall score
- Get detailed feedback on each answer
- Review category-specific scoring (Communication, Technical Knowledge, etc.)
- Read personalized strengths and improvement areas
- Get key takeaways for next time

### 5. Track Progress
- Your sessions are automatically saved
- View historical data showing score trends
- Compare performance across different interview types
- Identify patterns in your strengths and weaknesses

## Interview Types

### Behavioral Interviews
Focus on how you've handled past situations using the STAR method (Situation, Task, Action, Result). Evaluated on:
- Communication & Clarity
- Problem Solving Approach
- Leadership & Impact
- STAR Method Usage

### Technical Interviews
Focus on technical knowledge, coding ability, and problem-solving. Evaluated on:
- Technical Knowledge
- Problem-Solving Ability
- Code Quality & Design
- Explanation & Communication

### Mixed Interviews
A combination of behavioral and technical questions. Evaluated on:
- Technical Knowledge
- Communication Skills
- Problem-Solving
- Cultural Fit & Attitude

## Scoring

Each answer is scored from 0-100 based on multiple evaluation criteria:
- **90-100**: Excellent response with strong communication and complete answers
- **80-89**: Good response with minor areas for improvement
- **70-79**: Acceptable response but needs development in several areas
- **60-69**: Below average, significant room for improvement
- **Below 60**: Weak response, focus on this area

## Tips for Better Results

1. **Be Specific**: Use concrete examples and specific details
2. **Use STAR Format**: For behavioral questions, structure using Situation, Task, Action, Result
3. **Practice Regularly**: Multiple practice sessions help identify patterns
4. **Listen Carefully**: Make sure you understand the question before answering
5. **Speak Clearly**: Articulate your thoughts clearly and concisely
6. **Answer Completely**: Provide full context, not just yes/no answers

## Technology Stack

- **Frontend**: Next.js 16 with React 19
- **AI**: OpenRouter with open-source models
- **Styling**: Tailwind CSS with shadcn/ui components
- **State Management**: React hooks with client-side storage
- **Data Persistence**: Browser localStorage for session history

## API Endpoints

### POST /api/interview/generate-questions
Generates interview questions based on configuration.

**Request:**
```json
{
  "type": "behavioral" | "technical" | "mixed",
  "jobRole": "string",
  "difficulty": "junior" | "mid" | "senior",
  "company": "string (optional)",
  "count": number
}
```

**Response:**
```json
{
  "questions": [
    {
      "id": "string",
      "text": "string",
      "type": "string"
    }
  ]
}
```

### POST /api/interview/ask
Evaluates an interview answer and provides feedback.

**Request:**
```json
{
  "question": "string",
  "answer": "string",
  "config": {
    "type": "string",
    "difficulty": "string",
    "jobRole": "string"
  }
}
```

**Response:**
```json
{
  "questionId": "string",
  "overallScore": number,
  "scores": [
    {
      "category": "string",
      "score": number,
      "comments": "string"
    }
  ],
  "strengths": ["string"],
  "improvements": ["string"],
  "keyTakeaways": ["string"],
  "assessment": "string"
}
```

## Privacy & Data

- Your session data is stored locally in your browser
- No data is sent to external servers except for API calls to OpenRouter
- Your answers are used only to generate feedback in real-time
- Progress history is saved in browser localStorage and persists across sessions

## Troubleshooting

### "API Key not found" Error
- Verify your OpenRouter API key is added to environment variables
- Check that the key is correct and has active balance
- Restart your development server after adding the key

### Questions Not Loading
- Check your internet connection
- Verify your OpenRouter API key is valid
- Try refreshing the page

### Feedback Taking Too Long
- This is normal for the first request as the model initializes
- Subsequent requests should be faster
- Check your API key balance on OpenRouter

## Performance Tips

- Use shorter durations (5-10 minutes) for initial practice
- Start with lower difficulty levels and progress
- Practice the same interview type multiple times
- Review your feedback thoroughly before the next session

## Future Enhancements

- Video recording and playback of your answers
- Mock interviewer with voice interaction
- Interview question database with company-specific questions
- Peer comparison and benchmarking
- Personalized study recommendations
- Integration with scheduling tools

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Verify your OpenRouter API setup
3. Clear browser cache and try again
4. Check the browser console for detailed error messages

## License

This project is provided as-is for educational and interview preparation purposes.

---

Built with Next.js, React, Tailwind CSS, and OpenRouter AI models.
