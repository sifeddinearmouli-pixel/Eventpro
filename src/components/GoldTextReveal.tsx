import { Fragment, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { useApp } from '../context/AppContext';

interface GoldTextRevealProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  id?: string;
  className?: string;
  tone?: 'dark' | 'light';
  trigger?: 'intro' | 'inView';
  staggerSec?: number;
  delaySec?: number;
}

export function GoldTextReveal({
  text,
  as = 'h2',
  id,
  className = '',
  tone = 'light',
  trigger = 'inView',
  staggerSec = 0.065,
  delaySec = 0.05,
}: GoldTextRevealProps) {
  const { lang, isRtl, isIntroReady } = useApp();
  const prefersReducedMotion = useReducedMotion();
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const inView = useInView(headingRef, { once: true, amount: 0.35 });

  const words = text.trim().split(/\s+/).filter(Boolean);
  const shouldReveal =
    prefersReducedMotion || (isIntroReady && (trigger === 'intro' ? true : inView));

  const angle = isRtl ? '250deg' : '110deg';
  const gradientStyle =
    tone === 'dark'
      ? `linear-gradient(${angle}, #FFFFFF 0%, #FFF4D4 24%, #E3BD65 48%, #C9A24D 72%, #F6DF9B 100%)`
      : `linear-gradient(${angle}, #0A0A0A 0%, #261E12 24%, #8B661B 48%, #C9A24D 74%, #9E7822 100%)`;

  const HeadingTag = as;

  return (
    <HeadingTag ref={headingRef} id={id} className={className}>
      {words.map((word, idx) => (
        <Fragment key={`${lang}-${idx}-${word}`}>
          <span className="inline-block overflow-hidden align-bottom py-[0.08em] -my-[0.08em]">
            <motion.span
              className="inline-block bg-clip-text text-transparent will-change-transform"
              style={{
                backgroundImage: gradientStyle,
                backgroundSize: '220% 100%',
                WebkitBackgroundClip: 'text',
              }}
              initial={
                prefersReducedMotion
                  ? { y: '0em', opacity: 1, backgroundPosition: '0% 50%' }
                  : { y: '0.72em', opacity: 0, backgroundPosition: '100% 50%' }
              }
              animate={
                shouldReveal
                  ? { y: '0em', opacity: 1, backgroundPosition: '0% 50%' }
                  : { y: '0.72em', opacity: 0, backgroundPosition: '100% 50%' }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.72,
                      delay: delaySec + idx * staggerSec,
                      ease: [0.16, 1, 0.3, 1],
                    }
              }
            >
              {word}
            </motion.span>
          </span>
          {idx < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </HeadingTag>
  );
}
