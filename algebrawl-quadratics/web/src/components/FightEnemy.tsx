import React, { useState, useEffect, useRef } from 'react';
import katex from 'katex';
import { EnemyBase } from '../game/enemies';
import type { PlayerState } from '../game/types';
import { generateQuadratic, type QuadraticQuestion } from '../game/quadratics';
import { sound } from '../game/audio';
import confetti from 'canvas-confetti';
import { Heart } from 'lucide-react';

interface FightEnemyProps {
  enemy: EnemyBase;
  player: PlayerState;
  onVictory: (enemyId: string) => void;
  onDefeat: () => void;
  onReturnToMenu: () => void;
}

export const FightEnemy: React.FC<FightEnemyProps> = ({
  enemy,
  player,
  onVictory,
  onDefeat,
  onReturnToMenu,
}) => {
  // Phase 1: Intro Monologue / Phase 2: Combat
  const [phase, setPhase] = useState<'intro' | 'battle' | 'ended'>('intro');

  // Intro typewriter state
  const [introText, setIntroText] = useState('');
  const [isIntroComplete, setIsIntroComplete] = useState(false);

  // Battle state
  const [enemyHp, setEnemyHp] = useState(enemy.hp);
  const [playerHp, setPlayerHp] = useState(player.hp);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState<QuadraticQuestion | null>(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [dialogueText, setDialogueText] = useState('');
  const [isEnemyHit, setIsEnemyHit] = useState(false);
  const [isPlayerHit, setIsPlayerHit] = useState(false);

  // End game popup state
  const [endModal, setEndModal] = useState<{
    isOpen: boolean;
    isVictory: boolean;
    title: string;
    message: string;
  } | null>(null);

  const monologue = enemy.id === 'gauss' ? 'Expand and simplify quadratic expressions!' : enemy.id === 'newton' ? 'Factorise quadratic expressions!' : 'Extract the highest common factor and factorise fully!';
  const lastQuestionRef = useRef('');
  const mathRef = useRef<HTMLDivElement>(null);
  const introTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // 1. Intro Typewriter with reliable cleanup
  useEffect(() => {
    let charIndex = 0;
    if (introTimerRef.current) clearInterval(introTimerRef.current);

    introTimerRef.current = setInterval(() => {
      if (charIndex < monologue.length) {
        setIntroText(monologue.slice(0, charIndex + 1));
        if (charIndex % 3 === 0) sound.playTypewriter();
        charIndex++;
      } else {
        setIsIntroComplete(true);
        if (introTimerRef.current) {
          clearInterval(introTimerRef.current);
          introTimerRef.current = null;
        }
      }
    }, 28);

    return () => {
      if (introTimerRef.current) {
        clearInterval(introTimerRef.current);
        introTimerRef.current = null;
      }
    };
  }, [monologue]);

  // Generate question helper
  const nextQuestion = (qIndex: number) => {
    let q = generateQuadratic(enemy.id, qIndex);
    for (let attempt = 0; attempt < 20 && q.latex === lastQuestionRef.current; attempt++) q = generateQuadratic(enemy.id, qIndex);
    lastQuestionRef.current = q.latex;
    setCurrentQuestion(q);
  };

  // Switch to Battle Phase
  const handleStartBattle = () => {
    if (introTimerRef.current) {
      clearInterval(introTimerRef.current);
      introTimerRef.current = null;
    }
    sound.playClick();
    setPhase('battle');
    nextQuestion(0);

  };

  const handleSkipIntro = () => {
    if (introTimerRef.current) {
      clearInterval(introTimerRef.current);
      introTimerRef.current = null;
    }
    if (!isIntroComplete) {
      setIntroText(monologue);
      setIsIntroComplete(true);
    } else {
      handleStartBattle();
    }
  };

  // Render LaTeX math whenever currentQuestion changes
  useEffect(() => {
    if (mathRef.current && currentQuestion?.latex) {
      try {
        katex.render(currentQuestion.latex, mathRef.current, {
          throwOnError: false,
          displayMode: true,
        });
      } catch (err) {
        console.error('KaTeX error:', err);
      }
    }
  }, [currentQuestion, phase]);

  // Handle Answer Submission
  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!currentQuestion || phase !== 'battle') return;

    if (userAnswer === '') { setDialogueText('Choose an answer.'); return; }
    const isCorrect = Number(userAnswer) === currentQuestion.answer;

    const feedback = `${isCorrect ? "Correct!" : "Incorrect."}\n${enemy.getDialogue(isCorrect)}`;

    if (isCorrect) {
      sound.playCorrect();
      setIsEnemyHit(true);
      setTimeout(() => setIsEnemyHit(false), 500);

      const newEnemyHp = Math.max(0, enemyHp - player.atk);
      setEnemyHp(newEnemyHp);
      enemy.decreaseHp(player.atk);

      const newQIndex = questionIndex + 1;
      setQuestionIndex(newQIndex);

      setDialogueText(feedback);

      if (newEnemyHp <= 0) {
        // Victory!
        sound.playVictory();
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });

        setTimeout(() => {
          setPhase('ended');
          setEndModal({
            isOpen: true,
            isVictory: true,
            title: 'Victory!',
            message: `You have defeated ${enemy.name}!\n\n${enemy.getWinningDialogue(true)}`,
          });
          onVictory(enemy.id);
        }, 1000);
        return;
      } else {
        nextQuestion(newQIndex);
      }
    } else {
      sound.playWrong();
      setIsPlayerHit(true);
      setTimeout(() => setIsPlayerHit(false), 500);

      const newPlayerHp = Math.max(0, playerHp - 1);
      setPlayerHp(newPlayerHp);

      setDialogueText(feedback);

      if (newPlayerHp <= 0) {
        // Defeat!
        sound.playDefeat();
        setTimeout(() => {
          setPhase('ended');
          setEndModal({
            isOpen: true,
            isVictory: false,
            title: 'Defeat!',
            message: `You have been defeated by ${enemy.name}!\n\n${enemy.getWinningDialogue(false)}`,
          });
          onDefeat();
        }, 1000);
        return;
      }
    }

    setUserAnswer('');


    // Clear dialogue after 3 seconds
    setTimeout(() => {
      setDialogueText((prev) => (prev === feedback ? '' : prev));
    }, 3000);
  };

  return (
    <div
      className={`relative w-full h-full flex flex-col justify-between bg-cover bg-center overflow-hidden transition-all duration-300 ${
        isPlayerHit ? 'animate-shake' : ''
      }`}
      style={{ backgroundImage: `url('${enemy.bgImagePath}')` }}
    >
      {/* ----------------- PHASE 1: INTRO DIALOGUE OVERLAY ----------------- */}
      {phase === 'intro' && (
        <div
          onClick={handleSkipIntro}
          className="absolute inset-0 z-30 bg-black/85 flex flex-col items-center justify-center p-6 cursor-pointer select-none"
        >
          <div className="flex flex-col items-center max-w-[660px] w-full bg-[#1b141f]/95 border-2 border-[#F2D2BD] p-6 sm:p-8 rounded-xl shadow-2xl space-y-4">
            <h2 className="font-qaaxee text-3xl sm:text-4xl text-[#F2D2BD] tracking-wider text-center border-b border-[#F2D2BD]/30 pb-2 w-full">
              {enemy.name}
            </h2>

            <p className="font-intro text-base sm:text-lg text-white whitespace-pre-line leading-relaxed text-center min-h-[140px]">
              {introText}
              {!isIntroComplete && <span className="animate-pulse ml-1 text-amber-400">|</span>}
            </p>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleStartBattle();
              }}
              className="btn-algebrawl py-2.5 px-8 rounded-lg text-lg font-bold shadow-lg cursor-pointer"
            >
              {isIntroComplete ? 'FIGHT!' : 'SKIP'}
            </button>
          </div>

          <div className="absolute bottom-4 text-xs font-intro text-[#F2D2BD]/60 animate-pulse">
            [ Click anywhere to advance ]
          </div>
        </div>
      )}

      {/* ----------------- PHASE 2: BATTLE ARENA ----------------- */}
      {/* Top Header: Enemy Title & HP Bar */}
      <header className="relative z-10 w-full shrink-0 flex items-center justify-between px-2 sm:px-6 pt-3">
        <div className="bg-black/70 px-4 py-1.5 rounded-lg border border-[#F2D2BD]/40 backdrop-blur-xs">
          <h2 className="font-qaaxee text-sm sm:text-2xl text-white tracking-wide">
            Fighting: <span className="text-[#F2D2BD]">{enemy.name}</span>
          </h2>
        </div>

        {/* Enemy HP indicator */}
        <div className="flex flex-col items-end bg-[#391F1E]/95 px-4 py-1.5 rounded-lg border border-[#FFFFC8]/40 shadow-md">
          <span className="font-qaaxee text-sm sm:text-base text-[#FFFFC8] tracking-wider font-bold">
            Enemy HP: {enemyHp}/100
          </span>
          <div className="w-20 sm:w-52 h-3.5 bg-black/60 rounded-full overflow-hidden border border-amber-900 mt-1">
            <div
              className="h-full bg-gradient-to-r from-red-600 via-amber-500 to-emerald-500 transition-all duration-300 rounded-full"
              style={{ width: `${enemyHp}%` }}
            />
          </div>
        </div>
      </header>

      {/* Middle Center: Enemy Sprite & Dialogue Reactions */}
      <div className="relative z-10 min-h-0 flex-1 flex items-center justify-center px-4">
        {/* Enemy Portrait with Hit Flash */}
        <div
          className={`relative w-[110px] h-[110px] sm:w-[150px] sm:h-[150px] lg:w-[220px] lg:h-[220px] max-h-full flex items-center justify-center transition-transform duration-200 ${
            isEnemyHit ? 'scale-90 brightness-200 animate-pulse' : 'hover:scale-105'
          }`}
        >
          <img
            src={enemy.imagePath}
            alt={enemy.name}
            className="max-h-full object-contain filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]"
          />
        </div>

        {/* Dialogue stays inside the boss row */}
        {dialogueText && (
          <div
            role="status"
            style={{ marginLeft: 8, maxWidth: "min(260px, 65%)", maxHeight: "100%", minWidth: 0, overflow: "auto", overflowWrap: "anywhere" }}
            className="bg-[#391F1E]/95 border-2 border-[#FFFFC8] text-[#FFFFC8] p-3.5 rounded-xl shadow-2xl text-sm sm:text-base font-intro whitespace-pre-line animate-in fade-in zoom-in-90 duration-150"
          >
            {dialogueText}
          </div>
        )}
      </div>

      {/* Bottom: Question & Input Panel */}
      <div className="relative z-10 w-full shrink-0 px-2 pb-2 sm:px-4 sm:pb-4">
        <div className="w-full bg-[#1b141f]/95 border-2 border-[#562B00] rounded-xl shadow-2xl p-2 sm:p-3 backdrop-blur-md flex flex-col space-y-1">
          {/* Question Instruction & Formula Display */}
          <div className="flex flex-col items-center justify-center text-center px-2 py-1 bg-black/40 rounded-lg border border-amber-950/60">
            {/* Explicit Clear Instruction Label */}
            {currentQuestion?.instruction && (
              <p className="font-intro font-bold text-amber-300 text-sm sm:text-base mb-1 tracking-wide">
                {currentQuestion.instruction}
              </p>
            )}

            {/* Render LaTeX Formula */}
            {currentQuestion?.latex ? (
              <div
                ref={mathRef}
                className="question-formula text-[#FFFFC8] text-lg sm:text-xl font-bold tracking-wide select-text py-0.5"
              />
            ) : null}
          </div>

          {/* Action Row: Player Hearts + Answer Field + Submit Button */}
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-2 items-center gap-2 pt-1 border-t border-amber-950/80"
          >
            {/* Player Lives Hearts */}
            <div className="order-2 flex items-center space-x-1.5 bg-[#391F1E] px-3 py-1 rounded-lg border border-[#562B00] w-fit">
              <span className="font-qaaxee text-sm sm:text-base text-[#F2D2BD] mr-1">
                LIVES:
              </span>
              {[1, 2, 3].map((heartIndex) => (
                <Heart
                  key={heartIndex}
                  size={22}
                  className={`${
                    heartIndex <= playerHp
                      ? 'text-red-500 fill-red-500 animate-pulse'
                      : 'text-gray-600 fill-transparent'
                  }`}
                />
              ))}
            </div>

            <div className="order-1 col-span-2 grid grid-cols-2 gap-1.5" role="radiogroup" aria-label="Choose an answer">
              {currentQuestion?.options.map((option, i) => (
                <button key={option} type="button" role="radio" aria-label={option.replaceAll("^2", " squared ")} aria-checked={userAnswer === String(i)}
                  onClick={() => setUserAnswer(String(i))}
                  className={`px-2 py-1.5 rounded border text-white ${userAnswer === String(i) ? 'bg-amber-700' : 'bg-[#391F1E]'}`}
                  dangerouslySetInnerHTML={{ __html: katex.renderToString(option, { throwOnError: false }) }} />
              ))}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="order-3 justify-self-end btn-algebrawl py-1.5 px-4 rounded-lg text-base font-bold shadow whitespace-nowrap"
            >
              Submit Answer
            </button>
          </form>
        </div>
      </div>

      {/* ----------------- PHASE 3: END GAME MODAL ----------------- */}
      {endModal?.isOpen && (
        <div className="absolute inset-0 bg-black/85 z-50 flex items-center justify-center p-4">
          <div className="paper-box max-w-[460px] w-full p-6 sm:p-8 rounded-xl text-center flex flex-col items-center space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <h3
              className={`font-qaaxee text-3xl sm:text-4xl tracking-wider font-bold ${
                endModal.isVictory ? 'text-emerald-800' : 'text-red-800'
              }`}
            >
              {endModal.title}
            </h3>

            <p className="font-intro text-base sm:text-lg text-[#562B00] whitespace-pre-line leading-relaxed">
              {endModal.message}
            </p>

            <div className="flex space-x-4 pt-2">
              <button
                onClick={() => {
                  sound.playClick();
                  onReturnToMenu();
                }}
                className="btn-algebrawl-dark px-8 py-2.5 rounded-lg text-base sm:text-lg font-bold shadow"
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
