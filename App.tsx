
import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header.tsx';
import AlertBanner from './components/AlertBanner.tsx';
import RadioPanel from './components/RadioPanel.tsx';
import PreparationList from './components/PreparationList.tsx';
import QuickActions from './components/QuickActions.tsx';
import GeminiAdviceModal from './components/GeminiAdviceModal.tsx';
import PreventiveAlertOverlay from './components/PreventiveAlertOverlay.tsx';
import ContactProfileModal from './components/ContactProfileModal.tsx';
import { Task, RadioMode, WeatherAlert, EmergencyContact } from './types.ts';

const STORAGE_KEY = 'safewave_tasks_v1';
const STATIC_URL = 'https://www.soundjay.com/misc/sounds/radio-static-01.mp3';
const ANNOUNCEMENT_URL = 'https://actions.google.com/sounds/v1/emergency/emergency_broadcast_system_short.ogg'; 

const GOLDEN_FREQUENCIES = {
  [RadioMode.NEWS]: 90.1,
  [RadioMode.MUSIC]: 102.5,
  [RadioMode.WEATHER]: 103.3,
};

const RADIO_STREAMS = {
  [RadioMode.WEATHER]: 'https://icestreaming.rai.it/10.mp3',
  [RadioMode.NEWS]: 'https://icestreaming.rai.it/1.mp3',
  [RadioMode.MUSIC]: 'https://icestreaming.rai.it/5.mp3',
};

const INITIAL_TASKS: Task[] = [
  { id: 'meds', title: 'Take Morning Medication', description: 'Daily prescription check', completed: false, icon: 'pill' },
  { id: 'bp', title: 'Measure Blood Pressure', description: 'Record in health log', completed: false, icon: 'monitor_heart' },
  { id: 'water', title: 'Drink a Glass of Water', description: 'Stay hydrated', completed: false, icon: 'water_drop' },
];

const EMERGENCY_WEATHER_ALERT: WeatherAlert = {
  title: 'HEAVY RAIN WARNING',
  description: 'Intense rainfall expected. Ensure all your windows are closed.',
  active: true
};

const DEFAULT_EMERGENCY_CONTACT: EmergencyContact = { 
  id: '2', 
  name: 'Sarah', 
  role: 'Daughter', 
  icon: 'family_star' 
};

const SAFETY_ADVICE_TIPS = [
  "STAY SAFE: Please close all windows and lock the doors immediately.",
  "SAFETY FIRST: Move away from windows and find a secure room in the house.",
  "REMINDER: Ensure your windows are closed."
];

