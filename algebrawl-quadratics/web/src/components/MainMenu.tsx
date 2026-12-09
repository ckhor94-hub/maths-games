import React, { useState, useEffect } from 'react';
import { sound } from '../game/audio';

interface MainMenuProps {
  onPlay: () => void;
  onTutorial: () => void;
  onAbout: () => void;
}

export const MainMenu: React.FC<MainMenuProps> = ({ onPlay, onTutorial, onAbout }) => {
  const [logoSrc, setLogoSrc] = useState('./assets/GIFS/ANIMATED/LOGO_INTRO.gif');

  useEffect(() => {
    const timer = setTimeout(() => {
      setLogoSrc('./assets/GIFS/ANIMATED/LOGO_INTRO2.gif');
    }, 580);
    return () => clearTimeout(timer);
  }, []);

  const handleButtonClick = (action: () => void) => {
    sound.playClick();
    action();
  };

  return (
    <div
      className="relative w-full h-full flex flex-col items-center justify-between p-6 bg-cover bg-center"
      style={{ backgroundImage: "url('./assets/GIFS/title_screen.gif')" }}
    >
      {/* Animated Logo */}
      <div className="relative z-10 w-full max-w-[620px] h-[220px] sm:h-[260px] flex items-center justify-center mt-2">
        <img
          src={logoSrc}
          alt="Algebrawl Logo"
          className="max-h-full object-contain filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.8)]"
        />
      </div>

      {/* Action Menu Buttons */}
      <div className="relative z-10 flex flex-col items-center space-y-3 mb-6 w-full max-w-[320px]">
        <button
          onClick={() => handleButtonClick(onPlay)}
          className="btn-algebrawl w-full py-2.5 px-6 rounded text-xl sm:text-2xl tracking-wider font-bold shadow-lg"
        >
          PLAY
        </button>

        <button
          onClick={() => handleButtonClick(onTutorial)}
          className="btn-algebrawl w-full py-2.5 px-6 rounded text-xl sm:text-2xl tracking-wider font-bold shadow-lg"
        >
          TUTORIAL
        </button>

        <button
          onClick={() => handleButtonClick(onAbout)}
          className="btn-algebrawl w-full py-2.5 px-6 rounded text-lg sm:text-xl tracking-wider font-bold shadow-lg"
        >
          ABOUT THE GAME
        </button>
      </div>

      {/* Subtle Version tag */}
      <div className="absolute bottom-2 right-4 text-xs font-intro text-[#F2D2BD]/80">
        v1.0.0 (Web Edition)
      </div>
    </div>
  );
};
