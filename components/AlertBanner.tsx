
import React from 'react';
import { WeatherAlert } from '../types';

interface AlertBannerProps {
  alert: WeatherAlert;
  onClick: () => void;
}

const AlertBanner: React.FC<AlertBannerProps> = ({ alert, onClick }) => {
  if (!alert) return null;

  return (
    <div 
      onClick={onClick}
      className="bg-radio-dark text-white p-5 border-l-8 border-primary shadow-md relative overflow-hidden group cursor-pointer active:scale-[0.99] transition-transform"
    >
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <span className="material-symbols-outlined text-8xl">rainy</span>
      </div>
      <div className="relative z-10 flex gap-4 items-center">
        <div className="bg-primary rounded-full p-2 flex-shrink-0 animate-pulse">
          <span className="material-symbols-outlined text-white text-2xl">warning</span>
        </div>
        <div className="flex-1">
          <h3 className="font-black text-lg uppercase tracking-wide leading-tight">{alert.title}</h3>
          <p className="font-medium opacity-90 text-sm mt-1">{alert.description}</p>
        </div>
        <span className="material-symbols-outlined text-primary opacity-50 group-hover:opacity-100 transition-opacity">info</span>
      </div>
    </div>
  );
};

export default AlertBanner;
