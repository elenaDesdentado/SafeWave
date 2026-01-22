
import React from 'react';

interface PreventiveAlertOverlayProps {
  onDismiss: () => void;
  onNeedHelp: () => void;
  advice: string;
}

const PreventiveAlertOverlay: React.FC<PreventiveAlertOverlayProps> = ({ 
  onDismiss, 
  onNeedHelp,
  advice
}) => {
  return (
    <div className="fixed inset-0 z-[150] bg-orange-600 flex flex-col items-center justify-center p-8 animate-in fade-in zoom-in-95 duration-500 text-white text-center">
      <div className="mb-6">
        <span className="material-symbols-outlined text-[120px] animate-pulse">crisis_alert</span>
      </div>
      
      <h1 className="text-5xl font-black uppercase tracking-tighter mb-8 leading-tight">
        STAY CALM
      </h1>
      
      {/* Safety Advice Card - High Contrast */}
      <div className="w-full bg-yellow-400 rounded-3xl p-8 mb-10 shadow-2xl border-4 border-white transform rotate-[-1deg]">
        <div className="flex items-start gap-4 text-left">
          <span className="material-symbols-outlined text-orange-900 text-5xl">shield_with_heart</span>
          <div className="flex flex-col gap-2">
            <span className="text-orange-900 font-black text-xs uppercase tracking-[0.2em] opacity-70">Immediate Action</span>
            <p className="text-orange-900 text-2xl font-black leading-tight">
              {advice}
            </p>
          </div>
        </div>
      </div>

      <div className="w-full flex flex-col gap-4">
        {/* Primary Help Button - Large Target */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onNeedHelp();
          }}
          className="w-full bg-white text-orange-700 py-8 rounded-3xl shadow-[0_10px_0_0_#ffffff44] active:translate-y-1 active:shadow-none transition-all flex flex-col items-center justify-center gap-1 group"
        >
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined font-black text-4xl">emergency_share</span>
            <span className="text-3xl font-black uppercase tracking-widest">I Need Help</span>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">Call Family or Doctor</span>
        </button>
      </div>

      <button 
        onClick={onDismiss}
        className="mt-12 text-sm font-black uppercase tracking-[0.2em] opacity-70 hover:opacity-100 transition-opacity border-b-2 border-white/30 pb-1"
      >
        I am safe, thank you
      </button>

      <div className="mt-8 flex items-center gap-4 bg-black/10 px-6 py-3 rounded-full">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-white rounded-full animate-ping"></div>
          <span className="text-[10px] font-black uppercase tracking-widest">Voice Guidance Active</span>
        </div>
      </div>
    </div>
  );
};

export default PreventiveAlertOverlay;
