import { useState, useEffect } from "react";
import { SplashScreen } from "@/components/game/SplashScreen";
import { StoryIntro } from "@/components/game/StoryIntro";
import { CharacterSelection } from "@/components/game/CharacterSelection";
import { HomeScreen } from "@/components/game/HomeScreen";
import { DifficultySelection } from "@/components/game/DifficultySelection";
import { Level1Dungeon } from "@/components/game/Level1Dungeon";
import { loadGameState, saveGameState, unlockLevel, addGems, type GameState } from "@/lib/gameState";
import { Difficulty } from "@/lib/equationGenerator";
import { toast } from "sonner";

type GameScreen = 
  | 'splash' 
  | 'story' 
  | 'character' 
  | 'home' 
  | 'difficulty' 
  | 'level1' 
  | 'level2' 
  | 'level3';

const Index = () => {
  const [currentScreen, setCurrentScreen] = useState<GameScreen>('splash');
  const [gameState, setGameState] = useState<GameState>(loadGameState());
  const [selectedLevel, setSelectedLevel] = useState<number>(1);
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>('easy');

  // Check if character is already selected
  useEffect(() => {
    if (gameState.character) {
      setCurrentScreen('home');
    }
  }, []);

  const handleCharacterSelect = (character: 'male' | 'female') => {
    const updated = { ...gameState, character };
    setGameState(updated);
    saveGameState(updated);
    setCurrentScreen('home');
  };

  const handleLevelSelect = (level: number) => {
    setSelectedLevel(level);
    
    if (level === 1) {
      setCurrentScreen('difficulty');
    } else {
      toast.info("This level is coming soon! Stay tuned for more adventures.");
    }
  };

  const handleUnlockAttempt = (level: number) => {
    const cost = level === 2 ? 50 : 100;
    
    if (gameState.gems < cost) {
      toast.error(
        `You need ${cost} Gems of Wisdom to access this portal. Earn more by replaying the Dungeon of Equations.`
      );
    } else {
      const success = unlockLevel(level as 2 | 3);
      if (success) {
        const updated = loadGameState();
        setGameState(updated);
        toast.success(`Portal unlocked! You can now enter Level ${level}.`);
      }
    }
  };

  const handleDifficultySelect = (difficulty: Difficulty) => {
    setSelectedDifficulty(difficulty);
    setCurrentScreen('level1');
  };

  const handleLevelComplete = (gemsEarned: number) => {
    addGems(gemsEarned);
    const updated = loadGameState();
    setGameState(updated);
    toast.success(`You earned ${gemsEarned} gems!`);
    setTimeout(() => {
      setCurrentScreen('home');
    }, 2000);
  };

  const handleExitLevel = () => {
    setCurrentScreen('home');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen onStart={() => setCurrentScreen('story')} />;
      
      case 'story':
        return <StoryIntro onComplete={() => setCurrentScreen('character')} />;
      
      case 'character':
        return <CharacterSelection onSelect={handleCharacterSelect} />;
      
      case 'home':
        return (
          <HomeScreen
            gameState={gameState}
            onLevelSelect={handleLevelSelect}
            onUnlockAttempt={handleUnlockAttempt}
          />
        );
      
      case 'difficulty':
        return (
          <DifficultySelection
            levelName="Dungeon of Equations"
            onSelect={handleDifficultySelect}
            onBack={() => setCurrentScreen('home')}
          />
        );
      
      case 'level1':
        return (
          <Level1Dungeon
            difficulty={selectedDifficulty}
            onComplete={handleLevelComplete}
            onExit={handleExitLevel}
          />
        );
      
      default:
        return <SplashScreen onStart={() => setCurrentScreen('story')} />;
    }
  };

  return <div className="min-h-screen">{renderScreen()}</div>;
};

export default Index;
