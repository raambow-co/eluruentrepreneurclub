import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, CheckCircle2 } from 'lucide-react';
import { OPEN_SLOTS, TimeSlot } from '../data/siteData';
import { submitToFirestore } from '../lib/firebase';
import { EECLogo } from './Logo';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot>(OPEN_SLOTS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKey);
    }
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError('Please enter your name and email address.');
      return;
    }
    setError('');
    void submitToFirestore('call_bookings', {
      name,
      email,
      notes,
      slotDay: selectedSlot.day,
      slotTime: selectedSlot.time,
    });
    setConfirmed(true);
  };

  const resetAndClose = () => {
    setConfirmed(false);
    setName('');
    setEmail('');
    setNotes('');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={resetAndClose}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl bg-white border border-gray-200 p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close booking dialog"
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {confirmed ? (
          <div className="py-6 text-center">
            <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="mt-4 text-[22px] font-extrabold text-[#141518]">
              30-Min Call Confirmed!
            </h3>
            <p className="mt-2 text-[14.5px] text-[#52525B]">
              We&apos;ve booked your discovery session for{' '}
              <span className="font-semibold text-[#111827]">
                {selectedSlot.day} at {selectedSlot.time}
              </span>
              .
            </p>
            <p className="mt-1 text-[13px] text-[#6B7280]">
              Calendar invite sent to {email}.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-6 rounded-full bg-[#141518] text-white px-7 py-2.5 text-[14px] font-semibold cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            <EECLogo size="md" />
            <h3
              id="booking-modal-title"
              className="mt-3 text-[22px] font-extrabold text-[#141518]"
            >
              Join Eluru Entrepreneur Club
            </h3>
            <p className="mt-1 text-[13.5px] text-[#52525B]">
              Pick an available intro slot to connect with EEC leaders and become part of our entrepreneurial ecosystem.
            </p>

            <form onSubmit={handleConfirm} className="mt-5 space-y-4">
              <div>
                <span className="block text-[12.5px] font-semibold text-[#374151] mb-2">
                  Select a Time Slot
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {OPEN_SLOTS.map((slot) => {
                    const active = slot.id === selectedSlot.id;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`text-left rounded-xl border p-3 transition-all cursor-pointer ${
                          active
                            ? 'border-[#1D63ED] bg-[#1D63ED]/5 ring-1 ring-[#1D63ED]'
                            : 'border-gray-200 hover:border-gray-300 bg-[#FAFAFB]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#141518]">
                            <Calendar className="w-3.5 h-3.5 text-[#1D63ED]" />
                            {slot.day}
                          </span>
                          {slot.isLastSpot && (
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                              Open Slot
                            </span>
                          )}
                        </div>
                        <div className="mt-1 flex items-center gap-1.5 text-[12.5px] font-medium text-[#4B5563]">
                          <Clock className="w-3 h-3" />
                          <span>{slot.time}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="book-name" className="block text-[12.5px] font-semibold text-[#374151] mb-1">
                    Full Name *
                  </label>
                  <input
                    id="book-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full rounded-xl border border-gray-200 bg-[#FAFAFB] px-3.5 py-2 text-[13.5px] focus:border-[#1D63ED] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="book-email" className="block text-[12.5px] font-semibold text-[#374151] mb-1">
                    Work Email *
                  </label>
                  <input
                    id="book-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@startup.io"
                    className="w-full rounded-xl border border-gray-200 bg-[#FAFAFB] px-3.5 py-2 text-[13.5px] focus:border-[#1D63ED] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="book-notes" className="block text-[12.5px] font-semibold text-[#374151] mb-1">
                  What are you building? (Optional)
                </label>
                <input
                  id="book-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Fintech mobile app MVP, AI SaaS dashboard..."
                  className="w-full rounded-xl border border-gray-200 bg-[#FAFAFB] px-3.5 py-2 text-[13.5px] focus:border-[#1D63ED] focus:bg-white focus:outline-none"
                />
              </div>

              {error && (
                <p className="text-[12.5px] font-medium text-rose-600">{error}</p>
              )}

              <button
                type="submit"
                className="w-full rounded-full bg-[#141518] hover:bg-[#1F2127] text-white py-3 text-[14px] font-semibold cta-dark-shadow transition-all cursor-pointer"
              >
                Confirm 30-Min Call ({selectedSlot.day}, {selectedSlot.time})
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
