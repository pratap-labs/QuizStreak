import { useState } from 'react';
import { QuizCard } from '@/components/QuizCard';
import { ScoreDisplay } from '@/components/ScoreDisplay';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useLocation } from 'wouter';

export default function Quiz() {
  const [, setLocation] = useLocation();
  const [showScore, setShowScore] = useState(false);
  const [isCorrect] = useState(true);

  const handleSubmit = (answer: number) => {
    console.log('Answer submitted:', answer);
    setShowScore(true);
  };

  const handleContinue = () => {
    setLocation('/');
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="flex items-center justify-between p-4 border-b border-border">
        <div>
          <h1 className="text-xl font-display font-semibold text-foreground">
            Daily Quiz
          </h1>
          <p className="text-sm text-muted-foreground">Question 1 of 5</p>
        </div>
        <ThemeToggle />
      </header>
      
      <main className="p-6">
        {showScore ? (
          <ScoreDisplay
            isCorrect={isCorrect}
            correctAnswer="Paris"
            pointsEarned={10}
            streak={8}
            onContinue={handleContinue}
          />
        ) : (
          <QuizCard
            question="What is the capital of France?"
            options={['London', 'Paris', 'Berlin', 'Madrid']}
            category="Geography"
            hint="It's known as the City of Light"
            onSubmit={handleSubmit}
          />
        )}
      </main>
    </div>
  );
}
