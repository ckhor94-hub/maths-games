import type { EnemyId, SaveData } from './types';

const SAVE_KEY = 'algebrawl_save_data';

export const saveGame = (playerName: string, enemies: { id: EnemyId; defeated: boolean }[]): void => {
  try {
    const data: SaveData = {
      playerName,
      enemies,
      timestamp: Date.now(),
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  } catch (err) {
    console.error('Failed to save game to localStorage:', err);
  }
};

export const loadSavedGame = (): SaveData | null => {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as SaveData;
  } catch (err) {
    console.error('Failed to load saved game from localStorage:', err);
    return null;
  }
};

export const hasSavedGame = (): boolean => {
  return localStorage.getItem(SAVE_KEY) !== null;
};

export const clearSaveData = (): void => {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch (err) {
    console.error('Failed to clear save data:', err);
  }
};
