import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { DUR, EASE, VIEWPORT } from '../tokens';

export function useReveal() {
  // kept for compatibility: prefer <Reveal /> / whileInView
  return { ref: useRef<HTMLDivElement>(null), isVisible: true };
}

export const revealVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: DUR.slow, ease: EASE } },
};
export const containerVariants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};
export const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: DUR.base, ease: EASE } },
};
export const textVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: DUR.base, ease: EASE } } };
export const buttonVariants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: { duration: DUR.base, ease: EASE, delay: 0.1 } },
};

export const Reveal: React.FC<{ children: React.ReactNode; className?: string; delay?: number }> = ({ children, className, delay = 0 }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={VIEWPORT}
    transition={{ duration: DUR.slow, ease: EASE, delay }}
  >
    {children}
  </motion.div>
);

/** Clip-path image/card reveal (bottom → top). */
export const ClipReveal: React.FC<{ children: React.ReactNode; className?: string; delay?: number }> = ({ children, className, delay = 0 }) => (
  <motion.div
    className={className}
    initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
    whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
    viewport={VIEWPORT}
    transition={{ duration: DUR.slow, ease: EASE, delay }}
  >
    {children}
  </motion.div>
);

/** Oversized outlined section number with scroll parallax + hairline ruler. */
export const SectionMark: React.FC<{ n: string; label: string }> = ({ n, label }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 70, reduce ? 0 : -70]);
  return (
    <div ref={ref} className="relative">
      <div className="flex items-end justify-between gap-6 border-b border-line pb-3">
        <motion.span style={{ y }} aria-hidden className="outline-num display text-[clamp(5rem,16vw,15rem)] leading-[0.8] select-none">
          {n}
        </motion.span>
        <span className="mono-label text-ink-2 pb-2 text-right">{label}</span>
      </div>
      <div aria-hidden className="ruler-x h-1.5 w-full opacity-60" />
    </div>
  );
};
