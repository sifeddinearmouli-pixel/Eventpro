import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useApp } from '../context/AppContext';

const LOADING_DURATION_MS = 8000;
const SVG_SIZE = 280;
const CENTER = SVG_SIZE / 2;
const RING_RADIUS = 126;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

function easeProgress(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  // Smooth blend of linear + gentle sine ease so the golden arc draws steadily over 8 seconds
  const sineEase = -(Math.cos(Math.PI * clamped) - 1) / 2;
  return 0.45 * clamped + 0.55 * sineEase;
}

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const { t } = useApp();
  const prefersReducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    let rafId = 0;
    let completionTimer = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const linear = Math.min(1, elapsed / LOADING_DURATION_MS);
      const nextProgress = prefersReducedMotion ? linear : easeProgress(linear);
      setProgress(nextProgress);

      if (linear < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setProgress(1);
        completionTimer = window.setTimeout(() => {
          onComplete();
        }, 160);
      }
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(completionTimer);
    };
  }, [onComplete, prefersReducedMotion]);

  const percent = Math.min(100, Math.round(progress * 100));
  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - progress);
  const tipAngle = progress * 360;

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label={t.loader.ariaLabel}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={
        prefersReducedMotion
          ? { duration: 0.2 }
          : { duration: 0.75, ease: [0.16, 1, 0.3, 1] }
      }
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505] px-6 text-white select-none"
    >
      {/* Ambient Obsidian & Gold Radial Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(201, 162, 77, 0.10) 0%, rgba(10, 10, 10, 0.55) 38%, rgba(5, 5, 5, 1) 72%)',
        }}
      />

      {/* Centered Emblem & Progressive Gold Circle */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex flex-col items-center"
      >
        <div className="relative flex h-[280px] w-[280px] items-center justify-center sm:h-[310px] sm:w-[310px]">
          <svg
            viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`}
            className="h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="eventProGoldRing" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F5DF98" />
                <stop offset="50%" stopColor="#C9A24D" />
                <stop offset="100%" stopColor="#9E7822" />
              </linearGradient>
            </defs>

            {/* Outer Subtle Architectural Guide Track */}
            <circle
              cx={CENTER}
              cy={CENTER}
              r={RING_RADIUS}
              fill="none"
              stroke="rgba(201, 162, 77, 0.16)"
              strokeWidth={1}
            />

            {/* Inner Dashed Precision Ring */}
            <circle
              cx={CENTER}
              cy={CENTER}
              r={RING_RADIUS - 12}
              fill="none"
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth={0.75}
              strokeDasharray="2 6"
            />

            {/* Four Cardinal Hairline Ticks */}
            <g stroke="rgba(201, 162, 77, 0.45)" strokeWidth={1}>
              <line x1={CENTER} y1={CENTER - RING_RADIUS - 7} x2={CENTER} y2={CENTER - RING_RADIUS - 2} />
              <line x1={CENTER} y1={CENTER + RING_RADIUS + 2} x2={CENTER} y2={CENTER + RING_RADIUS + 7} />
              <line x1={CENTER - RING_RADIUS - 7} y1={CENTER} x2={CENTER - RING_RADIUS - 2} y2={CENTER} />
              <line x1={CENTER + RING_RADIUS + 2} y1={CENTER} x2={CENTER + RING_RADIUS + 7} y2={CENTER} />
            </g>

            {/* Progressive Drawn Gold Circle */}
            <circle
              cx={CENTER}
              cy={CENTER}
              r={RING_RADIUS}
              fill="none"
              stroke="url(#eventProGoldRing)"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={strokeDashoffset}
              transform={`rotate(-90 ${CENTER} ${CENTER})`}
            />

            {/* Luminous Leading Tip Along the Ring */}
            {progress > 0.005 && progress < 0.998 && (
              <g transform={`rotate(${tipAngle.toFixed(3)} ${CENTER} ${CENTER})`}>
                <circle
                  cx={CENTER}
                  cy={CENTER - RING_RADIUS}
                  r={6}
                  fill="rgba(201, 162, 77, 0.28)"
                />
                <circle
                  cx={CENTER}
                  cy={CENTER - RING_RADIUS}
                  r={2.5}
                  fill="#F5DF98"
                />
              </g>
            )}
          </svg>

          {/* Centered EVENT PRO Logo Crest */}
          <div className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
            <svg
              width="34"
              height="34"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="mb-3.5"
            >
              <rect
                x="1.5"
                y="1.5"
                width="29"
                height="29"
                rx="2"
                stroke="#C9A24D"
                strokeWidth="1.5"
                fill="#050505"
              />
              <path
                d="M9 10H23M9 16H19M9 22H23"
                stroke="#C9A24D"
                strokeWidth="1.75"
                strokeLinecap="square"
              />
              <circle cx="23" cy="16" r="1.75" fill="#FAF9F6" />
            </svg>

            <div
              dir="ltr"
              className="font-serif text-2xl font-semibold tracking-[0.22em] uppercase text-white sm:text-[26px]"
            >
              EVENT <span className="text-[#C9A24D]">PRO</span>
            </div>

            <div className="my-3 h-px w-10 bg-[#C9A24D]/55" aria-hidden="true" />

            <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#B5AEA2]">
              {t.brand.city}
            </p>
          </div>
        </div>

        {/* Minimalist Progress Readout & Status */}
        <div className="mt-8 flex flex-col items-center gap-2 text-center">
          <span className="font-mono text-xs font-medium tracking-[0.28em] text-[#C9A24D] tabular-nums">
            {String(percent).padStart(2, '0')}%
          </span>
          <p className="text-xs tracking-[0.14em] uppercase text-[#9A9284]">
            {t.loader.status}
          </p>
        </div>
      </motion.div>

      {/* Discreet Optional Skip Action */}
      <button
        type="button"
        onClick={onComplete}
        className="relative z-10 mt-10 cursor-pointer border-b border-transparent px-3 py-2 text-[11px] font-medium tracking-[0.22em] uppercase text-[#766F63] transition-colors hover:border-[#C9A24D]/50 hover:text-[#C9A24D] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A24D]"
      >
        {t.loader.skip}
      </button>
    </motion.div>
  );
}
