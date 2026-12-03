import { useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, MapPin, Users } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { formatMad, VENUES_CATALOG } from '../data/catalog';
import { GoldTextReveal } from './GoldTextReveal';

export function VenuesCarouselSection() {
  const { lang, t, isRtl, openBooking } = useApp();
  const prefersReducedMotion = useReducedMotion();

  // Showcase the 5 dedicated Casablanca reception halls (exclude client_venue)
  const venues = VENUES_CATALOG.filter((v) => v.id !== 'client_venue' && v.imageUrl);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeVenue = venues[activeIndex] ?? venues[0];
  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;
  const NextIcon = isRtl ? ChevronLeft : ChevronRight;
  const CtaArrow = isRtl ? ArrowLeft : ArrowRight;

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + venues.length) % venues.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % venues.length);
  };

  // In RTL flex containers, moving forward shifts positive X; in LTR, negative X
  const translatePct = isRtl ? activeIndex * 100 : -activeIndex * 100;

  return (
    <section
      id="venues-carousel"
      className="border-t border-[#E5DFD3] bg-white py-20 lg:py-24"
      aria-labelledby="venues-carousel-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Controls */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E5DFD3] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9E7822]">
              {t.venuesCarousel.kicker}
            </p>
            <GoldTextReveal
              id="venues-carousel-title"
              text={t.venuesCarousel.title}
              tone="light"
              className="mt-2 font-serif text-3xl font-semibold text-[#0A0A0A] sm:text-4xl"
            />
            <p className="mt-3 text-base text-[#525252]">{t.venuesCarousel.subtitle}</p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="font-mono text-xs text-[#737373] tabular-nums">
              0{activeIndex + 1} / 0{venues.length}
            </span>
            <button
              type="button"
              onClick={goPrev}
              aria-label={t.venuesCarousel.prevVenue}
              className="flex h-11 w-11 cursor-pointer items-center justify-center border border-[#D8D1C5] bg-[#FAF9F6] text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#C9A24D]"
            >
              <PrevIcon className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={t.venuesCarousel.nextVenue}
              className="flex h-11 w-11 cursor-pointer items-center justify-center border border-[#0A0A0A] bg-[#0A0A0A] text-[#C9A24D] transition-colors hover:bg-[#C9A24D] hover:text-[#0A0A0A]"
            >
              <NextIcon className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Main Horizontal Sliding Track */}
        <div className="mt-10 overflow-hidden border border-[#E5DFD3] bg-[#0A0A0A]">
          <motion.div
            className="flex"
            animate={{ x: `${translatePct}%` }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.65, ease: [0.16, 1, 0.3, 1] }
            }
          >
            {venues.map((venue, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <div
                  key={venue.id}
                  className="relative w-full shrink-0"
                  aria-hidden={!isCurrent}
                >
                  <div className="relative aspect-[16/9] min-h-[340px] w-full overflow-hidden sm:min-h-[460px] lg:max-h-[560px]">
                    <motion.img
                      src={venue.imageUrl}
                      alt={venue.name[lang]}
                      referrerPolicy="no-referrer"
                      initial={false}
                      animate={{
                        scale: prefersReducedMotion ? 1 : isCurrent ? 1 : 1.05,
                        opacity: isCurrent ? 1 : 0.72,
                      }}
                      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full w-full object-cover"
                    />
                    {/* Measured gradient scrim for WCAG AA legibility */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/35 to-transparent" />

                    {/* Venue Editorial Caption Overlay */}
                    <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col justify-between gap-6 p-6 sm:p-10 lg:flex-row lg:items-end">
                      <div className="max-w-2xl text-white">
                        <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#E5E0D5]">
                          <span className="inline-flex items-center gap-1.5 text-[#C9A24D]">
                            <MapPin className="h-3.5 w-3.5" />
                            <span>{venue.district[lang]}</span>
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1.5 tabular-nums">
                            <Users className="h-3.5 w-3.5 text-[#C9A24D]" />
                            <span>
                              {venue.capacityLabel} {t.common.guests}
                            </span>
                          </span>
                        </div>

                        <h3 className="mt-2 font-serif text-3xl font-semibold text-white sm:text-4xl">
                          {venue.name[lang]}
                        </h3>
                        {venue.description && (
                          <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#E5E0D5] sm:text-base">
                            {venue.description[lang]}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-5 shrink-0">
                        <div className="text-start lg:text-end">
                          <div className="text-xs text-[#C7C1B5]">
                            {t.venuesCarousel.allocationFee}
                          </div>
                          <div className="font-mono text-xl font-semibold text-[#C9A24D] tabular-nums">
                            {formatMad(venue.feeMad, lang)}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => openBooking({ venueId: venue.id, packageTier: 'prestige' })}
                          className="inline-flex cursor-pointer items-center gap-2 bg-[#C9A24D] px-5 py-3 text-xs font-semibold text-[#0A0A0A] transition-colors hover:bg-[#DFBC68] whitespace-nowrap shrink-0"
                        >
                          <span>{t.venuesCarousel.bookVenue}</span>
                          <CtaArrow className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Horizontal Thumbnail Strip Selector */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {venues.map((venue, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={venue.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group flex cursor-pointer flex-col overflow-hidden border text-start transition-colors ${
                  active
                    ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white'
                    : 'border-[#E5DFD3] bg-[#FAF9F6] text-[#0A0A0A] hover:border-[#C9A24D]'
                }`}
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#141414]">
                  <img
                    src={venue.imageUrl}
                    alt={venue.name[lang]}
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                      active ? 'opacity-100' : 'opacity-80 group-hover:opacity-100'
                    }`}
                  />
                </div>
                <div className="p-3">
                  <div
                    className={`font-mono text-[11px] tabular-nums ${
                      active ? 'text-[#C9A24D]' : 'text-[#737373]'
                    }`}
                  >
                    0{idx + 1} · {venue.capacityLabel}
                  </div>
                  <div className="mt-0.5 truncate text-xs font-semibold">
                    {venue.name[lang]}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Venue Mobile/Screen-reader Fallback Info */}
        <div className="sr-only" aria-live="polite">
          {activeVenue.name[lang]}
        </div>
      </div>
    </section>
  );
}
