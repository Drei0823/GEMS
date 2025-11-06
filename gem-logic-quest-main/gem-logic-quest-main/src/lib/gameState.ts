export type GameProgress = {
  level1Unlocked: boolean;
  level2Unlocked: boolean;
  level3Unlocked: boolean;
};

export type GameState = {
  character: 'male' | 'female' | null;
  gems: number;
  progress: GameProgress;
  purchasedItems: string[];
  activeTheme: string;
  playerName?: string;
};

const DEFAULT_STATE: GameState = {
  character: null,
  gems: 0,
  progress: {
    level1Unlocked: true,
    level2Unlocked: false,
    level3Unlocked: false,
  },
  purchasedItems: [],
  activeTheme: 'default',
};

const STORAGE_KEY = 'gems_game_state';

export const loadGameState = (): GameState => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return { ...DEFAULT_STATE, ...JSON.parse(saved) };
    }
  } catch (error) {
    console.error('Failed to load game state:', error);
  }
  return DEFAULT_STATE;
};

export const saveGameState = (state: GameState): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('Failed to save game state:', error);
  }
};

export const updateGameState = (updates: Partial<GameState>): GameState => {
  const current = loadGameState();
  const updated = { ...current, ...updates };
  saveGameState(updated);
  return updated;
};

export const addGems = (amount: number): GameState => {
  const current = loadGameState();
  return updateGameState({ gems: current.gems + amount });
};

export const spendGems = (amount: number): boolean => {
  const current = loadGameState();
  if (current.gems >= amount) {
    updateGameState({ gems: current.gems - amount });
    return true;
  }
  return false;
};

export const unlockLevel = (level: 2 | 3): boolean => {
  const cost = level === 2 ? 50 : 100;
  if (spendGems(cost)) {
    const current = loadGameState();
    const progress = { ...current.progress };
    progress[`level${level}Unlocked`] = true;
    updateGameState({ progress });
    return true;
  }
  return false;
};
