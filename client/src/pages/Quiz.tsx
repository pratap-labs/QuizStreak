import { useState } from 'react';
import { QuizCard } from '@/components/QuizCard';
import { ScoreDisplay } from '@/components/ScoreDisplay';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useLocation } from 'wouter';
import { useQuery, useMutation } from '@tanstack/react-query';
import { apiRequest, queryClient } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import type { Quiz as QuizType } from '@shared/schema';

export default function Quiz() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [scoreResult, setScoreResult] = useState<any>(null);

  const { data: dailyQuizData, isLoading } = useQuery({
    queryKey: ['/api/quiz/daily'],
  });

  const submitMutation = useMutation({
    mutationFn: async ({ quizId, selectedOption }: { quizId: string; selectedOption: number }) => {
      return await apiRequest('/api/quiz/submit', {
        method: 'POST',
        body: JSON.stringify({ quizId, selectedOption }),
        headers: { 'Content-Type': 'application/json' },
      });
    },
    onSuccess: (data) => {
      setScoreResult(data);
      queryClient.invalidateQueries({ queryKey: ['/api/auth/user'] });
      queryClient.invalidateQueries({ queryKey: ['/api/quiz/daily'] });
    },
    onError: () => {
      toast({
        title: 'Error',
        description: 'Failed to submit answer. Please try again.',
        variant: 'destructive',
      });
    },
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-muted-foreground">Loading quiz...</p>
        </div>
      </div>
    );
  }

  if (dailyQuizData?.completed) {
    setLocation('/');
    return null;
  }

  const quizzes: QuizType[] = dailyQuizData?.quizzes || [];
  const currentQuiz = quizzes[currentQuizIndex];

  if (!currentQuiz) {
    setLocation('/');
    return null;
  }

  const handleSubmit = (answer: number) => {
    submitMutation.mutate({ quizId: currentQuiz.id, selectedOption: answer });
  };

  const handleContinue = () => {
    setScoreResult(null);
    if (currentQuizIndex < quizzes.length - 1) {
      setCurrentQuizIndex(currentQuizIndex + 1);
    } else {
      setLocation('/');
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="flex items-center justify-between p-4 border-b border-border">
        <div>
          <h1 className="text-xl font-display font-semibold text-foreground">
            QuizStreak
          </h1>
          <p className="text-sm text-muted-foreground">
            Question {currentQuizIndex + 1} of {quizzes.length}
          </p>
        </div>
        <ThemeToggle />
      </header>
      
      <main className="p-6">
        {scoreResult ? (
          <ScoreDisplay
            isCorrect={scoreResult.isCorrect}
            correctAnswer={scoreResult.correctAnswer}
            pointsEarned={scoreResult.pointsEarned}
            streak={scoreResult.streak}
            onContinue={handleContinue}
          />
        ) : (
          <QuizCard
            question={currentQuiz.questionText}
            options={currentQuiz.options}
            category={currentQuiz.category}
            hint={currentQuiz.hint || undefined}
            onSubmit={handleSubmit}
          />
        )}
      </main>
    </div>
  );
}
