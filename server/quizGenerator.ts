import OpenAI from 'openai';
import type { InsertQuiz } from '@shared/schema';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

interface GeneratedQuiz {
  question: string;
  options: string[];
  correctAnswer: number;
  hint: string;
}

export async function generateDailyQuizzes(
  categories: string[],
  count: number = 5
): Promise<InsertQuiz[]> {
  try {
    const quizzes: InsertQuiz[] = [];

    for (const category of categories.slice(0, count)) {
      const quiz = await generateQuizForCategory(category);
      quizzes.push(quiz);
    }

    return quizzes;
  } catch (error) {
    console.error('Error generating quizzes:', error);
    throw new Error('Failed to generate quizzes');
  }
}

async function generateQuizForCategory(category: string): Promise<InsertQuiz> {
  const prompt = `Generate a single multiple-choice quiz question about ${category}.
  
Requirements:
- Question should be interesting and educational
- Provide exactly 4 answer options
- Indicate which option is correct (0-3)
- Include a helpful hint that doesn't give away the answer
- Make it appropriate for general knowledge

Respond ONLY with valid JSON in this exact format (no markdown, no code blocks):
{
  "question": "Your question here?",
  "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
  "correctAnswer": 1,
  "hint": "A subtle hint that helps without revealing the answer"
}`;

  const completion = await openai.chat.completions.create({
    model: 'gpt-3.5-turbo',
    messages: [
      {
        role: 'system',
        content: 'You are a quiz generator that creates educational multiple-choice questions. Always respond with valid JSON only, no additional text or formatting.',
      },
      {
        role: 'user',
        content: prompt,
      },
    ],
    temperature: 0.8,
  });

  const content = completion.choices[0]?.message?.content;
  if (!content) {
    throw new Error('No response from OpenAI');
  }

  try {
    const generated: GeneratedQuiz = JSON.parse(content.trim());
    
    return {
      questionText: generated.question,
      options: generated.options,
      correctAnswer: generated.correctAnswer,
      category,
      hint: generated.hint,
    };
  } catch (parseError) {
    console.error('Failed to parse OpenAI response:', content);
    throw new Error('Invalid quiz format from OpenAI');
  }
}

export async function generateQuizzesForDate(
  date: string,
  categories: string[]
): Promise<InsertQuiz[]> {
  const quizzes = await generateDailyQuizzes(categories, 5);
  return quizzes;
}
