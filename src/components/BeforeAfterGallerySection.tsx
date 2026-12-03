import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronsLeftRight, Clock, MapPin, Sparkles } from 'lucide-react';
import { motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { useApp } from '../context/AppContext';
import { BEFORE_AFTER_TRANSFORMS } from '../data/catalog';
import { GoldTextReveal } from './GoldTextReveal';

function clampPct(value: number): number {
  return Math.max(0, Math.min(100, value));
}

export function BeforeAfterGallerySection() {
  const { lang, t, isRtl, openBooking } = useApp();
  const prefersReducedMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderValue, setSliderValue] = useState(54);
  const [isDragging, setIsDragging] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const hasPlayedIntroRef = useRef(false);

  const isInView = useInView(sectionRef, { once: true, amount: 0.28 });

  const rawPct = useMotionValue(54);
  const smoothPct = useSpring(
    rawPct,
    prefersReducedMotion
      ? { stiffness: 1000, damping: 100, mass: 0.1 }
      : { stiffness: 260, damping: 30, mass: 0.6 },
  );

  const clipPath = useTransform(smoothPct, (value) => `inset(0 ${Math.max(0, 100 - value).toFixed(2)}% 0 0)`);
  const dividerLeft = useTransform(smoothPct, (value) => `${value.toFixed(2)}%`);
  const glowOpacity = useTransform(smoothPct, (value) => (value <= 2 || value >= 98 ? 0 : 1));

  const activeTransform = BEFORE_AFTER_TRANSFORMS[activeIndex] ?? BEFORE_AFTER_TRANSFORMS[0];
  const CtaArrow = isRtl ? ArrowLeft : ArrowRight;

  const updatePercent = (nextPct: number) => {
    const clamped = clampPct(nextPct);
    rawPct.set(clamped);
    setSliderValue(Math.round(clamped));
  };

  useEffect(() => {
    if (!isInView || hasPlayedIntroRef.current) {
      return;
    }
    hasPlayedIntroRef.current = true;
    if (prefersReducedMotion) {
      updatePercent(54);
      return;
    }
    rawPct.set(22);
    setSliderValue(22);
    const t1 = window.setTimeout(() => {
      rawPct.set(74);
      setSliderValue(74);
    }, 280);
    const t2 = window.setTimeout(() => {
      rawPct.set(54);
      setSliderValue(54);
    }, 920);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [isInView, prefersReducedMotion]);

  const selectTransform = (index: number) => {
    setActiveIndex(index);
    updatePercent(54);
  };

  const computePercentFromClientX = (clientX: number) => {
    const stage = stageRef.current;
    if (!stage) return sliderValue;
    const rect = stage.getBoundingClientRect();
    if (rect.width <= 0) return sliderValue;
    return clampPct(((clientX - rect.left) / rect.width) * 100);
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    updatePercent(computePercentFromClientX(event.clientX));
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePercent(computePercentFromClientX(event.clientX));
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      setIsDragging(false);
    }
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 10 : 4;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      updatePercent(sliderValue - step);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      updatePercent(sliderValue + step);
    } else if (event.key === 'Home') {
      event.preventDefault();
      updatePercent(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      updatePercent(100);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="before-after"
      className="border-t border-[#221F1A] bg-[#0A0A0A] py-20 text-white lg:py-24"
      aria-labelledby="before-after-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Venue Pair Switcher */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#25211B] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#C9A24D]">
              {t.beforeAfter.kicker}
            </p>
            <GoldTextReveal
              id="before-after-title"
              text={t.beforeAfter.title}
              tone="dark"
              className="mt-2 font-serif text-3xl font-semibold text-white sm:text-4xl"
            />
            <p className="mt-3 text-base text-[#B5AEA2]">{t.beforeAfter.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5" role="tablist" aria-label={t.beforeAfter.title}>
            {BEFORE_AFTER_TRANSFORMS.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => selectTransform(idx)}
                  className={`cursor-pointer border px-4 py-2.5 text-xs font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 transition-colors ${
                    isSelected
                      ? 'border-[#C9A24D] bg-[#C9A24D] text-[#0A0A0A]'
                      : 'border-[#2E2A23] bg-[#131210] text-[#D7D0C5] hover:border-[#C9A24D]/60 hover:text-white'
                  }`}
                >
                  <span className="font-mono">{item.indexLabel}</span>
                  <span className="mx-2 opacity-50">·</span>
                  <span>{item.venueName[lang]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Control Toolbar Above Comparison Stage */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border border-b-0 border-[#28241E] bg-[#12110E] px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#CFC8BC]">
            <span className="inline-flex items-center gap-1.5 text-[#C9A24D]">
              <MapPin className="h-3.5 w-3.5" />
              <span>{activeTransform.district[lang]}</span>
            </span>
            <span aria-hidden="true" className="text-[#4B4439]">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#C9A24D]" />
              <span>{activeTransform.transformationTime[lang]}</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-[#9A9387] tabular-nums">
              {t.beforeAfter.revealPercent}: <strong className="text-[#C9A24D]">{sliderValue}%</strong>
            </span>
            <button
              type="button"
              onClick={() => updatePercent(0)}
              className={`cursor-pointer border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors ${
                sliderValue <= 8
                  ? 'border-[#C9A24D] bg-[#C9A24D]/15 text-[#E5C77A]'
                  : 'border-[#2D2820] bg-[#181612] text-[#C5BEB1] hover:border-[#C9A24D]/50 hover:text-white'
              }`}
            >
              {t.beforeAfter.presetBefore}
            </button>
            <button
              type="button"
              onClick={() => updatePercent(50)}
              className={`cursor-pointer border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors ${
                sliderValue >= 44 && sliderValue <= 56
                  ? 'border-[#C9A24D] bg-[#C9A24D]/15 text-[#E5C77A]'
                  : 'border-[#2D2820] bg-[#181612] text-[#C5BEB1] hover:border-[#C9A24D]/50 hover:text-white'
              }`}
            >
              {t.beforeAfter.presetSplit}
            </button>
            <button
              type="button"
              onClick={() => updatePercent(100)}
              className={`cursor-pointer border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors ${
                sliderValue >= 92
                  ? 'border-[#C9A24D] bg-[#C9A24D]/15 text-[#E5C77A]'
                  : 'border-[#2D2820] bg-[#181612] text-[#C5BEB1] hover:border-[#C9A24D]/50 hover:text-white'
              }`}
            >
              {t.beforeAfter.presetAfter}
            </button>
          </div>
        </div>

        {/* Interactive Split Comparison Viewport (locked physical LTR coordinates for cursor sync) */}
        <div
          ref={stageRef}
          dir="ltr"
          role="slider"
          tabIndex={0}
          aria-label={t.beforeAfter.sliderAriaLabel}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={sliderValue}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          className="group relative aspect-[16/9] min-h-[320px] w-full cursor-ew-resize select-none overflow-hidden border border-[#28241E] bg-[#0F0E0C] touch-pan-y focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24D] sm:min-h-[460px] lg:max-h-[580px]"
        >
          {/* Base Image Layer: Before Styling */}
          <motion.img
            key={`before-${activeTransform.id}`}
            src={activeTransform.beforeUrl}
            alt={`${activeTransform.title[lang]} — ${t.beforeAfter.beforeLabel}`}
            draggable={false}
            referrerPolicy="no-referrer"
            initial={prefersReducedMotion ? false : { opacity: 0.6 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />

          {/* Clipped Reveal Layer: After Styling */}
          <motion.div
            className="pointer-events-none absolute inset-0 overflow-hidden will-change-[clip-path]"
            style={{ clipPath }}
          >
            <motion.img
              key={`after-${activeTransform.id}`}
              src={activeTransform.afterUrl}
              alt={`${activeTransform.title[lang]} — ${t.beforeAfter.afterLabel}`}
              draggable={false}
              referrerPolicy="no-referrer"
              initial={prefersReducedMotion ? false : { opacity: 0.6 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full object-cover"
            />
          </motion.div>

          {/* Subtle Bottom Scrim for Contrast */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A0A0A]/80 via-[#0A0A0A]/25 to-transparent" />

          {/* Corner Architectural Labels */}
          <div
            dir={isRtl ? 'rtl' : 'ltr'}
            className={`pointer-events-none absolute left-4 top-4 z-10 border border-[#C9A24D]/60 bg-[#0A0A0A]/85 px-3.5 py-1.5 backdrop-blur-sm transition-opacity duration-200 ${
              sliderValue < 12 ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#E5C77A]">
              <Sparkles className="h-3 w-3 text-[#C9A24D]" />
              <span>{t.beforeAfter.afterLabel}</span>
            </span>
          </div>

          <div
            dir={isRtl ? 'rtl' : 'ltr'}
            className={`pointer-events-none absolute right-4 top-4 z-10 border border-white/25 bg-[#0A0A0A]/80 px-3.5 py-1.5 backdrop-blur-sm transition-opacity duration-200 ${
              sliderValue > 88 ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#E6E0D6]">
              {t.beforeAfter.beforeLabel}
            </span>
          </div>

          {/* Bottom Interactive Hint */}
          <div
            dir={isRtl ? 'rtl' : 'ltr'}
            className="pointer-events-none absolute bottom-4 left-1/2 z-10 -translate-x-1/2 border border-white/15 bg-[#0A0A0A]/75 px-3.5 py-1.5 text-[11px] font-medium tracking-wider uppercase text-[#E5DFD3] backdrop-blur-sm"
          >
            {t.beforeAfter.dragHint}
          </div>

          {/* Vertical Gold Divider + Tactile Handle */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2"
            style={{ left: dividerLeft }}
          >
            {/* Luminous Reveal Beam */}
            <motion.div
              style={{ opacity: glowOpacity }}
              className="absolute inset-y-0 -left-5 w-10 bg-gradient-to-r from-transparent via-[#C9A24D]/25 to-transparent"
            />

            {/* Crisp Gold Line */}
            <div className="relative h-full w-[2px] bg-[#C9A24D] shadow-[0_0_18px_rgba(201,162,77,0.85)]" />

            {/* Interactive Cursor Knob */}
            <div
              className={`absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center border-2 border-[#C9A24D] shadow-[0_12px_30px_rgba(0,0,0,0.75)] transition-transform duration-150 ${
                isDragging
                  ? 'scale-110 bg-[#C9A24D] text-[#0A0A0A]'
                  : 'bg-[#0A0A0A] text-[#C9A24D] group-hover:scale-105'
              }`}
            >
              <ChevronsLeftRight className="h-5 w-5" />
            </div>
          </motion.div>
        </div>

        {/* Transformation Details & Direct Booking Strip */}
        <div className="grid gap-6 border border-t-0 border-[#28241E] bg-[#12110E] p-6 sm:p-8 lg:grid-cols-[1.3fr_0.9fr_auto] lg:items-center">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-white">
              {activeTransform.title[lang]}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#B5AEA2]">
              {activeTransform.summary[lang]}
            </p>
          </div>

          <ul className="space-y-2 border-y border-[#24201A] py-4 lg:border-x lg:border-y-0 lg:px-6 lg:py-0">
            {activeTransform.highlights.map((highlight) => (
              <li key={highlight.fr} className="flex items-start gap-2.5 text-xs text-[#E3DDD2]">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C9A24D]" />
                <span>{highlight[lang]}</span>
              </li>
            ))}
          </ul>

          <div className="flex justify-start lg:justify-end">
            <button
              type="button"
              onClick={() =>
                openBooking({
                  serviceId: activeTransform.serviceId,
                  venueId: activeTransform.venueId,
                })
              }
              className="inline-flex cursor-pointer items-center gap-2.5 bg-[#C9A24D] px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-[#0A0A0A] whitespace-nowrap shrink-0 transition-colors hover:bg-[#D9B664]"
            >
              <span>{t.beforeAfter.bookTransform}</span>
              <CtaArrow className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
