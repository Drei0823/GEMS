import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Clock, Lightbulb, CheckCircle, XCircle, Trophy } from "lucide-react";
import { Difficulty, generateMultipleEquations, checkAnswer, Equation } from "@/lib/equationGenerator";
import { toast } from "sonner";
import dungeonBg from "@/assets/dungeon-bg.jpg";

type Level1DungeonProps = {
  difficulty: Difficulty;
  onComplete: (gemsEarned: number) => void;
  onExit: () => void;
};

export const Level1Dungeon = ({ difficulty, onComplete, onExit }: Level1DungeonProps) => {
  const [equations] = useState<Equation[]>(() => generateMultipleEquations(5, difficulty));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [timeLeft, setTimeLeft] = useState(() => {
    return difficulty === 'easy' ? 600 : difficulty === 'medium' ? 420 : 300;
  });
  const [isComplete, setIsComplete] = useState(false);

  const currentEquation = equations[currentIndex];
  const progress = ((currentIndex) / equations.length) * 100;
  const gemsReward = difficulty === 'easy' ? 5 : difficulty === 'medium' ? 10 : 15;

  // Timer
  useEffect(() => {
    if (isComplete || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          toast.error("Time's up! The dungeon gate remains sealed.");
          setTimeout(() => onExit(), 2000);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isComplete, timeLeft, onExit]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSubmit = () => {
    if (!userAnswer.trim()) {
      toast.error("Please enter an answer!");
      return;
    }

    const isCorrect = checkAnswer(userAnswer, currentEquation.answer);

    if (isCorrect) {
      toast.success("Correct! The runes glow brighter.");
      
      if (currentIndex + 1 >= equations.length) {
        // Level complete!
        setIsComplete(true);
        setTimeout(() => {
          onComplete(gemsReward);
        }, 1500);
      } else {
        setCurrentIndex(currentIndex + 1);
        setUserAnswer("");
        setAttempts(0);
        setShowHint(false);
      }
    } else {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      
      if (newAttempts >= 3) {
        setShowHint(true);
        toast("Need help? A hint has appeared!", { icon: "💡" });
      } else {
        toast.error(`Not quite right. ${3 - newAttempts} attempts remaining.`);
      }
    }
  };

  const handleHint = () => {
    setShowHint(true);
    toast("Hint revealed! Study the steps carefully.", { icon: "📖" });
  };

  if (isComplete) {
    return (
      <div 
        className="min-h-screen flex items-center justify-center relative"
        style={{
          backgroundImage: `url(${dungeonBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" />
        
        <Card className="relative z-10 max-w-2xl w-full mx-4 border-2 border-accent shadow-[0_0_50px_rgba(251,191,36,0.6)] bg-card/90 backdrop-blur-sm">
          <div className="p-8 text-center space-y-6">
            <Trophy className="w-24 h-24 mx-auto text-accent animate-pulse-glow" />
            <h2 className="text-4xl font-bold text-foreground">Victory!</h2>
            <p className="text-xl text-muted-foreground">
              The Dungeon of Equations has yielded its secrets. You've earned Gems of Wisdom!
            </p>
            <div className="text-5xl font-bold text-accent">+{gemsReward} Gems</div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div 
      className="min-h-screen relative"
      style={{
        backgroundImage: `url(${dungeonBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" />
      
      <div className="relative z-10 p-6 min-h-screen flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <Button onClick={onExit} variant="ghost" className="text-muted-foreground hover:text-foreground">
            ← Exit Dungeon
          </Button>
          
          <div className="flex items-center gap-4">
            <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${
              timeLeft < 60 ? 'bg-destructive/20 text-destructive' : 'bg-primary/20 text-primary'
            }`}>
              <Clock className="w-5 h-5" />
              <span className="font-mono text-lg font-bold">{formatTime(timeLeft)}</span>
            </div>
          </div>
        </div>

        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-muted-foreground">Question {currentIndex + 1} of {equations.length}</span>
            <span className="text-sm text-muted-foreground">{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Main content */}
        <div className="flex-grow flex items-center justify-center">
          <Card className="w-full max-w-2xl border-2 border-primary/50 shadow-[0_0_40px_rgba(168,85,247,0.4)] bg-card/90 backdrop-blur-sm">
            <div className="p-8 space-y-6">
              <div className="text-center">
                <h3 className="text-sm text-muted-foreground mb-4">Solve the Equation</h3>
                <div className="text-4xl font-mono font-bold text-foreground mb-2">
                  {currentEquation.question}
                </div>
                <p className="text-sm text-muted-foreground">Find the value of x</p>
              </div>

              <div className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    type="text"
                    placeholder="Enter your answer..."
                    value={userAnswer}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
                    className="text-lg bg-background/50"
                  />
                  <Button onClick={handleSubmit} size="lg" className="bg-primary hover:bg-primary/90">
                    <CheckCircle className="mr-2" />
                    Submit
                  </Button>
                </div>

                {attempts > 0 && attempts < 3 && (
                  <div className="flex items-center gap-2 text-destructive">
                    <XCircle className="w-5 h-5" />
                    <span>{attempts} incorrect {attempts === 1 ? 'attempt' : 'attempts'}</span>
                  </div>
                )}

                <Button
                  onClick={handleHint}
                  variant="outline"
                  className="w-full"
                  disabled={attempts < 3 && !showHint}
                >
                  <Lightbulb className="mr-2" />
                  {attempts < 3 && !showHint ? `Get Hint (${3 - attempts} more attempts)` : 'Show Hint'}
                </Button>
              </div>

              {showHint && (
                <Card className="bg-success/10 border-success/30">
                  <div className="p-4 space-y-2">
                    <h4 className="font-bold text-success flex items-center gap-2">
                      <Lightbulb className="w-5 h-5" />
                      Step-by-Step Solution
                    </h4>
                    {currentEquation.steps.map((step, i) => (
                      <p key={i} className="text-sm text-foreground">{step}</p>
                    ))}
                  </div>
                </Card>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
