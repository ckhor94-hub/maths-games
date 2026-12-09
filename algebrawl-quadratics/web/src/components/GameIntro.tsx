import React, { useState, useEffect, useRef } from 'react';
import { sound } from '../game/audio';

interface GameIntroProps {
  onCompleteIntro: () => void;
}

const introLines = [
  "You're on your way to your maths quiz competition...",
  "Suddenly, your vision starts to blur...",
  '"HUH!" You hear strange voices speaking...',
  "You open your eyes to see familiar faces...",
  '"So... you\'re challenging us to a maths brawl?"',
];

export const GameIntro: React.FC<GameIntroProps> = ({ onCompleteIntro }) => {
  const [lineIndex, setLineIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isLineComplete, setIsLineComplete] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const autoAdvanceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const currentFullLine = introLines[lineIndex];

  // Start typewriter for current line
  useEffect(() => {
    setDisplayedText('');
    setIsLineComplete(false);
    let charIndex = 0;

    if (timerRef.current) clearInterval(timerRef.current);
    if (autoAdvanceRef.current) clearTimeout(autoAdvanceRef.current);

    timerRef.current = setInterval(() => {
      if (charIndex < currentFullLine.length) {
        setDisplayedText(currentFullLine.slice(0, charIndex + 1));
        sound.playTypewriter();
        charIndex++;
      } else {
        setIsLineComplete(true);
        if (timerRef.current) clearInterval(timerRef.current);

        // Auto advance after 4.5 seconds
        autoAdvanceRef.current = setTimeout(() => {
          advanceNextLine();
        }, 4500);
      }
    }, 40);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (autoAdvanceRef.current) clearTimeout(autoAdvanceRef.current);
    };
  }, [lineIndex]);

  const advanceNextLine = () => {
    if (lineIndex < introLines.length - 1) {
      setLineIndex((prev) => prev + 1);
    } else {
      sound.playClick();
      onCompleteIntro();
    }
  };

  const handleScreenClick = () => {
    if (!isLineComplete) {
      // Complete line immediately
      if (timerRef.current) clearInterval(timerRef.current);
      setDisplayedText(currentFullLine);
      setIsLineComplete(true);

      if (autoAdvanceRef.current) clearTimeout(autoAdvanceRef.current);
      autoAdvanceRef.current = setTimeout(() => {
        advanceNextLine();
      }, 4000);
    } else {
      // Advance to next line immediately
      if (autoAdvanceRef.current) clearTimeout(autoAdvanceRef.current);
      advanceNextLine();
    }
  };

  return (
    <div
      onClick={handleScreenClick}
      className="relative w-full h-full flex flex-col items-center justify-center p-8 bg-cover bg-center cursor-pointer select-none"
      style={{ backgroundImage: "url('./assets/GIFS/ANIMATED/idlebg.gif')" }}
    >
      <div className="relative z-10 max-w-[680px] w-full min-h-[140px] flex items-center justify-center text-center p-6 bg-black/60 border border-[#F2D2BD]/30 rounded-xl shadow-2xl backdrop-blur-xs">
        <p className="font-qaaxee text-xl sm:text-2xl md:text-3xl text-[#F2D2BD] leading-relaxed tracking-wider drop-shadow-md">
          {displayedText}
          {!isLineComplete && <span className="animate-pulse ml-1 text-amber-300">|</span>}
        </p>
      </div>

      {/* Helper prompt */}
      <div className="absolute bottom-6 text-xs sm:text-sm font-intro text-[#F2D2BD]/60 animate-pulse">
        [ Click anywhere or wait to continue ({lineIndex + 1}/{introLines.length}) ]
      </div>
    </div>
  );
};
