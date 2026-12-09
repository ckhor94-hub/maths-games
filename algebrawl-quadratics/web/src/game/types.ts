export type ScreenType =
  | 'MAIN_MENU'
  | 'PLAY_MENU'
  | 'NEW_GAME'
  | 'GAME_INTRO'
  | 'ENEMY_SELECTION'
  | 'FIGHT_ENEMY'
  | 'TUTORIAL'
  | 'ABOUT_GAME'
  | 'VICTORY_SCREEN';

export type EnemyId = 'gauss' | 'newton' | 'fibonacci';

export interface EnemyState {
  id: EnemyId;
  name: string;
  title: string;
  hp: number;
  maxHp: number;
  defeated: boolean;
  imagePath: string;
  bgImagePath: string;
  buttonIdlePath: string;
  buttonActivePath: string;
  defeatedGifPath: string;
}

export interface PlayerState {
  name: string;
  hp: number;
  maxHp: number;
  atk: number;
}

export interface QuestionData {
  instruction: string;
  questionHtml: string;
  latex?: string;
  answer: number;
  hint?: string;
}

export interface SaveData {
  playerName: string;
  enemies: {
    id: EnemyId;
    defeated: boolean;
  }[];
  timestamp: number;
}
