import { Leaderboard } from '@/components/Leaderboard';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function LeaderboardPage() {
  const mockEntries = [
    { id: '1', name: 'Sarah Johnson', score: 950, rank: 1 },
    { id: '2', name: 'Mike Chen', score: 920, rank: 2 },
    { id: '3', name: 'Alex Rivera', score: 890, rank: 3 },
    { id: '4', name: 'You', score: 850, rank: 4, isCurrentUser: true },
    { id: '5', name: 'Emma Wilson', score: 820, rank: 5 },
    { id: '6', name: 'James Lee', score: 800, rank: 6 },
    { id: '7', name: 'Lisa Park', score: 780, rank: 7 },
    { id: '8', name: 'Tom Brown', score: 760, rank: 8 },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="flex items-center justify-between p-4 border-b border-border">
        <h1 className="text-xl font-display font-semibold text-foreground">
          Leaderboard
        </h1>
        <ThemeToggle />
      </header>
      
      <main className="p-6">
        <Leaderboard entries={mockEntries} />
      </main>
    </div>
  );
}
