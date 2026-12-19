import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Calendar, Clock } from 'lucide-react';
import { UpcomingEvent } from '../data/siteData';
import { MemberUser } from './LoginModal';

export interface RegistrationProfile {
  name: string;
  phone: string;
  email: string;
  category: string;
  company: string;
}

interface EventRegistrationModalProps {
  isOpen: boolean;
  event: UpcomingEvent | null;
  user: MemberUser | null;
  savedProfile: RegistrationProfile | null;
  onClose: () => void;
  onConfirmRegistration: (event: UpcomingEvent, profile: RegistrationProfile) => Promise<void>;
}

const CATEGORIES = [
  'Entrepreneur / Founder',
  'Business Owner / SME',
  'Student / Aspiring Innovator',
  'Mentor / Investor',
  'Working Professional',
];

export const EventRegistrationModal: React.FC<EventRegistrationModalProps> = ({
  isOpen,
  event,
  user,
  savedProfile,
  onClose,
  onConfirmRegistration,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [company, setCompany] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setConfirmed(false);
      setError('');
      setName(savedProfile?.name || user?.name || '');
      setEmail(savedProfile?.email || user?.email || '');
      setPhone(savedProfile?.phone || user?.phone || '');
      setCategory(savedProfile?.category || CATEGORIES[0]);
      setCompany(savedProfile?.company || '');
    }
  }, [isOpen, user, savedProfile]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKey);
    }
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen || !event) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim() || !category.trim()) {
      setError('Please fill in your name, phone number, email, and category.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await onConfirmRegistration(event, {
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        category: category.trim(),
        company: company.trim(),
      });
      setConfirmed(true);
    } catch {
      setError('Could not complete registration. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="event-reg-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md max-h-[92dvh] overflow-y-auto rounded-3xl bg-white border border-gray-200 p-6 sm:p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close registration modal"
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
              Seat Confirmed!
            </h3>
            <p className="mt-2 text-[14px] text-[#52525B]">
              You&apos;re registered for <strong className="text-[#141518]">{event.title}</strong> ({event.date} · {event.time}).
            </p>
            <p className="mt-1 text-[12.5px] text-[#6B7280]">
              Saved under {name} ({email}) · {category}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-full bg-[#141518] text-white px-7 py-2.5 text-[14px] font-semibold cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            <span className="inline-flex items-center rounded-full bg-[#1D63ED]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1D63ED]">
              Event Registration
            </span>
            <h3
              id="event-reg-title"
              className="mt-3 text-[21px] font-extrabold text-[#141518] leading-snug"
            >
              {event.title}
            </h3>

            <div className="mt-3 rounded-xl bg-[#FAFAFB] border border-gray-200/80 px-3.5 py-2.5 space-y-1 text-[12.5px] text-[#4B5563]">
              <div className="flex items-center gap-2 font-semibold text-[#141518]">
                <Calendar className="w-3.5 h-3.5 text-[#1D63ED]" />
                <span>{event.date} · {event.time}</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-700 font-medium">
                <Clock className="w-3.5 h-3.5" />
                <span>Registration window: 10:00 AM – 6:00 PM IST</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
              <div>
                <label htmlFor="reg-name" className="block text-[12.5px] font-semibold text-[#374151] mb-1">
                  Full Name *
                </label>
                <input
                  id="reg-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-gray-200 bg-[#FAFAFB] px-3.5 py-2.5 text-[13.5px] focus:border-[#1D63ED] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="reg-phone" className="block text-[12.5px] font-semibold text-[#374151] mb-1">
                  Phone Number *
                </label>
                <input
                  id="reg-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98480 00000"
                  className="w-full rounded-xl border border-gray-200 bg-[#FAFAFB] px-3.5 py-2.5 text-[13.5px] focus:border-[#1D63ED] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="reg-email" className="block text-[12.5px] font-semibold text-[#374151] mb-1">
                  Email Address *
                </label>
                <input
                  id="reg-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-gray-200 bg-[#FAFAFB] px-3.5 py-2.5 text-[13.5px] focus:border-[#1D63ED] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="reg-category" className="block text-[12.5px] font-semibold text-[#374151] mb-1">
                  Category *
                </label>
                <select
                  id="reg-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-[#FAFAFB] px-3.5 py-2.5 text-[13.5px] focus:border-[#1D63ED] focus:bg-white focus:outline-none"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="reg-company" className="block text-[12.5px] font-semibold text-[#374151] mb-1">
                  Business / College / Organization (Optional)
                </label>
                <input
                  id="reg-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Raambow, Student, etc."
                  className="w-full rounded-xl border border-gray-200 bg-[#FAFAFB] px-3.5 py-2.5 text-[13.5px] focus:border-[#1D63ED] focus:bg-white focus:outline-none"
                />
              </div>

              {error && (
                <p className="text-[12.5px] font-medium text-rose-600">{error}</p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-full bg-[#141518] hover:bg-[#1F2127] text-white py-3 text-[14px] font-semibold cta-dark-shadow transition-all cursor-pointer disabled:opacity-60"
              >
                {submitting ? 'Registering...' : 'Register Now'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
