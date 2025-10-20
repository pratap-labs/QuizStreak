import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { BookOpen, FlaskConical, Globe, Dumbbell, Music, Film, Code, Palette } from 'lucide-react';
import { Check } from 'lucide-react';

interface InterestSelectionProps {
  onComplete: (interests: string[]) => void;
}

const categories = [
  { id: 'science', name: 'Science', icon: FlaskConical },
  { id: 'history', name: 'History', icon: Globe },
  { id: 'sports', name: 'Sports', icon: Dumbbell },
  { id: 'music', name: 'Music', icon: Music },
  { id: 'movies', name: 'Movies', icon: Film },
  { id: 'technology', name: 'Technology', icon: Code },
  { id: 'art', name: 'Art', icon: Palette },
  { id: 'literature', name: 'Literature', icon: BookOpen },
];

export function InterestSelection({ onComplete }: InterestSelectionProps) {
  const [selected, setSelected] = useState<string[]>([]);

  const toggleCategory = (id: string) => {
    setSelected(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-background px-6 py-8">
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-display font-semibold text-foreground">
            Choose Your Interests
          </h2>
          <p className="text-muted-foreground">
            Select topics you'd like to be quizzed on
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map(({ id, name, icon: Icon }) => {
            const isSelected = selected.includes(id);
            return (
              <Card
                key={id}
                className={`relative p-6 cursor-pointer transition-all hover-elevate active-elevate-2 ${
                  isSelected ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => toggleCategory(id)}
                data-testid={`category-${id}`}
              >
                {isSelected && (
                  <div className="absolute top-2 right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-primary-foreground" />
                  </div>
                )}
                <div className="flex flex-col items-center gap-3 text-center">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    isSelected ? 'bg-primary/10' : 'bg-muted'
                  }`}>
                    <Icon className={`w-6 h-6 ${isSelected ? 'text-primary' : 'text-muted-foreground'}`} />
                  </div>
                  <span className={`text-sm font-medium ${
                    isSelected ? 'text-foreground' : 'text-muted-foreground'
                  }`}>
                    {name}
                  </span>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 pt-4">
          <Button
            size="lg"
            className="w-full"
            disabled={selected.length === 0}
            onClick={() => onComplete(selected)}
            data-testid="button-continue"
          >
            Continue {selected.length > 0 && `(${selected.length} selected)`}
          </Button>
          <p className="text-sm text-muted-foreground text-center">
            You can change this anytime in settings
          </p>
        </div>
      </div>
    </div>
  );
}
