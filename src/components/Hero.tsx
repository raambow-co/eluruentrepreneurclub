import React from 'react';
import { ArrowRight, Star, Zap, Quote } from 'lucide-react';
import { EECLogo } from './Logo';

interface HeroProps {
  onJoinClick: () => void;
  isMember?: boolean;
}

const AVATARS = [
  {
    initials: 'NR',
    bg: 'bg-gradient-to-br from-emerald-600 to-green-700',
    label: 'Business Leader',
  },
  {
    initials: 'SG',
    bg: 'bg-gradient-to-br from-orange-500 to-amber-600',
    label: 'Startup Founder',
  },
  {
    initials: 'AK',
    bg: 'bg-gradient-to-br from-blue-600 to-indigo-700',
    label: 'Innovator',
  },
];

export const Hero: React.FC<HeroProps> = ({ onJoinClick, isMember = false }) => {
  return (
    <section className="relative overflow-hidden pt-8 sm:pt-20 lg:pt-24 pb-8 sm:pb-10">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        {/* Status Pill */}
        <div className="flex justify-center mb-5 sm:mb-7">
          <a
            href="#about"
            className="group inline-flex items-center gap-2.5 rounded-full bg-white border border-gray-200/80 pl-3.5 pr-2.5 py-1.5 text-[13px] font-medium text-[#374151] nav-pill-shadow hover:border-gray-300 transition-all"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span>Eluru Entrepreneur Club</span>
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-gray-100 group-hover:bg-gray-200/80 transition-colors">
              <ArrowRight className="w-3 h-3 text-gray-600 transition-transform group-hover:translate-x-0.5" />
            </span>
          </a>
        </div>

        {/* Center Hero Stage with Floating Left & Right Cards */}
        <div className="relative flex flex-col items-center text-center">
          {/* Left Floating Card (Desktop) */}
          <div className="hidden xl:block absolute left-0 top-14 w-[205px] text-left animate-float-left z-10">
            <div className="absolute inset-0 translate-y-2 -translate-x-1 rotate-2 rounded-2xl bg-white/70 border border-gray-200/60" />
            <div className="relative rounded-2xl bg-white border border-gray-200/80 p-4 floating-card-shadow">
              <Quote className="w-3.5 h-3.5 text-gray-300 absolute top-3.5 right-3.5" />
              <p className="text-[11px] leading-[1.55] text-[#4B5563] font-medium pr-3">
                &ldquo;Extraordinary opportunities emerge when like-minded individuals come together to exchange ideas and support one another.&rdquo;
              </p>
              <p className="mt-2.5 text-[10.5px] font-bold text-[#111827]">
                — Eluru Entrepreneur Club
              </p>
            </div>
          </div>

          {/* Right Floating Card (Desktop) */}
          <div className="hidden xl:block absolute right-0 top-12 w-[205px] text-left animate-float-right z-10">
            <div className="absolute inset-0 translate-y-2 translate-x-1 -rotate-2 rounded-2xl bg-white/70 border border-gray-200/60" />
            <div className="relative rounded-2xl bg-white border border-gray-200/80 p-4 floating-card-shadow">
              <Quote className="w-3.5 h-3.5 text-gray-300 absolute top-3.5 right-3.5" />
              <p className="text-[11px] leading-[1.55] text-[#4B5563] font-medium pr-3">
                &ldquo;Together, we connect. Together, we grow. Shaping a thriving entrepreneurial ecosystem in Eluru.&rdquo;
              </p>
              <p className="mt-2.5 text-[10.5px] font-bold text-[#111827]">
                — EEC Community Mission
              </p>
            </div>
          </div>

          {/* Main Headline (larger size, swapped lines, clean gap from floating cards) */}
          <h1 className="max-w-[780px] 2xl:max-w-[880px] mx-auto px-1 sm:px-2 text-[24px] sm:text-[34px] lg:text-[36px] 2xl:text-[40px] font-extrabold tracking-[-0.028em] leading-[1.24] sm:leading-[1.2] text-[#141518]">
            <span className="inline-flex flex-wrap lg:flex-nowrap items-center justify-center gap-x-2 sm:gap-x-2.5 gap-y-1 lg:whitespace-nowrap">
              <span>Creating Opportunities.</span>
              {/* Tilted Icon Tile 1: Coral Lightning */}
              <span
                className="inline-flex items-center justify-center w-7 h-7 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-white border border-gray-200/80 icon-tile-shadow rotate-6 align-middle shrink-0"
                aria-hidden="true"
              >
                <Zap className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-[#EF4444] fill-[#EF4444]" />
              </span>
              <span>Building Tomorrow.</span>
            </span>

            <span className="mt-1.5 inline-flex flex-wrap lg:flex-nowrap items-center justify-center gap-x-2 sm:gap-x-2.5 gap-y-1">
              <span>Connecting Entrepreneurs.</span>
              {/* Tilted Icon Tile 2 */}
              <span
                className="inline-flex items-center justify-center w-7 h-7 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-white border border-gray-200/80 icon-tile-shadow -rotate-6 align-middle shrink-0"
                aria-hidden="true"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-5 sm:h-5" fill="none">
                  <path d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z" fill="#1F2937" />
                  <path d="M12 3L20 7.5L12 12L4 7.5L12 3Z" fill="#4B5563" />
                  <path d="M12 12L20 7.5V16.5L12 21V12Z" fill="#111827" />
                </svg>
              </span>
            </span>
          </h1>

          {/* Subtitle (2 crisp lines, matching reference proportions) */}
          <p className="mt-3.5 sm:mt-4 max-w-[500px] mx-auto px-1 text-[13.5px] sm:text-[15px] leading-[1.6] text-[#52525B] font-normal">
            A community of ambitious entrepreneurs, leaders and innovators united by growth, collaboration and meaningful impact.
          </p>

          {/* Primary & Secondary CTA Buttons */}
          <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-3 w-full max-w-xs sm:max-w-none">
            {!isMember && (
              <button
                type="button"
                onClick={onJoinClick}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#141518] hover:bg-[#1F2127] text-white pl-2 pr-5 py-2 text-[14px] font-semibold cta-dark-shadow transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white shadow-sm overflow-hidden">
                  <EECLogo size="sm" />
                </span>
                <span>Join Our Community</span>
              </button>
            )}

            <a
              href="#about"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-gray-50 border border-gray-200/90 text-[#141518] px-5 py-2.5 text-[14px] font-semibold nav-pill-shadow transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>Explore EEC</span>
              <ArrowRight className="w-4 h-4 text-gray-600 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Social Proof Row */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <div className="flex items-center -space-x-2.5">
              {AVATARS.map((av) => (
                <div
                  key={av.initials}
                  title={av.label}
                  className={`w-9 h-9 rounded-full ${av.bg} border-2 border-white flex items-center justify-center text-[11px] font-bold text-white shadow-sm`}
                >
                  {av.initials}
                </div>
              ))}
              <div className="w-9 h-9 rounded-full bg-white border-2 border-gray-100 flex items-center justify-center text-[11px] font-bold text-[#111827] shadow-sm">
                EEC
              </div>
            </div>

            <div className="text-left">
              <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-3.5 h-3.5 text-[#141518] fill-[#141518]"
                  />
                ))}
              </div>
              <p className="text-[12px] font-medium text-[#52525B] mt-0.5">
                Growing ecosystem in Eluru
              </p>
            </div>
          </div>

          {/* Mobile/Tablet Cards */}
          <div className="xl:hidden mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl w-full text-left">
            <div className="rounded-2xl bg-white border border-gray-200/80 p-4 floating-card-shadow">
              <p className="text-[12.5px] leading-relaxed text-[#4B5563]">
                &ldquo;Extraordinary opportunities emerge when like-minded individuals come together to exchange ideas and support one another.&rdquo;
              </p>
              <p className="mt-2.5 text-[11.5px] font-bold text-[#111827]">
                — Eluru Entrepreneur Club
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-gray-200/80 p-4 floating-card-shadow">
              <p className="text-[12.5px] leading-relaxed text-[#4B5563]">
                &ldquo;Together, we connect. Together, we grow. Shaping a thriving entrepreneurial ecosystem in Eluru.&rdquo;
              </p>
              <p className="mt-2.5 text-[11.5px] font-bold text-[#111827]">
                — EEC Community Mission
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
