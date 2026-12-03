import { useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck2,
  CheckCircle2,
  ClipboardList,
  Compass,
  Crown,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { useApp } from '../context/AppContext';
import { GoldTextReveal } from './GoldTextReveal';

const STEP_ICONS = [
  CalendarCheck2,
  Compass,
  UtensilsCrossed,
  ClipboardList,
  Sparkles,
  Crown,
] as const;

export function EventTimelineSection() {
  const { t, isRtl, openBooking } = useApp();
  const prefersReducedMotion = useReducedMotion();
  const timelineContainerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: timelineContainerRef,
    offset: ['start 75%', 'end 78%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const CtaArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="event-timeline"
      aria-labelledby="event-timeline-title"
      className="border-t border-[#E5DFD3] bg-[#FAF9F6] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E5DFD3] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9E7822]">
              {t.eventTimeline.kicker}
            </p>
            <GoldTextReveal
              id="event-timeline-title"
              text={t.eventTimeline.title}
              tone="light"
              className="mt-2 font-serif text-3xl font-semibold text-[#0A0A0A] sm:text-4xl"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#525252]">
            {t.eventTimeline.subtitle}
          </p>
        </div>

        {/* Scroll-Animated Timeline Spine & Progressive Milestone Cards */}
        <div ref={timelineContainerRef} className="relative mt-14">
          {/* Background Guide Spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 top-6 w-px bg-[#E0D9CC] ltr:left-5 rtl:right-5 lg:left-1/2 lg:right-auto lg:-translate-x-1/2"
          >
            {/* Progressive Liquid-Gold Scroll Fill */}
            <motion.div
              className="h-full w-full origin-top bg-gradient-to-b from-[#E5C77A] via-[#C9A24D] to-[#9E7822]"
              style={{ scaleY: prefersReducedMotion ? 1 : smoothProgress }}
            />
          </div>

          <ol className="relative space-y-10 lg:space-y-14">
            {t.eventTimeline.steps.map((step, idx) => {
              const Icon = STEP_ICONS[idx] ?? Sparkles;
              const isEven = idx % 2 === 0;

              return (
                <li
                  key={step.stepNumber}
                  className="relative ltr:pl-14 rtl:pr-14 lg:grid lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-0"
                >
                  {/* Spine Milestone Node */}
                  <motion.div
                    aria-hidden="true"
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.72 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.45 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
                    }
                    className="absolute top-6 z-10 flex h-10 w-10 items-center justify-center border border-[#C9A24D] bg-[#0A0A0A] text-[#C9A24D] shadow-[0_8px_20px_rgba(10,10,10,0.16)] ltr:left-0 rtl:right-0 lg:left-1/2 lg:right-auto lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2"
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.6} />
                  </motion.div>

                  {/* Alternating Horizontal Connector Arm (Desktop) */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none hidden lg:block lg:absolute lg:top-1/2 lg:h-px lg:w-8 lg:-translate-y-1/2 lg:bg-[#D8CFC0] ${
                      isEven
                        ? 'ltr:right-1/2 rtl:left-1/2'
                        : 'ltr:left-1/2 rtl:right-1/2'
                    }`}
                  />

                  {/* Progressive Reveal Card */}
                  <motion.article
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1] }
                    }
                    className={`border border-[#E5DFD3] bg-white p-6 transition-colors hover:border-[#C9A24D] sm:p-7 ${
                      isEven ? 'lg:col-start-1' : 'lg:col-start-2'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4 border-b border-[#EFECE4] pb-3 text-xs">
                      <div className="flex items-center gap-2 text-[#525252]">
                        <span className="font-mono font-semibold text-[#9E7822] tabular-nums">
                          {step.stepNumber}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-[#0A0A0A]">{step.timing}</span>
                      </div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9E7822]">
                        EVENT PRO
                      </span>
                    </div>

                    <h3 className="mt-4 font-serif text-2xl font-semibold text-[#0A0A0A]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#525252]">
                      {step.description}
                    </p>

                    <div className="mt-5 flex items-center gap-2 border-t border-[#EFECE4] pt-3.5 text-xs text-[#333333]">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#B88B32]" />
                      <span className="font-semibold text-[#0A0A0A]">
                        {t.eventTimeline.deliverableLabel}:
                      </span>
                      <span className="text-[#525252]">{step.deliverable}</span>
                    </div>
                  </motion.article>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Bottom Readiness & Direct Booking Strip */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
          }
          className="mt-14 flex flex-col justify-between gap-6 border border-[#0A0A0A] bg-[#0A0A0A] p-7 text-white sm:p-9 lg:flex-row lg:items-center"
        >
          <div className="max-w-2xl">
            <h3 className="font-serif text-2xl font-semibold text-white sm:text-3xl">
              {t.eventTimeline.footerTitle}
            </h3>
            <p className="mt-2 text-sm text-[#C7C1B5]">{t.eventTimeline.footerSubtitle}</p>
          </div>

          <button
            type="button"
            onClick={() => openBooking()}
            className="inline-flex cursor-pointer items-center justify-center gap-2.5 bg-[#C9A24D] px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-[#0A0A0A] whitespace-nowrap shrink-0 transition-colors hover:bg-[#DFBC68]"
          >
            <span>{t.eventTimeline.startBookingCta}</span>
            <CtaArrow className="h-4 w-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
