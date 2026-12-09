import React, { useState } from 'react';
import type { ScreenType, PlayerState } from './game/types';
import { EnemyBase, Gauss, Newton, Fibonacci } from './game/enemies';
import { saveGame, loadSavedGame } from './game/storage';
import { RetroScreen } from './components/RetroScreen';
import { MainMenu } from './components/MainMenu';
import { PlayMenu } from './components/PlayMenu';
import { NewGame } from './components/NewGame';
import { GameIntro } from './components/GameIntro';
import { EnemySelection } from './components/EnemySelection';
import { FightEnemy } from './components/FightEnemy';
import { Tutorial } from './components/Tutorial';
import { AboutGame } from './components/AboutGame';
import { VictoryScreen } from './components/VictoryModal';

export const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('MAIN_MENU');
  const [playerName, setPlayerName] = useState<string>('Hero');
  const [player, setPlayer] = useState<PlayerState>({
    name: 'Hero',
    hp: 3,
    maxHp: 3,
    atk: 20,
  });

  const [enemies, setEnemies] = useState<EnemyBase[]>([
    new Gauss(false),
    new Newton(false),
    new Fibonacci(false),
  ]);

  const [selectedEnemy, setSelectedEnemy] = useState<EnemyBase | null>(null);

  // Initialize or reset enemies
  const resetEnemies = () => {
    setEnemies([new Gauss(false), new Newton(false), new Fibonacci(false)]);
  };

  // Start new game action
  const handleStartNewGame = (name: string) => {
    setPlayerName(name);
    setPlayer({ name, hp: 3, maxHp: 3, atk: 20 });
    resetEnemies();
    saveGame(name, [
      { id: 'gauss', defeated: false },
      { id: 'newton', defeated: false },
      { id: 'fibonacci', defeated: false },
    ]);
    setCurrentScreen('GAME_INTRO');
  };

  // Continue game action
  const handleContinueGame = (loadedName: string) => {
    const saved = loadSavedGame();
    if (saved) {
      setPlayerName(saved.playerName);
      setPlayer({ name: saved.playerName, hp: 3, maxHp: 3, atk: 20 });

      const newEnemies = [
        new Gauss(saved.enemies.find((e) => e.id === 'gauss')?.defeated ?? false),
        new Newton(saved.enemies.find((e) => e.id === 'newton')?.defeated ?? false),
        new Fibonacci(saved.enemies.find((e) => e.id === 'fibonacci')?.defeated ?? false),
      ];
      setEnemies(newEnemies);
    } else {
      setPlayerName(loadedName);
      setPlayer({ name: loadedName, hp: 3, maxHp: 3, atk: 20 });
      resetEnemies();
    }
    setCurrentScreen('ENEMY_SELECTION');
  };

  // Select enemy to fight
  const handleSelectEnemy = (enemy: EnemyBase) => {
    enemy.resetHp();
    setSelectedEnemy(enemy);
    setCurrentScreen('FIGHT_ENEMY');
  };

  // When player defeats a boss
  const handleBossDefeated = (enemyId: string) => {
    const updated = enemies.map((e) => {
      if (e.id === enemyId) {
        e.setDefeated(true);
      }
      return e;
    });
    setEnemies(updated);

    // Save game progress
    saveGame(
      playerName,
      updated.map((e) => ({ id: e.id, defeated: e.isDefeated() }))
    );

    // Reset player HP for next battle
    setPlayer((prev) => ({ ...prev, hp: 3 }));

    // Check if all are defeated
    const allDefeated = updated.every((e) => e.isDefeated());
    if (allDefeated) {
      setCurrentScreen('VICTORY_SCREEN');
    }
  };

  // When player is defeated
  const handlePlayerDefeated = () => {
    setPlayer((prev) => ({ ...prev, hp: 3 }));
    if (selectedEnemy) {
      selectedEnemy.resetHp();
    }
  };

  return (
    <RetroScreen title="ALGEBRAWL - MATH BATTLE ARENA">
      {currentScreen === 'MAIN_MENU' && (
        <MainMenu
          onPlay={() => setCurrentScreen('PLAY_MENU')}
          onTutorial={() => setCurrentScreen('TUTORIAL')}
          onAbout={() => setCurrentScreen('ABOUT_GAME')}
        />
      )}

      {currentScreen === 'PLAY_MENU' && (
        <PlayMenu
          onStartNewGame={() => handleStartNewGame('Hero')}
          onContinueGame={handleContinueGame}
          onBackToMainMenu={() => setCurrentScreen('MAIN_MENU')}
        />
      )}

      {currentScreen === 'NEW_GAME' && (
        <NewGame
          onConfirmName={handleStartNewGame}
          onBackToMainMenu={() => setCurrentScreen('MAIN_MENU')}
        />
      )}

      {currentScreen === 'GAME_INTRO' && (
        <GameIntro onCompleteIntro={() => setCurrentScreen('ENEMY_SELECTION')} />
      )}

      {currentScreen === 'ENEMY_SELECTION' && (
        <EnemySelection
          enemies={enemies}
          onSelectEnemy={handleSelectEnemy}
          onAllDefeated={() => setCurrentScreen('VICTORY_SCREEN')}
          onBackToPlayMenu={() => setCurrentScreen('PLAY_MENU')}
        />
      )}

      {currentScreen === 'FIGHT_ENEMY' && selectedEnemy && (
        <FightEnemy
          enemy={selectedEnemy}
          player={player}
          onVictory={handleBossDefeated}
          onDefeat={handlePlayerDefeated}
          onReturnToMenu={() => setCurrentScreen('ENEMY_SELECTION')}
        />
      )}

      {currentScreen === 'TUTORIAL' && (
        <Tutorial onBackToMainMenu={() => setCurrentScreen('MAIN_MENU')} />
      )}

      {currentScreen === 'ABOUT_GAME' && (
        <AboutGame onBackToMainMenu={() => setCurrentScreen('MAIN_MENU')} />
      )}

      {currentScreen === 'VICTORY_SCREEN' && (
        <VictoryScreen
          playerName={playerName}
          onRestart={() => {
            resetEnemies();
            setCurrentScreen('ENEMY_SELECTION');
          }}
          onMainMenu={() => setCurrentScreen('MAIN_MENU')}
        />
      )}
    </RetroScreen>
  );
};

export default App;
