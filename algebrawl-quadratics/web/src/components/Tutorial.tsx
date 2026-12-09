import React, { useState } from 'react';
import { sound } from '../game/audio';

interface TutorialProps {
  onBackToMainMenu: () => void;
}

interface TutorialStep {
  title: string;
  description: string;
  image: string;
}

const tutorialSteps: TutorialStep[] = [
  {
    title: 'CHALLENGE:',
    description:
      'Choose a maths legend to challenge. Each legend will set you maths problems based on the topic they pioneered.',
    image: './assets/GIFS/tutorial1.png',
  },
  {
    title: 'BRAWL:',
    description:
      'Choose one answer and press Submit Answer. Correct answers damage your opponent; incorrect answers cost a heart.',
    image: './assets/GIFS/tutorial2.png',
  },
  {
    title: 'VICTORY:',
    description: 'Each correct answer makes your enemy lose 20 HP.',
    image: './assets/GIFS/tutorial3.png',
  },
  {
    title: 'DEFEAT:',
    description:
      "You will lose a heart for every mistake, and you will repeat the question until you answer it correctly. When your HP or your enemy's HP reaches 0, the game is over.",
    image: './assets/GIFS/tutorial4.png',
  },
  {
    title: 'PROGRESS:',
    description:
      'Check the enemy list to see which foes you have defeated and which are left to challenge. Defeat every enemy to unlock the final victory screen.',
    image: './assets/GIFS/tutorial5.png',
  },
];

export const Tutorial: React.FC<TutorialProps> = ({ onBackToMainMenu }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const step = tutorialSteps[currentStep];

  const handleNext = () => {
    sound.playClick();
    if (currentStep < tutorialSteps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handlePrev = () => {
    sound.playClick();
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  return (
    <div
      className="relative w-full h-full flex flex-col items-center justify-between p-5 bg-cover bg-center"
      style={{ backgroundImage: "url('./assets/GIFS/title_screen.gif')" }}
    >
      {/* Top Tutorial Step Header */}
      <div className="relative z-10 flex items-center justify-between w-full max-w-[680px]">
        <h2 className="font-qaaxee text-2xl sm:text-3xl text-[#F2D2BD] tracking-wider drop-shadow-md">
          TUTORIAL ({currentStep + 1}/{tutorialSteps.length})
        </h2>

        <button
          onClick={() => {
            sound.playClick();
            onBackToMainMenu();
          }}
          className="text-xs sm:text-sm font-intro text-[#F2D2BD] bg-[#562B00]/80 px-3 py-1 rounded hover:bg-[#562B00] border border-[#F2D2BD]/40"
        >
          Exit Tutorial
        </button>
      </div>

      {/* Center Image Illustration */}
      <div className="relative z-10 w-full max-w-[560px] h-[190px] sm:h-[220px] bg-black/50 border-2 border-[#562B00] rounded-xl p-2 flex items-center justify-center shadow-2xl backdrop-blur-xs">
        <img
          src={step.image}
          alt={step.title}
          className="max-h-full max-w-full object-contain rounded"
        />
      </div>

      {/* Description Paper Box */}
      <div className="relative z-10 paper-box w-full max-w-[680px] p-4 rounded-xl text-center shadow-lg">
        <h3 className="font-intro font-bold text-lg sm:text-xl text-[#562B00] mb-1">
          {step.title}
        </h3>
        <p className="font-intro text-sm sm:text-base text-[#562B00] leading-relaxed">
          {step.description}
        </p>
      </div>

      {/* Navigation Buttons */}
      <div className="relative z-10 flex items-center space-x-4">
        {currentStep > 0 && (
          <button
            onClick={handlePrev}
            className="btn-algebrawl py-1.5 px-6 rounded text-base font-bold shadow"
          >
            PREV
          </button>
        )}

        <button
          onClick={handleNext}
          className="btn-algebrawl py-1.5 px-8 rounded text-lg font-bold shadow"
        >
          {currentStep === tutorialSteps.length - 1 ? 'FINISH' : 'NEXT'}
        </button>
      </div>

      {/* Completion Modal */}
      {isCompleted && (
        <div className="absolute inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="paper-box max-w-[420px] w-full p-6 rounded-xl text-center flex flex-col items-center space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <h3 className="font-intro font-bold text-2xl text-[#562B00]">
              Tutorial Completed!
            </h3>
            <p className="font-intro text-base sm:text-lg text-[#562B00] leading-relaxed">
              You are now ready to challenge the greatest mathematical minds in history. Good luck in the brawl!
            </p>
            <button
              onClick={() => {
                sound.playClick();
                onBackToMainMenu();
              }}
              className="btn-algebrawl-dark px-8 py-2 rounded-lg text-lg font-bold shadow"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
