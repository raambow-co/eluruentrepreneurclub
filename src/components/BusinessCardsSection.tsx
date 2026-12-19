import React, { useState, useRef, useEffect } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Download,
  Share2,
  RotateCw,
  Copy,
  Check,
  Send,
  X,
  CheckCircle2,
  Globe,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { BusinessCard } from '../data/siteData';
import { submitToFirestore } from '../lib/firebase';

interface BusinessCardsSectionProps {
  businesses: BusinessCard[];
  highlightedId?: string | null;
}

const FILTER_OPTIONS: { label: string; value: string }[] = [
  { label: 'All', value: 'All' },
  { label: 'Advisory', value: 'Business & Advisory' },
  { label: 'Agri & Food', value: 'Agri & Organic Food' },
  { label: 'Branding', value: 'Branding & Marketing' },
  { label: 'Solar', value: 'Clean Energy' },
  { label: 'Infra', value: 'Infrastructure & Lifestyle' },
];

export const BusinessCardsSection: React.FC<BusinessCardsSectionProps> = ({
  businesses,
  highlightedId,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [activeInquiry, setActiveInquiry] = useState<BusinessCard | null>(null);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [inquirySent, setInquirySent] = useState(false);

  const trackRef = useRef<HTMLDivElement>(null);

  const visibleCards =
    selectedCategory === 'All'
      ? businesses
      : businesses.filter((b) => b.category === selectedCategory);

  useEffect(() => {
    if (highlightedId) {
      setSelectedCategory('All');
      setTimeout(() => {
        const cardEl = document.getElementById(`business-${highlightedId}`);
        cardEl?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'center' });
      }, 60);
    }
  }, [highlightedId]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveInquiry(null);
    };
    if (activeInquiry) {
      window.addEventListener('keydown', handleKey);
    }
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeInquiry]);

  const scrollTrack = (direction: 'left' | 'right') => {
    if (!trackRef.current) return;
    const offset = direction === 'left' ? -390 : 390;
    trackRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 1800);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  const handleShare = async (card: BusinessCard) => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#business-${card.id}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${card.name} — EEC Member Business`,
          text: `${card.name}: ${card.tagline}`,
          url: shareUrl,
        });
        return;
      } catch {
        // User cancelled or share failed; fall back to copy
      }
    }
    await handleCopy(shareUrl, `share-${card.id}`);
  };

  const handleDownloadVCard = (card: BusinessCard) => {
    const vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${card.name}`,
      `ORG:${card.name} (Eluru Entrepreneur Club)`,
      `TITLE:${card.role}`,
      `TEL;TYPE=WORK,VOICE:${card.phone}`,
      `EMAIL;TYPE=WORK:${card.email}`,
      `URL:${card.website}`,
      `ADR;TYPE=WORK:;;${card.location}`,
      `NOTE:${card.tagline}`,
      'END:VCARD',
    ].join('\n');

    const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${card.id}-business-card.vcf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const openInquiryModal = (card: BusinessCard) => {
    setActiveInquiry(card);
    setInquirySent(false);
    setInquiryName('');
    setInquiryEmail('');
    setInquiryMessage('');
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName.trim() || !inquiryEmail.trim() || !inquiryMessage.trim()) {
      return;
    }
    if (activeInquiry) {
      void submitToFirestore('business_inquiries', {
        businessId: activeInquiry.id,
        businessName: activeInquiry.name,
        name: inquiryName,
        email: inquiryEmail,
        message: inquiryMessage,
      });
    }
    setInquirySent(true);
  };

  const shouldLoop = selectedCategory === 'All' && visibleCards.length > 1;
  const renderedCards = shouldLoop
    ? [...visibleCards, ...visibleCards]
    : visibleCards;

  return (
    <section
      id="businesses"
      className="py-20 sm:py-24 px-4 sm:px-8 bg-white border-y border-gray-200/70 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Clean Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center rounded-full bg-[#FAFAFB] border border-gray-200 px-3.5 py-1 text-[12px] font-semibold text-[#1D63ED]">
              Member Directory
            </span>
            <h2 className="mt-3 text-[28px] sm:text-[38px] font-extrabold tracking-tight text-[#141518]">
              EEC Member Business Cards
            </h2>
            <p className="mt-2 text-[14.5px] sm:text-[15px] text-[#52525B] max-w-xl">
              Flip any card for services, save vCards, copy contacts, or connect directly with EEC member businesses.
            </p>
          </div>

          {/* Single-line Filter Pills + Left/Right Carousel Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-1 rounded-full bg-[#FAFAFB] border border-gray-200 p-1 overflow-x-auto max-w-full">
              {FILTER_OPTIONS.map((opt) => {
                const active = opt.value === selectedCategory;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setSelectedCategory(opt.value)}
                    className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      active
                        ? 'bg-[#141518] text-white shadow-sm'
                        : 'text-[#52525B] hover:text-[#111827]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <div className="inline-flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => scrollTrack('left')}
                aria-label="Scroll business cards left"
                className="w-9 h-9 rounded-full bg-[#FAFAFB] hover:bg-gray-100 border border-gray-200 flex items-center justify-center text-[#141518] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack('right')}
                aria-label="Scroll business cards right"
                className="w-9 h-9 rounded-full bg-[#FAFAFB] hover:bg-gray-100 border border-gray-200 flex items-center justify-center text-[#141518] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Single-Line Horizontal Scrolling Cards Track (moves left → right, pauses on hover) */}
        {visibleCards.length === 0 ? (
          <div className="mt-10 rounded-3xl bg-[#FAFAFB] border border-gray-200/80 p-10 text-center text-[14px] text-[#6B7280]">
            No member business cards published in this directory yet. Businesses added in the EEC Admin Panel will appear here automatically.
          </div>
        ) : (
        <div
          ref={trackRef}
          className={`mt-10 marquee-container overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            shouldLoop ? 'marquee-fade-edges' : ''
          }`}
        >
          <div
            className={
              shouldLoop
                ? 'animate-marquee-ltr gap-6 px-2 items-stretch'
                : 'flex flex-nowrap gap-6 justify-start sm:justify-center'
            }
          >
            {renderedCards.map((card, cardIdx) => {
              const isFlipped = Boolean(flippedIds[card.id]);
              const isHighlighted = highlightedId === card.id;

              return (
                <article
                  key={`${card.id}-${cardIdx}`}
                  id={cardIdx < visibleCards.length ? `business-${card.id}` : undefined}
                  className={`w-[320px] sm:w-[370px] shrink-0 rounded-[28px] bg-[#FAFAFB] border p-6 floating-card-shadow transition-all duration-300 flex flex-col justify-between ${
                    isHighlighted
                      ? 'border-[#1D63ED] ring-2 ring-[#1D63ED]/25 bg-white'
                      : 'border-gray-200/90 hover:bg-white hover:border-gray-300'
                  }`}
                >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white border border-gray-200/80 truncate"
                      style={{ color: card.accentColor }}
                    >
                      {card.category}
                    </span>

                    <button
                      type="button"
                      onClick={() => toggleFlip(card.id)}
                      className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#4B5563] hover:text-[#111827] px-2.5 py-1 rounded-full bg-white border border-gray-200/80 cursor-pointer transition-colors shrink-0"
                      title={isFlipped ? 'Show contact front' : 'Flip for services'}
                    >
                      <RotateCw className="w-3.5 h-3.5" />
                      <span>{isFlipped ? 'Front' : 'Services'}</span>
                    </button>
                  </div>

                  {!isFlipped ? (
                    <div className="mt-5">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-2xl bg-white border border-gray-200/80 p-2 flex items-center justify-center shrink-0 shadow-sm">
                          <img
                            src={card.logo}
                            alt={card.name}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-[18px] font-extrabold text-[#141518] truncate">
                            {card.name}
                          </h3>
                          <p className="text-[12.5px] font-medium text-[#52525B] mt-0.5 line-clamp-2">
                            {card.tagline}
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 pt-4 border-t border-gray-200/70 space-y-2.5 text-[13px]">
                        <div className="flex items-center justify-between gap-2 text-[#374151]">
                          <span className="inline-flex items-center gap-2 min-w-0">
                            <Phone className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                            <a
                              href={`tel:${card.phone.replace(/\s+/g, '')}`}
                              className="font-medium hover:text-[#1D63ED] truncate"
                            >
                              {card.phone}
                            </a>
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopy(card.phone, `phone-${card.id}`)}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-gray-500 hover:text-[#111827] px-2 py-0.5 rounded-md bg-white border border-gray-200/80 cursor-pointer shrink-0"
                          >
                            {copiedKey === `phone-${card.id}` ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-600" />
                                <span className="text-emerald-600">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-2 text-[#374151]">
                          <span className="inline-flex items-center gap-2 min-w-0">
                            <Mail className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                            <a
                              href={`mailto:${card.email}`}
                              className="font-medium hover:text-[#1D63ED] truncate"
                            >
                              {card.email}
                            </a>
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopy(card.email, `email-${card.id}`)}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-gray-500 hover:text-[#111827] px-2 py-0.5 rounded-md bg-white border border-gray-200/80 cursor-pointer shrink-0"
                          >
                            {copiedKey === `email-${card.id}` ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-600" />
                                <span className="text-emerald-600">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>

                        <div className="flex items-center gap-2 text-[#52525B]">
                          <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                          <span>{card.location}</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-5">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                            {card.role}
                          </div>
                          <h3 className="text-[17px] font-extrabold text-[#141518]">
                            {card.founder}
                          </h3>
                        </div>
                        <img
                          src={card.logo}
                          alt={card.name}
                          className="h-9 w-auto object-contain"
                        />
                      </div>

                      <div className="mt-4 pt-4 border-t border-gray-200/70">
                        <div className="text-[11.5px] font-semibold uppercase tracking-wider text-gray-400 mb-2">
                          Key Offerings
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {card.services.map((srv) => (
                            <span
                              key={srv}
                              className="text-[12px] font-semibold px-3 py-1 rounded-full bg-white border border-gray-200 text-[#374151]"
                            >
                              {srv}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4 flex items-center gap-2 text-[12.5px] text-[#1D63ED] font-semibold">
                        <Globe className="w-3.5 h-3.5 shrink-0" />
                        <a
                          href={card.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline truncate"
                        >
                          {card.website.replace('https://', '')}
                        </a>
                      </div>
                    </div>
                  )}
                </div>

                {/* Working Card Actions Footer */}
                <div className="mt-6 pt-4 border-t border-gray-200/70 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleDownloadVCard(card)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#141518] hover:bg-[#1F2127] text-white px-3.5 py-2 text-[12.5px] font-semibold transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Save vCard</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => openInquiryModal(card)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-white hover:bg-gray-100 border border-gray-200 text-[#141518] px-3.5 py-2 text-[12.5px] font-semibold transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Connect</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleShare(card)}
                    aria-label={`Share ${card.name} business card`}
                    title="Share card link"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white hover:bg-gray-100 border border-gray-200 text-[#374151] transition-colors cursor-pointer shrink-0"
                  >
                    {copiedKey === `share-${card.id}` ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Share2 className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </article>
            );
          })}
          </div>
        </div>
        )}
      </div>

      {/* Direct Business Inquiry Modal */}
      {activeInquiry && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveInquiry(null)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl bg-white border border-gray-200 p-6 sm:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveInquiry(null)}
              aria-label="Close inquiry dialog"
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {inquirySent ? (
              <div className="py-6 text-center">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="mt-4 text-[20px] font-extrabold text-[#141518]">
                  Message Sent to {activeInquiry.name}!
                </h3>
                <p className="mt-2 text-[14px] text-[#52525B]">
                  Your inquiry has been routed to {activeInquiry.email}. Expect a reply soon.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveInquiry(null)}
                  className="mt-5 rounded-full bg-[#141518] text-white px-6 py-2 text-[13.5px] font-semibold cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-3">
                  <img
                    src={activeInquiry.logo}
                    alt={activeInquiry.name}
                    className="w-11 h-11 rounded-xl border border-gray-200 p-1 object-contain"
                  />
                  <div>
                    <h3 className="text-[18px] font-extrabold text-[#141518]">
                      Connect with {activeInquiry.name}
                    </h3>
                    <p className="text-[12.5px] text-[#52525B]">
                      {activeInquiry.category}
                    </p>
                  </div>
                </div>

                <form onSubmit={handleInquirySubmit} className="mt-5 space-y-3.5">
                  <div>
                    <label htmlFor="biz-name" className="block text-[12.5px] font-semibold text-[#374151] mb-1">
                      Your Name *
                    </label>
                    <input
                      id="biz-name"
                      type="text"
                      required
                      value={inquiryName}
                      onChange={(e) => setInquiryName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-gray-200 bg-[#FAFAFB] px-3.5 py-2 text-[13.5px] focus:border-[#1D63ED] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="biz-email" className="block text-[12.5px] font-semibold text-[#374151] mb-1">
                      Your Email *
                    </label>
                    <input
                      id="biz-email"
                      type="email"
                      required
                      value={inquiryEmail}
                      onChange={(e) => setInquiryEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-gray-200 bg-[#FAFAFB] px-3.5 py-2 text-[13.5px] focus:border-[#1D63ED] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="biz-msg" className="block text-[12.5px] font-semibold text-[#374151] mb-1">
                      Message *
                    </label>
                    <textarea
                      id="biz-msg"
                      rows={3}
                      required
                      value={inquiryMessage}
                      onChange={(e) => setInquiryMessage(e.target.value)}
                      placeholder={`Hi ${activeInquiry.name}, I'd love to collaborate...`}
                      className="w-full rounded-xl border border-gray-200 bg-[#FAFAFB] px-3.5 py-2 text-[13.5px] focus:border-[#1D63ED] focus:bg-white focus:outline-none resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#141518] hover:bg-[#1F2127] text-white py-2.5 text-[14px] font-semibold cursor-pointer"
                  >
                    Send Direct Message
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
