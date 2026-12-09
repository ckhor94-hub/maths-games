import React, { useState, useEffect, useRef } from 'react';
import { sound } from '../game/audio';

interface AboutGameProps {
  onBackToMainMenu: () => void;
}

const fullLore = `Algebrawl is an educational battle game where players test their mathematical skills by battling against legendary figures in mathematics, each representing a specific topic in the field.

Players take on the role of a challenger with limited HP (health points). As they answer mathematical questions, their correct answers will deal damage to opponents, while incorrect answers will result in loss of HP. The difficulty of questions increases as players progress through the game.

Gauss challenges you to expand quadratics, Newton to factorise quadratics, and Fibonacci to factorise fully using common factors.

The goal of Algebrawl is to make practising mathematics an interactive, competitive, and unforgettable gaming experience.

━━━━━━━━━━━━━━━━━━━━━━━━━━
CREDITS:
• Developed by: Russell Magdaong, Lana Denise Huertas, Judea Anne Tablate, and Jasmine Loucyl Liao
• Ported to the web by: Russell Magdaong`;

export const AboutGame: React.FC<AboutGameProps> = ({ onBackToMainMenu }) => {
  const [displayedLore, setDisplayedLore] = useState('');
  const [isTypingDone, setIsTypingDone] = useState(false);
  const typingTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    let charIndex = 0;
    if (typingTimerRef.current) clearInterval(typingTimerRef.current);

    typingTimerRef.current = setInterval(() => {
      if (charIndex < fullLore.length) {
        setDisplayedLore(fullLore.slice(0, charIndex + 1));
        if (charIndex % 4 === 0) sound.playTypewriter();
        charIndex++;
      } else {
        setIsTypingDone(true);
        if (typingTimerRef.current) {
          clearInterval(typingTimerRef.current);
          typingTimerRef.current = null;
        }
      }
    }, 18);

    return () => {
      if (typingTimerRef.current) {
        clearInterval(typingTimerRef.current);
        typingTimerRef.current = null;
      }
    };
  }, []);

  const handleSkipOrClick = () => {
    if (typingTimerRef.current) {
      clearInterval(typingTimerRef.current);
      typingTimerRef.current = null;
    }
    if (!isTypingDone) {
      setDisplayedLore(fullLore);
      setIsTypingDone(true);
    }
  };

  const handleBack = () => {
    if (typingTimerRef.current) {
      clearInterval(typingTimerRef.current);
      typingTimerRef.current = null;
    }
    sound.playClick();
    onBackToMainMenu();
  };

  return (
    <div
      onClick={handleSkipOrClick}
      className="relative w-full h-full flex flex-col items-center justify-between p-6 bg-cover bg-center select-none"
      style={{ backgroundImage: "url('./assets/GIFS/title_screen.gif')" }}
    >
      {/* Title */}
      <div className="relative z-10 text-center mt-2">
        <h2 className="font-qaaxee text-3xl sm:text-4xl text-[#301934] tracking-wider drop-shadow-md bg-[#F2D2BD]/90 px-6 py-1 rounded-lg border-2 border-[#562B00]">
          ABOUT THE GAME
        </h2>
      </div>

      {/* Lore Content Box */}
      <div className="relative z-10 paper-box w-full max-w-[720px] p-5 sm:p-7 rounded-xl max-h-[380px] overflow-y-auto shadow-2xl backdrop-blur-xs text-justify">
        <p className="font-intro text-base sm:text-lg text-[#562B00] whitespace-pre-line leading-relaxed">
          {displayedLore}
          {!isTypingDone && <span className="animate-pulse ml-1 text-amber-900 font-bold">|</span>}
        </p>
      </div>

      {/* Back Button */}
      <div className="relative z-10 mb-2">
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleBack();
          }}
          className="btn-algebrawl py-2.5 px-8 rounded-lg text-base sm:text-lg font-bold shadow-lg"
        >
          BACK TO MAIN MENU
        </button>
      </div>
    </div>
  );
};