type AppState = 'peace' | 'warning';

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });

  const [frequency, setFrequency] = useState(GOLDEN_FREQUENCIES[RadioMode.MUSIC]);
  const [isPowerOn, setIsPowerOn] = useState(true);
  const [isAdviceOpen, setIsAdviceOpen] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [needsInteraction, setNeedsInteraction] = useState(true);
  const [appState, setAppState] = useState<AppState>('peace');
  const [selectedContact, setSelectedContact] = useState<EmergencyContact | null>(null);
  const [currentAdvice, setCurrentAdvice] = useState(SAFETY_ADVICE_TIPS[2]);
  
  const mainStreamPlayer = useRef<HTMLAudioElement | null>(null);
  const staticNoisePlayer = useRef<HTMLAudioElement | null>(null);
  const announcementPlayer = useRef<HTMLAudioElement | null>(null);
  const demoTimerRef = useRef<any>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    if (!mainStreamPlayer.current) {
      mainStreamPlayer.current = new Audio();
      mainStreamPlayer.current.onwaiting = () => setIsBuffering(true);
      mainStreamPlayer.current.onplaying = () => setIsBuffering(false);
    }
    if (!staticNoisePlayer.current) {
      staticNoisePlayer.current = new Audio(STATIC_URL);
      staticNoisePlayer.current.loop = true;
    }
    if (!announcementPlayer.current) {
      announcementPlayer.current = new Audio(ANNOUNCEMENT_URL);
    }

    startDemoTimer();

    return () => {
      stopAllAudio();
      stopVoice();
      if (demoTimerRef.current) clearTimeout(demoTimerRef.current);
    };
  }, []);

  const stopAllAudio = () => {
    mainStreamPlayer.current?.pause();
    staticNoisePlayer.current?.pause();
    announcementPlayer.current?.pause();
    if (announcementPlayer.current) announcementPlayer.current.currentTime = 0;
  };

  const stopVoice = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const speakEmergencyVocal = () => {
    if ('speechSynthesis' in window) {
      stopVoice();
      const emergencyMsg = "Attention. Heavy rain expected. Please ensure all your windows are closed.";
      const utterance = new SpeechSynthesisUtterance(emergencyMsg);
      
      // Senior-friendly parameters
      utterance.lang = 'en-US';
      utterance.rate = 0.45; // Slower for clear comprehension
      utterance.pitch = 1.0; // Natural pitch
      utterance.volume = 1.0; // Maximum volume for clarity

      // Voice selection logic: Find natural/female/google voices for en-US
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find(v => 
        v.lang.startsWith('en-US') && 
        (v.name.toLowerCase().includes('google') || v.name.toLowerCase().includes('natural') || v.name.toLowerCase().includes('female'))
      ) || voices.find(v => v.lang.startsWith('en-US'));

      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }

      window.speechSynthesis.speak(utterance);
    }
  };

  const startDemoTimer = () => {
    if (demoTimerRef.current) clearTimeout(demoTimerRef.current);
    demoTimerRef.current = setTimeout(() => {
      _triggerEmergencySequence();
    }, 10000);
  };

  const _triggerEmergencySequence = () => {
    const adviceText = SAFETY_ADVICE_TIPS[2]; // "REMINDER: Ensure your windows are closed."
    setCurrentAdvice(adviceText);
    
    // UI State change to 'warning' (for the overlay)
    setAppState('warning');
    
    // Stop background noise
    mainStreamPlayer.current?.pause();
    staticNoisePlayer.current?.pause();

    // Start Custom Alert Audio (announcement)
    if (announcementPlayer.current) {
      announcementPlayer.current.volume = 0.5;
      announcementPlayer.current.play().catch(() => {});
    }
    
    // 1-second delay for the TTS voice-over
    setTimeout(() => {
      speakEmergencyVocal();
    }, 1000);
    
    if ('vibrate' in navigator) navigator.vibrate([100, 50, 100, 50, 300]);
  };

  const resetDemo = () => {
    stopAllAudio();
    stopVoice();
    setAppState('peace');
    setIsAdviceOpen(false);
    setSelectedContact(null);
    startDemoTimer();
  };

  useEffect(() => {
    if (needsInteraction) return;

    const manageAudio = async () => {
      if (!mainStreamPlayer.current || !staticNoisePlayer.current) return;
      if (!isPowerOn || isAdviceOpen || appState === 'warning' || selectedContact) {
        mainStreamPlayer.current.pause();
        staticNoisePlayer.current.pause();
        return;
      }

      const currentFreq = parseFloat(frequency.toFixed(1));
      const stationMode = Object.entries(GOLDEN_FREQUENCIES).find(([_, f]) => f === currentFreq)?.[0] as RadioMode | undefined;

      if (stationMode) {
        staticNoisePlayer.current.pause();
        const streamUrl = RADIO_STREAMS[stationMode];
        if (mainStreamPlayer.current.src !== streamUrl) {
          setIsBuffering(true);
          mainStreamPlayer.current.src = streamUrl;
        }
        try {
          mainStreamPlayer.current.volume = 1.0;
          await mainStreamPlayer.current.play();
        } catch (e) {}
      } else {
        setIsBuffering(false);
        mainStreamPlayer.current.pause();
        try {
          staticNoisePlayer.current.volume = 0.4;
          await staticNoisePlayer.current.play();
        } catch (e) {}
      }
    };

    manageAudio();
  }, [frequency, isPowerOn, isAdviceOpen, needsInteraction, appState, selectedContact]);

  const handleFirstInteraction = async () => {
    if (!needsInteraction) return;
    setNeedsInteraction(false);
    // Trigger initial voices load for some browsers
    if ('speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
    }
  };

  const setMode = (mode: RadioMode) => {
    setFrequency(GOLDEN_FREQUENCIES[mode]);
  };

  const currentMode = Object.entries(GOLDEN_FREQUENCIES).find(([_, f]) => f === parseFloat(frequency.toFixed(1)))?.[0] as RadioMode | undefined;

  return (
    <div className="min-h-screen flex justify-center bg-[#f8f7f6]" onClick={handleFirstInteraction}>
      <div className="w-full max-w-[600px] flex flex-col min-h-screen bg-[#fcfaf8] shadow-2xl relative overflow-hidden">
        
        {/* EMERGENCY ALERT BANNER - VISIBLE IMMEDIATELY */}
        <div className="z-[100] relative">
          <AlertBanner 
            alert={EMERGENCY_WEATHER_ALERT} 
            onClick={() => setIsAdviceOpen(true)}
          />
        </div>

        <Header />

        <main className="flex-1 p-6 flex flex-col gap-8 overflow-y-auto">
          <RadioPanel 
            mode={currentMode || RadioMode.MUSIC} 
            setMode={setMode}
            isPowerOn={isPowerOn}
            togglePower={() => setIsPowerOn(!isPowerOn)}
            frequency={frequency}
            setFrequency={setFrequency}
            isBuffering={isBuffering}
            needsInteraction={needsInteraction}
          />

          <PreparationList 
            tasks={tasks} 
            toggleTask={(id) => setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t))} 
            tasksLeft={tasks.filter(t => !t.completed).length} 
          />
        </main>

        <QuickActions onSelectContact={setSelectedContact} />

        <GeminiAdviceModal 
          isOpen={isAdviceOpen} 
          onClose={() => setIsAdviceOpen(false)} 
          alert={EMERGENCY_WEATHER_ALERT} 
        />

        {appState === 'warning' && (
          <PreventiveAlertOverlay 
            advice={currentAdvice}
            onNeedHelp={() => {
              setAppState('peace');
              stopAllAudio();
              stopVoice();
              setSelectedContact(DEFAULT_EMERGENCY_CONTACT);
            }}
            onDismiss={() => {
              setAppState('peace');
              stopAllAudio();
              stopVoice();
            }}
          />
        )}

        <ContactProfileModal contact={selectedContact} onClose={() => setSelectedContact(null)} />

        {/* DEMO RESET BUTTON - DISCREET AND FLOATING */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            resetDemo();
          }} 
          className="fixed bottom-5 right-5 z-[300] w-12 h-12 bg-radio-dark/50 text-white rounded-full flex items-center justify-center border border-white/20 shadow-xl backdrop-blur-sm opacity-50 hover:opacity-100 transition-all active:scale-90"
          title="Restart Demo"
        >
          <span className="material-symbols-outlined">refresh</span>
        </button>

        {needsInteraction && isPowerOn && (
          <div className="fixed inset-0 z-[60] bg-black/10 flex items-center justify-center pointer-events-none">
            <div className="bg-primary text-white px-8 py-4 rounded-full font-black uppercase tracking-widest shadow-2xl animate-bounce pointer-events-auto cursor-pointer border-4 border-white">
              Tap to Enable Radio
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
