import { useEffect, useRef, useState } from 'react';
import { BookmarkCheck, CalendarCheck2, Handshake, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { GoldTextReveal } from './GoldTextReveal';

interface StatDefinition {
  key: 'events' | 'clients' | 'partners' | 'reservations';
  target: number;
  suffix: string;
  Icon: typeof CalendarCheck2;
}

const STAT_DEFINITIONS: StatDefinition[] = [
  { key: 'events', target: 480, suffix: '+', Icon: CalendarCheck2 },
  { key: 'clients', target: 1250, suffix: '+', Icon: Users },
  { key: 'partners', target: 85, suffix: '+', Icon: Handshake },
  { key: 'reservations', target: 640, suffix: '+', Icon: BookmarkCheck },
];

export function StatsSection() {
  const { lang, t } = useApp();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [counts, setCounts] = useState<number[]>([0, 0, 0, 0]);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;

    const startAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;

      if (prefersReducedMotion) {
        setCounts(STAT_DEFINITIONS.map((s) => s.target));
        return;
      }

      const durationMs = 1600;
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        // Smooth ease-out cubic settling curve
        const eased = 1 - Math.pow(1 - progress, 3);

        setCounts(STAT_DEFINITIONS.map((item) => Math.round(item.target * eased)));

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const locale = lang === 'fr' ? 'fr-FR' : lang === 'ar' ? 'ar-MA' : 'en-US';

  return (
    <section
      ref={sectionRef}
      aria-labelledby="stats-section-title"
      className="border-y border-white/15 bg-[#0A0A0A] py-20 text-white lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#C9A24D]">
              {t.statsSection.kicker}
            </p>
            <GoldTextReveal
              id="stats-section-title"
              text={t.statsSection.title}
              tone="dark"
              className="mt-2 font-serif text-3xl font-semibold text-white sm:text-4xl"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#B8B2A6]">
            {t.statsSection.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
          {STAT_DEFINITIONS.map((stat, idx) => {
            const copy = t.statsSection.items[stat.key];
            const Icon = stat.Icon;
            const formatted = new Intl.NumberFormat(locale).format(counts[idx]);

            return (
              <div
                key={stat.key}
                className="flex flex-col justify-between bg-[#0A0A0A] p-8 transition-colors duration-200 hover:bg-[#121212]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center border border-[#C9A24D]/45 bg-[#111111]">
                    <Icon className="h-5 w-5 text-[#C9A24D]" strokeWidth={1.6} />
                  </div>
                  <span className="font-mono text-xs text-white/40 tabular-nums">
                    0{idx + 1}
                  </span>
                </div>

                <div className="mt-8">
                  <div className="font-serif text-4xl font-semibold tracking-tight text-white tabular-nums sm:text-5xl">
                    {formatted}
                    <span className="text-[#C9A24D]">{stat.suffix}</span>
                  </div>
                  <div className="mt-2 text-base font-semibold text-white">
                    {copy.label}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A39E93]">
                    {copy.caption}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
