import React, { useState } from 'react';
import { X, ShoppingBag, Trash2, Plus, Minus, CheckCircle, Coffee, CreditCard } from 'lucide-react';
import { CartItem } from '../types';

interface OrderCartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export const OrderCartDrawer: React.FC<OrderCartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [tableNumber, setTableNumber] = useState<string>('Table 01 (Excavator Pit)');
  const [orderPlaced, setOrderPlaced] = useState<boolean>(false);
  const [orderId, setOrderId] = useState<string>('');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const newOrderId = 'ORD-' + Math.floor(1000 + Math.random() * 9000);
    setOrderId(newOrderId);
    setOrderPlaced(true);
  };

  const handleFinish = () => {
    onClearCart();
    setOrderPlaced(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end animate-fadeIn">
      <div className="bg-[#141414] border-l border-white/10 w-full max-w-md h-full flex flex-col justify-between text-white shadow-2xl relative">
        
        {/* Drawer Header */}
        <div className="p-4 sm:p-6 bg-black border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#E6A817]" />
            <h3 className="font-extrabold text-base uppercase text-white tracking-wider">
              TABLE ORDER CART
            </h3>
            <span className="bg-[#E6A817] text-black text-[10px] font-black px-2 py-0.5 rounded-full">
              {cartItems.reduce((acc, i) => acc + i.quantity, 0)} Items
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white rounded-full hover:bg-white/10"
            id="cart-drawer-close-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        {orderPlaced ? (
          <div className="flex-1 overflow-y-auto p-6 text-center space-y-6 flex flex-col items-center justify-center">
            <div className="w-16 h-16 bg-[#E6A817]/20 border-2 border-[#E6A817] text-[#E6A817] rounded-full flex items-center justify-center">
              <CheckCircle className="w-10 h-10" />
            </div>

            <div>
              <span className="text-[10px] font-black uppercase text-[#E6A817] tracking-widest bg-[#E6A817]/10 px-2 py-1 rounded">
                ORDER SENT TO KITCHEN & BAR
              </span>
              <h4 className="text-2xl font-black uppercase text-white mt-2">
                ORDER #{orderId}
              </h4>
              <p className="text-xs text-gray-300 mt-1">
                Delivering directly to <span className="text-[#E6A817] font-bold">{tableNumber}</span>!
              </p>
            </div>

            <div className="bg-black p-4 rounded-xl border border-white/10 w-full text-left space-y-2 text-xs">
              <div className="flex justify-between font-bold text-gray-300 border-b border-white/10 pb-2">
                <span>Estimated Time</span>
                <span className="text-[#E6A817]">8-12 Minutes</span>
              </div>
              <p className="text-[11px] text-gray-400">
                Sit back, watch the excavators or enjoy your game session while our baristas prepare your items!
              </p>
            </div>

            <button
              onClick={handleFinish}
              className="bg-[#E6A817] text-black font-extrabold px-8 py-3 rounded uppercase text-xs tracking-wider shadow"
              id="order-finish-btn"
            >
              Done & Return to Café
            </button>
          </div>
        ) : cartItems.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center text-gray-400">
            <Coffee className="w-16 h-16 mb-4 text-[#E6A817] opacity-30" />
            <h4 className="font-extrabold text-lg text-white">Your Cart is Empty</h4>
            <p className="text-xs mt-1 max-w-xs">
              Browse our menu to add signature coffee, desserts, or meals to your table order!
            </p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            
            {/* Table Selection */}
            <div className="bg-[#0F0F0F] border border-white/10 rounded-lg p-3">
              <label className="block text-[10px] font-extrabold uppercase text-[#E6A817] mb-1">
                Select Your Table Location
              </label>
              <select
                value={tableNumber}
                onChange={(e) => setTableNumber(e.target.value)}
                className="w-full bg-black border border-white/15 rounded p-2 text-xs text-white outline-none focus:border-[#E6A817]"
              >
                <option value="Table 01 (Excavator Pit)">Table 01 (Excavator Pit)</option>
                <option value="Table 02 (Excavator Pit)">Table 02 (Excavator Pit)</option>
                <option value="Table 04 (Gaming Lounge)">Table 04 (Gaming Lounge)</option>
                <option value="Table 05 (Gaming Lounge)">Table 05 (Gaming Lounge)</option>
                <option value="Table 08 (Coffee Gallery)">Table 08 (Coffee Gallery)</option>
                <option value="Takeout Pick-Up Counter">Takeout / Pick-Up Counter</option>
              </select>
            </div>

            {/* Cart Items List */}
            <div className="space-y-3">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#0F0F0F] border border-white/10 rounded-lg p-3 flex gap-3 items-center justify-between"
                >
                  <img
                    src={item.menuItem.image}
                    alt={item.menuItem.name}
                    className="w-14 h-14 rounded object-cover border border-white/10"
                  />

                  <div className="flex-1">
                    <h5 className="font-extrabold text-xs text-white">{item.menuItem.name}</h5>
                    <p className="text-[10px] text-[#E6A817] font-bold">
                      ${item.menuItem.price.toFixed(2)}
                    </p>
                    {item.selectedMilk && (
                      <p className="text-[9px] text-gray-400">Milk: {item.selectedMilk}</p>
                    )}
                    {item.selectedTemp && (
                      <p className="text-[9px] text-gray-400">Temp: {item.selectedTemp}</p>
                    )}
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center border border-white/20 rounded bg-black">
                      <button
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="p-1 text-gray-400 hover:text-white"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-bold text-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="p-1 text-gray-400 hover:text-white"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="p-1 text-rose-400 hover:text-rose-300"
                      title="Remove Item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* Drawer Footer with Calculations & Checkout */}
        {!orderPlaced && cartItems.length > 0 && (
          <div className="p-4 sm:p-6 bg-black border-t border-white/10 space-y-3">
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal</span>
                <span className="text-white">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Estimated Tax (8%)</span>
                <span className="text-white">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm font-black border-t border-white/10 pt-2 text-white">
                <span>Total</span>
                <span className="text-[#E6A817]">${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handlePlaceOrder}
              className="w-full bg-[#E6A817] hover:bg-[#f5b822] text-black font-extrabold py-3.5 rounded uppercase text-xs tracking-wider shadow-lg flex items-center justify-center gap-2 transition-transform active:scale-98"
              id="place-order-submit-btn"
            >
              <CreditCard className="w-4 h-4" /> Send Order to Table (${total.toFixed(2)})
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
