import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, Zap, Flame } from "lucide-react";
import { Difficulty } from "@/lib/equationGenerator";

type DifficultySelectionProps = {
  levelName: string;
  onSelect: (difficulty: Difficulty) => void;
  onBack: () => void;
};

export const DifficultySelection = ({ levelName, onSelect, onBack }: DifficultySelectionProps) => {
  const difficulties = [
    {
      id: 'easy' as Difficulty,
      name: 'Easy',
      icon: Clock,
      time: '10 minutes',
      gems: '+5-10',
      color: 'text-success',
      description: 'Perfect for beginners, simple equations with plenty of time',
    },
    {
      id: 'medium' as Difficulty,
      name: 'Medium',
      icon: Zap,
      time: '7 minutes',
      gems: '+10-15',
      color: 'text-accent',
      description: 'Balanced challenge with moderate complexity',
    },
    {
      id: 'hard' as Difficulty,
      name: 'Hard',
      icon: Flame,
      time: '5 minutes',
      gems: '+15-20',
      color: 'text-destructive',
      description: 'Expert level, complex equations and limited time',
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-primary/20 px-4 py-8">
      <div className="max-w-5xl w-full">
        <Button
          onClick={onBack}
          variant="ghost"
          className="mb-6 text-muted-foreground hover:text-foreground"
        >
          ← Back to Portals
        </Button>

        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-foreground">
          {levelName}
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg">
          Choose your challenge level
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {difficulties.map((diff) => {
            const Icon = diff.icon;
            return (
              <Card
                key={diff.id}
                className="border-2 border-border hover:border-primary/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] transition-all duration-300 cursor-pointer hover:scale-105"
                onClick={() => onSelect(diff.id)}
              >
                <div className="p-6 bg-card flex flex-col items-center text-center h-full">
                  <Icon className={`w-16 h-16 mb-4 ${diff.color}`} />
                  
                  <h3 className="text-2xl font-bold text-foreground mb-2">{diff.name}</h3>
                  
                  <div className="space-y-3 mb-6 flex-grow">
                    <div className="flex items-center justify-center gap-2 text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>{diff.time}</span>
                    </div>
                    
                    <p className="text-sm text-muted-foreground">{diff.description}</p>
                  </div>

                  <div className="bg-accent/20 px-4 py-2 rounded-lg border border-accent/50">
                    <p className="text-sm text-muted-foreground">Reward</p>
                    <p className="text-xl font-bold text-accent">{diff.gems} gems</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};
