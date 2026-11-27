import React, { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { useMediaQuery } from '../lib/hooks';
import { BREAKPOINTS, SPRING } from '../tokens';

/** Wrapper that pulls its child toward the pointer. Disabled on touch / reduced motion. */
const Magnetic: React.FC<{ children: React.ReactNode; strength?: number; className?: string }> = ({ children, strength = 0.3, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const fine = useMediaQuery(BREAKPOINTS.finePointer);
  const reduce = useReducedMotion();
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, SPRING.magnetic), sy = useSpring(y, SPRING.magnetic);
  const on = fine && !reduce;

  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      style={on ? { x: sx, y: sy } : undefined}
      onPointerMove={on ? (e) => {
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      } : undefined}
      onPointerLeave={on ? () => { x.set(0); y.set(0); } : undefined}
    >
      {children}
    </motion.div>
  );
};

export default Magnetic;
