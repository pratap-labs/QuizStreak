import { useState } from 'react';
import { useLocation } from 'wouter';
import { HomeScreen } from '@/components/HomeScreen';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function Home() {
  const [, setLocation] = useLocation();
  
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
          userName="Alex"
          streak={7}
          points={1250}
          hasCompletedToday={false}
          onStartQuiz={() => setLocation('/quiz')}
        />
      </main>
    </div>
  );
}
