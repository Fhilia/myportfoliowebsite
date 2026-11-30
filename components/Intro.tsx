import React, { useEffect } from 'react';
import { animate, motion, useMotionValue, useTransform } from 'motion/react';
import { EASE_IN_OUT } from '../tokens';

/** <1.4s intro. pointer-events-none so it never blocks usability. */
const Intro: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const count = useMotionValue(0);
  const label = useTransform(count, v => String(Math.round(v)).padStart(3, '0'));
  const bar = useTransform(count, [0, 100], [0, 1]);

  useEffect(() => {
    const c = animate(count, 100, { duration: 0.8, ease: EASE_IN_OUT, onComplete: onDone });
    return () => c.stop();
  }, []);

  return (
    <motion.div
      aria-hidden
      exit={{ y: '-100%' }}
      transition={{ duration: 0.65, ease: EASE_IN_OUT }}
      className="pointer-events-none fixed inset-0 z-[150] flex flex-col justify-between bg-ink p-[var(--pad)] text-bg"
    >
      <div className="mono-label flex justify-between"><span>Fhilia Wijaya</span><span>ECE · SJTU</span></div>
      <div className="flex items-end justify-between gap-8">
        <motion.span className="display text-[clamp(4rem,18vw,14rem)] leading-[0.8] tabular-nums">{label}</motion.span>
        <motion.div style={{ scaleX: bar }} className="mb-4 hidden h-px flex-1 origin-left bg-accent md:block" />
      </div>
    </motion.div>
  );
};

export default Intro;
