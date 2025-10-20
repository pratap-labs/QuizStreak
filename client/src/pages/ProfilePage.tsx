import { Profile } from '@/components/Profile';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function ProfilePage() {
  const mockBadges = [
    { id: 'streak-5', name: '5 Day Streak', description: '5 days in a row', earned: true, icon: 'flame' },
    { id: 'quiz-10', name: '10 Quizzes', description: 'Complete 10 quizzes', earned: true, icon: 'target' },
    { id: 'perfect', name: 'Perfect Score', description: 'Get 100% correct', earned: true, icon: 'star' },
    { id: 'streak-30', name: '30 Day Streak', description: '30 days in a row', earned: false, icon: 'fire' },
    { id: 'quiz-50', name: '50 Quizzes', description: 'Complete 50 quizzes', earned: false, icon: 'target' },
    { id: 'streak-100', name: '100 Day Streak', description: '100 days in a row', earned: false, icon: 'fire' },
    { id: 'top-10', name: 'Top 10', description: 'Reach top 10 on leaderboard', earned: false, icon: 'trophy' },
    { id: 'expert', name: 'Quiz Expert', description: 'Complete 100 quizzes', earned: false, icon: 'star' },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="flex items-center justify-between p-4 border-b border-border">
        <h1 className="text-xl font-display font-semibold text-foreground">
          Profile
        </h1>
        <ThemeToggle />
      </header>
      
      <main className="p-6">
        <Profile
          name="Alex Johnson"
          totalPoints={1250}
          currentStreak={7}
          quizzesCompleted={15}
          badges={mockBadges}
        />
      </main>
    </div>
  );
}
