import { Profile } from '@/components/Profile';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Button } from '@/components/ui/button';
import { useQuery } from '@tanstack/react-query';
import { LogOut } from 'lucide-react';

export default function ProfilePage() {
  const { data: profile, isLoading } = useQuery({
    queryKey: ['/api/profile'],
  });

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="flex items-center justify-between p-4 border-b border-border">
        <h1 className="text-xl font-display font-semibold text-foreground">
          Profile
        </h1>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => window.location.href = '/api/logout'}
            data-testid="button-logout"
          >
            <LogOut className="h-5 w-5" />
          </Button>
        </div>
      </header>
      
      <main className="p-6">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center space-y-4">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
              <p className="text-muted-foreground">Loading profile...</p>
            </div>
          </div>
        ) : profile ? (
          <Profile
            name={profile.user.name}
            totalPoints={profile.totalPoints}
            currentStreak={profile.currentStreak}
            quizzesCompleted={profile.quizzesCompleted}
            badges={profile.badges}
          />
        ) : null}
      </main>
    </div>
  );
}
