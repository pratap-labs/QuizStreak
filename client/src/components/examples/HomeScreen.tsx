import { HomeScreen } from '../HomeScreen';

export default function HomeScreenExample() {
  return (
    <div className="p-6">
      <HomeScreen
        userName="Alex"
        streak={7}
        points={1250}
        hasCompletedToday={false}
        onStartQuiz={() => console.log('Start quiz clicked')}
      />
    </div>
  );
}
