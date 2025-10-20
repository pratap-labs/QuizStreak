import { ScoreDisplay } from '../ScoreDisplay';

export default function ScoreDisplayExample() {
  return (
    <div className="p-6">
      <ScoreDisplay
        isCorrect={true}
        correctAnswer="Paris"
        pointsEarned={10}
        streak={5}
        onContinue={() => console.log('Continue clicked')}
      />
    </div>
  );
}
