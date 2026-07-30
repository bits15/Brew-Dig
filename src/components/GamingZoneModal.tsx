import React, { useState } from 'react';
import { X, Gamepad2, Tv, Monitor, Trophy, CheckCircle } from 'lucide-react';
import { GAMING_RIGS } from '../data/experienceData';
import { GamingMachine } from '../types';

interface GamingZoneModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookVisit: () => void;
}

export const GamingZoneModal: React.FC<GamingZoneModalProps> = ({
  isOpen,
  onClose,
  onBookVisit,
}) => {
  const [reservedRig, setReservedRig] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleReserveRig = (rig: GamingMachine) => {
    setReservedRig(rig.name);
    setTimeout(() => {
      setReservedRig(null);
    }, 4000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn overflow-y-auto">
      <div className="bg-[#141414] border border-[#E6A817]/40 rounded-xl w-full max-w-4xl max-h-[90vh] flex flex-col relative shadow-2xl text-white overflow-hidden">
        
        {/* Header */}
        <div className="bg-black p-4 sm:p-6 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#E6A817] text-black rounded-lg">
              <Gamepad2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-black uppercase tracking-wide">
                BREW & DIG GAMING LOUNGE
              </h3>
              <p className="text-xs text-[#E6A817] font-semibold uppercase tracking-wider">
                PS5 Fighting Game Arena, RTX 4080 PC Stations & Arcade Cabinets
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-gray-400 hover:text-white hover:bg-white/10"
            id="gaming-modal-close-btn"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          
          {/* Reservation Toast */}
          {reservedRig && (
            <div className="bg-[#E6A817] text-black p-3 rounded-lg font-black text-xs flex items-center justify-between animate-fadeIn shadow-lg">
              <span className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4" /> Reserved seat for {reservedRig}! Present your name at the café counter.
              </span>
            </div>
          )}

          {/* Gaming Arena Banner */}
          <div className="relative rounded-xl overflow-hidden h-52 border border-white/10">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYQOQvAJJRWc-IjmdZ_vTI8QSW4SxTvO8LndX29NqN2ffh8VK30Zd4M1atq37_0xDFlWNjz7o19OqNqNRWI4ilMwxocv8Z4WEJwiR_cE5EEPfaAp2RJCHhfHYvHgAdngMAkAKxwZAcLqXhUNUbHI15rVAo4vOjR7KXZ2Qg4kc1AhAJ3z9Nfw0mVkHAMxs2V91l-Nn79-vuAtQXjuFdKj9--w1wryu9ouZCtJ3VqxbbE2K_70nGu1yezslDRakaPtzl9A"
              alt="Gaming Lounge"
              className="w-full h-full object-cover"
              style={{ objectPosition: '80% 55%' }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent p-6 flex flex-col justify-center max-w-lg">
              <span className="text-[10px] font-black uppercase text-[#E6A817] bg-[#E6A817]/20 border border-[#E6A817]/40 px-2.5 py-1 rounded w-max mb-2">
                🎮 Low Latency Esports Lounge
              </span>
              <h4 className="text-2xl font-black uppercase text-white">
                Game While You Sip
              </h4>
              <p className="text-xs text-gray-300 mt-1">
                Free access to all café guests with any order purchase! Leveraged tournament arcade sticks & high refresh displays.
              </p>
            </div>
          </div>

          {/* Machine Rigs Grid */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-[#E6A817] mb-4">
              AVAILABLE STATIONS & RIGS
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {GAMING_RIGS.map((rig) => (
                <div
                  key={rig.id}
                  className="bg-[#0F0F0F] border border-white/10 hover:border-[#E6A817]/60 rounded-xl p-4 flex flex-col justify-between transition-colors"
                >
                  <div>
                    <div className="flex justify-between items-start gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        {rig.type === 'Console' ? (
                          <Tv className="w-4 h-4 text-[#E6A817]" />
                        ) : rig.type === 'PC Rig' ? (
                          <Monitor className="w-4 h-4 text-[#E6A817]" />
                        ) : (
                          <Gamepad2 className="w-4 h-4 text-[#E6A817]" />
                        )}
                        <h5 className="font-extrabold text-sm text-white">{rig.name}</h5>
                      </div>
                      <span
                        className={`text-[9px] font-black uppercase px-2 py-0.5 rounded border ${
                          rig.status === 'Available'
                            ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                            : rig.status === 'In Match'
                            ? 'bg-amber-500/20 text-amber-400 border-amber-500/30'
                            : 'bg-rose-500/20 text-rose-400 border-rose-500/30'
                        }`}
                      >
                        {rig.status}
                      </span>
                    </div>

                    <p className="text-[11px] text-gray-400">
                      Pre-installed Titles:
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {rig.games.map((g, idx) => (
                        <span key={idx} className="bg-white/5 text-gray-300 text-[10px] font-semibold px-2 py-0.5 rounded">
                          {g}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
                    <span className="text-[10px] text-gray-400 uppercase font-bold">
                      {rig.type} Setup
                    </span>
                    <button
                      onClick={() => handleReserveRig(rig)}
                      disabled={rig.status === 'Reserved'}
                      className={`text-xs font-extrabold px-3 py-1.5 rounded uppercase tracking-wider transition-colors ${
                        rig.status === 'Reserved'
                          ? 'bg-white/5 text-gray-600 cursor-not-allowed'
                          : 'bg-[#E6A817] text-black hover:bg-[#f5b822]'
                      }`}
                      id={`reserve-rig-btn-${rig.id}`}
                    >
                      Reserve Station
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tournament Schedule */}
          <div className="bg-[#0F0F0F] border border-white/10 rounded-xl p-5">
            <div className="flex items-center gap-2 text-[#E6A817] font-extrabold text-sm uppercase mb-3">
              <Trophy className="w-4 h-4" /> Weekly Fighting Game Tournaments
            </div>
            <div className="space-y-2 text-xs text-gray-300">
              <p className="flex justify-between border-b border-white/5 pb-2">
                <span> Friday Night Street Fighter 6 Local Bracket (7:00 PM)</span>
                <span className="text-[#E6A817] font-bold">$100 Prize Pool</span>
              </p>
              <p className="flex justify-between border-b border-white/5 pb-2">
                <span> Saturday Afternoon Smash Bros Ultimate Casuals (2:00 PM)</span>
                <span className="text-[#E6A817] font-bold">Free Entry + Free Drink</span>
              </p>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="bg-black p-4 border-t border-white/10 flex justify-between items-center">
          <span className="text-xs text-gray-400 font-medium hidden sm:inline">
            Include gaming pass with your table visit!
          </span>
          <button
            onClick={() => { onClose(); onBookVisit(); }}
            className="bg-[#E6A817] hover:bg-[#f5b822] text-black font-extrabold px-6 py-2.5 rounded text-xs uppercase tracking-wider ml-auto shadow"
            id="gaming-book-visit-btn"
          >
            Book Visit + Gaming Pass
          </button>
        </div>

      </div>
    </div>
  );
};
