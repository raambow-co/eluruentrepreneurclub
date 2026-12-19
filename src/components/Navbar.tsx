import React, { useState } from 'react';
import { ArrowUpRight, Menu, X, LogIn, LogOut, User } from 'lucide-react';
import { EECLogo } from './Logo';
import { NAV_ITEMS } from '../data/siteData';
import { MemberUser } from './LoginModal';
import { MemberRecognitionStatus } from '../lib/firebase';

interface NavbarProps {
  user: MemberUser | null;
  memberStatus?: MemberRecognitionStatus;
  registeredCount?: number;
  onLoginClick: () => void;
  onLogout: () => void;
  onBookCall: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  user,
  memberStatus = 'Visitor',
  registeredCount = 0,
  onLoginClick,
  onLogout,
  onBookCall,
}) => {
  const isRecognizedMember = memberStatus === 'Active' || memberStatus === 'Mentor';
  const badgeLabel = isRecognizedMember
    ? memberStatus === 'Mentor'
      ? 'Mentor'
      : 'Member'
    : registeredCount > 0
    ? 'Registered'
    : 'Guest';
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full pt-2.5 pb-1.5 px-3 sm:px-8 lg:px-12 bg-[#FAFAFB]/80 backdrop-blur-md lg:bg-transparent lg:backdrop-blur-none border-b border-gray-200/40 lg:border-b-0">
      <div className="max-w-[1320px] mx-auto flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Brand Logo */}
        <a
          href="#"
          className="inline-flex items-center rounded-full px-2 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D63ED]"
          aria-label="EEC Home"
        >
          <EECLogo />
        </a>

        {/* Center: Floating White Pill Nav */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-1 rounded-full bg-white/95 backdrop-blur-md border border-gray-200/80 px-2.5 py-1.5 nav-pill-shadow"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3.5 py-1.5 text-[13.5px] font-medium text-[#374151] hover:text-[#111827] hover:bg-gray-100/80 rounded-full transition-colors duration-150 whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Member Login + Join CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          {user ? (
            <div className="hidden sm:inline-flex items-center gap-2 rounded-full bg-white border border-gray-200/90 pl-2 pr-2 py-1 nav-pill-shadow">
              <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#141518]">
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user.name}
                    referrerPolicy="no-referrer"
                    className="w-6 h-6 rounded-full object-cover border border-gray-200 shrink-0"
                  />
                ) : (
                  <User className="w-3.5 h-3.5 text-[#1D63ED]" />
                )}
                <span className="max-w-[100px] truncate">{user.name}</span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    isRecognizedMember
                      ? 'bg-emerald-50 text-emerald-700'
                      : registeredCount > 0
                      ? 'bg-blue-50 text-[#1D63ED]'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {badgeLabel}
                </span>
              </span>
              <button
                type="button"
                onClick={onLogout}
                title="Sign out"
                aria-label="Sign out"
                className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 cursor-pointer"
              >
                <LogOut className="w-3 h-3" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onLoginClick}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-gray-50 border border-gray-200/90 text-[#141518] px-4 py-2 text-[13.5px] font-semibold nav-pill-shadow transition-all hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
            >
              <LogIn className="w-3.5 h-3.5 text-[#1D63ED]" />
              <span>Login</span>
            </button>
          )}

          {!isRecognizedMember && (
            <button
              type="button"
              onClick={onBookCall}
              className="group inline-flex items-center gap-2 sm:gap-2.5 rounded-full bg-[#141518] hover:bg-[#1F2127] text-white pl-3.5 sm:pl-5 pr-1.5 sm:pr-2 py-1.5 sm:py-2 text-[13px] sm:text-[14px] font-medium cta-dark-shadow transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
            >
              <span className="sm:hidden">Join EEC</span>
              <span className="hidden sm:inline">Join Our Community</span>
              <span className="inline-flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white/12 group-hover:bg-white/20 transition-colors">
                <ArrowUpRight className="w-3.5 h-3.5 text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-gray-200 text-gray-700 nav-pill-shadow cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden mt-3 mx-auto max-w-sm rounded-2xl bg-white border border-gray-200/90 p-3 nav-pill-shadow">
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-2.5 text-[15px] font-medium text-[#374151] hover:text-[#111827] hover:bg-gray-50 rounded-xl transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 mt-1 border-t border-gray-100">
              {user ? (
                <div className="space-y-1.5">
                  <div className="px-4 py-2 flex items-center justify-between text-[13px] font-semibold text-[#141518]">
                    <span className="inline-flex items-center gap-2 truncate">
                      {user.photoURL ? (
                        <img
                          src={user.photoURL}
                          alt={user.name}
                          referrerPolicy="no-referrer"
                          className="w-6 h-6 rounded-full object-cover border border-gray-200 shrink-0"
                        />
                      ) : (
                        <User className="w-3.5 h-3.5 text-[#1D63ED] shrink-0" />
                      )}
                      <span className="truncate">{user.name}</span>
                    </span>
                    <span
                      className={`text-[10.5px] font-bold px-2.5 py-0.5 rounded-full shrink-0 ${
                        isRecognizedMember
                          ? 'bg-emerald-50 text-emerald-700'
                          : registeredCount > 0
                          ? 'bg-blue-50 text-[#1D63ED]'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {badgeLabel}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onLogout();
                      setMobileOpen(false);
                    }}
                    className="w-full flex items-center justify-between px-4 py-2.5 text-[14px] font-semibold text-rose-600 hover:bg-rose-50 rounded-xl cursor-pointer"
                  >
                    <span>Sign out</span>
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    onLoginClick();
                    setMobileOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-4 py-2.5 text-[14px] font-semibold text-[#1D63ED] hover:bg-blue-50 rounded-xl cursor-pointer"
                >
                  <span>Member Login</span>
                  <LogIn className="w-4 h-4" />
                </button>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
