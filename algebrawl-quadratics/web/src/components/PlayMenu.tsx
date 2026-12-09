import React, { useState } from 'react';
import { sound } from '../game/audio';
import { loadSavedGame, hasSavedGame } from '../game/storage';

interface PlayMenuProps {
  onStartNewGame: () => void;
  onContinueGame: (playerName: string) => void;
  onBackToMainMenu: () => void;
}

export const PlayMenu: React.FC<PlayMenuProps> = ({
  onStartNewGame,
  onContinueGame,
  onBackToMainMenu,
}) => {
  const [welcomePopup, setWelcomePopup] = useState<string | null>(null);
  const [errorPopup, setErrorPopup] = useState<string | null>(null);

  const handleStartNew = () => {
    sound.playClick();
    onStartNewGame();
  };

  const handleContinue = () => {
    sound.playClick();
    if (hasSavedGame()) {
      const saved = loadSavedGame();
      if (saved && saved.playerName) {
        setWelcomePopup(saved.playerName);
        return;
      }
    }
    setErrorPopup('No saved game found.');
  };

  const handleBack = () => {
    sound.playClick();
    onBackToMainMenu();
  };

  const handleConfirmWelcome = () => {
    sound.playClick();
    if (welcomePopup) {
      onContinueGame(welcomePopup);
    }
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
          onClick={handleContinue}
          className="btn-algebrawl w-full py-3.5 px-6 rounded text-lg sm:text-xl tracking-wider font-bold shadow-lg"
        >
          CONTINUE GAME
        </button>

        <button
          onClick={handleBack}
          className="btn-algebrawl w-full py-3.5 px-6 rounded text-base sm:text-lg tracking-wider font-bold shadow-lg"
        >
          BACK TO MAIN MENU
        </button>
      </div>

      {/* Welcome Back Pop-up Modal */}
      {welcomePopup && (
        <div className="absolute inset-0 bg-black/75 z-40 flex items-center justify-center p-4">
          <div className="paper-box max-w-[420px] w-full p-6 rounded-lg text-center flex flex-col items-center space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <h3 className="font-intro font-bold text-xl text-[#562B00]">
              Game Loaded!
            </h3>
            <p className="font-intro text-lg text-[#562B00] leading-relaxed">
              Welcome back, <b>{welcomePopup}</b>!<br />
              Good luck in your maths brawl!
            </p>
            <button
              onClick={handleConfirmWelcome}
              className="btn-algebrawl-dark px-8 py-2 rounded text-lg font-bold shadow"
            >
              OK
            </button>
          </div>
        </div>
      )}

      {/* Error / No Save Modal */}
      {errorPopup && (
        <div className="absolute inset-0 bg-black/75 z-40 flex items-center justify-center p-4">
          <div className="paper-box max-w-[360px] w-full p-5 rounded-lg text-center flex flex-col items-center space-y-4">
            <h3 className="font-intro font-bold text-lg text-[#562B00]">
              Attention
            </h3>
            <p className="font-intro text-base text-[#562B00]">{errorPopup}</p>
            <button
              onClick={() => {
                sound.playClick();
                setErrorPopup(null);
              }}
              className="btn-algebrawl-dark px-6 py-1.5 rounded font-bold"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
