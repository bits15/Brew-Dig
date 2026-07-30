import React from 'react';
import { Check, ArrowRight, HardHat, Gamepad2 } from 'lucide-react';
import constructionAreaImg from '../assets/Construction Area.png';
import gameZoneImg from '../assets/Game Zone.png';

interface UniqueExperienceProps {
  onOpenConstruction: () => void;
  onOpenGaming: () => void;
}

export const UniqueExperience: React.FC<UniqueExperienceProps> = ({
  onOpenConstruction,
  onOpenGaming,
}) => {
  const highlights = [
    'Excavator & Backhoe Show',
    'Sand Truck Adventure',
    'Safe & Fun for All Ages',
    'Great Coffee, Great Vibes',
  ];

  return (
    <section id="unique-experience" className="py-16 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        
        {/* Left Column: Text Content */}
        <div className="lg:col-span-5">
          <span className="inline-block bg-[#E6A817] text-black px-3 py-1 text-[11px] font-black uppercase tracking-widest mb-4 rounded-sm">
            OUR UNIQUE EXPERIENCE
          </span>
          <h2 className="text-4xl sm:text-5xl font-black uppercase italic tracking-tight text-white leading-none">
            DIG, SIP & PLAY!
          </h2>
          <p className="text-gray-400 mt-4 text-sm sm:text-base leading-relaxed">
            The first coffee shop where you can enjoy your favorite brew while watching real construction vehicles in action. A one-of-a-kind experience that everyone will love.
          </p>

          <ul className="mt-6 space-y-3.5">
            {highlights.map((item, idx) => (
              <li key={idx} className="flex items-center gap-3 text-sm font-semibold text-gray-200">
                <div className="w-5 h-5 rounded-full bg-[#E6A817]/20 border border-[#E6A817] flex items-center justify-center text-[#E6A817]">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column: Experience Cards */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
          
          {/* Construction Zone Card */}
          <div
            onClick={onOpenConstruction}
            className="group relative rounded-xl overflow-hidden h-72 sm:h-80 cursor-pointer border border-white/10 hover:border-[#E6A817] transition-all duration-300 shadow-xl"
            id="card-construction-zone"
          >
<img
               alt="Construction Zone Arena"
               className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
               src={constructionAreaImg}
             />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex flex-col justify-end p-5">
              <div className="bg-black/85 backdrop-blur-md p-4 rounded-lg border-l-4 border-[#E6A817] group-hover:bg-black/95 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <HardHat className="w-4 h-4 text-[#E6A817]" />
                    <h4 className="text-[#E6A817] font-extrabold uppercase text-sm tracking-wider">
                      CONSTRUCTION ZONE
                    </h4>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#E6A817] group-hover:translate-x-1 transition-transform" />
                </div>
                <p className="text-[11px] text-gray-300 mt-1.5 leading-snug">
                  Excavators, backhoes and sand trucks in action right in front of you.
                </p>
              </div>
            </div>
          </div>

          {/* Gaming Zone Card */}
          <div
            onClick={onOpenGaming}
            className="group relative rounded-xl overflow-hidden h-72 sm:h-80 cursor-pointer border border-white/10 hover:border-[#E6A817] transition-all duration-300 shadow-xl"
            id="card-gaming-zone"
          >
<img
               alt="Gaming Zone Arena"
               className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
               src={gameZoneImg}
             />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex flex-col justify-end p-5">
              <div className="bg-black/85 backdrop-blur-md p-4 rounded-lg border-l-4 border-[#E6A817] group-hover:bg-black/95 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Gamepad2 className="w-4 h-4 text-[#E6A817]" />
                    <h4 className="text-[#E6A817] font-extrabold uppercase text-sm tracking-wider">
                      GAMING ZONE
                    </h4>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#E6A817] group-hover:translate-x-1 transition-transform" />
                </div>
                <p className="text-[11px] text-gray-300 mt-1.5 leading-snug">
                  Console fighting games, PC setups and non-stop gaming fun behind the café.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
