import React, { useState, useEffect } from 'react';
import { X, CalendarCheck, ShieldCheck, UserPlus, LogIn } from 'lucide-react';
import {
  signInWithPopup,
  signInWithRedirect,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
} from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';
import { EECLogo } from './Logo';

export interface MemberUser {
  name: string;
  email: string;
  phone: string;
  photoURL?: string;
}

export type AuthMode = 'signin' | 'login';

interface LoginModalProps {
  isOpen: boolean;
  initialMode?: AuthMode;
  pendingEventTitle?: string | null;
  onClose: () => void;
  onLoginSuccess: (user: MemberUser) => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  initialMode = 'login',
  pendingEventTitle,
  onClose,
  onLoginSuccess,
}) => {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [keepSignedIn, setKeepSignedIn] = useState(true);
  const [error, setError] = useState('');
  const [googleLoading, setGoogleLoading] = useState(false);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode, isOpen]);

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

  const isFirstTime = mode === 'signin';

  const handleGoogleSignIn = async () => {
    setError('');
    setGoogleLoading(true);
    try {
      await setPersistence(
        auth,
        keepSignedIn ? browserLocalPersistence : browserSessionPersistence
      );
      const result = await signInWithPopup(auth, googleProvider);
      onLoginSuccess({
        name: result.user.displayName || 'EEC Member',
        email: result.user.email || '',
        phone: result.user.phoneNumber || '',
        photoURL: result.user.photoURL || undefined,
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
          setError('Popup was blocked by your browser. Please allow popups and try again.');
        }
      } else if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        setError('Sign-in popup was closed. Click "Continue with Google" to try again.');
      } else if (code === 'auth/unauthorized-domain') {
        setError(
          `Domain "${window.location.hostname}" is not authorized in Firebase Auth. Add it under Authentication → Settings → Authorized domains.`
        );
      } else if (code === 'auth/operation-not-allowed') {
        setError('Enable Google Sign-In in Firebase Console → Authentication → Sign-in method.');
      } else {
        setError(
          code
            ? `Google sign-in failed (${code}). Please try again.`
            : 'Unable to complete Google sign-in right now. Please try again.'
        );
      }
    } finally {
      setGoogleLoading(false);
    }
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
        className="relative w-full max-w-sm rounded-3xl bg-white border border-gray-200 p-6 sm:p-8 shadow-2xl text-center"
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

        <div className="flex justify-center">
          <EECLogo size="md" />
        </div>

        {/* Mode Switcher: First-Time Sign In vs Existing Member Login */}
        <div className="mt-5 grid grid-cols-2 gap-1 rounded-full bg-[#F4F5F7] p-1 border border-gray-200/80">
          <button
            type="button"
            onClick={() => {
              setMode('signin');
              setError('');
            }}
            className={`inline-flex items-center justify-center gap-1.5 rounded-full py-1.5 text-[12px] font-semibold transition-all cursor-pointer ${
              isFirstTime
                ? 'bg-white text-[#141518] shadow-sm'
                : 'text-[#6B7280] hover:text-[#111827]'
            }`}
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>New Sign In</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`inline-flex items-center justify-center gap-1.5 rounded-full py-1.5 text-[12px] font-semibold transition-all cursor-pointer ${
              !isFirstTime
                ? 'bg-white text-[#141518] shadow-sm'
                : 'text-[#6B7280] hover:text-[#111827]'
            }`}
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>Member Login</span>
          </button>
        </div>

        <h3
          id="login-modal-title"
          className="mt-4 text-[21px] font-extrabold text-[#141518]"
        >
          {isFirstTime ? 'First-Time Sign In' : 'Welcome Back, Member'}
        </h3>
        <p className="mt-1.5 text-[13px] leading-relaxed text-[#52525B]">
          {isFirstTime
            ? 'New to EEC? Sign in with your Google account to create your profile and register for upcoming meets.'
            : 'Already a member? Log in with your registered Google account to access your member status and exclusive meets.'}
        </p>

        {pendingEventTitle && (
          <div className="mt-4 rounded-xl bg-[#1D63ED]/8 border border-[#1D63ED]/20 px-3.5 py-2.5 flex items-center gap-2 text-left text-[12.5px] font-medium text-[#1D63ED]">
            <CalendarCheck className="w-4 h-4 shrink-0" />
            <span>
              Continue with Google for <strong>{pendingEventTitle}</strong>
            </span>
          </div>
        )}

        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={googleLoading}
          className="mt-5 w-full inline-flex items-center justify-center gap-3 rounded-full bg-[#141518] hover:bg-[#1F2127] text-white py-3.5 px-5 text-[14.5px] font-semibold cta-dark-shadow transition-all hover:-translate-y-0.5 cursor-pointer disabled:opacity-60"
        >
          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white shrink-0">
            <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
          </span>
          <span>{googleLoading ? 'Connecting...' : 'Continue with Google'}</span>
        </button>

        {/* Keep me signed in toggle */}
        <label className="mt-4 inline-flex items-center gap-2 text-[12.5px] font-medium text-[#4B5563] cursor-pointer select-none">
          <input
            type="checkbox"
            checked={keepSignedIn}
            onChange={(e) => setKeepSignedIn(e.target.checked)}
            className="w-4 h-4 rounded border-gray-300 text-[#1D63ED] accent-[#141518] cursor-pointer"
          />
          <span>Keep me signed in on this device</span>
        </label>

        {error && (
          <p className="mt-4 text-[12.5px] font-medium text-rose-600 leading-relaxed">
            {error}
          </p>
        )}

        <div className="mt-5 inline-flex items-center gap-1.5 text-[11.5px] text-[#6B7280]">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>Secured by Google &amp; Firebase Auth</span>
        </div>
      </div>
    </div>
  );
};
