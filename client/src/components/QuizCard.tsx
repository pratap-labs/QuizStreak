import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, Lightbulb } from 'lucide-react';

interface QuizCardProps {
  question: string;
  options: string[];
  category: string;
  onSubmit: (answer: number) => void;
  hint?: string;
}

export function QuizCard({ question, options, category, onSubmit, hint }: QuizCardProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);

  const handleSubmit = () => {
    if (selected !== null) {
      onSubmit(selected);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Card className="p-8 space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <Badge variant="secondary" className="mb-4" data-testid="badge-category">
              {category}
            </Badge>
            <h2 className="text-2xl font-display font-semibold text-foreground leading-tight">
              {question}
            </h2>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span className="text-sm font-medium" data-testid="text-timer">30s</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {options.map((option, index) => (
            <button
              key={index}
              className={`p-4 rounded-lg border-2 text-left transition-all hover-elevate active-elevate-2 ${
                selected === index
                  ? 'border-primary bg-primary/5'
                  : 'border-border'
              }`}
              onClick={() => setSelected(index)}
              data-testid={`option-${index}`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                  selected === index
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-muted-foreground/30'
                }`}>
                  {selected === index && (
                    <div className="w-2 h-2 rounded-full bg-primary-foreground" />
                  )}
                </div>
                <span className="text-base font-medium">{option}</span>
              </div>
            </button>
          ))}
        </div>

        {hint && (
          <div className="space-y-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowHint(!showHint)}
              className="gap-2"
              data-testid="button-hint"
            >
              <Lightbulb className="w-4 h-4" />
              {showHint ? 'Hide Hint' : 'Show Hint'}
            </Button>
            {showHint && (
              <div className="p-3 rounded-lg bg-chart-3/10 border border-chart-3/20">
                <p className="text-sm text-muted-foreground" data-testid="text-hint">{hint}</p>
              </div>
            )}
          </div>
        )}
      </Card>

      <Button
        size="lg"
        className="w-full"
        disabled={selected === null}
        onClick={handleSubmit}
        data-testid="button-submit-answer"
      >
        Submit Answer
      </Button>
    </div>
  );
}
