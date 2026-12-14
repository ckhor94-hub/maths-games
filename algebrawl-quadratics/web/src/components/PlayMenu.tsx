import React from 'react';
import { sound } from '../game/audio';

interface PlayMenuProps {
  onStartNewGame: () => void;
  onBackToMainMenu: () => void;
}

export const PlayMenu: React.FC<PlayMenuProps> = ({
  onStartNewGame,
  onBackToMainMenu,
}) => {
  const handleStartNew = () => {
    sound.playClick();
    onStartNewGame();
  };

  const handleBack = () => {
    sound.playClick();
    onBackToMainMenu();
  };

  return (
    <div
      className="relative w-full h-full flex flex-col items-center justify-center p-6 bg-cover bg-center"
      style={{ backgroundImage: "url('./assets/GIFS/title_screen.gif')" }}
    >
      <div className="relative z-10 flex flex-col items-center space-y-5 w-full max-w-[380px]">
        <h2 className="font-qaaxee text-3xl sm:text-4xl text-[#F2D2BD] tracking-wider mb-4 drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)]">
          SELECT MODE
        </h2>

        <button
          onClick={handleStartNew}
          className="btn-algebrawl w-full py-3.5 px-6 rounded text-lg sm:text-xl tracking-wider font-bold shadow-lg"
        >
          START NEW GAME
        </button>

        <button
          onClick={handleBack}
          className="btn-algebrawl w-full py-3.5 px-6 rounded text-base sm:text-lg tracking-wider font-bold shadow-lg"
        >
          BACK TO MAIN MENU
        </button>
      </div>
    </div>
  );
};
