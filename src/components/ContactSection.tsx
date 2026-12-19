import React, { useState } from 'react';
import { CheckCircle2, Send, Calendar } from 'lucide-react';
import { submitToFirestore } from '../lib/firebase';

interface ContactSectionProps {
  onBookCall: () => void;
  isMember?: boolean;
}

interface ContactFormState {
  name: string;
  email: string;
  company: string;
  budget: string;
  message: string;
}

const INITIAL_STATE: ContactFormState = {
  name: '',
  email: '',
  company: '',
  budget: 'Idea / Pre-MVP',
  message: '',
};

export const ContactSection: React.FC<ContactSectionProps> = ({
  onBookCall,
  isMember = false,
}) => {
  const [form, setForm] = useState<ContactFormState>(INITIAL_STATE);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill in your name, email, and project details.');
      return;
    }
    setError('');
    void submitToFirestore('membership_inquiries', { ...form });
    setSubmitted(true);
  };

  return (
    <section id="join" className="py-20 sm:py-24 px-4 sm:px-8 bg-white border-t border-gray-200/70">
      <div className="max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Info */}
        <div className="lg:col-span-5">
          <span className="inline-flex items-center rounded-full bg-[#FAFAFB] border border-gray-200 px-3.5 py-1 text-[12px] font-semibold text-[#1D63ED]">
            Join Our Community
          </span>
          <h2 className="mt-4 text-[32px] sm:text-[42px] font-extrabold tracking-tight text-[#141518] leading-tight">
            Your Network. Your Growth. Your Future.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#52525B]">
            Whether you are an established business owner, an emerging entrepreneur or someone with an ambitious idea, take the next step in your entrepreneurial journey with EEC.
          </p>
          <p className="mt-3 text-[15px] font-bold text-[#141518]">
            Together, we connect. Together, we grow.
          </p>

          <div className="mt-8 rounded-2xl bg-[#FAFAFB] border border-gray-200/80 p-6 floating-card-shadow">
            <div className="flex items-center gap-2 text-[13px] font-semibold text-emerald-600">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Eluru Entrepreneur Club</span>
            </div>
            <p className="mt-2 text-[14px] text-[#4B5563]">
              Book an intro session to connect with fellow founders, mentors, and chapter leads.
            </p>
            {isMember ? (
              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-2 text-[13px] font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                <span>You are already an Official EEC Member</span>
              </div>
            ) : (
              <button
                type="button"
                onClick={onBookCall}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#141518] hover:bg-[#1F2127] text-white px-5 py-2.5 text-[13.5px] font-semibold transition-all cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Join Our Community</span>
              </button>
            )}
          </div>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl bg-white border border-gray-200/90 p-7 sm:p-9 floating-card-shadow">
            {submitted ? (
              <div className="py-10 text-center">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="mt-4 text-[22px] font-bold text-[#141518]">
                  Message received, {form.name}!
                </h3>
                <p className="mt-2 text-[14.5px] text-[#52525B] max-w-md mx-auto">
                  We&apos;ve sent a confirmation to <span className="font-semibold text-[#111827]">{form.email}</span>. Our engineering lead will reach out within 4 hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setForm(INITIAL_STATE);
                    setSubmitted(false);
                  }}
                  className="mt-6 rounded-full border border-gray-200 px-5 py-2 text-[13px] font-semibold text-[#374151] hover:bg-gray-50 cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-[13px] font-semibold text-[#374151] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Sujith Reddy"
                      className="w-full rounded-xl border border-gray-200 bg-[#FAFAFB] px-4 py-2.5 text-[14px] text-[#111827] focus:border-[#1D63ED] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-[13px] font-semibold text-[#374151] mb-1.5">
                      Work Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="founder@company.com"
                      className="w-full rounded-xl border border-gray-200 bg-[#FAFAFB] px-4 py-2.5 text-[14px] text-[#111827] focus:border-[#1D63ED] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-company" className="block text-[13px] font-semibold text-[#374151] mb-1.5">
                      Company / Startup
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="Acme Labs"
                      className="w-full rounded-xl border border-gray-200 bg-[#FAFAFB] px-4 py-2.5 text-[14px] text-[#111827] focus:border-[#1D63ED] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-budget" className="block text-[13px] font-semibold text-[#374151] mb-1.5">
                      Current Stage
                    </label>
                    <select
                      id="contact-budget"
                      value={form.budget}
                      onChange={(e) => setForm({ ...form, budget: e.target.value })}
                      className="w-full rounded-xl border border-gray-200 bg-[#FAFAFB] px-4 py-2.5 text-[14px] text-[#111827] focus:border-[#1D63ED] focus:bg-white focus:outline-none"
                    >
                      <option value="Idea / Pre-MVP">Idea / Pre-MVP</option>
                      <option value="Building MVP">Building MVP</option>
                      <option value="Early Revenue">Early Revenue</option>
                      <option value="Mentor / Partner">Mentor / Ecosystem Partner</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-[13px] font-semibold text-[#374151] mb-1.5">
                    Project Brief *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us what you're building, your target launch date, and key goals..."
                    className="w-full rounded-xl border border-gray-200 bg-[#FAFAFB] px-4 py-2.5 text-[14px] text-[#111827] focus:border-[#1D63ED] focus:bg-white focus:outline-none resize-none"
                  />
                </div>

                {error && (
                  <p className="text-[13px] font-medium text-rose-600">{error}</p>
                )}

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#141518] hover:bg-[#1F2127] text-white px-7 py-3 text-[14.5px] font-semibold cta-dark-shadow transition-all cursor-pointer"
                >
                  <span>Submit Membership Request</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
