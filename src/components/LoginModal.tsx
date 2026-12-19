import React, { useState, useEffect } from 'react';
import { X, LogIn, CalendarCheck } from 'lucide-react';
import { signInWithPopup, signInWithRedirect, signInAnonymously } from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';
import { EECLogo } from './Logo';

export interface MemberUser {
  name: string;
  email: string;
  phone: string;
}

interface LoginModalProps {
  isOpen: boolean;
  pendingEventTitle?: string | null;
  onClose: () => void;
  onLoginSuccess: (user: MemberUser) => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  pendingEventTitle,
  onClose,
  onLoginSuccess,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [googleLoading, setGoogleLoading] = useState(false);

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

  const handleGoogleSignIn = async () => {
    setError('');
    setGoogleLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      onLoginSuccess({
        name: result.user.displayName || 'EEC Member',
        email: result.user.email || '',
        phone: result.user.phoneNumber || '',
      });
    } catch (err: unknown) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code: string }).code)
          : '';
      if (code === 'auth/popup-blocked') {
        try {
          await signInWithRedirect(auth, googleProvider);
          return;
        } catch {
          setError('Popup was blocked by your browser. Please allow popups or use quick login below.');
        }
      } else if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        setError('Google sign-in popup was closed. Try again or use quick login below.');
      } else if (code === 'auth/unauthorized-domain') {
        setError(
          `Domain "${window.location.hostname}" is not authorized in Firebase Auth. Add it under Authentication → Settings → Authorized domains.`
        );
      } else if (code === 'auth/operation-not-allowed') {
        setError('Enable Google Sign-In in Firebase Console → Authentication → Sign-in method.');
      } else {
        setError(
          code
            ? `Google sign-in failed (${code}). You can also use quick member login below.`
            : 'Google sign-in unavailable right now — use your name & email below.'
        );
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError('Please enter your name and email to continue.');
      return;
    }
    setError('');
    try {
      if (!auth.currentUser) {
        await signInAnonymously(auth);
      }
    } catch {
      // Continue even if anonymous auth is not enabled in Firebase Console
    }
    onLoginSuccess({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
    });
    setName('');
    setEmail('');
    setPhone('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-3xl bg-white border border-gray-200 p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close login modal"
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <EECLogo size="md" />

        <h3
          id="login-modal-title"
          className="mt-3 text-[22px] font-extrabold text-[#141518]"
        >
          Member Login
        </h3>
        <p className="mt-1 text-[13.5px] text-[#52525B]">
          Sign in with your EEC member details to register for upcoming events with one click.
        </p>

        {pendingEventTitle && (
          <div className="mt-4 rounded-xl bg-[#1D63ED]/8 border border-[#1D63ED]/20 px-3.5 py-2.5 flex items-center gap-2.5 text-[12.5px] font-medium text-[#1D63ED]">
            <CalendarCheck className="w-4 h-4 shrink-0" />
            <span>
              Log in to complete registration for <strong>{pendingEventTitle}</strong>
            </span>
          </div>
        )}

        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={googleLoading}
          className="mt-5 w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-white hover:bg-gray-50 border border-gray-200/90 text-[#141518] py-2.5 text-[13.5px] font-semibold nav-pill-shadow transition-all cursor-pointer disabled:opacity-60"
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          <span>{googleLoading ? 'Signing in...' : 'Continue with Google'}</span>
        </button>

        <div className="my-4 flex items-center gap-3">
          <div className="h-px flex-1 bg-gray-200" />
          <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
            or quick member login
          </span>
          <div className="h-px flex-1 bg-gray-200" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label htmlFor="login-name" className="block text-[12.5px] font-semibold text-[#374151] mb-1">
              Full Name *
            </label>
            <input
              id="login-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Sujith Reddy"
              className="w-full rounded-xl border border-gray-200 bg-[#FAFAFB] px-3.5 py-2.5 text-[13.5px] focus:border-[#1D63ED] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="login-email" className="block text-[12.5px] font-semibold text-[#374151] mb-1">
              Email Address *
            </label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-gray-200 bg-[#FAFAFB] px-3.5 py-2.5 text-[13.5px] focus:border-[#1D63ED] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="login-phone" className="block text-[12.5px] font-semibold text-[#374151] mb-1">
              Phone Number (Optional)
            </label>
            <input
              id="login-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98480 00000"
              className="w-full rounded-xl border border-gray-200 bg-[#FAFAFB] px-3.5 py-2.5 text-[13.5px] focus:border-[#1D63ED] focus:bg-white focus:outline-none"
            />
          </div>

          {error && (
            <p className="text-[12.5px] font-medium text-rose-600">{error}</p>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#141518] hover:bg-[#1F2127] text-white py-3 text-[14px] font-semibold cta-dark-shadow transition-all cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            <span>
              {pendingEventTitle ? 'Login & Register for Event' : 'Login to EEC'}
            </span>
          </button>
        </form>
      </div>
    </div>
  );
};
