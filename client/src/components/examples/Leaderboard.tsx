import { Leaderboard } from '../Leaderboard';

export default function LeaderboardExample() {
  const mockEntries = [
    { id: '1', name: 'Sarah Johnson', score: 950, rank: 1 },
    { id: '2', name: 'Mike Chen', score: 920, rank: 2 },
    { id: '3', name: 'Alex Rivera', score: 890, rank: 3 },
    { id: '4', name: 'You', score: 850, rank: 4, isCurrentUser: true },
    { id: '5', name: 'Emma Wilson', score: 820, rank: 5 },
  ];

  return (
    <div className="p-6">
      <Leaderboard entries={mockEntries} />
    </div>
  );
}
