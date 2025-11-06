import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, BookOpen, Clock, Target } from 'lucide-react';

interface PracticeMenuProps {
  onBack: () => void;
  onStart: (config: PracticeConfig) => void;
}

export interface PracticeConfig {
  topic: 'equations' | 'functions' | 'mixed';
  difficulty: 'easy' | 'medium' | 'hard';
  timerEnabled: boolean;
  questionCount: number;
}

export const PracticeMenu = ({ onBack, onStart }: PracticeMenuProps) => {
  const [topic, setTopic] = useState<'equations' | 'functions' | 'mixed'>('mixed');
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [timerEnabled, setTimerEnabled] = useState(true);
  const [questionCount, setQuestionCount] = useState(10);

  const handleStart = () => {
    onStart({
      topic,
      difficulty,
      timerEnabled,
      questionCount,
    });
  };

  return (
    <div className="min-h-screen p-4 relative overflow-hidden animate-fade-in">
      {/* Background */}
      <div 
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: 'url(/home-background.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button onClick={onBack} variant="outline" className="border-accent/30">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <h1 className="text-4xl font-bold text-foreground animate-float flex items-center gap-3">
            <BookOpen className="w-8 h-8" />
            Practice Mode
          </h1>
        </div>

        <Card className="p-8 bg-card/90 backdrop-blur border-2 border-accent/30">
          <div className="space-y-8">
            {/* Topic Selection */}
            <div>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Target className="w-6 h-6" />
                Topic Selection
              </h2>
              <div className="grid grid-cols-3 gap-4">
                {(['equations', 'functions', 'mixed'] as const).map((t) => (
                  <Button
                    key={t}
                    onClick={() => setTopic(t)}
                    variant={topic === t ? 'default' : 'outline'}
                    className={`h-20 text-lg ${
                      topic === t 
                        ? 'bg-gradient-primary shadow-glow' 
                        : 'border-accent/30 hover:bg-accent/10'
                    }`}
                  >
                    {t === 'equations' ? 'Rational Equations' : t === 'functions' ? 'Rational Functions' : 'Mixed'}
                  </Button>
                ))}
              </div>
            </div>

            {/* Difficulty Selection */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Difficulty</h2>
              <div className="grid grid-cols-3 gap-4">
                {(['easy', 'medium', 'hard'] as const).map((d) => (
                  <Button
                    key={d}
                    onClick={() => setDifficulty(d)}
                    variant={difficulty === d ? 'default' : 'outline'}
                    className={`h-16 text-lg capitalize ${
                      difficulty === d 
                        ? 'bg-gradient-primary shadow-glow' 
                        : 'border-accent/30 hover:bg-accent/10'
                    }`}
                  >
                    {d}
                    <span className="block text-xs mt-1 opacity-80">
                      {d === 'easy' ? 'Simple equations, small coefficients' :
                       d === 'medium' ? 'Moderate complexity, multi-step' :
                       'Multi-step, larger coefficients'}
                    </span>
                  </Button>
                ))}
              </div>
            </div>

            {/* Timer Option */}
            <div>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Clock className="w-6 h-6" />
                Timer
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <Button
                  onClick={() => setTimerEnabled(true)}
                  variant={timerEnabled ? 'default' : 'outline'}
                  className={`h-16 text-lg ${
                    timerEnabled 
                      ? 'bg-gradient-primary shadow-glow' 
                      : 'border-accent/30 hover:bg-accent/10'
                  }`}
                >
                  Timer On
                  <span className="block text-xs mt-1 opacity-80">
                    {difficulty === 'easy' ? '12 min' : difficulty === 'medium' ? '10 min' : '7 min'}
                  </span>
                </Button>
                <Button
                  onClick={() => setTimerEnabled(false)}
                  variant={!timerEnabled ? 'default' : 'outline'}
                  className={`h-16 text-lg ${
                    !timerEnabled 
                      ? 'bg-gradient-primary shadow-glow' 
                      : 'border-accent/30 hover:bg-accent/10'
                  }`}
                >
                  Timer Off
                  <span className="block text-xs mt-1 opacity-80">
                    Untimed practice
                  </span>
                </Button>
              </div>
            </div>

            {/* Number of Questions */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Number of Questions</h2>
              <div className="grid grid-cols-3 gap-4">
                {[5, 10, 20].map((count) => (
                  <Button
                    key={count}
                    onClick={() => setQuestionCount(count)}
                    variant={questionCount === count ? 'default' : 'outline'}
                    className={`h-16 text-xl ${
                      questionCount === count 
                        ? 'bg-gradient-primary shadow-glow' 
                        : 'border-accent/30 hover:bg-accent/10'
                    }`}
                  >
                    {count} Questions
                  </Button>
                ))}
              </div>
            </div>

            {/* Start Button */}
            <Button
              onClick={handleStart}
              className="w-full bg-gradient-primary hover:shadow-glow text-xl py-6 font-bold mt-8"
              size="lg"
            >
              Start Practice Session
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

