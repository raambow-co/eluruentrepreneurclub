import React, { useState } from 'react';
import { MapPin, Mail, Instagram, ArrowRight, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { EECLogo } from './Logo';
import { submitToFirestore } from '../lib/firebase';

interface FooterProps {
  onBookCall?: () => void;
  onLoginClick?: () => void;
  isMember?: boolean;
}

export const Footer: React.FC<FooterProps> = ({
  onBookCall,
  onLoginClick,
  isMember = false,
}) => {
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
    <footer className="relative overflow-hidden bg-[#0F1115] text-white pt-16 sm:pt-20 pb-10 px-4 sm:px-8 border-t border-white/10">
      {/* Subtle ambient glow accents so footer stands apart cleanly */}
      <div
        className="pointer-events-none absolute -top-32 -left-24 w-80 h-80 rounded-full bg-[#1D63ED]/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-emerald-500/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-[1240px] mx-auto">
        {/* Top Highlight Callout Strip */}
        <div className="pb-12 mb-12 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-[11.5px] font-semibold text-blue-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Eluru Entrepreneur Club</span>
            </span>
            <h3 className="mt-3 text-[26px] sm:text-[34px] font-extrabold tracking-tight leading-tight">
              Your Network. Your Growth. Your Future.
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {!isMember && onBookCall && (
              <button
                type="button"
                onClick={onBookCall}
                className="group inline-flex items-center gap-2 rounded-full bg-white text-[#0F1115] hover:bg-gray-100 px-6 py-3 text-[14px] font-bold transition-all cursor-pointer"
              >
                <span>Join Our Community</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            )}
            {onLoginClick && (
              <button
                type="button"
                onClick={onLoginClick}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white px-5 py-3 text-[14px] font-semibold transition-all cursor-pointer"
              >
                <span>Member Login</span>
              </button>
            )}
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">
          {/* Brand & About Column */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#"
              className="inline-flex items-center rounded-2xl bg-white px-3.5 py-2 shadow-lg"
              aria-label="Eluru Entrepreneur Club Home"
            >
              <EECLogo size="md" className="!h-auto" />
            </a>
            <p className="text-[14px] leading-[1.65] text-gray-400 max-w-sm">
              Eluru Entrepreneur Club — Connecting minds, empowering businesses and shaping the future of entrepreneurship.
            </p>

            <div className="pt-1 space-y-2 text-[13px] text-gray-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Eluru, Andhra Pradesh, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <a
                  href="mailto:hello@elurueec.org"
                  className="hover:text-white transition-colors"
                >
                  hello@elurueec.org
                </a>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              <a
                href="https://www.instagram.com/p/DgmXTlBTQN2/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="EEC Instagram Highlight"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 px-3.5 py-1.5 text-[12px] font-semibold text-gray-200 transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-[#F472B6]" />
                <span>Instagram</span>
              </a>
              <a
                href="https://www.instagram.com/p/DaprcXBNfx_/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="EEC Community Reel"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 px-3.5 py-1.5 text-[12px] font-semibold text-gray-200 transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-[#F472B6]" />
                <span>Community Reels</span>
              </a>
            </div>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2">
            <h4 className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-gray-400">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-[13.5px] font-medium text-gray-300">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#events" className="hover:text-white transition-colors">
                  Upcoming Events
                </a>
              </li>
              <li>
                <a href="#businesses" className="hover:text-white transition-colors">
                  Member Businesses
                </a>
              </li>
              <li>
                <a href="#vision-mission" className="hover:text-white transition-colors">
                  Vision &amp; Mission
                </a>
              </li>
              <li>
                <a href="#stand-for" className="hover:text-white transition-colors">
                  What We Stand For
                </a>
              </li>
            </ul>
          </div>

          {/* Community Links */}
          <div className="lg:col-span-2">
            <h4 className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-gray-400">
              Community
            </h4>
            <ul className="mt-4 space-y-2.5 text-[13.5px] font-medium text-gray-300">
              <li>
                <a href="#values" className="hover:text-white transition-colors">
                  Our Core Values
                </a>
              </li>
              <li>
                <a href="#join" className="hover:text-white transition-colors">
                  Join EEC
                </a>
              </li>
              {onLoginClick && (
                <li>
                  <button
                    type="button"
                    onClick={onLoginClick}
                    className="hover:text-white transition-colors cursor-pointer"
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
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Book Intro Call
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* Dark Glass Newsletter Box */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-6 backdrop-blur-sm">
              <h4 className="text-[15px] font-bold text-white">
                Stay Updated on EEC Meetups
              </h4>
              <p className="mt-1.5 text-[13px] leading-relaxed text-gray-400">
                Get invites to upcoming founder mixers, member meets, and workshops in Eluru.
              </p>

              {subscribed ? (
                <div className="mt-4 flex items-center gap-2 text-[13px] font-semibold text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 rounded-xl px-3.5 py-2.5">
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
                    className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[13px] text-white placeholder:text-gray-400 focus:border-blue-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white hover:bg-gray-200 text-[#0F1115] shrink-0 transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-7 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12.5px] text-gray-400">
          <p>
            © {new Date().getFullYear()} Eluru Entrepreneur Club (EEC). All rights reserved.
          </p>
          <p className="font-semibold text-white">
            Together, we connect. Together, we grow.
          </p>
        </div>
      </div>
    </footer>
  );
};
