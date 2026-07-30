import React, { useState } from 'react';
import { X, HardHat, Clock, Camera, ShieldCheck, Play, Video } from 'lucide-react';
import { SHOW_SCHEDULE } from '../data/experienceData';

interface ConstructionZoneModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookVisit: () => void;
}

export const ConstructionZoneModal: React.FC<ConstructionZoneModalProps> = ({
  isOpen,
  onClose,
  onBookVisit,
}) => {
  const [activeCamAngle, setActiveCamAngle] = useState<'pit' | 'aerial' | 'cab'>('pit');
  const [activeTab, setActiveTab] = useState<'schedule' | 'fleet' | 'safety'>('schedule');

  if (!isOpen) return null;

  const camAngles = {
    pit: {
      title: 'Pit Floor Cam #1 (Glass View)',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCbaa9LKAOcVeu6M9CNDAQuOCEg_Bes4Kn1-FoqucTqDm6dMem7IUzF0MqiuJp6AodwDPKc8FmQPaIdc64COgA93Hnzsm1Ce2K0vecBKamopjRQnsjvkHd6srFUEHkendTO6pNiB2-6eQ9oIAxwyerBezlT2jWuXyfk21N_N97k5nD_AWl9MLXVMaAbyFaadZ12mYMsbXMUjo1g8VmuciqIvjAtwher3xeo6v4BbZ5YVcc9jeHqCtT_fA9JIaG2hJC05w',
    },
    aerial: {
      title: 'Aerial Overhead Crane Cam',
      image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=800',
    },
    cab: {
      title: 'Excavator Operator Cab Cam',
      image: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?auto=format&fit=crop&q=80&w=800',
    },
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn overflow-y-auto">
      <div className="bg-[#141414] border border-[#E6A817]/40 rounded-xl w-full max-w-4xl max-h-[90vh] flex flex-col relative shadow-2xl text-white overflow-hidden">
        
        {/* Header */}
        <div className="bg-black p-4 sm:p-6 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#E6A817] text-black rounded-lg">
              <HardHat className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-black uppercase tracking-wide">
                THE LIVE CONSTRUCTION ZONE
              </h3>
              <p className="text-xs text-[#E6A817] font-semibold uppercase tracking-wider">
                Real Machinery, Live Dig Shows & Safe Indoor Glass Pit
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-gray-400 hover:text-white hover:bg-white/10"
            id="construction-modal-close-btn"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          
          {/* Virtual Camera Feed Display */}
          <div className="relative rounded-xl overflow-hidden border border-white/15 h-64 sm:h-80 bg-black group shadow-lg">
            <img
              src={camAngles[activeCamAngle].image}
              alt={camAngles[activeCamAngle].title}
              className="w-full h-full object-cover opacity-90"
            />
            <div className="absolute top-4 left-4 bg-black/80 backdrop-blur border border-[#E6A817]/40 px-3 py-1 rounded-full flex items-center gap-2 text-[11px] text-[#E6A817] font-extrabold uppercase">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              {camAngles[activeCamAngle].title}
            </div>

            {/* Camera angle switcher controls */}
            <div className="absolute bottom-4 right-4 flex gap-2">
              {(['pit', 'aerial', 'cab'] as const).map((cam) => (
                <button
                  key={cam}
                  onClick={() => setActiveCamAngle(cam)}
                  className={`px-3 py-1.5 rounded text-[10px] font-black uppercase tracking-wider backdrop-blur transition-all ${
                    activeCamAngle === cam
                      ? 'bg-[#E6A817] text-black border border-[#E6A817]'
                      : 'bg-black/80 text-gray-300 border border-white/20 hover:border-white'
                  }`}
                >
                  <Camera className="w-3 h-3 inline mr-1" />
                  {cam.toUpperCase()} CAM
                </button>
              ))}
            </div>
          </div>

          {/* Navigation Sub-Tabs */}
          <div className="flex border-b border-white/10 gap-6">
            <button
              onClick={() => setActiveTab('schedule')}
              className={`pb-3 font-extrabold text-xs uppercase tracking-wider transition-colors border-b-2 ${
                activeTab === 'schedule'
                  ? 'border-[#E6A817] text-[#E6A817]'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              Today's Dig Showtimes
            </button>
            <button
              onClick={() => setActiveTab('fleet')}
              className={`pb-3 font-extrabold text-xs uppercase tracking-wider transition-colors border-b-2 ${
                activeTab === 'fleet'
                  ? 'border-[#E6A817] text-[#E6A817]'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              Machinery Fleet Specs
            </button>
            <button
              onClick={() => setActiveTab('safety')}
              className={`pb-3 font-extrabold text-xs uppercase tracking-wider transition-colors border-b-2 ${
                activeTab === 'safety'
                  ? 'border-[#E6A817] text-[#E6A817]'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              Safety Standards
            </button>
          </div>

          {/* Tab 1: Show Schedule */}
          {activeTab === 'schedule' && (
            <div className="space-y-4">
              {SHOW_SCHEDULE.map((show, idx) => (
                <div
                  key={idx}
                  className="bg-[#0F0F0F] border border-white/10 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded bg-black text-[#E6A817] border border-[#E6A817]/30 font-black text-xs min-w-[70px] text-center">
                      <Clock className="w-3.5 h-3.5 mx-auto mb-1" />
                      {show.time}
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm text-white">{show.title}</h4>
                      <p className="text-xs text-gray-400 mt-0.5">{show.description}</p>
                      <span className="inline-block text-[10px] font-bold text-[#E6A817] bg-[#E6A817]/10 px-2 py-0.5 rounded mt-2">
                        Featured Vehicle: {show.vehicle}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider self-start sm:self-center ${
                      show.status === 'live'
                        ? 'bg-red-500/20 text-red-400 border border-red-500/40 animate-pulse'
                        : show.status === 'upcoming'
                        ? 'bg-[#E6A817]/20 text-[#E6A817] border border-[#E6A817]/40'
                        : 'bg-white/5 text-gray-500'
                    }`}
                  >
                    {show.status}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Tab 2: Fleet Specs */}
          {activeTab === 'fleet' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-[#0F0F0F] border border-white/10 rounded-lg p-4">
                <h4 className="font-extrabold text-sm text-[#E6A817] uppercase">CAT 302 Mini Excavator</h4>
                <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                  Compact 2.2-ton hydraulic excavator equipped with specialized quiet rubber tracks and low-emission electric power system.
                </p>
              </div>
              <div className="bg-[#0F0F0F] border border-white/10 rounded-lg p-4">
                <h4 className="font-extrabold text-sm text-[#E6A817] uppercase">JCB 3CX Backhoe</h4>
                <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                  Versatile digging bucket arm used for ball trick demonstrations and sand trench digging.
                </p>
              </div>
              <div className="bg-[#0F0F0F] border border-white/10 rounded-lg p-4">
                <h4 className="font-extrabold text-sm text-[#E6A817] uppercase">Volvo A25G Hauler</h4>
                <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                  Heavy payload sand delivery vehicle for dumping fine sterilized play sand into the pit arena.
                </p>
              </div>
            </div>
          )}

          {/* Tab 3: Safety */}
          {activeTab === 'safety' && (
            <div className="bg-[#0F0F0F] border border-[#E6A817]/30 rounded-lg p-5 space-y-3">
              <div className="flex items-center gap-2 text-[#E6A817] font-extrabold text-sm uppercase">
                <ShieldCheck className="w-5 h-5" /> 100% Kid & Family Safe Enclosure
              </div>
              <p className="text-xs text-gray-300 leading-relaxed">
                Our construction pit is completely isolated behind triple-paned reinforced acoustic safety glass. Machinery is operated exclusively by certified heavy equipment professionals with dual remote kill-switches.
              </p>
            </div>
          )}

        </div>

        {/* Footer CTA */}
        <div className="bg-black p-4 border-t border-white/10 flex justify-between items-center">
          <span className="text-xs text-gray-400 font-medium hidden sm:inline">
            Reserve front-row excavator pit tables in advance!
          </span>
          <button
            onClick={() => { onClose(); onBookVisit(); }}
            className="bg-[#E6A817] hover:bg-[#f5b822] text-black font-extrabold px-6 py-2.5 rounded text-xs uppercase tracking-wider ml-auto shadow"
            id="construction-book-table-btn"
          >
            Reserve Excavator View Table
          </button>
        </div>

      </div>
    </div>
  );
};
