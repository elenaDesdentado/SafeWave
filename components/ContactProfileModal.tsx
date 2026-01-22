
import React, { useState, useRef, useEffect } from 'react';
import { EmergencyContact } from '../types.ts';

interface ContactProfileModalProps {
  contact: EmergencyContact | null;
  onClose: () => void;
}

type CallStatus = 'idle' | 'holding' | 'outgoing';

const HOLD_DURATION = 3000;
const DIAL_DELAY = 2000;

const ContactProfileModal: React.FC<ContactProfileModalProps> = ({ contact, onClose }) => {
  const [status, setStatus] = useState<CallStatus>('idle');
  const [progress, setProgress] = useState(0);
  const [countdown, setCountdown] = useState(DIAL_DELAY / 1000);
  
  const timerRef = useRef<any>(null);
  const dialRef = useRef<any>(null);
  const startTimeRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (dialRef.current) clearInterval(dialRef.current);
    };
  }, []);

  if (!contact) return null;

  const startPress = () => {
    if (status !== 'idle') return;
    setStatus('holding');
    setProgress(0);
    startTimeRef.current = Date.now();
    
    // Haptic feedback start
    if ('vibrate' in navigator) navigator.vibrate(50);

    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      const newProgress = Math.min((elapsed / HOLD_DURATION) * 100, 100);
      setProgress(newProgress);

      if (elapsed >= HOLD_DURATION) {
        triggerOutgoing();
      }
    }, 50);
  };

  const stopPress = () => {
    if (status === 'holding') {
      setStatus('idle');
      setProgress(0);
      if (timerRef.current) clearInterval(timerRef.current);
    }
  };

  const triggerOutgoing = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setStatus('outgoing');
    if ('vibrate' in navigator) navigator.vibrate([100, 50, 100]);

    let remaining = DIAL_DELAY;
    setCountdown(remaining / 1000);
    
    dialRef.current = setInterval(() => {
      remaining -= 1000;
      setCountdown(remaining / 1000);
      if (remaining <= 0) {
        clearInterval(dialRef.current);
        window.location.href = `tel:5550199`; // Simulated number
      }
    }, 1000);
  };

  const cancelAll = () => {
    if (dialRef.current) clearInterval(dialRef.current);
    setStatus('idle');
    setProgress(0);
    onClose();
  };

  // Constants for the 24x24 progress indicator
  const radius = 9;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (circumference * progress) / 100;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-radio-dark/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-[#fdfbf7] w-full max-w-sm rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-[#e7dbd0] flex flex-col radio-texture">
        
        {/* Profile Header */}
        <div className="bg-[#e3f2fd] p-8 flex flex-col items-center border-b-2 border-[#d1e9fb] relative">
          {status === 'idle' && (
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/50 flex items-center justify-center hover:bg-white transition-colors"
            >
              <span className="material-symbols-outlined text-radio-dark">close</span>
            </button>
          )}
          
          <div className="w-32 h-32 rounded-full bg-white shadow-xl border-4 border-white overflow-hidden mb-6 flex items-center justify-center">
            <span className="material-symbols-outlined text-7xl text-primary">{contact.icon}</span>
          </div>
          
          <h2 className="text-3xl font-black text-radio-dark mb-1">{contact.name}</h2>
          <span className="text-xs font-black uppercase tracking-[0.2em] text-primary/60">{contact.role}</span>
        </div>

        {/* Action Zone */}
        <div className="p-8 flex flex-col items-center">
          {status === 'outgoing' ? (
            <div className="w-full flex flex-col items-center animate-in zoom-in-95 duration-200">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xl font-bold text-radio-dark">Calling {contact.name}...</span>
              </div>
              
              <button 
                onClick={cancelAll}
                className="w-full bg-emergency-red text-white py-8 rounded-3xl shadow-tactile-red active:translate-y-1 active:shadow-none transition-all flex flex-col items-center gap-2 group"
              >
                <span className="material-symbols-outlined text-5xl">call_end</span>
                <span className="font-black uppercase tracking-widest">Cancel / Hang Up</span>
              </button>
              
              <p className="mt-6 text-sm font-bold text-gray-400 uppercase tracking-widest">
                Connecting in {Math.ceil(countdown)}s
              </p>
            </div>
          ) : (
            <div className="w-full flex flex-col items-center">
              <div className="text-center mb-8 px-4">
                <p className="text-sm font-bold text-gray-500 leading-relaxed">
                  Hold the button below for 3 seconds to initiate a secure call.
                </p>
              </div>

              <button 
                onMouseDown={startPress}
                onMouseUp={stopPress}
                onMouseLeave={stopPress}
                onTouchStart={startPress}
                onTouchEnd={stopPress}
                className={`w-full bg-primary text-white py-8 rounded-3xl shadow-tactile active:translate-y-1 active:shadow-none transition-all flex flex-col items-center justify-center relative overflow-hidden select-none ${status === 'holding' ? 'scale-95 brightness-110' : ''}`}
              >
                <div className="relative z-10 flex items-center justify-between w-full px-4">
                  {/* Leading Icon & Text Group */}
                  <div className="flex items-center gap-4">
                    <span className="material-symbols-outlined text-4xl">call</span>
                    <span className="text-2xl font-black uppercase tracking-widest">Call {contact.name.split(' ')[0]}</span>
                  </div>
                  
                  {/* Encapsulated Progress Indicator - 24x24 with 12px horizontal padding */}
                  <div className="px-3 flex items-center justify-center shrink-0">
                    <div className="w-6 h-6 flex items-center justify-center">
                      <svg className="w-full h-full -rotate-90 overflow-visible" viewBox="0 0 24 24">
                        <circle
                          cx="12" cy="12" r={radius}
                          stroke="rgba(255,255,255,0.2)"
                          strokeWidth="3"
                          fill="transparent"
                        />
                        <circle
                          cx="12" cy="12" r={radius}
                          stroke="white"
                          strokeWidth="3"
                          fill="transparent"
                          strokeDasharray={circumference}
                          strokeDashoffset={dashOffset}
                          className="transition-[stroke-dashoffset] duration-75"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactProfileModal;
