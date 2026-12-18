import React, { useState } from 'react';
import { MapPin, Mail, Instagram, ArrowRight, CheckCircle2 } from 'lucide-react';
import { EECLogo } from './Logo';
import { submitToFirestore } from '../lib/firebase';

interface FooterProps {
  onBookCall?: () => void;
  onLoginClick?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onBookCall, onLoginClick }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    void submitToFirestore('membership_inquiries', {
      type: 'newsletter',
      email: newsletterEmail.trim(),
    });
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <footer className="border-t border-gray-200/80 bg-white pt-16 pb-10 px-4 sm:px-8">
      <div className="max-w-[1240px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">
          {/* Brand & About Column */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#" className="inline-block" aria-label="Eluru Entrepreneur Club Home">
              <EECLogo size="md" />
            </a>
            <p className="text-[14px] leading-[1.65] text-[#52525B] max-w-sm">
              Eluru Entrepreneur Club — Connecting minds, empowering businesses and shaping the future of entrepreneurship.
            </p>

            <div className="pt-1 space-y-2 text-[13px] text-[#4B5563]">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#1D63ED] shrink-0" />
                <span>Eluru, Andhra Pradesh, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#1D63ED] shrink-0" />
                <a
                  href="mailto:hello@elurueec.org"
                  className="hover:text-[#111827] transition-colors"
                >
                  hello@elurueec.org
                </a>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-2.5">
              <a
                href="https://www.instagram.com/p/DgmXTlBTQN2/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="EEC Instagram Highlight"
                className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-[#FAFAFB] hover:bg-gray-100 px-3.5 py-1.5 text-[12px] font-semibold text-[#374151] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-[#E1306C]" />
                <span>Instagram</span>
              </a>
              <a
                href="https://www.instagram.com/p/DaprcXBNfx_/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="EEC Community Reel"
                className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-[#FAFAFB] hover:bg-gray-100 px-3.5 py-1.5 text-[12px] font-semibold text-[#374151] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-[#E1306C]" />
                <span>Community Reels</span>
              </a>
            </div>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2">
            <h4 className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#141518]">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-[13.5px] font-medium text-[#52525B]">
              <li>
                <a href="#about" className="hover:text-[#111827] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#events" className="hover:text-[#111827] transition-colors">
                  Upcoming Events
                </a>
              </li>
              <li>
                <a href="#businesses" className="hover:text-[#111827] transition-colors">
                  Member Businesses
                </a>
              </li>
              <li>
                <a href="#vision-mission" className="hover:text-[#111827] transition-colors">
                  Vision &amp; Mission
                </a>
              </li>
              <li>
                <a href="#stand-for" className="hover:text-[#111827] transition-colors">
                  What We Stand For
                </a>
              </li>
            </ul>
          </div>

          {/* Community Links */}
          <div className="lg:col-span-2">
            <h4 className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#141518]">
              Community
            </h4>
            <ul className="mt-4 space-y-2.5 text-[13.5px] font-medium text-[#52525B]">
              <li>
                <a href="#values" className="hover:text-[#111827] transition-colors">
                  Our Core Values
                </a>
              </li>
              <li>
                <a href="#join" className="hover:text-[#111827] transition-colors">
                  Join EEC
                </a>
              </li>
              {onLoginClick && (
                <li>
                  <button
                    type="button"
                    onClick={onLoginClick}
                    className="hover:text-[#111827] transition-colors cursor-pointer"
                  >
                    Member Login
                  </button>
                </li>
              )}
              {onBookCall && (
                <li>
                  <button
                    type="button"
                    onClick={onBookCall}
                    className="hover:text-[#111827] transition-colors cursor-pointer"
                  >
                    Book Intro Call
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* Classic Newsletter Box */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl bg-[#FAFAFB] border border-gray-200/90 p-6">
              <h4 className="text-[15px] font-bold text-[#141518]">
                Stay Updated on EEC Meetups
              </h4>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#52525B]">
                Get invites to upcoming founder mixers, pitch nights, and workshops in Eluru.
              </p>

              {subscribed ? (
                <div className="mt-4 flex items-center gap-2 text-[13px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>You&apos;re on the EEC updates list!</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="mt-4 flex items-center gap-2">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email"
                    aria-label="Email address for EEC updates"
                    className="min-w-0 flex-1 rounded-full border border-gray-200 bg-white px-4 py-2 text-[13px] text-[#111827] focus:border-[#1D63ED] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#141518] hover:bg-[#1F2127] text-white shrink-0 transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Classic Bottom Bar */}
        <div className="pt-7 border-t border-gray-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12.5px] text-[#6B7280]">
          <p>
            © {new Date().getFullYear()} Eluru Entrepreneur Club (EEC). All rights reserved.
          </p>
          <p className="font-semibold text-[#141518]">
            Together, we connect. Together, we grow.
          </p>
        </div>
      </div>
    </footer>
  );
};
