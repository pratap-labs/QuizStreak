import { Leaderboard } from '@/components/Leaderboard';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useQuery } from '@tanstack/react-query';

export default function LeaderboardPage() {
  const { data: entries = [], isLoading } = useQuery({
    queryKey: ['/api/leaderboard'],
  });

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="flex items-center justify-between p-4 border-b border-border">
        <h1 className="text-xl font-display font-semibold text-foreground">
          Leaderboard
        </h1>
        <ThemeToggle />
      </header>
      
      <main className="p-6">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center space-y-4">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
              <p className="text-muted-foreground">Loading leaderboard...</p>
            </div>
          </div>
        ) : (
          <Leaderboard entries={entries} />
        )}
      </main>
    </div>
  );
}
