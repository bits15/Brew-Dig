import React from 'react';
import { Coffee, Utensils, IceCream, GlassWater } from 'lucide-react';
import coffeeImg from '../assets/Coffee.png';
import dessertImg from '../assets/Dessert.png';
import burgerImg from '../assets/Burger.png';
import frappeImg from '../assets/Frappe.png';

interface OurMenuSectionProps {
  onOpenFullMenu: (categoryFilter?: string) => void;
}

export const OurMenuSection: React.FC<OurMenuSectionProps> = ({ onOpenFullMenu }) => {
  const categories = [
    {
      id: 'coffee',
      title: 'Signature Coffee',
      image: coffeeImg,
      icon: Coffee,
    },
    {
      id: 'desserts',
      title: 'Desserts',
      image: dessertImg,
      icon: IceCream,
    },
    {
      id: 'bites',
      title: 'Bites & Meals',
      image: burgerImg,
      icon: Utensils,
    },
    {
      id: 'drinks',
      title: 'Chilled Drinks',
      image: frappeImg,
      icon: GlassWater,
    },
  ];

  return (
    <section className="py-16 px-6 bg-[#1A1A1A]/40 border-y border-white/5">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Heading with Lines */}
        <div className="text-center mb-10 flex items-center justify-center gap-4">
          <div className="h-px bg-[#E6A817] flex-grow max-w-[60px] sm:max-w-[100px]"></div>
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-wide text-white">
            OUR MENU
          </h2>
          <div className="h-px bg-[#E6A817] flex-grow max-w-[60px] sm:max-w-[100px]"></div>
        </div>

        {/* 2x2 Category Cards Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => onOpenFullMenu(cat.id)}
              className="flex flex-col group cursor-pointer border border-white/10 hover:border-[#E6A817] rounded-lg overflow-hidden transition-all duration-300 shadow-md bg-black"
              id={`menu-category-card-${cat.id}`}
            >
              <div className="aspect-square rounded-t overflow-hidden relative">
                <img
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  src={cat.image}
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
              </div>
              <div className="bg-black py-3 px-2 text-center border-t border-white/5 group-hover:bg-[#E6A817] transition-colors">
                <span className="text-xs sm:text-sm font-bold text-white group-hover:text-black uppercase tracking-wider block">
                  {cat.title}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* View Full Menu CTA */}
        <div className="mt-12 text-center">
          <button
            onClick={() => onOpenFullMenu()}
            className="border-2 border-[#E6A817] text-[#E6A817] bg-transparent py-3 px-10 uppercase font-extrabold text-xs sm:text-sm tracking-widest hover:bg-[#E6A817] hover:text-black transition-all active:scale-95 shadow-lg rounded-sm"
            id="view-full-menu-btn"
          >
            VIEW FULL MENU
          </button>
        </div>

      </div>
    </section>
  );
};
