import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Trophy, Medal, Award } from 'lucide-react';

interface LeaderboardEntry {
  id: string;
  name: string;
  score: number;
  rank: number;
  isCurrentUser?: boolean;
}

interface LeaderboardProps {
  entries: LeaderboardEntry[];
}

export function Leaderboard({ entries }: LeaderboardProps) {
  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="w-5 h-5 text-chart-4" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-muted-foreground" />;
    if (rank === 3) return <Award className="w-5 h-5 text-chart-3" />;
    return null;
  };

  const getRankBadgeColor = (rank: number) => {
    if (rank === 1) return 'bg-gradient-to-br from-chart-4/20 to-chart-4/5';
    if (rank === 2) return 'bg-gradient-to-br from-muted/20 to-muted/5';
    if (rank === 3) return 'bg-gradient-to-br from-chart-3/20 to-chart-3/5';
    return '';
  };

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <div className="text-center space-y-2 mb-6">
        <h2 className="text-2xl font-display font-semibold text-foreground">
          Today's Leaderboard
        </h2>
        <p className="text-muted-foreground">
          Top performers for {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
        </p>
      </div>

      <div className="space-y-2">
        {entries.map((entry) => (
          <Card
            key={entry.id}
            className={`p-4 ${
              entry.isCurrentUser ? 'ring-2 ring-primary bg-primary/5' : ''
            } ${getRankBadgeColor(entry.rank)}`}
            data-testid={`leaderboard-entry-${entry.rank}`}
          >
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-card flex-shrink-0">
                {getRankIcon(entry.rank) || (
                  <span className="text-lg font-display font-semibold text-muted-foreground">
                    {entry.rank}
                  </span>
                )}
              </div>

              <Avatar className="w-10 h-10">
                <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                  {entry.name.substring(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-foreground truncate" data-testid={`text-name-${entry.rank}`}>
                    {entry.name}
                  </p>
                  {entry.isCurrentUser && (
                    <Badge variant="secondary" className="text-xs">You</Badge>
                  )}
                </div>
              </div>

              <div className="text-right">
                <p className="text-xl font-display font-bold text-primary" data-testid={`text-score-${entry.rank}`}>
                  {entry.score}
                </p>
                <p className="text-xs text-muted-foreground">points</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
