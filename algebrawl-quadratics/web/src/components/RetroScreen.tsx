import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { sound } from '../game/audio';

interface RetroScreenProps {
  children: React.ReactNode;
  title?: string;
}

export const RetroScreen: React.FC<RetroScreenProps> = ({ children, title = 'ALGEBRAWL' }) => {
  const [muted, setMuted] = useState(sound.getMuted());

  const handleToggleMute = () => {
    const isNowMuted = sound.toggleMute();
    setMuted(isNowMuted);
    if (!isNowMuted) {
      sound.playClick();
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen w-screen bg-[#0d0b0f] text-white p-2 sm:p-4 overflow-hidden select-none">
      {/* Top Header Bar with Retro Frame Styling */}
      <header className="w-[min(96vw,calc(88vh*4/3))] max-w-[1050px] flex items-center justify-between py-2 px-4 bg-[#1e1722] border-2 border-[#562B00] rounded-t-xl shadow-xl mb-0.5">
        <div className="flex items-center space-x-2.5">
          <span className="w-3 h-3 rounded-full bg-red-600 animate-pulse inline-block shadow-[0_0_8px_rgba(220,38,38,0.8)]" />
          <span className="font-qaaxee text-base sm:text-lg text-[#F2D2BD] tracking-wider uppercase">
            {title}
          </span>
        </div>

        <div className="flex items-center space-x-3 text-[#F2D2BD]">
          <button
            onClick={handleToggleMute}
            className="hover:text-yellow-300 transition-colors p-1 flex items-center space-x-1 font-intro text-xs bg-[#391F1E]/80 border border-[#562B00] px-2.5 py-1 rounded"
            title={muted ? 'Unmute Sound' : 'Mute Sound'}
          >
            {muted ? (
              <>
                <VolumeX size={16} className="text-red-400" />
                <span className="text-red-300 hidden sm:inline">Muted</span>
              </>
            ) : (
              <>
                <Volume2 size={16} className="text-emerald-400" />
                <span className="text-emerald-300 hidden sm:inline">Sound ON</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Game Screen Canvas (Dynamic Responsive 4:3 Aspect Ratio) */}
      <main className="relative w-[min(96vw,calc(88vh*4/3))] max-w-[1050px] aspect-[4/3] max-h-[calc(100dvh-96px)] max-sm:aspect-auto max-sm:h-[min(75vh,650px)] bg-black border-4 border-[#562B00] rounded-b-xl shadow-2xl overflow-hidden flex flex-col">
        {children}
      </main>

      {/* Bottom Footer Note */}
      <footer className="mt-1.5 text-xs text-amber-200/50 font-intro tracking-wide flex items-center justify-between w-[min(96vw,calc(88vh*4/3))] max-w-[1050px] px-3">
        <span>ALGEBRAWL © 2026</span>
        <a href="https://ckhor94-hub.github.io/maths-games/math-rush/privacy/" className="text-amber-200 underline">Privacy statement</a>
      </footer>
    </div>
  );
};
