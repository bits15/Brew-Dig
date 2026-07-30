import React from 'react';
import { MapPin, Clock, Phone, Mail, Calendar } from 'lucide-react';

interface ReadyToDigSectionProps {
  onOpenBooking: () => void;
}

export const ReadyToDigSection: React.FC<ReadyToDigSectionProps> = ({ onOpenBooking }) => {
  return (
    <section id="ready-to-dig" className="py-16 px-6 bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Heading & Call to Action */}
        <div className="lg:col-span-6">
          <h2 className="text-4xl sm:text-5xl font-black uppercase italic leading-tight text-white mb-4 tracking-tight">
            READY TO DIG IN?
          </h2>
          <p className="text-gray-400 text-sm sm:text-base mb-8 max-w-md leading-relaxed">
            Gather your friends and family for an unforgettable coffee and gaming experience! Watch live excavators at work while sipping handcrafted espresso.
          </p>
          <button
            onClick={onOpenBooking}
            className="bg-[#E6A817] hover:bg-[#f5b822] text-black font-extrabold py-4 px-10 rounded uppercase text-sm tracking-wider shadow-lg shadow-[#E6A817]/20 transition-transform active:scale-95 flex items-center gap-2"
            id="ready-to-dig-book-btn"
          >
            <Calendar className="w-4 h-4" />
            Book a Visit
          </button>
        </div>

        {/* Right Column: Contact Details & Store Exterior */}
        <div className="lg:col-span-6 space-y-8">
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            
            {/* Visit Us */}
            <div className="flex items-start gap-3">
              <div className="text-[#E6A817] p-2 bg-[#E6A817]/10 rounded border border-[#E6A817]/20">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-[#E6A817] text-xs font-black uppercase tracking-wider">
                  VISIT US
                </h4>
                <p className="text-white text-xs mt-1 leading-snug">
                  123 Construction Ave.<br />
                  Builder City, BC 12345
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start gap-3">
              <div className="text-[#E6A817] p-2 bg-[#E6A817]/10 rounded border border-[#E6A817]/20">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-[#E6A817] text-xs font-black uppercase tracking-wider">
                  HOURS
                </h4>
                <p className="text-white text-xs mt-1 leading-snug">
                  Mon - Fri: 9:00 AM – 11:00 PM<br />
                  Sat - Sun: 8:00 AM – 12:00 AM
                </p>
              </div>
            </div>

            {/* Contact */}
            <div className="flex items-start gap-3">
              <div className="text-[#E6A817] p-2 bg-[#E6A817]/10 rounded border border-[#E6A817]/20">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-[#E6A817] text-xs font-black uppercase tracking-wider">
                  CONTACT
                </h4>
                <p className="text-white text-xs mt-1 leading-snug">
                  (123) 456-7890<br />
                  <a href="mailto:hello@brewanddig.com" className="hover:text-[#E6A817] transition-colors">
                    hello@brewanddig.com
                  </a>
                </p>

                {/* Social Icons */}
                <div className="flex gap-3 mt-3 text-[#E6A817] text-xs font-black">
                  <span className="cursor-pointer hover:underline">fb</span>
                  <span className="cursor-pointer hover:underline">ig</span>
                  <span className="cursor-pointer hover:underline">tw</span>
                  <span className="cursor-pointer hover:underline">yt</span>
                </div>
              </div>
            </div>

          </div>

          {/* Exterior Image Showcase */}
          <div className="rounded-xl overflow-hidden border border-white/10 shadow-xl h-52 relative group">
            <img
              alt="Brew & Dig Exterior Night View"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKECfxA_TRJU_BCzxlSXzo_DLqbzH_oO48e9pqIQSAGC-P_ojIEMy89lFeA8Hq0knZu-7bY1B0xn8CCtzXkk9IroDJrySB2OFltN1gFTDHh2u4cBWQ9Mp764vxFk6DUYL71tIGaC3qhaTO9DQ7rFgl41ttVpgxbUMhhNyBO-Tg7MzxGJyABU1nMXacXmj8msnw_EW9MkFfq4GzZh8Susf_ZU2tsIl3KzZJv0l2L_DI_859E9wSiXJjcXn7zDne4b_cfQ"
              style={{ objectPosition: '50% 92%' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent flex items-end p-4">
              <span className="text-[10px] font-bold text-[#E6A817] bg-black/80 backdrop-blur px-2.5 py-1 rounded border border-[#E6A817]/30">
                📍 Main Store Entrance & Parking Bay
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
