import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Trophy, Award, RotateCcw, Home } from 'lucide-react';
import { sound } from '../game/audio';

interface VictoryScreenProps {
  playerName: string;
  onRestart: () => void;
  onMainMenu: () => void;
}

export const VictoryScreen: React.FC<VictoryScreenProps> = ({
  playerName,
  onRestart,
  onMainMenu,
}) => {
  useEffect(() => {
    sound.playVictory();

    // Continuous celebration confetti
    const end = Date.now() + 3.5 * 1000;
    const colors = ['#f59e0b', '#ef4444', '#10b981', '#6366f1'];

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  }, []);

  return (
    <div
      className="relative w-full h-full flex flex-col items-center justify-between p-6 bg-cover bg-center text-center"
      style={{ backgroundImage: "url('./assets/GIFS/ANIMATED/idlebg.gif')" }}
    >
      {/* Title */}
      <div className="relative z-10 mt-2 flex flex-col items-center">
        <div className="flex items-center space-x-2 text-amber-400 mb-1">
          <Trophy size={36} className="animate-bounce" />
          <h1 className="font-qaaxee text-3xl sm:text-5xl text-[#F2D2BD] tracking-wider drop-shadow-lg">
            CHAMPION OF ALGEBRAWL!
          </h1>
          <Trophy size={36} className="animate-bounce" />
        </div>
      </div>

      {/* Certificate Card */}
      <div className="relative z-10 paper-box max-w-[560px] w-full p-6 rounded-2xl shadow-2xl flex flex-col items-center space-y-3">
        <Award size={48} className="text-amber-700" />
        <h3 className="font-qaaxee text-2xl text-[#562B00]">
          GRAND MASTER OF MATHEMATICS
        </h3>

        <p className="font-intro text-base sm:text-lg text-[#562B00] leading-relaxed">
          Awarded to <b>{playerName}</b> for demonstrating supreme intellect, conquering the Gaussian distributions, outsmarting Newtonian mechanics, and solving the Fibonacci spirals!
        </p>

        <div className="w-full border-t border-[#562B00]/30 pt-3 flex justify-around text-sm font-intro text-[#562B00] font-bold">
          <span>👑 Carl Gauss: DEFEATED</span>
          <span>🍎 Isaac Newton: DEFEATED</span>
          <span>🌀 Fibonacci: DEFEATED</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="relative z-10 flex space-x-4 mb-2">
        <button
          onClick={() => {
            sound.playClick();
            onRestart();
          }}
          className="btn-algebrawl py-2.5 px-6 rounded-xl text-base sm:text-lg font-bold shadow flex items-center space-x-2"
        >
          <RotateCcw size={18} />
          <span>PLAY AGAIN</span>
        </button>

        <button
          onClick={() => {
            sound.playClick();
            onMainMenu();
          }}
          className="btn-algebrawl py-2.5 px-6 rounded-xl text-base sm:text-lg font-bold shadow flex items-center space-x-2"
        >
          <Home size={18} />
          <span>MAIN MENU</span>
        </button>
      </div>
    </div>
  );
};
