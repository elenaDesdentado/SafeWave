
import React from 'react';
import { EmergencyContact } from '../types.ts';

interface ContactCardProps {
  contact: EmergencyContact;
  onClick: () => void;
}

const ContactCard: React.FC<ContactCardProps> = ({ contact, onClick }) => {
  return (
    <button 
      onClick={onClick}
      className="w-full bg-[#f3ede7] text-[#1b140e] rounded-xl py-4 px-2 shadow-tactile active:shadow-none active:translate-y-1 transition-all flex flex-col items-center gap-2 border-2 border-[#e7dbd0] group"
    >
      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
        <span className="material-symbols-outlined text-3xl text-primary">{contact.icon}</span>
      </div>
      <span className="text-base font-black leading-none">{contact.name}</span>
    </button>
  );
};

export default ContactCard;
