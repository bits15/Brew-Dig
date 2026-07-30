import React, { useState } from 'react';
import { X, Calendar, Clock, Users, HardHat, Gamepad2, Coffee, CheckCircle, Sparkles } from 'lucide-react';
import { BookingDetails } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [formData, setFormData] = useState<BookingDetails>({
    name: '',
    email: '',
    phone: '',
    date: new Date().toISOString().split('T')[0],
    time: '01:00 PM',
    partySize: 2,
    seatingArea: 'excavator-pit',
    specialRequests: '',
  });

  const [bookingCode, setBookingCode] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = 'BD-' + Math.floor(100000 + Math.random() * 900000);
    setBookingCode(randomCode);
    setStep('success');
  };

  const resetForm = () => {
    setStep('form');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn overflow-y-auto">
      <div className="bg-[#141414] border border-[#E6A817]/40 rounded-xl w-full max-w-xl p-6 sm:p-8 relative shadow-2xl text-white my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
          id="booking-modal-close-btn"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 'form' ? (
          <div>
            {/* Modal Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-[#E6A817] text-black rounded-lg font-black">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-black uppercase text-white tracking-wide">
                  BOOK YOUR VISIT
                </h3>
                <p className="text-xs text-[#E6A817] font-semibold uppercase tracking-wider">
                  Reserve a Table at Brew & Dig Coffee Co.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Seating Area Selection */}
              <div>
                <label className="block text-xs font-bold uppercase text-gray-300 mb-2">
                  1. Select Seating Preference
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, seatingArea: 'excavator-pit' })}
                    className={`p-3 rounded-lg border text-left text-xs font-bold transition-all flex flex-col gap-1 ${
                      formData.seatingArea === 'excavator-pit'
                        ? 'bg-[#E6A817] text-black border-[#E6A817] shadow-md'
                        : 'bg-black/60 text-gray-300 border-white/10 hover:border-white/30'
                    }`}
                  >
                    <span className="flex items-center gap-1.5 font-extrabold uppercase">
                      <HardHat className="w-4 h-4" /> Excavator Pit-Side
                    </span>
                    <span className="text-[10px] opacity-80 font-normal">
                      Front-row view of live dig shows
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, seatingArea: 'gaming-lounge' })}
                    className={`p-3 rounded-lg border text-left text-xs font-bold transition-all flex flex-col gap-1 ${
                      formData.seatingArea === 'gaming-lounge'
                        ? 'bg-[#E6A817] text-black border-[#E6A817] shadow-md'
                        : 'bg-black/60 text-gray-300 border-white/10 hover:border-white/30'
                    }`}
                  >
                    <span className="flex items-center gap-1.5 font-extrabold uppercase">
                      <Gamepad2 className="w-4 h-4" /> Gaming Lounge
                    </span>
                    <span className="text-[10px] opacity-80 font-normal">
                      Beside PS5 & PC fighting stations
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, seatingArea: 'standard-cafe' })}
                    className={`p-3 rounded-lg border text-left text-xs font-bold transition-all flex flex-col gap-1 ${
                      formData.seatingArea === 'standard-cafe'
                        ? 'bg-[#E6A817] text-black border-[#E6A817] shadow-md'
                        : 'bg-black/60 text-gray-300 border-white/10 hover:border-white/30'
                    }`}
                  >
                    <span className="flex items-center gap-1.5 font-extrabold uppercase">
                      <Coffee className="w-4 h-4" /> Coffee Gallery
                    </span>
                    <span className="text-[10px] opacity-80 font-normal">
                      Relaxed café seating & pastries
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, seatingArea: 'sandbox-family' })}
                    className={`p-3 rounded-lg border text-left text-xs font-bold transition-all flex flex-col gap-1 ${
                      formData.seatingArea === 'sandbox-family'
                        ? 'bg-[#E6A817] text-black border-[#E6A817] shadow-md'
                        : 'bg-black/60 text-gray-300 border-white/10 hover:border-white/30'
                    }`}
                  >
                    <span className="flex items-center gap-1.5 font-extrabold uppercase">
                      <Users className="w-4 h-4" /> Kids Sandbox Area
                    </span>
                    <span className="text-[10px] opacity-80 font-normal">
                      Adjacent to mini sand diggers
                    </span>
                  </button>
                </div>
              </div>

              {/* Date, Time & Party Size */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-300 mb-1">
                    Date
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full bg-black/80 border border-white/20 rounded p-2.5 text-xs text-white focus:border-[#E6A817] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-300 mb-1">
                    Time Slot
                  </label>
                  <select
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full bg-black/80 border border-white/20 rounded p-2.5 text-xs text-white focus:border-[#E6A817] outline-none"
                  >
                    <option value="10:30 AM">10:30 AM (Morning Sand Dig)</option>
                    <option value="01:00 PM">01:00 PM (Backhoe Show)</option>
                    <option value="04:00 PM">04:00 PM (Dump Truck Dig)</option>
                    <option value="07:30 PM">07:30 PM (Night Glow Show)</option>
                    <option value="09:00 PM">09:00 PM (Late Night Gaming)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-300 mb-1">
                    Party Size
                  </label>
                  <select
                    value={formData.partySize}
                    onChange={(e) => setFormData({ ...formData, partySize: Number(e.target.value) })}
                    className="w-full bg-black/80 border border-white/20 rounded p-2.5 text-xs text-white focus:border-[#E6A817] outline-none"
                  >
                    {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-3 pt-2">
                <label className="block text-xs font-bold uppercase text-gray-300">
                  2. Your Contact Information
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Full Name *"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-black/80 border border-white/20 rounded p-2.5 text-xs text-white focus:border-[#E6A817] outline-none"
                  />
                  <input
                    type="email"
                    placeholder="Email Address *"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-black/80 border border-white/20 rounded p-2.5 text-xs text-white focus:border-[#E6A817] outline-none"
                  />
                </div>
                <input
                  type="tel"
                  placeholder="Phone Number (e.g. 555-0199)"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-black/80 border border-white/20 rounded p-2.5 text-xs text-white focus:border-[#E6A817] outline-none"
                />
              </div>

              {/* Special Requests */}
              <div>
                <label className="block text-xs font-bold uppercase text-gray-300 mb-1">
                  Special Requests / Birthday Notes
                </label>
                <textarea
                  rows={2}
                  placeholder="High chair needed, gaming tournament seat request, etc."
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  className="w-full bg-black/80 border border-white/20 rounded p-2.5 text-xs text-white focus:border-[#E6A817] outline-none"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full bg-[#E6A817] hover:bg-[#f5b822] text-black font-extrabold py-3.5 rounded uppercase text-sm tracking-wider shadow-lg flex items-center justify-center gap-2 transition-transform active:scale-98 mt-4"
                id="booking-form-submit-btn"
              >
                <Sparkles className="w-4 h-4" />
                Confirm Table Reservation
              </button>

            </form>
          </div>
        ) : (
          /* Confirmation Ticket Screen */
          <div className="text-center py-6 space-y-6 animate-fadeIn">
            <div className="w-16 h-16 bg-[#E6A817]/20 border-2 border-[#E6A817] text-[#E6A817] rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-10 h-10" />
            </div>

            <div>
              <span className="inline-block bg-[#E6A817] text-black text-[10px] font-black uppercase px-2.5 py-0.5 rounded tracking-widest mb-2">
                RESERVATION CONFIRMED
              </span>
              <h3 className="text-2xl font-black uppercase text-white">
                SEE YOU AT THE DIG PIT!
              </h3>
              <p className="text-xs text-gray-300 mt-1">
                A confirmation text & email has been dispatched to{' '}
                <span className="text-[#E6A817] font-bold">{formData.email}</span>.
              </p>
            </div>

            {/* Ticket Card */}
            <div className="bg-black border border-[#E6A817]/50 rounded-xl p-5 text-left max-w-md mx-auto relative overflow-hidden shadow-inner">
              <div className="flex justify-between items-center border-b border-white/10 pb-3 mb-3">
                <span className="text-xs font-extrabold text-[#E6A817] uppercase tracking-wider">
                  Brew & Dig Reservation Pass
                </span>
                <span className="text-xs font-mono font-bold text-white bg-white/10 px-2 py-0.5 rounded">
                  {bookingCode}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-gray-400 text-[10px] uppercase block">Guest Name</span>
                  <span className="font-bold text-white">{formData.name}</span>
                </div>
                <div>
                  <span className="text-gray-400 text-[10px] uppercase block">Party Size</span>
                  <span className="font-bold text-white">{formData.partySize} Guests</span>
                </div>
                <div>
                  <span className="text-gray-400 text-[10px] uppercase block">Date & Time</span>
                  <span className="font-bold text-[#E6A817]">{formData.date} at {formData.time}</span>
                </div>
                <div>
                  <span className="text-gray-400 text-[10px] uppercase block">Seating Zone</span>
                  <span className="font-bold text-white capitalize">{formData.seatingArea.replace('-', ' ')}</span>
                </div>
              </div>
            </div>

            <button
              onClick={resetForm}
              className="bg-white/10 hover:bg-white/20 text-white font-bold py-2.5 px-8 rounded uppercase text-xs tracking-wider transition-colors"
              id="booking-ticket-close-btn"
            >
              Done
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
