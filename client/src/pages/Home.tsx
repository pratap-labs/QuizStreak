import { useLocation } from 'wouter';
import { HomeScreen } from '@/components/HomeScreen';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useAuth } from '@/hooks/useAuth';
import { useQuery } from '@tanstack/react-query';

export default function Home() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  
  const { data: dailyQuiz } = useQuery({
    queryKey: ['/api/quiz/daily'],
  });

  const userName = user?.firstName || 'there';
  const hasCompletedToday = dailyQuiz?.completed || false;
  
  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="flex items-center justify-between p-4 border-b border-border">
        <h1 className="text-xl font-display font-semibold text-foreground">
          Daily Quiz
        </h1>
        <ThemeToggle />
      </header>
      
      <main className="p-6">
        <HomeScreen
          userName={userName}
          streak={user?.streak || 0}
          points={user?.totalPoints || 0}
          hasCompletedToday={hasCompletedToday}
          onStartQuiz={() => setLocation('/quiz')}
        />
      </main>
    </div>
  );
}
