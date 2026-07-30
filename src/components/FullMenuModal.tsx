import React, { useState, useMemo } from 'react';
import { X, Search, Coffee, Plus, Check, ShoppingBag, SlidersHorizontal } from 'lucide-react';
import { MENU_ITEMS } from '../data/menuData';
import { MenuItem, CartItem } from '../types';

interface FullMenuModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (item: MenuItem, customization?: Partial<CartItem>) => void;
  initialCategory?: string;
}

export const FullMenuModal: React.FC<FullMenuModalProps> = ({
  isOpen,
  onClose,
  onAddToCart,
  initialCategory = 'all',
}) => {
  const [activeTab, setActiveTab] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDietary, setSelectedDietary] = useState<string>('all');
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);

  // Customization State
  const [selectedMilk, setSelectedMilk] = useState<string>('Whole Milk');
  const [selectedTemp, setSelectedTemp] = useState<string>('Hot');
  const [selectedSyrups, setSelectedSyrups] = useState<string[]>([]);
  const [itemAddedToast, setItemAddedToast] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchCategory = activeTab === 'all' || item.category === activeTab;
      const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchDietary = selectedDietary === 'all' || (item.dietary && item.dietary.includes(selectedDietary));
      return matchCategory && matchSearch && matchDietary;
    });
  }, [activeTab, searchQuery, selectedDietary]);

  if (!isOpen) return null;

  const handleOpenCustomization = (item: MenuItem) => {
    setCustomizingItem(item);
    if (item.customizations?.milk?.length) setSelectedMilk(item.customizations.milk[0]);
    if (item.customizations?.temperature?.length) setSelectedTemp(item.customizations.temperature[0]);
    setSelectedSyrups([]);
  };

  const handleConfirmAddToCart = () => {
    if (!customizingItem) return;
    onAddToCart(customizingItem, {
      selectedMilk,
      selectedTemp,
      selectedSyrups,
    });
    setItemAddedToast(`Added ${customizingItem.name} to order cart!`);
    setTimeout(() => setItemAddedToast(null), 3000);
    setCustomizingItem(null);
  };

  const handleQuickAdd = (e: React.MouseEvent, item: MenuItem) => {
    e.stopPropagation();
    onAddToCart(item);
    setItemAddedToast(`Added ${item.name} to cart!`);
    setTimeout(() => setItemAddedToast(null), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn overflow-y-auto">
      <div className="bg-[#141414] border border-[#E6A817]/40 rounded-xl w-full max-w-5xl h-[90vh] flex flex-col relative shadow-2xl text-white overflow-hidden">
        
        {/* Header */}
        <div className="bg-black p-4 sm:p-6 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#E6A817] text-black rounded-lg">
              <Coffee className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-black uppercase tracking-wide">
                FULL CAFÉ MENU
              </h3>
              <p className="text-xs text-[#E6A817] font-semibold uppercase tracking-wider">
                Crafted Espresso, Artisanal Desserts & Hearty Meals
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {itemAddedToast && (
              <div className="bg-[#E6A817] text-black font-extrabold text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5 animate-bounce">
                <Check className="w-4 h-4" /> {itemAddedToast}
              </div>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
              id="full-menu-modal-close-btn"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-[#0F0F0F] p-4 border-b border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {[
              { id: 'all', label: 'All Items' },
              { id: 'coffee', label: 'Signature Coffee' },
              { id: 'desserts', label: 'Desserts' },
              { id: 'bites', label: 'Bites & Meals' },
              { id: 'drinks', label: 'Chilled Drinks' },
              { id: 'kids', label: 'Kids Specials' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#E6A817] text-black shadow-md'
                    : 'bg-white/5 text-gray-300 hover:bg-white/15'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search & Dietary Filters */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            {/* Search input */}
            <div className="relative flex-1 md:w-56">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search menu..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-black border border-white/15 rounded-full pl-9 pr-3 py-1.5 text-xs text-white focus:border-[#E6A817] outline-none"
              />
            </div>

            {/* Dietary dropdown */}
            <select
              value={selectedDietary}
              onChange={(e) => setSelectedDietary(e.target.value)}
              className="bg-black border border-white/15 rounded-full px-3 py-1.5 text-xs text-gray-200 outline-none"
            >
              <option value="all">All Dietary</option>
              <option value="Vegan">Vegan</option>
              <option value="Gluten-Free">Gluten-Free</option>
              <option value="Vegetarian">Vegetarian</option>
            </select>
          </div>
        </div>

        {/* Menu Items Grid Container */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {filteredItems.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <Coffee className="w-12 h-12 mx-auto mb-3 opacity-30 text-[#E6A817]" />
              <p className="text-base font-bold text-white">No menu items found</p>
              <p className="text-xs mt-1">Try resetting search filters or category tab.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => handleOpenCustomization(item)}
                  className="bg-[#0F0F0F] border border-white/10 hover:border-[#E6A817] rounded-xl overflow-hidden flex flex-col justify-between group cursor-pointer transition-all duration-300 hover:shadow-xl"
                  id={`full-menu-item-${item.id}`}
                >
                  <div>
                    {/* Item Image */}
                    <div className="h-44 overflow-hidden relative">
                      <img
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        src={item.image}
                      />
                      {item.popular && (
                        <span className="absolute top-3 left-3 bg-[#E6A817] text-black text-[10px] font-black uppercase px-2.5 py-0.5 rounded shadow">
                          POPULAR
                        </span>
                      )}
                      {item.dietary && (
                        <div className="absolute top-3 right-3 flex gap-1">
                          {item.dietary.map((d) => (
                            <span key={d} className="bg-black/80 backdrop-blur text-green-400 border border-green-500/30 text-[9px] font-bold uppercase px-2 py-0.5 rounded">
                              {d}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-extrabold text-sm sm:text-base text-white group-hover:text-[#E6A817] transition-colors">
                          {item.name}
                        </h4>
                        <span className="text-sm font-black text-[#E6A817]">
                          ${item.price.toFixed(2)}
                        </span>
                      </div>
                      <p className="text-gray-400 text-xs mt-2 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Card Bottom CTA */}
                  <div className="px-4 pb-4 pt-2 flex items-center justify-between border-t border-white/5">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                      {item.customizations ? 'Customizable' : 'Standard'}
                    </span>

                    <button
                      onClick={(e) => handleQuickAdd(e, item)}
                      className="bg-[#E6A817]/10 hover:bg-[#E6A817] text-[#E6A817] hover:text-black border border-[#E6A817]/40 font-bold text-xs px-3 py-1.5 rounded flex items-center gap-1 transition-colors"
                      id={`quick-add-btn-${item.id}`}
                    >
                      <Plus className="w-3.5 h-3.5 stroke-[3]" /> Add
                    </button>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Customization Popup Modal */}
      {customizingItem && (
        <div className="fixed inset-0 z-60 bg-black/80 backdrop-blur flex items-center justify-center p-4">
          <div className="bg-[#181818] border border-[#E6A817] rounded-xl max-w-md w-full p-6 text-white space-y-4 shadow-2xl relative animate-fadeIn">
            <button
              onClick={() => setCustomizingItem(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex gap-4 items-center border-b border-white/10 pb-4">
              <img
                src={customizingItem.image}
                alt={customizingItem.name}
                className="w-16 h-16 rounded-lg object-cover border border-white/10"
              />
              <div>
                <h4 className="font-extrabold text-base text-white">{customizingItem.name}</h4>
                <p className="text-sm font-black text-[#E6A817]">${customizingItem.price.toFixed(2)}</p>
              </div>
            </div>

            {/* Customization Options */}
            {customizingItem.customizations?.milk && (
              <div>
                <label className="block text-xs font-bold uppercase text-gray-300 mb-1.5">
                  Milk Preference
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {customizingItem.customizations.milk.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setSelectedMilk(m)}
                      className={`p-2 rounded text-xs font-bold border transition-colors ${
                        selectedMilk === m
                          ? 'bg-[#E6A817] text-black border-[#E6A817]'
                          : 'bg-black text-gray-300 border-white/10'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {customizingItem.customizations?.temperature && (
              <div>
                <label className="block text-xs font-bold uppercase text-gray-300 mb-1.5">
                  Temperature
                </label>
                <div className="flex gap-2">
                  {customizingItem.customizations.temperature.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setSelectedTemp(t)}
                      className={`flex-1 p-2 rounded text-xs font-bold border transition-colors ${
                        selectedTemp === t
                          ? 'bg-[#E6A817] text-black border-[#E6A817]'
                          : 'bg-black text-gray-300 border-white/10'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={handleConfirmAddToCart}
              className="w-full bg-[#E6A817] hover:bg-[#f5b822] text-black font-extrabold py-3 rounded uppercase text-xs tracking-wider shadow-lg flex items-center justify-center gap-2 mt-2"
              id="confirm-add-to-cart-btn"
            >
              <ShoppingBag className="w-4 h-4" /> Add to Table Order Cart
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
