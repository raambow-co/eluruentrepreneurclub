import React from 'react';
import { Instagram, ArrowUpRight } from 'lucide-react';
import { BusinessCard } from '../data/siteData';

interface InstagramReel {
  id: string;
  title: string;
  url: string;
  embedUrl: string;
}

const INSTAGRAM_REELS: InstagramReel[] = [
  {
    id: 'reel-1',
    title: 'EEC Highlight',
    url: 'https://www.instagram.com/p/DgmXTlBTQN2/',
    embedUrl: 'https://www.instagram.com/p/DgmXTlBTQN2/embed',
  },
  {
    id: 'reel-2',
    title: 'EEC Community',
    url: 'https://www.instagram.com/p/DaprcXBNfx_/',
    embedUrl: 'https://www.instagram.com/p/DaprcXBNfx_/embed',
  },
];

interface ShowcaseMarqueeProps {
  businesses: BusinessCard[];
  onSelectBrand?: (id: string) => void;
}

export const ShowcaseMarquee: React.FC<ShowcaseMarqueeProps> = ({
  businesses,
  onSelectBrand,
}) => {
  const repeatedBrands =
    businesses.length > 0
      ? [...businesses, ...businesses, ...businesses, ...businesses]
      : [];

  return (
    <section className="pt-2 sm:pt-4 pb-12 sm:pb-16 overflow-hidden">
      {/* Brand / Partner Logos Marquee (only shows businesses added in Admin Panel) */}
      {repeatedBrands.length > 0 && (
        <div className="marquee-container marquee-fade-edges w-full overflow-hidden py-3 sm:py-4">
          <div className="animate-marquee-logos items-center gap-8 sm:gap-16 px-4 sm:px-6">
            {repeatedBrands.map((brand, idx) => (
              <button
                key={`${brand.id}-${idx}`}
                type="button"
                onClick={() => onSelectBrand?.(brand.id)}
                title={`View ${brand.name} business card`}
                className="inline-flex items-center justify-center shrink-0 select-none opacity-85 hover:opacity-100 hover:scale-105 transition-all cursor-pointer"
              >
                <img
                  src={brand.logo}
                  alt={brand.name}
                  loading="lazy"
                  decoding="async"
                  className="h-10 sm:h-14 w-auto max-w-[130px] sm:max-w-[160px] object-contain"
                />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Embedded Instagram Reels / Posts directly visible below logos */}
      <div className="max-w-[960px] mx-auto px-4 sm:px-8 mt-8 sm:mt-12">
        <div className="text-center mb-6 sm:mb-8">
          <span className="inline-flex items-center rounded-full bg-white border border-gray-200 px-3.5 py-1 text-[12px] font-semibold text-[#E1306C] nav-pill-shadow">
            EEC Reels &amp; Highlights
          </span>
          <h2 className="mt-3 text-[22px] sm:text-[32px] font-extrabold tracking-tight text-[#141518]">
            Inside Eluru Entrepreneur Club
          </h2>
          <p className="mt-2 text-[13.5px] sm:text-[14.5px] text-[#52525B] max-w-lg mx-auto">
            Catch highlights from our founder meetups, networking sessions, and community moments in Eluru.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 justify-items-center">
          {INSTAGRAM_REELS.map((reel) => (
            <div
              key={reel.id}
              className="w-full max-w-[340px] sm:max-w-[360px] rounded-[24px] sm:rounded-[28px] bg-white border border-gray-200/90 p-2.5 sm:p-3 floating-card-shadow flex flex-col"
            >
              <div className="rounded-[18px] sm:rounded-[20px] overflow-hidden border border-gray-100 bg-gray-50">
                <iframe
                  src={reel.embedUrl}
                  title={reel.title}
                  className="w-full h-[440px] sm:h-[500px] border-0"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                />
              </div>

              <div className="mt-3 px-2 pb-1 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#374151]">
                  <Instagram className="w-4 h-4 text-[#E1306C]" />
                  <span>{reel.title}</span>
                </span>
                <a
                  href={reel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#1D63ED] hover:underline"
                >
                  <span>Open on Instagram</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
