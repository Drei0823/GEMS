import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Gem, Lock, Sparkles } from "lucide-react";
import { GameState } from "@/lib/gameState";
import portalHallBg from "@/assets/portal-hall-bg.jpg";
import maleCharacter from "@/assets/male-character.png";
import femaleCharacter from "@/assets/female-character.png";

type HomeScreenProps = {
  gameState: GameState;
  onLevelSelect: (level: number) => void;
  onUnlockAttempt: (level: number) => void;
};

export const HomeScreen = ({ gameState, onLevelSelect, onUnlockAttempt }: HomeScreenProps) => {
  const levels = [
    {
      id: 1,
      name: "Dungeon of Equations",
      description: "Master the fundamentals of rational equations",
      unlocked: gameState.progress.level1Unlocked,
      cost: 0,
      icon: "🏰",
    },
    {
      id: 2,
      name: "Forest of Fractions",
      description: "Navigate crossnumber puzzles in the mystical woods",
      unlocked: gameState.progress.level2Unlocked,
      cost: 50,
      icon: "🌲",
    },
    {
      id: 3,
      name: "Elf Village of Clarity",
      description: "Assemble wisdom through sentence puzzles",
      unlocked: gameState.progress.level3Unlocked,
      cost: 100,
      icon: "✨",
    },
  ];

  return (
    <div 
      className="min-h-screen relative"
      style={{
        backgroundImage: `url(${portalHallBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-background/50 backdrop-blur-sm" />

      <div className="relative z-10 p-6 min-h-screen">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-accent shadow-[0_0_20px_rgba(251,191,36,0.4)]">
              <img
                src={gameState.character === 'male' ? maleCharacter : femaleCharacter}
                alt="Character"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Adventurer</p>
              <p className="text-lg font-bold text-foreground">
                {gameState.character === 'male' ? 'Brave Explorer' : 'Wise Scholar'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-accent/20 backdrop-blur-sm px-6 py-3 rounded-full border border-accent shadow-[0_0_20px_rgba(251,191,36,0.3)]">
            <Gem className="w-6 h-6 text-accent animate-pulse-glow" />
            <span className="text-2xl font-bold text-accent">{gameState.gems}</span>
          </div>
        </div>

        {/* Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
            Hall of Portals
          </h1>
          <p className="text-muted-foreground text-lg">
            Choose your destination wisely, adventurer
          </p>
        </div>

        {/* Portal Cards */}
        <div className="max-w-4xl mx-auto grid gap-6 md:grid-cols-3">
          {levels.map((level) => (
            <Card
              key={level.id}
              className={`relative overflow-hidden border-2 transition-all duration-300 ${
                level.unlocked
                  ? 'border-primary hover:border-accent hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] cursor-pointer hover:scale-105'
                  : 'border-muted opacity-60'
              }`}
              onClick={() => {
                if (level.unlocked) {
                  onLevelSelect(level.id);
                } else {
                  onUnlockAttempt(level.id);
                }
              }}
            >
              <div className="p-6 bg-card/90 backdrop-blur-sm h-full flex flex-col">
                {/* Lock icon for locked levels */}
                {!level.unlocked && (
                  <div className="absolute top-4 right-4 bg-muted rounded-full p-2">
                    <Lock className="w-5 h-5 text-muted-foreground" />
                  </div>
                )}

                {/* Portal icon */}
                <div className={`text-6xl mb-4 text-center ${level.unlocked ? 'animate-pulse-glow' : 'grayscale'}`}>
                  {level.icon}
                </div>

                {/* Level info */}
                <h3 className="text-xl font-bold text-foreground mb-2 text-center">
                  {level.name}
                </h3>
                <p className="text-sm text-muted-foreground text-center mb-4 flex-grow">
                  {level.description}
                </p>

                {/* Status */}
                {level.unlocked ? (
                  <Button 
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    <Sparkles className="mr-2 w-4 h-4" />
                    Enter Portal
                  </Button>
                ) : (
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground mb-2">Requires</p>
                    <div className="flex items-center justify-center gap-2 text-accent font-bold">
                      <Gem className="w-5 h-5" />
                      <span>{level.cost}</span>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};
