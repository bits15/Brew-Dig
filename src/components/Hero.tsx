import React from 'react';
import { Play, Sparkles } from 'lucide-react';
import landingBg from '../assets/Landingpagebg.png';
import brewDigLogo from '../assets/BrewDig.png';

interface HeroProps {
  onExploreExperience: () => void;
  onSeeMenu: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreExperience,
  onSeeMenu,
}) => {
  return (
    <section className="relative min-h-[85vh] flex flex-col justify-center px-6 py-12 md:py-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          alt="Brew & Dig Coffee Co. landing background"
          className="w-full h-full object-cover"
          src={landingBg}
          style={{ objectPosition: '50% 20%' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-[#0F0F0F]/80 to-black/60"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto w-full">
        
        {/* Logo Emblem Header */}
        <div className="mb-6 flex items-center gap-3">
          <img
              src={brewDigLogo}
              alt="Brew & Dig Coffee Co. Logo"
              className="w-16 h-16 object-cover"
            />
          <div>
            <span className="text-white font-black text-xl tracking-widest uppercase block leading-none">
              Brew & Dig
            </span>
            <span className="text-[#E6A817] font-bold text-xs tracking-[0.2em] uppercase">
              Coffee Co.
            </span>
          </div>
        </div>

        {/* Hero Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-white leading-tight uppercase tracking-tight">
          Coffee.<br />
          Construction.<br />
          <span className="text-[#E6A817] text-5xl sm:text-7xl md:text-8xl drop-shadow-md">
            Game On.
          </span>
        </h1>

        {/* Body Text */}
        <p className="mt-6 text-gray-300 max-w-xl text-sm md:text-base leading-relaxed font-normal">
          Enjoy premium coffee while watching real excavators, backhoes, and sand trucks in action right in the middle of our shop. Then level up your fun at our gaming zone behind the café!
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 max-w-md">
          <button
            onClick={onExploreExperience}
            className="bg-[#E6A817] hover:bg-[#f5b822] text-black font-extrabold py-3.5 px-8 rounded uppercase text-sm tracking-wider w-full flex items-center justify-center gap-2 shadow-lg shadow-[#E6A817]/20 transition-transform active:scale-95"
            id="hero-explore-experience-btn"
          >
            <Sparkles className="w-4 h-4" />
            Explore Experience
          </button>
          
          <button
            onClick={onSeeMenu}
            className="bg-transparent hover:bg-white/10 border border-white text-white font-extrabold py-3.5 px-8 rounded uppercase text-sm tracking-wider w-full flex items-center justify-center gap-2 transition-all active:scale-95"
            id="hero-see-menu-btn"
          >
            <Play className="w-4 h-4 fill-current" />
            See Menu
          </button>
        </div>
      </div>
    </section>
  );
};
