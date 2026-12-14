import React, { useState, useEffect } from 'react';
import type { EnemyId } from '../game/types';
import { EnemyBase } from '../game/enemies';
import { sound } from '../game/audio';

interface EnemySelectionProps {
  enemies: EnemyBase[];
  onSelectEnemy: (enemy: EnemyBase) => void;
  onAllDefeated: () => void;
  onBackToPlayMenu: () => void;
}

export const EnemySelection: React.FC<EnemySelectionProps> = ({
  enemies,
  onSelectEnemy,
  onAllDefeated,
  onBackToPlayMenu,
}) => {
  const [clickedEnemyId, setClickedEnemyId] = useState<EnemyId | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>('Select an enemy to fight:');
  const [showAllDefeatedModal, setShowAllDefeatedModal] = useState<boolean>(false);

  // Check if all are defeated on mount
  useEffect(() => {
    const allDefeated = enemies.every((e) => e.isDefeated());
    if (allDefeated) {
      setShowAllDefeatedModal(true);
    }
  }, [enemies]);

  const handleEnemyClick = (enemy: EnemyBase) => {
    sound.playClick();

    if (enemy.isDefeated()) {
      setStatusMessage(`${enemy.name} has already been defeated!`);
      return;
    }

    setClickedEnemyId(enemy.id);
    setStatusMessage(`You selected ${enemy.name} for battle!`);

    setTimeout(() => {
      onSelectEnemy(enemy);
    }, 450);
  };

  return (
    <div
      className="relative w-full h-full flex flex-col items-center justify-between p-6 bg-cover bg-center"
      style={{ backgroundImage: "url('./assets/GIFS/ANIMATED/idlebg.gif')" }}
    >
      {/* Title / Instruction Message */}
      <div className="relative z-10 w-full text-center mt-3">
        <h2 className="font-qaaxee text-2xl sm:text-3xl md:text-4xl text-[#F2D2BD] tracking-wider drop-shadow-[0_4px_6px_rgba(0,0,0,0.8)]">
          {statusMessage}
        </h2>
      </div>

      {/* 3 Boss Columns */}
      <div className="relative z-10 grid grid-cols-3 gap-4 sm:gap-8 w-full max-w-[650px] px-2">
        {enemies.map((enemy) => {
          const isDefeated = enemy.isDefeated();
          const isClicked = clickedEnemyId === enemy.id;

          const buttonImg = isClicked
            ? enemy.buttonActivePath
            : enemy.buttonIdlePath;

          return (
            <div
              key={enemy.id}
              className="flex flex-col items-center justify-center space-y-2"
            >
              {/* Boss Name */}
              <h3
                className="font-qaaxee text-base sm:text-xl text-[#F2D2BD] tracking-wide text-center drop-shadow-md"
                style={{
                  minHeight: '3em',
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'center',
                  width: '100%',
                }}
              >
                {enemy.name}
              </h3>

              {/* Boss Portrait Button */}
              <button
                onClick={() => handleEnemyClick(enemy)}
                disabled={isDefeated}
                className={`relative group p-1 rounded-xl transition-transform duration-200 focus:outline-none ${
                  isDefeated
                    ? 'opacity-60 grayscale cursor-not-allowed'
                    : 'hover:scale-105 active:scale-95 cursor-pointer'
                }`}
              >
                <div className="w-[90px] h-[90px] sm:w-[130px] sm:h-[130px] rounded-lg overflow-hidden border-2 border-[#F2D2BD]/60 bg-black/40 flex items-center justify-center shadow-lg">
                  <img
                    src={buttonImg}
                    alt={enemy.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {isDefeated && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-xl">
                    <span className="font-intro font-bold text-red-500 text-sm tracking-wider uppercase bg-black/80 px-2 py-0.5 rounded border border-red-500">
                      DEFEATED
                    </span>
                  </div>
                )}
              </button>

              {/* Alive / Defeated Status Tag */}
              <div
                className={`font-intro text-sm sm:text-base font-semibold px-3 py-0.5 rounded-full ${
                  isDefeated
                    ? 'text-red-400 bg-red-950/60 border border-red-800'
                    : 'text-[#F2D2BD] bg-[#562B00]/70 border border-[#F2D2BD]/40'
                }`}
              >
                {isDefeated ? 'Defeated' : 'Alive'}
              </div>
            </div>
          );
        })}
      </div>

      {/* Back Button */}
      <div className="relative z-10 mb-2">
        <button
          onClick={() => {
            sound.playClick();
            onBackToPlayMenu();
          }}
          className="btn-algebrawl py-2 px-6 rounded text-sm sm:text-base font-bold shadow"
        >
          BACK TO PLAY MENU
        </button>
      </div>

      {/* All Enemies Defeated Popup Dialog */}
      {showAllDefeatedModal && (
        <div className="absolute inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="paper-box max-w-[420px] w-full p-6 rounded-lg text-center flex flex-col items-center space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <h3 className="font-intro font-bold text-xl text-[#562B00]">
              ATTENTION!
            </h3>
            <p className="font-intro text-lg text-[#562B00] leading-relaxed">
              All enemies have been defeated! You are the true Math Champion!
            </p>
            <div className="flex space-x-3">
              <button
                onClick={() => {
                  sound.playClick();
                  setShowAllDefeatedModal(false);
                  onAllDefeated();
                }}
                className="btn-algebrawl-dark px-6 py-2 rounded text-base font-bold shadow"
              >
                Victory Ceremony
              </button>
              <button
                onClick={() => {
                  sound.playClick();
                  setShowAllDefeatedModal(false);
                  onBackToPlayMenu();
                }}
                className="btn-algebrawl-dark px-6 py-2 rounded text-base font-bold shadow"
              >
                Play Menu
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
