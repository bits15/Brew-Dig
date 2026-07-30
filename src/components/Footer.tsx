import React from 'react';
import logoImg from '../assets/BrewDig.png';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0F0F0F] py-8 px-6 border-t border-white/10 flex flex-col items-center justify-center gap-4">
      <div className="flex items-center gap-2.5">
        <img
          src={logoImg}
          alt="Brew & Dig Coffee Co."
          className="w-7 h-7 object-cover rounded border border-[#E6A817]/40"
          referrerPolicy="no-referrer"
        />
        <span className="text-xs font-black uppercase tracking-widest text-white">
          Brew & Dig Coffee Co.
        </span>
      </div>
      <div className="text-[10px] text-gray-400 uppercase tracking-wider text-center">
        © 2024 Brew & Dig Coffee Co. All rights reserved.
      </div>
    </footer>
  );
};
