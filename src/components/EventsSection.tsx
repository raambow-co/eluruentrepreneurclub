import React from 'react';
import { Calendar, Clock, MapPin, CheckCircle2, LogIn, Ticket, Lock } from 'lucide-react';
import { UpcomingEvent } from '../data/siteData';
import { MemberUser } from './LoginModal';
import { MemberRecognitionStatus } from '../lib/firebase';

interface EventsSectionProps {
  events?: UpcomingEvent[];
  user: MemberUser | null;
  memberStatus?: MemberRecognitionStatus;
  registeredEventIds: string[];
  onRegisterEvent: (event: UpcomingEvent) => void;
  onOpenLogin: () => void;
}

export const EventsSection: React.FC<EventsSectionProps> = ({
  events = [],
  user,
  memberStatus = 'Visitor',
  registeredEventIds,
  onRegisterEvent,
  onOpenLogin,
}) => {
  const isRecognizedMember = memberStatus === 'Active' || memberStatus === 'Mentor';
  const hasRegistered = registeredEventIds.length > 0;
  return (
    <section id="events" className="py-14 sm:py-24 px-4 sm:px-8">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6">
          <div>
            <span className="inline-flex items-center rounded-full bg-white border border-gray-200 px-3.5 py-1 text-[12px] font-semibold text-[#1D63ED] nav-pill-shadow">
              Upcoming Events
            </span>
            <h2 className="mt-3 text-[26px] sm:text-[42px] font-extrabold tracking-tight text-[#141518]">
              Connect Live at EEC Events
            </h2>
            <p className="mt-2 text-[14px] sm:text-[15px] text-[#52525B] max-w-xl">
              {user
                ? `Welcome back, ${user.name}! Register for any upcoming meetup or workshop with one click.`
                : 'Log in as an EEC member to reserve your seat for upcoming networking mixers, pitch nights, and workshops.'}
            </p>
          </div>

          {!user ? (
            <button
              type="button"
              onClick={onOpenLogin}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-gray-50 border border-gray-200/90 text-[#141518] px-5 py-2.5 text-[13.5px] font-semibold nav-pill-shadow transition-all cursor-pointer shrink-0"
            >
              <LogIn className="w-4 h-4 text-[#1D63ED]" />
              <span>Member Login to Register</span>
            </button>
          ) : (
            <div
              className={`inline-flex items-center justify-center sm:justify-start gap-2.5 rounded-2xl sm:rounded-full border px-4 py-2 text-[12.5px] sm:text-[13px] font-semibold text-center sm:text-left ${
                isRecognizedMember
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                  : hasRegistered
                  ? 'bg-blue-50 border-blue-200 text-[#1D63ED]'
                  : 'bg-amber-50 border-amber-200 text-amber-800'
              }`}
            >
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={user.name}
                  referrerPolicy="no-referrer"
                  className="w-6 h-6 rounded-full object-cover border border-white shrink-0"
                />
              ) : (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              )}
              <span>
                {isRecognizedMember
                  ? `${user.name} · Official EEC ${memberStatus} · ${registeredEventIds.length} Event(s)`
                  : hasRegistered
                  ? `${user.name} · Registered (${registeredEventIds.length}) · Pending Recognition`
                  : `${user.name} (${user.email}) · No Events Yet`}
              </span>
            </div>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {events.length === 0 && (
            <div className="md:col-span-3 rounded-[28px] bg-white border border-gray-200/90 p-10 text-center floating-card-shadow">
              <h3 className="text-[18px] font-bold text-[#141518]">
                No upcoming events scheduled right now
              </h3>
              <p className="mt-1.5 text-[14px] text-[#52525B]">
                Events published in the EEC Admin Panel will appear here automatically.
              </p>
            </div>
          )}
          {events.map((evt) => {
            const isRegistered = registeredEventIds.includes(evt.id);
            const remaining = isRegistered ? Math.max(0, evt.seatsLeft - 1) : evt.seatsLeft;
            const accessLevel = evt.accessLevel || 'open';
            const isLockedForUser =
              Boolean(user) &&
              ((accessLevel === 'member' && !isRecognizedMember) ||
                (accessLevel === 'core' && memberStatus !== 'Mentor'));

            const badgeColor =
              accessLevel === 'core'
                ? 'bg-rose-50 text-rose-700 border border-rose-200/70'
                : accessLevel === 'member'
                ? 'bg-amber-50 text-amber-800 border border-amber-200/70'
                : 'bg-[#1D63ED]/8 text-[#1D63ED]';

            return (
              <div
                key={evt.id}
                className={`rounded-[24px] sm:rounded-[28px] border p-5 sm:p-7 floating-card-shadow transition-all duration-200 flex flex-col justify-between ${
                  isRegistered
                    ? 'bg-white border-emerald-300 ring-1 ring-emerald-200'
                    : 'bg-white border-gray-200/90 hover:border-gray-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`inline-flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${badgeColor}`}>
                      {accessLevel !== 'open' && <Lock className="w-3 h-3" />}
                      <span>{evt.category}</span>
                    </span>
                    <span className="text-[11.5px] font-semibold text-[#52525B] shrink-0">
                      {remaining} seats
                    </span>
                  </div>

                  <h3 className="mt-4 text-[20px] font-bold text-[#141518] leading-snug">
                    {evt.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#52525B]">
                    {evt.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-gray-100 space-y-2 text-[13px] text-[#374151]">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#1D63ED] shrink-0" />
                      <span className="font-semibold">{evt.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-400 shrink-0" />
                      <span>{evt.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
                      <span>{evt.venue}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  {isRegistered ? (
                    <button
                      type="button"
                      onClick={() => onRegisterEvent(evt)}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 px-5 text-[13.5px] font-semibold transition-colors cursor-pointer"
                      title="Click to cancel registration"
                    >
                      <Ticket className="w-4 h-4" />
                      <span>Registered · Seat Confirmed</span>
                    </button>
                  ) : isLockedForUser ? (
                    <div className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gray-100 border border-gray-200 text-[#4B5563] py-2.5 px-5 text-[13px] font-semibold">
                      <Lock className="w-3.5 h-3.5" />
                      <span>
                        {accessLevel === 'core'
                          ? 'Core Team Members Only'
                          : 'Official Members Only'}
                      </span>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onRegisterEvent(evt)}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#141518] hover:bg-[#1F2127] text-white py-2.5 px-5 text-[13.5px] font-semibold cta-dark-shadow transition-all cursor-pointer"
                    >
                      {!user && <LogIn className="w-3.5 h-3.5" />}
                      <span>
                        {user
                          ? 'Register Now'
                          : accessLevel === 'open'
                          ? 'Sign In & Register'
                          : 'Member Login to Access'}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
