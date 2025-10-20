import { QuizCard } from '../QuizCard';

export default function QuizCardExample() {
  return (
    <div className="p-6">
      <QuizCard
        question="What is the capital of France?"
        options={['London', 'Paris', 'Berlin', 'Madrid']}
        category="Geography"
        hint="It's known as the City of Light"
        onSubmit={(answer) => console.log('Selected answer:', answer)}
      />
    </div>
  );
}
