
import React, { useState, useEffect } from 'react';
import { getSafetyAdvice } from '../geminiService';
import { WeatherAlert } from '../types';

interface GeminiAdviceModalProps {
  isOpen: boolean;
  onClose: () => void;
  alert: WeatherAlert;
}

const GeminiAdviceModal: React.FC<GeminiAdviceModalProps> = ({ isOpen, onClose, alert }) => {
  const [advice, setAdvice] = useState<{ steps: string[], riskLevel: string } | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && alert) {
      setLoading(true);
      getSafetyAdvice(alert.title, alert.description).then(res => {
        setAdvice(res);
        setLoading(false);
      });
    }
  }, [isOpen, alert]);

  if (!isOpen || !alert) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-bakelite-cream w-full max-w-md rounded-2xl border-4 border-primary shadow-2xl radio-texture p-6 animate-in zoom-in-95 duration-200">
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary text-4xl">neurology</span>
            <h2 className="text-2xl font-black text-radio-dark uppercase tracking-tight">AI Safety Advisor</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-black/10 rounded-full transition-colors">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-12 gap-4">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <p className="font-bold text-primary animate-pulse">Analyzing Alert Data...</p>
          </div>
        ) : advice ? (
          <div className="space-y-6">
            <div className="bg-radio-dark text-white p-4 rounded-xl shadow-inner border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-black uppercase tracking-widest opacity-60">Risk Assessment</span>
                <span className={`px-2 py-0.5 rounded text-xs font-black uppercase ${advice.riskLevel === 'High' ? 'bg-red-600' : 'bg-orange-500'}`}>
                  {advice.riskLevel}
                </span>
              </div>
              <p className="font-bold text-lg">SafeWave AI recommendations:</p>
            </div>

            <div className="space-y-3">
              {advice.steps.map((step, idx) => (
                <div key={idx} className="bg-white/50 p-4 rounded-xl border-b-4 border-primary shadow-sm flex gap-4 items-start">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">
                    {idx + 1}
                  </span>
                  <p className="font-bold text-radio-dark">{step}</p>
                </div>
              ))}
            </div>

            <button 
              onClick={onClose}
              className="w-full bg-radio-dark text-white font-black py-4 rounded-xl shadow-tactile-dark active:translate-y-1 active:shadow-none transition-all uppercase tracking-widest"
            >
              Acknowledged
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default GeminiAdviceModal;
