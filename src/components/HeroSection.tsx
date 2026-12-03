import { useState } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EVENT_IMAGES } from '../data/catalog';
import { GoldTextReveal } from './GoldTextReveal';

export function HeroSection() {
  const { t, isRtl, navigate, openBooking } = useApp();
  const [heroImgError, setHeroImgError] = useState(false);
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section className="relative bg-[#0A0A0A] text-[#FAF9F6]">
      {/* Main Hero Canvas */}
      <div className="relative min-h-[580px] overflow-hidden lg:min-h-[660px]">
        {!heroImgError ? (
          <img
            src={EVENT_IMAGES.hero}
            alt="EVENT PRO Casablanca Luxury Gala"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgError(true)}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] via-[#1B1710] to-[#0A0A0A]" />
        )}

        {/* Measured Contrast Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/65 to-[#0A0A0A]/35" />

        <div className="relative z-10 mx-auto flex min-h-[580px] max-w-7xl flex-col justify-end px-4 pb-16 pt-24 sm:px-6 lg:min-h-[660px] lg:px-8 lg:pb-20">
          <div className="max-w-3xl">
            <p className="mb-4 text-xs font-medium tracking-[0.2em] uppercase text-[#C9A24D]">
              {t.hero.kicker}
            </p>
            <GoldTextReveal
              as="h1"
              text={t.hero.headline}
              tone="dark"
              trigger="intro"
              staggerSec={0.075}
              className="font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
            />
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#E5E0D5] sm:text-lg">
              {t.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => openBooking()}
                className="inline-flex cursor-pointer items-center gap-2.5 bg-[#C9A24D] px-6 py-3.5 text-sm font-semibold text-[#0A0A0A] transition-colors hover:bg-[#DFBC68] whitespace-nowrap shrink-0"
              >
                <span>{t.hero.bookCta}</span>
                <ArrowIcon className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('services')}
                className="inline-flex cursor-pointer items-center gap-2 border border-white/40 bg-black/30 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-[#C9A24D] hover:text-[#C9A24D] whitespace-nowrap shrink-0"
              >
                <span>{t.hero.exploreCta}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-Column Casablanca Proof Strip */}
      <div className="border-t border-white/10 bg-[#0E0E0E]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-white/10 sm:grid-cols-4 sm:divide-x sm:divide-y-0 rtl:sm:divide-x-reverse">
          {t.hero.metrics.map((metric) => (
            <div key={metric.label} className="px-6 py-6 sm:py-7">
              <div className="font-serif text-3xl font-semibold text-[#C9A24D] tabular-nums">
                {metric.value}
              </div>
              <div className="mt-1 text-xs text-[#C7C1B5] sm:text-sm">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
