import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ShowcaseMarquee } from './components/ShowcaseMarquee';
import { EventsSection } from './components/EventsSection';
import { BusinessCardsSection } from './components/BusinessCardsSection';
import { AboutSection } from './components/AboutSection';
import { PillarsSection } from './components/PillarsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { LoginModal, MemberUser, AuthMode } from './components/LoginModal';
import { onAuthStateChanged, getRedirectResult, signOut } from 'firebase/auth';
import {
  auth,
  syncUserLogin,
  fetchMemberStatus,
  syncEventRegistration,
  fetchUserRegistrations,
  fetchPublishedEvents,
  MemberRecognitionStatus,
} from './lib/firebase';
import { UPCOMING_EVENTS, UpcomingEvent } from './data/siteData';

const USER_STORAGE_KEY = 'eec_member_user';
const REG_STORAGE_KEY = 'eec_registered_events';
const STATUS_STORAGE_KEY = 'eec_member_status';

export const App: React.FC = () => {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [pendingEvent, setPendingEvent] = useState<UpcomingEvent | null>(null);
  const [highlightedBusinessId, setHighlightedBusinessId] = useState<string | null>(null);
  const [events, setEvents] = useState<UpcomingEvent[]>(UPCOMING_EVENTS);

  useEffect(() => {
    void fetchPublishedEvents<{
      title?: string;
      category?: string;
      date?: string;
      time?: string;
      venue?: string;
      capacity?: number;
      description?: string;
    }>().then((remoteEvents) => {
      if (remoteEvents.length > 0) {
        const mapped: UpcomingEvent[] = remoteEvents.map((e) => ({
          id: e.id,
          title: e.title || 'EEC Event',
          category: e.category || 'Community',
          accessLevel: e.category?.toLowerCase().includes('core')
            ? 'core'
            : e.category?.toLowerCase().includes('official')
            ? 'member'
            : 'open',
          date: e.date || 'TBA',
          time: e.time || 'TBA',
          venue: e.venue || 'Eluru',
          seatsLeft: e.capacity ?? 30,
          description: e.description || '',
        }));
        setEvents((prev) => {
          const ids = new Set(mapped.map((m) => m.id));
          return [...mapped, ...prev.filter((p) => !ids.has(p.id))];
        });
      }
    });
  }, []);

  const [user, setUser] = useState<MemberUser | null>(() => {
    try {
      const saved = localStorage.getItem(USER_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as MemberUser) : null;
    } catch {
      return null;
    }
  });

  const [registeredEventIds, setRegisteredEventIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(REG_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [memberStatus, setMemberStatus] = useState<MemberRecognitionStatus>(() => {
    try {
      const saved = localStorage.getItem(STATUS_STORAGE_KEY);
      return (saved as MemberRecognitionStatus) || 'Visitor';
    } catch {
      return 'Visitor';
    }
  });

  useEffect(() => {
    void getRedirectResult(auth).catch(() => {});
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser && firebaseUser.email) {
        const loggedUser: MemberUser = {
          name: firebaseUser.displayName || 'EEC Member',
          email: firebaseUser.email,
          phone: firebaseUser.phoneNumber || '',
          photoURL: firebaseUser.photoURL || undefined,
        };
        setUser(loggedUser);
        const [remoteRegs, remoteStatus] = await Promise.all([
          fetchUserRegistrations(firebaseUser.email),
          fetchMemberStatus(firebaseUser.email),
        ]);
        if (remoteRegs.length > 0) {
          setRegisteredEventIds((prev) =>
            Array.from(new Set([...prev, ...remoteRegs]))
          );
        }
        if (remoteStatus) {
          setMemberStatus(remoteStatus);
        } else {
          const initialStatus = await syncUserLogin(
            loggedUser.email,
            loggedUser.name,
            loggedUser.phone
          );
          setMemberStatus(initialStatus);
        }
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [user]);

  useEffect(() => {
    void getRedirectResult(auth).catch(() => {});
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser && firebaseUser.email) {
        const loggedUser: MemberUser = {
          name: firebaseUser.displayName || 'EEC Member',
          email: firebaseUser.email,
          phone: firebaseUser.phoneNumber || '',
          photoURL: firebaseUser.photoURL || undefined,
        };
        setUser(loggedUser);
        const [remoteRegs, remoteStatus] = await Promise.all([
          fetchUserRegistrations(firebaseUser.email),
          fetchMemberStatus(firebaseUser.email),
        ]);
        if (remoteRegs.length > 0) {
          setRegisteredEventIds((prev) =>
            Array.from(new Set([...prev, ...remoteRegs]))
          );
        }
        if (remoteStatus) {
          setMemberStatus(remoteStatus);
        } else {
          const initialStatus = await syncUserLogin(
            loggedUser.email,
            loggedUser.name,
            loggedUser.phone
          );
          setMemberStatus(initialStatus);
        }
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(REG_STORAGE_KEY, JSON.stringify(registeredEventIds));
    } catch {
      // Ignore storage errors
    }
  }, [registeredEventIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STATUS_STORAGE_KEY, memberStatus);
    } catch {
      // Ignore storage errors
    }
  }, [memberStatus]);

  // Also refresh member recognition status from Firestore whenever user logs in
  useEffect(() => {
    if (user?.email) {
      void fetchMemberStatus(user.email).then((remoteStatus) => {
        if (remoteStatus) {
          setMemberStatus(remoteStatus);
        }
      });
    }
  }, [user?.email]);

  const handleSelectBrand = (id: string) => {
    setHighlightedBusinessId(id);
    document.getElementById('businesses')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleRegisterEvent = (evt: UpcomingEvent) => {
    if (!user) {
      setPendingEvent(evt);
      setAuthMode(evt.accessLevel === 'open' ? 'signin' : 'login');
      setLoginOpen(true);
      return;
    }
    const willRegister = !registeredEventIds.includes(evt.id);
    const nextRegisteredIds = willRegister
      ? [...registeredEventIds, evt.id]
      : registeredEventIds.filter((id) => id !== evt.id);

    setRegisteredEventIds(nextRegisteredIds);

    // Move Visitor -> Pending when registered, unless already Active/Mentor
    if (memberStatus !== 'Active' && memberStatus !== 'Mentor') {
      setMemberStatus(nextRegisteredIds.length > 0 ? 'Pending' : 'Visitor');
    }

    void syncEventRegistration(
      user.email,
      user.name,
      user.phone,
      evt.id,
      evt.title,
      willRegister,
      nextRegisteredIds.length
    );
  };

  const handleLoginSuccess = async (loggedInUser: MemberUser) => {
    setUser(loggedInUser);
    setLoginOpen(false);

    const syncedStatus = await syncUserLogin(
      loggedInUser.email,
      loggedInUser.name,
      loggedInUser.phone
    );
    const remoteRegs = await fetchUserRegistrations(loggedInUser.email);
    const canAutoRegister =
      pendingEvent &&
      (pendingEvent.accessLevel === 'open' ||
        (pendingEvent.accessLevel === 'member' &&
          (syncedStatus === 'Active' || syncedStatus === 'Mentor')) ||
        (pendingEvent.accessLevel === 'core' && syncedStatus === 'Mentor'));

    const mergedRegs = Array.from(
      new Set([
        ...registeredEventIds,
        ...remoteRegs,
        ...(canAutoRegister && pendingEvent ? [pendingEvent.id] : []),
      ])
    );

    if (canAutoRegister && pendingEvent) {
      setRegisteredEventIds(mergedRegs);
      void syncEventRegistration(
        loggedInUser.email,
        loggedInUser.name,
        loggedInUser.phone,
        pendingEvent.id,
        pendingEvent.title,
        true,
        mergedRegs.length
      );
      setPendingEvent(null);
    } else {
      if (remoteRegs.length > 0) {
        setRegisteredEventIds(mergedRegs);
      }
      setPendingEvent(null);
    }

    if (syncedStatus === 'Active' || syncedStatus === 'Mentor') {
      setMemberStatus(syncedStatus);
    } else {
      setMemberStatus(mergedRegs.length > 0 ? 'Pending' : 'Visitor');
    }
  };

  const handleLogout = () => {
    void signOut(auth).catch(() => {});
    setUser(null);
    setRegisteredEventIds([]);
    setMemberStatus('Visitor');
  };

  return (
    <div className="min-h-screen bg-subtle-grid text-[#111827]">
      <Navbar
        user={user}
        memberStatus={memberStatus}
        registeredCount={registeredEventIds.length}
        onLoginClick={() => {
          setPendingEvent(null);
          setAuthMode('login');
          setLoginOpen(true);
        }}
        onLogout={handleLogout}
        onBookCall={() => setBookingOpen(true)}
      />

      <main>
        <Hero onJoinClick={() => setBookingOpen(true)} />
        <ShowcaseMarquee onSelectBrand={handleSelectBrand} />
        <EventsSection
          events={events}
          user={user}
          memberStatus={memberStatus}
          registeredEventIds={registeredEventIds}
          onRegisterEvent={handleRegisterEvent}
          onOpenLogin={() => {
            setPendingEvent(null);
            setLoginOpen(true);
          }}
        />
        <BusinessCardsSection highlightedId={highlightedBusinessId} />
        <AboutSection />
        <PillarsSection />
        <ContactSection onBookCall={() => setBookingOpen(true)} />
      </main>

      <Footer
        onBookCall={() => setBookingOpen(true)}
        onLoginClick={() => {
          setPendingEvent(null);
          setLoginOpen(true);
        }}
      />

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
      />

      <LoginModal
        isOpen={loginOpen}
        initialMode={authMode}
        pendingEventTitle={pendingEvent?.title ?? null}
        onClose={() => {
          setLoginOpen(false);
          setPendingEvent(null);
        }}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
};

export default App;
