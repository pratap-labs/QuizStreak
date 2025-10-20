import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Flame, Zap, Target, Award, Lock } from 'lucide-react';

interface ProfileProps {
  name: string;
  totalPoints: number;
  currentStreak: number;
  quizzesCompleted: number;
  badges: Array<{
    id: string;
    name: string;
    description: string;
    earned: boolean;
    icon: string;
  }>;
}

export function Profile({
  name,
  totalPoints,
  currentStreak,
  quizzesCompleted,
  badges,
}: ProfileProps) {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Card className="p-6">
        <div className="flex items-center gap-4">
          <Avatar className="w-20 h-20 ring-2 ring-primary">
            <AvatarFallback className="text-2xl font-display font-semibold bg-primary/10 text-primary">
              {name.substring(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h2 className="text-2xl font-display font-semibold text-foreground" data-testid="text-profile-name">
              {name}
            </h2>
            <p className="text-muted-foreground">Quiz Enthusiast</p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-3 gap-4">
        <Card className="p-4 text-center space-y-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-chart-4/10">
            <Zap className="w-6 h-6 text-chart-4" />
          </div>
          <div>
            <div className="text-2xl font-display font-bold text-foreground" data-testid="text-total-points">
              {totalPoints}
            </div>
            <div className="text-xs text-muted-foreground">Total Points</div>
          </div>
        </Card>

        <Card className="p-4 text-center space-y-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-chart-5/10">
            <Flame className="w-6 h-6 text-chart-5" />
          </div>
          <div>
            <div className="text-2xl font-display font-bold text-foreground" data-testid="text-current-streak">
              {currentStreak}
            </div>
            <div className="text-xs text-muted-foreground">Day Streak</div>
          </div>
        </Card>

        <Card className="p-4 text-center space-y-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
            <Target className="w-6 h-6 text-primary" />
          </div>
          <div>
            <div className="text-2xl font-display font-bold text-foreground" data-testid="text-quizzes-completed">
              {quizzesCompleted}
            </div>
            <div className="text-xs text-muted-foreground">Quizzes</div>
          </div>
        </Card>
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-display font-semibold text-foreground">
          Achievements
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {badges.map((badge) => (
            <Card
              key={badge.id}
              className={`p-4 text-center space-y-2 ${
                !badge.earned ? 'opacity-40' : ''
              }`}
              data-testid={`badge-${badge.id}`}
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full relative ${
                badge.earned ? 'bg-gradient-to-br from-chart-4/20 to-chart-4/5' : 'bg-muted'
              }`}>
                {badge.earned ? (
                  <Award className="w-8 h-8 text-chart-4" />
                ) : (
                  <Lock className="w-8 h-8 text-muted-foreground" />
                )}
              </div>
              <div>
                <div className="text-sm font-semibold text-foreground">
                  {badge.name}
                </div>
                <div className="text-xs text-muted-foreground">
                  {badge.description}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
