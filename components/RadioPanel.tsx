
import React from 'react';
import { RadioMode } from '../types.ts';

interface RadioPanelProps {
  mode: RadioMode;
  setMode: (mode: RadioMode) => void;
  isPowerOn: boolean;
  togglePower: () => void;
  frequency: number;
  setFrequency: React.Dispatch<React.SetStateAction<number>>;
  isBuffering?: boolean;
  needsInteraction?: boolean;
}

const GOLDEN_FREQUENCIES = [90.1, 102.5, 103.3];

const RadioPanel: React.FC<RadioPanelProps> = ({ 
  mode, setMode, isPowerOn, togglePower, frequency, setFrequency, isBuffering = false, needsInteraction = false
}) => {
  const isOnStation = GOLDEN_FREQUENCIES.includes(parseFloat(frequency.toFixed(1)));

  return (
    <section className="bg-bakelite-cream rounded-2xl p-6 shadow-[inset_0_2px_8px_rgba(0,0,0,0.1)] border border-[#d0c4b8] radio-texture relative transition-all duration-300">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-1 bg-primary rounded-b-lg"></div>
      
      <div className="flex items-center justify-between mb-8 gap-4">
        {/* Power Switch */}
        <div className="flex flex-col items-center gap-2 w-20">
          <div 
            onClick={togglePower}
            className={`w-16 h-28 bg-bakelite-off rounded-xl shadow-inner border border-[#c4b2a0] flex flex-col items-center justify-center relative overflow-hidden transition-colors cursor-pointer ${isPowerOn ? 'bg-bakelite-cream' : ''}`}
          >
            <div className={`w-12 h-16 bg-radio-dark rounded-lg shadow-xl relative z-10 transition-transform duration-300 flex items-center justify-center border-t border-white/10 border-b border-black/30 ${isPowerOn ? '-translate-y-4' : 'translate-y-4'}`}>
              <div className="w-1 h-10 bg-white/10 rounded-full"></div>
            </div>
            <div className="absolute top-2 text-[10px] font-bold opacity-30">ON</div>
            <div className="absolute bottom-2 text-[10px] font-bold opacity-30">OFF</div>
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest text-[#5c4d3c]">Power</span>
        </div>

        {/* Dial */}
        <div className="flex-1 flex justify-center">
          <div className="w-40 h-40 rounded-full bg-[#f3ede7] border-[6px] border-bakelite-off shadow-inner relative flex items-center justify-center dial-gradient overflow-hidden cursor-pointer group">
            <div className="absolute inset-0 rounded-full border border-black/5"></div>
            
            {/* Buffering Spinner */}
            {isPowerOn && isBuffering && !needsInteraction && (
              <div className="absolute inset-0 z-30 flex items-center justify-center bg-white/40 backdrop-blur-[1px]">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}

            {/* Interaction Required Overlay */}
            {isPowerOn && needsInteraction && (
              <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-primary/10 backdrop-blur-[1px] animate-pulse">
                <span className="material-symbols-outlined text-primary text-4xl mb-1">play_circle</span>
                <span className="text-[10px] font-black uppercase text-primary tracking-widest text-center px-4">Tap to Unmute</span>
              </div>
            )}

            <div className={`w-32 h-32 rounded-full border border-black/10 flex flex-col items-center justify-center bg-background-light shadow-sm z-10 relative transition-all duration-200 ${!isOnStation && isPowerOn ? 'blur-[0.8px] opacity-80' : ''}`}>
              <span className={`text-4xl font-black tracking-tighter transition-opacity duration-500 ${isPowerOn ? 'text-radio-dark opacity-100' : 'text-gray-400 opacity-20'} ${!isOnStation && isPowerOn ? 'animate-pulse' : ''}`}>
                {frequency.toFixed(1)}
              </span>
              <span className="text-[8px] font-black uppercase text-radio-dark/40 tracking-[0.2em] -mt-1">Megahertz</span>
            </div>
            <div 
              className="absolute top-2 bottom-2 w-1 bg-red-600 z-20 origin-center shadow-sm transition-transform duration-300"
              style={{ transform: `rotate(${(frequency - 98) * 10}deg)` }}
            ></div>
          </div>
        </div>

        {/* Tune Buttons */}
        <div className="flex flex-col items-center gap-2 w-20">
          <div className="flex flex-col gap-4 w-full">
            <button 
              onClick={(e) => { e.stopPropagation(); setFrequency(f => Math.min(108, parseFloat((f + 0.1).toFixed(1)))); }}
              className="h-14 w-full bg-bakelite-off text-radio-dark rounded-xl shadow-tactile border border-[#c4b2a0] flex items-center justify-center hover:bg-[#c9b5a1] active:translate-y-1 active:shadow-tactile-active transition-all group"
            >
              <span className="material-symbols-outlined text-5xl">arrow_drop_up</span>
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); setFrequency(f => Math.max(88, parseFloat((f - 0.1).toFixed(1)))); }}
              className="h-14 w-full bg-bakelite-off text-radio-dark rounded-xl shadow-tactile border border-[#c4b2a0] flex items-center justify-center hover:bg-[#c9b5a1] active:translate-y-1 active:shadow-tactile-active transition-all group"
            >
              <span className="material-symbols-outlined text-5xl">arrow_drop_down</span>
            </button>
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest text-[#5c4d3c]">Tune</span>
        </div>
      </div>

      {/* Mode Selectors */}
      <div className="grid grid-cols-3 gap-3">
        <button 
          onClick={(e) => { e.stopPropagation(); setMode(RadioMode.WEATHER); }}
          className={`flex flex-col items-center justify-center gap-1 py-5 px-2 rounded-lg transition-all active:translate-y-1 active:shadow-tactile-active ${isOnStation && mode === RadioMode.WEATHER ? 'bg-primary text-white shadow-tactile-active translate-y-1' : 'bg-primary text-white shadow-tactile hover:brightness-95'}`}
        >
          <span className="material-symbols-outlined text-3xl">cloud</span>
          <span className="text-xs font-bold uppercase tracking-wide">Weather</span>
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); setMode(RadioMode.NEWS); }}
          className={`flex flex-col items-center justify-center gap-1 py-5 px-2 rounded-lg transition-all active:translate-y-1 active:shadow-tactile-active ${isOnStation && mode === RadioMode.NEWS ? 'bg-radio-dark text-white shadow-tactile-active translate-y-1' : 'bg-radio-dark text-white shadow-tactile hover:brightness-125'}`}
        >
          <span className="material-symbols-outlined text-3xl">newspaper</span>
          <span className="text-xs font-bold uppercase tracking-wide">News</span>
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); setMode(RadioMode.MUSIC); }}
          className={`flex flex-col items-center justify-center gap-1 py-5 px-2 rounded-lg transition-all active:translate-y-1 active:shadow-tactile-active ${isOnStation && mode === RadioMode.MUSIC ? 'bg-bakelite-off text-radio-dark shadow-tactile-active translate-y-1' : 'bg-bakelite-off text-radio-dark shadow-tactile hover:brightness-95'}`}
        >
          <span className="material-symbols-outlined text-3xl">music_note</span>
          <span className="text-xs font-bold uppercase tracking-wide">Music</span>
        </button>
      </div>
    </section>
  );
};

export default RadioPanel;
