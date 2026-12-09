import React, { useState, useEffect, useRef } from 'react';
import { sound } from '../game/audio';

interface NewGameProps {
  onConfirmName: (username: string) => void;
  onBackToMainMenu: () => void;
}

export const NewGame: React.FC<NewGameProps> = ({ onConfirmName, onBackToMainMenu }) => {
  const [typedTitle, setTypedTitle] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const [username, setUsername] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const fullTitle = 'A HERO MUST HAVE A NAME...';

  // Typewriter effect for the title
  useEffect(() => {
    let index = 0;
    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      if (index < fullTitle.length) {
        setTypedTitle(fullTitle.slice(0, index + 1));
        sound.playTypewriter();
        index++;
      } else {
        setIsTypingComplete(true);
        if (timerRef.current) {
          clearInterval(timerRef.current);
          timerRef.current = null;
        }
      }
    }, 45);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, []);

  // Focus input once typewriter completes
  useEffect(() => {
    if (isTypingComplete && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isTypingComplete]);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = username.trim();
    if (!trimmed || trimmed === 'Enter your username here...') {
      sound.playWrong();
      setErrorMsg('Please enter a valid username.');
      return;
    }
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    sound.playClick();
    onConfirmName(trimmed);
  };

  const handleBack = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    sound.playClick();
    onBackToMainMenu();
  };

  return (
    <div
      className="relative w-full h-full flex flex-col items-center justify-center p-6 bg-cover bg-center"
      style={{ backgroundImage: "url('./assets/GIFS/ANIMATED/idlebg.gif')" }}
    >
      <div className="relative z-10 flex flex-col items-center w-full max-w-[560px] space-y-6">
        {/* Typewriter Title */}
        <h2 className="font-qaaxee text-3xl sm:text-4xl md:text-5xl text-[#F2D2BD] tracking-wider text-center drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)] min-h-[60px] flex items-center justify-center">
          {typedTitle}
          {!isTypingComplete && <span className="animate-pulse ml-1 text-amber-300">|</span>}
        </h2>

        {/* Input Form with Fade-in */}
        <div
          className={`w-full flex flex-col items-center space-y-4 transition-all duration-500 ${
            isTypingComplete ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
          }`}
        >
          <form onSubmit={handleSubmit} className="w-full flex flex-col items-center space-y-4">
            <input
              ref={inputRef}
              type="text"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                if (errorMsg) setErrorMsg('');
              }}
              placeholder="Enter your username here..."
              maxLength={20}
              className="w-full max-w-[400px] py-2.5 px-4 rounded text-center font-intro font-semibold text-lg text-[#562B00] bg-white border-2 border-[#562B00] shadow-inner focus:outline-none focus:ring-2 focus:ring-[#F2D2BD]"
            />

            {errorMsg && (
              <p className="text-red-400 font-intro text-sm font-bold bg-black/60 px-3 py-1 rounded">
                {errorMsg}
              </p>
            )}

            <div className="flex items-center space-x-4 w-full max-w-[400px] justify-center pt-2">
              <button
                type="button"
                onClick={handleBack}
                className="btn-algebrawl flex-1 py-2 px-4 rounded text-base sm:text-lg font-bold"
              >
                MAIN MENU
              </button>

              <button
                type="submit"
                className="btn-algebrawl flex-1 py-2 px-4 rounded text-base sm:text-lg font-bold"
              >
                ENTER
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
