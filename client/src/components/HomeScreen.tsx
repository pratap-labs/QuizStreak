import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Flame, Zap, Calendar, Play } from 'lucide-react';

interface HomeScreenProps {
  userName: string;
  streak: number;
  points: number;
  hasCompletedToday: boolean;
  onStartQuiz: () => void;
}

export function HomeScreen({
  userName,
  streak,
  points,
  hasCompletedToday,
  onStartQuiz,
}: HomeScreenProps) {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-display font-semibold text-foreground">
          Welcome back, {userName}!
        </h1>
        <p className="text-muted-foreground">
          {hasCompletedToday
            ? "Great job today! Come back tomorrow for a new quiz."
            : "Ready for today's challenge?"}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card className="p-6 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-chart-5/10 flex items-center justify-center">
              <Flame className="w-5 h-5 text-chart-5" />
            </div>
            <div>
              <div className="text-2xl font-display font-bold text-foreground" data-testid="text-home-streak">
                {streak}
              </div>
              <div className="text-sm text-muted-foreground">Day Streak</div>
            </div>
          </div>
        </Card>

        <Card className="p-6 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-chart-4/10 flex items-center justify-center">
              <Zap className="w-5 h-5 text-chart-4" />
            </div>
            <div>
              <div className="text-2xl font-display font-bold text-foreground" data-testid="text-home-points">
                {points}
              </div>
              <div className="text-sm text-muted-foreground">Total Points</div>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-8 text-center space-y-6 bg-gradient-to-br from-primary/10 to-background">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span className="text-sm font-medium">
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                month: 'long', 
                day: 'numeric' 
              })}
            </span>
          </div>
          <h2 className="text-2xl font-display font-semibold text-foreground">
            Daily Quiz
          </h2>
          <p className="text-muted-foreground">
            Test your knowledge with today's questions
          </p>
        </div>

        {hasCompletedToday ? (
          <div className="space-y-3">
            <Badge variant="secondary" className="text-base px-4 py-2">
              Completed ✓
            </Badge>
            <p className="text-sm text-muted-foreground">
              Come back tomorrow for a new quiz!
            </p>
          </div>
        ) : (
          <Button
            size="lg"
            className="gap-2"
            onClick={onStartQuiz}
            data-testid="button-start-quiz"
          >
            <Play className="w-5 h-5" />
            Start Today's Quiz
          </Button>
        )}
      </Card>
    </div>
  );
}
