import React, { useRef } from 'react';
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from 'motion/react';

const SKILLS = ['Verilog', 'C++', 'MATLAB', 'Python', 'Arduino', 'Figma', 'Flutter', 'Canva'];

/** Scroll-velocity-aware marquee. Pauses on hover; static under reduced motion. */
const Marquee: React.FC<{ label: string }> = ({ label }) => {
  const reduce = useReducedMotion();
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const boost = useTransform(vel, [-1500, 0, 1500], [-4, 0, 4], { clamp: false });
  const dir = useRef(-1);
  const paused = useRef(false);
  const x = useTransform(base, v => `${(((v % 50) + 50) % 50) * -1}%`);

  useAnimationFrame((_, delta) => {
    if (reduce || paused.current) return;
    const b = boost.get();
    if (b < -0.05) dir.current = -1; else if (b > 0.05) dir.current = 1;
    base.set(base.get() + (0.0065 * delta) * (1 + Math.abs(b)) * (dir.current === 1 ? -1 : 1));
  });

  const row = SKILLS.map((s, i) => (
    <span key={i} className="flex shrink-0 items-center gap-[clamp(1.5rem,4vw,4rem)] pr-[clamp(1.5rem,4vw,4rem)]">
      <span className="display text-[clamp(2.4rem,6vw,5.5rem)]">{s}</span>
      <span aria-hidden className="text-accent-ink text-2xl">+</span>
    </span>
  ));

  return (
    <section aria-label={label} className="border-y border-line py-6 md:py-9" onPointerEnter={() => (paused.current = true)} onPointerLeave={() => (paused.current = false)}>
      <div className="overflow-hidden">
        <motion.div style={{ x }} className="flex w-max will-change-transform">
          <div className="flex">{row}</div>
          <div className="flex" aria-hidden>{row}</div>
        </motion.div>
      </div>
    </section>
  );
};

export default Marquee;
