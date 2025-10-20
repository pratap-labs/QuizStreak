import { Profile } from '../Profile';

export default function ProfileExample() {
  const mockBadges = [
    { id: 'streak-5', name: '5 Day Streak', description: '5 days in a row', earned: true, icon: 'flame' },
    { id: 'quiz-10', name: '10 Quizzes', description: 'Complete 10 quizzes', earned: true, icon: 'target' },
    { id: 'perfect', name: 'Perfect Score', description: 'Get 100% on a quiz', earned: true, icon: 'star' },
    { id: 'streak-30', name: '30 Day Streak', description: '30 days in a row', earned: false, icon: 'fire' },
  ];

  return (
    <div className="p-6">
      <Profile
        name="Alex Johnson"
        totalPoints={1250}
        currentStreak={7}
        quizzesCompleted={15}
        badges={mockBadges}
      />
    </div>
  );
}
