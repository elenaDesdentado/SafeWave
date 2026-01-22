
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const formattedTime = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
  const formattedDate = time.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });

  return (
    <header className="px-6 pt-8 pb-4 bg-transparent border-b border-[#e7dbd0]">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2 opacity-80">
          <span className="material-symbols-outlined text-primary text-3xl">waves</span>
          <h1 className="font-bold text-lg tracking-tight uppercase text-[#5c4d3c]">SafeWave</h1>
        </div>
        <div className="flex gap-2 items-center">
          <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" title="System Online"></div>
          <span className="text-xs font-bold text-green-700">ONLINE</span>
        </div>
      </div>
      <div className="flex flex-col">
        <time className="text-6xl font-black tracking-tighter text-[#1b140e] leading-none mb-1">
          {formattedTime}
        </time>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-primary">{formattedDate}</span>
          <div className="flex items-center gap-1 text-[#5c4d3c]">
            <span className="material-symbols-outlined">battery_5_bar</span>
            <span className="text-sm font-bold">94%</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
