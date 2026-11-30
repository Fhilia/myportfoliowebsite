import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { useMediaQuery } from '../lib/hooks';
import { BREAKPOINTS, SPRING } from '../tokens';

/** Custom cursor. Add data-cursor="View" to any element to grow the dot and show a label. */
const Cursor: React.FC = () => {
  const fine = useMediaQuery(BREAKPOINTS.finePointer);
  const reduce = useReducedMotion();
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, SPRING.cursor), sy = useSpring(y, SPRING.cursor);
  const [s, setS] = useState<{ label: string | null; hover: boolean; shown: boolean }>({ label: null, hover: false, shown: false });

  useEffect(() => {
    if (!fine) return;
    document.documentElement.classList.add('has-cursor');
    const move = (e: PointerEvent) => {
      x.set(e.clientX); y.set(e.clientY);
      setS(p => (p.shown ? p : { ...p, shown: true }));
    };
    const over = (e: PointerEvent) => {
      const el = e.target as Element;
      const label = (el.closest?.('[data-cursor]') as HTMLElement | null)?.dataset.cursor ?? null;
      const hover = !!el.closest?.('a,button,[role="button"],input');
      setS(p => (p.label === label && p.hover === hover ? p : { ...p, label, hover }));
    };
    const leave = () => setS(p => ({ ...p, shown: false }));
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerover', over, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerover', over);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, [fine]);

  if (!fine) return null;
  return (
    <motion.div aria-hidden style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[200]">
      <motion.div animate={{ opacity: s.shown ? 1 : 0 }} transition={{ duration: 0.2 }} className="-translate-x-1/2 -translate-y-1/2 relative grid place-items-center">
        <motion.div
          className="h-4 w-4 rounded-full bg-accent"
          animate={{ scale: s.label ? 5.5 : s.hover ? 2.2 : 1, opacity: s.hover && !s.label ? 0.55 : 1 }}
          transition={{ duration: reduce ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.span
          className="mono-label absolute text-on-accent font-semibold"
          animate={{ opacity: s.label ? 1 : 0, scale: s.label ? 1 : 0.6 }}
          transition={{ duration: 0.25 }}
        >
          {s.label}
        </motion.span>
      </motion.div>
    </motion.div>
  );
};

export default Cursor;
