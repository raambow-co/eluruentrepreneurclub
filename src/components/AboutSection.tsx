import React from 'react';
import { Compass, Target, CheckCircle2 } from 'lucide-react';
import { CORE_VALUES } from '../data/siteData';

const HIGHLIGHTS = [
  { value: '150+', label: 'Entrepreneurs & Leaders' },
  { value: '24+', label: 'Meetups & Roundtables' },
  { value: '5', label: 'Core Values' },
  { value: '6', label: 'Ecosystem Pillars' },
];

export const AboutSection: React.FC = () => {
  return (
    <>
      {/* About Us */}
      <section id="about" className="py-20 sm:py-24 px-4 sm:px-8 bg-white border-y border-gray-200/70">
        <div className="max-w-[1000px] mx-auto text-center">
          <span className="inline-flex items-center rounded-full bg-[#FAFAFB] border border-gray-200 px-3.5 py-1 text-[12px] font-semibold text-[#1D63ED]">
            About Us
          </span>
          <h2 className="mt-4 text-[30px] sm:text-[42px] font-extrabold tracking-tight text-[#141518] leading-tight">
            More Than a Club. A Community of Changemakers.
          </h2>

          <div className="mt-8 space-y-5 text-[16px] sm:text-[17px] leading-[1.7] text-[#4B5563] max-w-3xl mx-auto">
            <p>
              Eluru Entrepreneur Club (EEC) is a community dedicated to fostering entrepreneurship,
              strengthening business relationships and encouraging innovation.
            </p>
            <p>
              We believe that extraordinary opportunities emerge when like-minded individuals come
              together to exchange ideas, share experiences and support one another.
            </p>
            <p className="font-medium text-[#141518]">
              Our purpose is to build a thriving entrepreneurial ecosystem in Eluru, empowering
              individuals to transform their ambitions into meaningful achievements.
            </p>
          </div>

          {/* Relevant Ecosystem Snapshot */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl bg-[#FAFAFB] border border-gray-200/80 p-5 text-center"
              >
                <div className="text-[28px] sm:text-[32px] font-extrabold tracking-tight text-[#141518]">
                  {item.value}
                </div>
                <div className="mt-1 text-[12.5px] font-medium text-[#52525B]">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Vision & Our Mission */}
      <section id="vision-mission" className="py-20 sm:py-24 px-4 sm:px-8">
        <div className="max-w-[1140px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-[28px] bg-[#141518] text-white p-8 sm:p-10 cta-dark-shadow flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center">
                <Compass className="w-5 h-5 text-blue-300" />
              </div>
              <span className="mt-5 inline-block text-[12px] font-semibold uppercase tracking-wider text-blue-300">
                Our Vision
              </span>
              <h3 className="mt-2 text-[22px] sm:text-[26px] font-extrabold tracking-tight leading-snug">
                To transform Eluru into a thriving hub of entrepreneurship, innovation and sustainable business growth.
              </h3>
            </div>

            <ul className="mt-7 pt-6 border-t border-white/10 space-y-2.5 text-[13.5px] text-gray-300">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-blue-300 shrink-0" />
                <span>Position Eluru as a recognized regional startup &amp; SME hub</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-blue-300 shrink-0" />
                <span>Support sustainable, long-term local business growth</span>
              </li>
            </ul>
          </div>

          <div className="rounded-[28px] bg-white border border-gray-200/90 p-8 sm:p-10 floating-card-shadow flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-2xl bg-[#1D63ED]/10 border border-[#1D63ED]/20 flex items-center justify-center">
                <Target className="w-5 h-5 text-[#1D63ED]" />
              </div>
              <span className="mt-5 inline-block text-[12px] font-semibold uppercase tracking-wider text-[#1D63ED]">
                Our Mission
              </span>
              <h3 className="mt-2 text-[22px] sm:text-[26px] font-extrabold tracking-tight text-[#141518] leading-snug">
                To connect, educate and empower entrepreneurs through meaningful relationships, knowledge sharing, collaborative opportunities and entrepreneurial development.
              </h3>
            </div>

            <ul className="mt-7 pt-6 border-t border-gray-100 space-y-2.5 text-[13.5px] text-[#4B5563]">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#1D63ED] shrink-0" />
                <span>Curated founder roundtables &amp; peer-to-peer mentorship</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#1D63ED] shrink-0" />
                <span>Actionable workshops that turn ambition into execution</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Our Core Values */}
      <section id="values" className="py-16 sm:py-20 px-4 sm:px-8 bg-white border-y border-gray-200/70">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center rounded-full bg-[#FAFAFB] border border-gray-200 px-3.5 py-1 text-[12px] font-semibold text-[#1D63ED]">
              Our Core Values
            </span>
            <h2 className="mt-4 text-[30px] sm:text-[40px] font-extrabold tracking-tight text-[#141518]">
              Principles That Guide Every Connection
            </h2>
            <p className="mt-3 text-[15px] text-[#52525B]">
              Five shared commitments that shape how members collaborate, lead, and grow together.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {CORE_VALUES.map((val, index) => (
              <div
                key={val.title}
                className="rounded-3xl bg-[#FAFAFB] border border-gray-200/80 p-6 hover:bg-white hover:border-gray-300 floating-card-shadow transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className="inline-block w-3 h-3 rounded-full"
                      style={{ backgroundColor: val.accent }}
                    />
                    <span className="text-[11px] font-bold text-gray-400">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[18px] font-bold text-[#141518]">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#52525B]">
                    {val.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
