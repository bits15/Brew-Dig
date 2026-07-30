import React, { useState } from 'react';
import { ShoppingBag, Menu as MenuIcon, X, Calendar, Flame, Coffee, Gamepad2, HardHat } from 'lucide-react';
import logoImg from '../assets/BrewDig.png';

interface HeaderProps {
  onOpenBooking: () => void;
  onOpenMenu: () => void;
  onOpenCart: () => void;
  onOpenConstruction: () => void;
  onOpenGaming: () => void;
  cartCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenBooking,
  onOpenMenu,
  onOpenCart,
  onOpenConstruction,
  onOpenGaming,
  cartCount,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="bg-[#0F0F0F]/95 backdrop-blur-md sticky top-0 z-50 border-b border-white/10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        
        {/* Brand / Logo */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
          className="flex items-center gap-3 cursor-pointer group"
          id="header-brand-logo"
        >
          <img
            src={logoImg}
            alt="Brew & Dig Coffee Co. Logo"
            className="h-11 w-11 object-cover group-hover:scale-105 transition-transform"
            referrerPolicy="no-referrer"
          />
          <div className="flex flex-col">
            <span className="text-white font-extrabold text-base tracking-wider uppercase leading-none">
              Brew & Dig
            </span>
            <span className="text-[#E6A817] font-bold text-[10px] tracking-widest uppercase mt-0.5">
              Coffee Co.
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-bold uppercase tracking-wider text-gray-300">
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
            className="hover:text-[#E6A817] transition-colors"
            id="nav-home"
          >
            Home
          </button>
          <button 
            onClick={() => scrollToSection('unique-experience')} 
            className="hover:text-[#E6A817] transition-colors flex items-center gap-1.5"
            id="nav-experience"
          >
            <Flame className="w-3.5 h-3.5 text-[#E6A817]" /> Experience
          </button>
          <button 
            onClick={onOpenConstruction} 
            className="hover:text-[#E6A817] transition-colors flex items-center gap-1.5"
            id="nav-construction-zone"
          >
            <HardHat className="w-3.5 h-3.5 text-[#E6A817]" /> Construction Pit
          </button>
          <button 
            onClick={onOpenGaming} 
            className="hover:text-[#E6A817] transition-colors flex items-center gap-1.5"
            id="nav-gaming-zone"
          >
            <Gamepad2 className="w-3.5 h-3.5 text-[#E6A817]" /> Gaming Zone
          </button>
          <button 
            onClick={onOpenMenu} 
            className="hover:text-[#E6A817] transition-colors flex items-center gap-1.5"
            id="nav-menu"
          >
            <Coffee className="w-3.5 h-3.5 text-[#E6A817]" /> Menu
          </button>
          <button 
            onClick={() => scrollToSection('ready-to-dig')} 
            className="hover:text-[#E6A817] transition-colors"
            id="nav-contact"
          >
            Contact
          </button>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          {/* Cart Icon Button */}
          <button
            onClick={onOpenCart}
            className="relative p-2.5 rounded text-gray-200 hover:text-white hover:bg-white/10 transition-colors"
            title="View Order Cart"
            id="header-cart-btn"
          >
            <ShoppingBag className="w-5 h-5 text-[#E6A817]" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#E6A817] text-black font-extrabold text-[10px] w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
                {cartCount}
              </span>
            )}
          </button>

          {/* Book a Visit Button */}
          <button
            onClick={onOpenBooking}
            className="bg-[#E6A817] hover:bg-[#f5b822] text-black px-4 py-2 rounded font-extrabold text-xs uppercase tracking-wider transition-transform active:scale-95 shadow-md flex items-center gap-1.5"
            id="header-book-visit-btn"
          >
            <Calendar className="w-3.5 h-3.5" />
            Book a Visit
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded text-gray-300 hover:text-white hover:bg-white/10"
            id="mobile-menu-toggle-btn"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#141414] border-b border-white/10 px-6 py-4 space-y-3 animate-fadeIn">
          <button 
            onClick={() => { setMobileMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="block w-full text-left text-sm font-bold uppercase tracking-wider text-white py-2 border-b border-white/5"
            id="mobile-nav-home"
          >
            Home
          </button>
          <button 
            onClick={() => scrollToSection('unique-experience')}
            className="block w-full text-left text-sm font-bold uppercase tracking-wider text-[#E6A817] py-2 border-b border-white/5"
            id="mobile-nav-experience"
          >
            Our Unique Experience
          </button>
          <button 
            onClick={() => { setMobileMenuOpen(false); onOpenConstruction(); }}
            className="block w-full text-left text-sm font-bold uppercase tracking-wider text-gray-200 py-2 border-b border-white/5"
            id="mobile-nav-construction"
          >
            Construction Zone & Live Show
          </button>
          <button 
            onClick={() => { setMobileMenuOpen(false); onOpenGaming(); }}
            className="block w-full text-left text-sm font-bold uppercase tracking-wider text-gray-200 py-2 border-b border-white/5"
            id="mobile-nav-gaming"
          >
            Gaming Zone Rigs
          </button>
          <button 
            onClick={() => { setMobileMenuOpen(false); onOpenMenu(); }}
            className="block w-full text-left text-sm font-bold uppercase tracking-wider text-gray-200 py-2 border-b border-white/5"
            id="mobile-nav-menu"
          >
            Explore Full Menu
          </button>
          <button 
            onClick={() => scrollToSection('ready-to-dig')}
            className="block w-full text-left text-sm font-bold uppercase tracking-wider text-gray-200 py-2"
            id="mobile-nav-contact"
          >
            Hours & Location
          </button>
        </div>
      )}
    </header>
  );
};
