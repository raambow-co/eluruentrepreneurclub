import React from 'react';
import {
  Users,
  BookOpen,
  Rocket,
  Handshake,
  GraduationCap,
  HeartHandshake,
} from 'lucide-react';
import { PILLARS } from '../data/siteData';

const PILLAR_ICONS: Record<string, React.ReactNode> = {
  networking: <Users className="w-5 h-5 text-[#1D63ED]" />,
  knowledge: <BookOpen className="w-5 h-5 text-[#10B981]" />,
  development: <Rocket className="w-5 h-5 text-[#F24E1E]" />,
  collaboration: <Handshake className="w-5 h-5 text-[#8B5CF6]" />,
  student: <GraduationCap className="w-5 h-5 text-[#F59E0B]" />,
  impact: <HeartHandshake className="w-5 h-5 text-[#EF4444]" />,
};

export const PillarsSection: React.FC = () => {
  return (
    <section id="stand-for" className="py-20 sm:py-24 px-4 sm:px-8">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center rounded-full bg-white border border-gray-200 px-3.5 py-1 text-[12px] font-semibold text-[#1D63ED] nav-pill-shadow">
            What We Stand For
          </span>
          <h2 className="mt-4 text-[30px] sm:text-[42px] font-extrabold tracking-tight text-[#141518] leading-tight">
            Six Pillars Powering Eluru&apos;s Ecosystem
          </h2>
          <p className="mt-3 text-[15px] text-[#52525B]">
            Every meetup, workshop, and partnership is built around creating real momentum for local founders and students.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="group rounded-3xl bg-white border border-gray-200/80 p-7 floating-card-shadow hover:border-gray-300 hover:-translate-y-1 transition-all duration-200"
            >
              <div className="w-11 h-11 rounded-2xl bg-gray-50 border border-gray-200/70 flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                {PILLAR_ICONS[pillar.id]}
              </div>
              <h3 className="mt-5 text-[19px] font-bold text-[#141518]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#52525B]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
