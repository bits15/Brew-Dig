/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FeaturesGrid } from './components/FeaturesGrid';
import { UniqueExperience } from './components/UniqueExperience';
import { OurMenuSection } from './components/OurMenuSection';
import { ReadyToDigSection } from './components/ReadyToDigSection';
import { Footer } from './components/Footer';

import { BookingModal } from './components/BookingModal';
import { FullMenuModal } from './components/FullMenuModal';
import { ConstructionZoneModal } from './components/ConstructionZoneModal';
import { GamingZoneModal } from './components/GamingZoneModal';
import { OrderCartDrawer } from './components/OrderCartDrawer';

import { MenuItem, CartItem } from './types';

export default function App() {
  // Modal & Drawer State
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [fullMenuModalOpen, setFullMenuModalOpen] = useState(false);
  const [constructionModalOpen, setConstructionModalOpen] = useState(false);
  const [gamingModalOpen, setGamingModalOpen] = useState(false);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);

  // Category filter state for menu modal
  const [menuInitialCategory, setMenuInitialCategory] = useState<string>('all');

  // Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Cart handlers
  const handleAddToCart = (item: MenuItem, customization?: Partial<CartItem>) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (ci) =>
          ci.menuItem.id === item.id &&
          ci.selectedMilk === customization?.selectedMilk &&
          ci.selectedTemp === customization?.selectedTemp
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      }

      return [
        ...prev,
        {
          id: `${item.id}-${Date.now()}`,
          menuItem: item,
          quantity: 1,
          selectedMilk: customization?.selectedMilk,
          selectedTemp: customization?.selectedTemp,
          selectedSyrups: customization?.selectedSyrups,
        },
      ];
    });
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter((i): i is CartItem => i !== null)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleOpenFullMenu = (category?: string) => {
    setMenuInitialCategory(category || 'all');
    setFullMenuModalOpen(true);
  };

  const handleSelectFeature = (featureKey: string) => {
    if (featureKey === 'construction') setConstructionModalOpen(true);
    else if (featureKey === 'gaming') setGamingModalOpen(true);
    else if (featureKey === 'coffee') handleOpenFullMenu('coffee');
    else setBookingModalOpen(true);
  };

  const totalCartCount = cartItems.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-white flex flex-col font-sans selection:bg-[#E6A817] selection:text-black">
      
      {/* Sticky Top Header */}
      <Header
        onOpenBooking={() => setBookingModalOpen(true)}
        onOpenMenu={() => handleOpenFullMenu()}
        onOpenCart={() => setCartDrawerOpen(true)}
        onOpenConstruction={() => setConstructionModalOpen(true)}
        onOpenGaming={() => setGamingModalOpen(true)}
        cartCount={totalCartCount}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero
          onExploreExperience={() => {
            const el = document.getElementById('unique-experience');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onSeeMenu={() => handleOpenFullMenu()}
        />

        {/* Features Highlights Grid */}
        <FeaturesGrid onSelectFeature={handleSelectFeature} />

        {/* Unique Experience (Dig, Sip & Play) */}
        <UniqueExperience
          onOpenConstruction={() => setConstructionModalOpen(true)}
          onOpenGaming={() => setGamingModalOpen(true)}
        />

        {/* Our Menu Category Showcase */}
        <OurMenuSection onOpenFullMenu={handleOpenFullMenu} />

        {/* Ready To Dig In (Location, Hours, Booking) */}
        <ReadyToDigSection onOpenBooking={() => setBookingModalOpen(true)} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Drawers */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
      />

      <FullMenuModal
        isOpen={fullMenuModalOpen}
        onClose={() => setFullMenuModalOpen(false)}
        onAddToCart={handleAddToCart}
        initialCategory={menuInitialCategory}
      />

      <ConstructionZoneModal
        isOpen={constructionModalOpen}
        onClose={() => setConstructionModalOpen(false)}
        onBookVisit={() => setBookingModalOpen(true)}
      />

      <GamingZoneModal
        isOpen={gamingModalOpen}
        onClose={() => setGamingModalOpen(false)}
        onBookVisit={() => setBookingModalOpen(true)}
      />

      <OrderCartDrawer
        isOpen={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

    </div>
  );
}
