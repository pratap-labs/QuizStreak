import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';

interface OnboardingWelcomeProps {
  onContinue: () => void;
}

export function OnboardingWelcome({ onContinue }: OnboardingWelcomeProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-primary/5 to-background px-6">
      <div className="max-w-md mx-auto text-center space-y-8">
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary/10 mb-4">
          <Sparkles className="w-12 h-12 text-primary" />
        </div>
        
        <div className="space-y-4">
          <h1 className="text-5xl font-display font-semibold text-foreground">
            Daily Quiz
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Challenge yourself with daily quizzes, track your streaks, and compete with others!
          </p>
        </div>

        <div className="space-y-3 pt-4">
          <Button
            size="lg"
            className="w-full"
            onClick={onContinue}
            data-testid="button-get-started"
          >
            Get Started
          </Button>
          <p className="text-sm text-muted-foreground">
            Free to play · New quizzes daily
          </p>
        </div>
      </div>
    </div>
  );
}
