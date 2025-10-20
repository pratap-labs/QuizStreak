import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, XCircle, TrendingUp } from 'lucide-react';

interface ScoreDisplayProps {
  isCorrect: boolean;
  correctAnswer: string;
  pointsEarned: number;
  streak: number;
  onContinue: () => void;
}

export function ScoreDisplay({
  isCorrect,
  correctAnswer,
  pointsEarned,
  streak,
  onContinue,
}: ScoreDisplayProps) {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Card className="p-8 space-y-6 text-center">
        <div className="space-y-4">
          {isCorrect ? (
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-chart-2/10">
              <CheckCircle2 className="w-12 h-12 text-chart-2" />
            </div>
          ) : (
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-destructive/10">
              <XCircle className="w-12 h-12 text-destructive" />
            </div>
          )}

          <div className="space-y-2">
            <h2 className="text-3xl font-display font-semibold text-foreground" data-testid="text-result">
              {isCorrect ? 'Correct!' : 'Not quite!'}
            </h2>
            {!isCorrect && (
              <p className="text-muted-foreground">
                The correct answer was: <span className="font-semibold text-foreground">{correctAnswer}</span>
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4">
          <div className="p-4 rounded-lg bg-card">
            <div className="text-3xl font-display font-bold text-chart-4" data-testid="text-points">
              +{pointsEarned}
            </div>
            <div className="text-sm text-muted-foreground">Points</div>
          </div>
          <div className="p-4 rounded-lg bg-card">
            <div className="flex items-center justify-center gap-2">
              <span className="text-3xl font-display font-bold text-chart-5" data-testid="text-streak">
                {streak}
              </span>
              <TrendingUp className="w-5 h-5 text-chart-5" />
            </div>
            <div className="text-sm text-muted-foreground">Day Streak</div>
          </div>
        </div>
      </Card>

      <Button
        size="lg"
        className="w-full"
        onClick={onContinue}
        data-testid="button-continue"
      >
        Continue
      </Button>
    </div>
  );
}
