import React, { useEffect } from 'react';
import { X, Calendar, Clock, MapPin, ArrowRight, Sparkles } from 'lucide-react';
import { EECLogo } from './Logo';

interface SundayMeetPopupProps {
  isOpen: boolean;
  alreadyRegistered: boolean;
  onClose: () => void;
  onRegisterClick: () => void;
}

function getRegistrationWindowStatus(): {
  label: string;
  isOpenNow: boolean;
} {
  try {
    const nowIst = new Date(
      new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })
    );
    const minutes = nowIst.getHours() * 60 + nowIst.getMinutes();
    const start = 10 * 60; // 10:00 AM
    const end = 18 * 60; // 6:00 PM
    if (minutes >= start && minutes < end) {
      return { label: 'Registration Open Now · Closes 6:00 PM IST', isOpenNow: true };
    }
    if (minutes < start) {
      return { label: 'Registration Window: Starts at 10:00 AM IST', isOpenNow: false };
    }
    return { label: 'Registration Window: 10:00 AM – 6:00 PM IST', isOpenNow: false };
  } catch {
    return { label: 'Registration Window: 10:00 AM – 6:00 PM IST', isOpenNow: true };
  }
}

export const SundayMeetPopup: React.FC<SundayMeetPopupProps> = ({
  isOpen,
  alreadyRegistered,
  onClose,
  onRegisterClick,
}) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKey);
    }
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen || alreadyRegistered) return null;

  const windowStatus = getRegistrationWindowStatus();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sunday-popup-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-3xl bg-white border border-gray-200 p-6 sm:p-8 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full bg-[#1D63ED]/10 blur-2xl"
          aria-hidden="true"
        />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close popup"
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3">
          <EECLogo size="sm" />
          <span className="inline-flex items-center gap-1 rounded-full bg-[#1D63ED]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1D63ED]">
            <Sparkles className="w-3 h-3" />
            <span>Upcoming Sunday Meet</span>
          </span>
        </div>

        <h3
          id="sunday-popup-title"
          className="mt-4 text-[22px] sm:text-[24px] font-extrabold text-[#141518] leading-snug"
        >
          EEC Morning Networking Meet
        </h3>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#52525B]">
          Join Eluru&apos;s entrepreneurs, business leaders, and innovators this Sunday morning. Reserve your seat now!
        </p>

        {/* Event Details */}
        <div className="mt-4 rounded-2xl bg-[#FAFAFB] border border-gray-200/80 p-4 space-y-2 text-[13px] text-[#374151]">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#1D63ED] shrink-0" />
            <span className="font-bold text-[#141518]">Sunday, Dec 20 · 8:00 AM – 9:30 AM IST</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
            <span>EEC Chapter Hub, Eluru</span>
          </div>
          <div className="flex items-center gap-2 pt-2 mt-2 border-t border-gray-200/70">
            <Clock
              className={`w-4 h-4 shrink-0 ${
                windowStatus.isOpenNow ? 'text-emerald-600' : 'text-amber-600'
              }`}
            />
            <span
              className={`text-[12.5px] font-semibold ${
                windowStatus.isOpenNow ? 'text-emerald-700' : 'text-amber-800'
              }`}
            >
              {windowStatus.label}
            </span>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={onRegisterClick}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#141518] hover:bg-[#1F2127] text-white py-3 px-5 text-[14px] font-semibold cta-dark-shadow transition-all cursor-pointer"
          >
            <span>Register for Sunday Meet</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-full py-2 text-[13px] font-semibold text-[#6B7280] hover:text-[#111827] transition-colors cursor-pointer"
          >
            Maybe later
          </button>
        </div>
      </div>
    </div>
  );
};
