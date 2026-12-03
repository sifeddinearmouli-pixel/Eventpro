import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { EVENT_IMAGES } from '../data/catalog';

const PROMO_CODE = 'EVENTPRO-2026';

export function WelcomePromoModal({ onClose }: { onClose: () => void }) {
  const { t, isRtl, openBooking } = useApp();
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const CtaArrow = isRtl ? ArrowLeft : ArrowRight;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(PROMO_CODE);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleClaimOffer = () => {
    onClose();
    openBooking({
      packageTier: 'prestige',
      optionalServices: ['catering', 'photography', 'decoration', 'lighting'],
      notes: t.welcomePromo.prefillNote,
    });
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-promo-title"
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReducedMotion ? 0.15 : 0.35, ease: [0.16, 1, 0.3, 1] }}
      onClick={onClose}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: prefersReducedMotion ? 0.15 : 0.45, ease: [0.16, 1, 0.3, 1] }}
        onClick={(event) => event.stopPropagation()}
        className="relative grid w-full max-w-3xl overflow-hidden border border-[#C9A24D]/45 bg-[#0A0A0A] text-white shadow-[0_32px_90px_rgba(0,0,0,0.85)] md:grid-cols-[0.82fr_1.18fr]"
      >
        {/* Left Editorial Visual Panel */}
        <div className="relative hidden min-h-[420px] overflow-hidden bg-[#14120F] md:block">
          <img
            src={EVENT_IMAGES.masonryFloralDecor}
            alt={t.welcomePromo.title}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/30 to-[#0A0A0A]/45" />
          <div className="pointer-events-none absolute inset-4 border border-[#C9A24D]/40" />

          <div className="absolute inset-x-7 bottom-7 z-10 text-white">
            <div
              dir="ltr"
              className="font-serif text-lg font-semibold tracking-[0.18em] uppercase text-white"
            >
              EVENT <span className="text-[#C9A24D]">PRO</span>
            </div>
            <p className="mt-1 text-xs tracking-wider text-[#D4CEC2]">{t.brand.city}</p>
          </div>
        </div>

        {/* Right Invitation & Offer Content */}
        <div className="relative flex flex-col justify-between p-6 sm:p-9">
          <button
            type="button"
            onClick={onClose}
            aria-label={t.welcomePromo.closeAria}
            className={`absolute top-4 ${
              isRtl ? 'left-4' : 'right-4'
            } flex h-10 w-10 cursor-pointer items-center justify-center border border-[#2B261E] bg-[#141310] text-[#D7D0C5] transition-colors hover:border-[#C9A24D] hover:text-[#C9A24D] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A24D]`}
          >
            <X className="h-4 w-4" />
          </button>

          <div>
            <p className="pr-10 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C9A24D]">
              {t.welcomePromo.kicker}
            </p>
            <h2
              id="welcome-promo-title"
              className="mt-2.5 font-serif text-2xl font-semibold leading-tight text-white sm:text-3xl"
            >
              {t.welcomePromo.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#B5AEA2]">
              {t.welcomePromo.subtitle}
            </p>

            {/* Architectural Discount Strip */}
            <div className="my-5 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-y border-[#26221B] py-4">
              <span className="font-serif text-4xl font-semibold text-[#C9A24D] tabular-nums sm:text-5xl">
                {t.welcomePromo.discountValue}
              </span>
              <span className="max-w-[260px] text-xs leading-relaxed font-medium text-[#E5DFD3]">
                {t.welcomePromo.discountLabel}
              </span>
            </div>

            {/* Included Benefits */}
            <ul className="space-y-2">
              {t.welcomePromo.perks.map((perk) => (
                <li key={perk} className="flex items-start gap-2.5 text-xs text-[#DFD9CE]">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C9A24D]" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>

            {/* Privilege Code Box */}
            <div className="mt-5 flex items-center justify-between gap-3 border border-[#2C271F] bg-[#141310] px-4 py-3">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#9A9387]">
                  {t.welcomePromo.codeLabel}
                </p>
                <p
                  dir="ltr"
                  className="mt-0.5 font-mono text-sm font-semibold tracking-[0.18em] text-[#E5C77A]"
                >
                  {PROMO_CODE}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-[#3A3429] bg-[#1C1A15] px-3 py-2 text-[11px] font-semibold tracking-wider uppercase text-[#E5DFD3] whitespace-nowrap shrink-0 transition-colors hover:border-[#C9A24D] hover:text-[#C9A24D]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#C9A24D]" />
                    <span className="text-[#C9A24D]">{t.welcomePromo.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{t.welcomePromo.copyCode}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* CTA Row & Validity Note */}
          <div className="mt-6">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleClaimOffer}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 bg-[#C9A24D] px-5 py-3 text-xs font-semibold tracking-wider uppercase text-[#0A0A0A] whitespace-nowrap shrink-0 transition-colors hover:bg-[#D9B664]"
              >
                <span>{t.welcomePromo.claimCta}</span>
                <CtaArrow className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer border border-[#332E26] bg-transparent px-4 py-3 text-xs font-medium tracking-wider uppercase text-[#CFC8BC] whitespace-nowrap shrink-0 transition-colors hover:border-[#C9A24D]/60 hover:text-white"
              >
                {t.welcomePromo.dismissCta}
              </button>
            </div>
            <p className="mt-3 text-[11px] text-[#8E877B]">{t.welcomePromo.validityNote}</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
