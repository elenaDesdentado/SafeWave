
import React, { useState, useRef, useEffect } from 'react';
import ContactCard from './ContactCard.tsx';
import { EmergencyContact } from '../types.ts';

const SOS_DURATION = 3000;
const DIAL_DELAY = 2000;

const CONTACTS: EmergencyContact[] = [
  { id: '1', name: 'Dr. Smith', role: 'Cardiologist', icon: 'medical_services' },
  { id: '2', name: 'Sarah', role: 'Daughter', icon: 'family_star' }
];

interface QuickActionsProps {
  onSelectContact: (contact: EmergencyContact) => void;
}

const QuickActions: React.FC<QuickActionsProps> = ({ onSelectContact }) => {
  const [isPressing, setIsPressing] = useState(false);
  const [sosProgress, setSosProgress] = useState(0);
  const [showEmergencyOverlay, setShowEmergencyOverlay] = useState(false);
  const [dialCountdown, setDialCountdown] = useState(DIAL_DELAY / 1000);
  
  const pressTimerRef = useRef<any>(null);
  const startTimeRef = useRef<number>(0);
  const dialTimerRef = useRef<any>(null);

  const startSosPress = () => {
    setIsPressing(true);
    setSosProgress(0);
    startTimeRef.current = Date.now();
    if ('vibrate' in navigator) navigator.vibrate(100);

    pressTimerRef.current = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      const newProgress = Math.min((elapsed / SOS_DURATION) * 100, 100);
      setSosProgress(newProgress);

      if (elapsed >= SOS_DURATION) {
        triggerSOS();
      }
    }, 50);
  };

  const cancelSosPress = () => {
    setIsPressing(false);
    setSosProgress(0);
    if (pressTimerRef.current) clearInterval(pressTimerRef.current);
  };

  const triggerSOS = () => {
    cancelSosPress();
    setShowEmergencyOverlay(true);
    setDialCountdown(DIAL_DELAY / 1000);
    if ('vibrate' in navigator) navigator.vibrate([200, 100, 200]);

    let remaining = DIAL_DELAY;
    dialTimerRef.current = setInterval(() => {
      remaining -= 1000;
      setDialCountdown(remaining / 1000);
      if (remaining <= 0) {
        clearInterval(dialTimerRef.current);
        window.location.href = 'tel:911';
      }
    }, 1000);
  };

  const abortSOS = () => {
    if (dialTimerRef.current) clearInterval(dialTimerRef.current);
    setShowEmergencyOverlay(false);
  };

  useEffect(() => {
    return () => {
      if (pressTimerRef.current) clearInterval(pressTimerRef.current);
      if (dialTimerRef.current) clearInterval(dialTimerRef.current);
    };
  }, []);

  const radius = 9;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (circumference * sosProgress) / 100;

  return (
    <>
      <footer className="p-6 bg-white border-t border-[#e7dbd0] shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-20">
        <div className="flex flex-col gap-3">
          <button 
            onMouseDown={startSosPress}
            onMouseUp={cancelSosPress}
            onMouseLeave={cancelSosPress}
            onTouchStart={startSosPress}
            onTouchEnd={cancelSosPress}
            className={`w-full bg-emergency-red text-white rounded-xl py-6 px-6 shadow-tactile-red active:shadow-none active:translate-y-1 transition-all flex items-center justify-between overflow-hidden relative select-none ${isPressing ? 'scale-[0.98]' : ''}`}
          >
            <div className="flex items-center gap-4 relative z-10">
              <div className="bg-white/20 p-2 rounded-lg">
                <span className="material-symbols-outlined text-4xl">sos</span>
              </div>
              <div className="flex flex-col items-start">
                <span className="text-2xl font-black tracking-tight leading-none uppercase">Hold for SOS</span>
                <span className="text-[10px] font-bold opacity-60 uppercase tracking-widest mt-1">Global Emergency</span>
              </div>
            </div>
            
            <div className="relative z-10 px-3 flex items-center justify-center shrink-0">
              <div className="w-6 h-6 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90 overflow-visible" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r={radius} stroke="rgba(255,255,255,0.2)" strokeWidth="3" fill="transparent" />
                  <circle cx="12" cy="12" r={radius} stroke="white" strokeWidth="3" fill="transparent" strokeDasharray={circumference} strokeDashoffset={dashOffset} className="transition-[stroke-dashoffset] duration-75" />
                </svg>
              </div>
            </div>
          </button>

          <div className="grid grid-cols-2 gap-3">
            {CONTACTS.map(contact => (
              <ContactCard key={contact.id} contact={contact} onClick={() => onSelectContact(contact)} />
            ))}
          </div>
        </div>
      </footer>

      {showEmergencyOverlay && (
        <div className="fixed inset-0 z-[200] bg-emergency-red flex flex-col items-center justify-between p-10 animate-in fade-in duration-300">
          <div className="mt-20 text-center animate-bounce">
            <span className="material-symbols-outlined text-white text-9xl">emergency</span>
          </div>
          <div className="text-center space-y-4">
            <h1 className="text-white text-5xl font-black uppercase tracking-tighter leading-tight">EMERGENCY CALL<br/>IN PROGRESS</h1>
            <p className="text-white/80 text-xl font-bold uppercase tracking-widest">Calling 911 in {Math.ceil(dialCountdown)}s...</p>
          </div>
          <button onClick={abortSOS} className="w-full max-w-sm bg-white text-emergency-red rounded-3xl py-10 px-6 shadow-2xl active:scale-95 transition-all flex flex-col items-center justify-center gap-2">
            <span className="text-4xl font-black uppercase tracking-tighter">CANCEL CALL</span>
            <span className="text-sm font-bold opacity-70">Tap here to abort</span>
          </button>
        </div>
      )}
    </>
  );
};

export default QuickActions;
