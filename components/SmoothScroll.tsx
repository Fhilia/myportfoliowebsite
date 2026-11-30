import React, { createContext, useContext, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { frame, cancelFrame, useReducedMotion } from 'motion/react';

const Ctx = createContext<Lenis | null>(null);
export const useLenis = () => useContext(Ctx);

/** Lenis inertia scroll, driven by motion's frame loop so useScroll / rAF animations stay in sync. */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (reduce) { setLenis(null); return; }
    const l = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.4,
    });
    const update = (d: { timestamp: number }) => l.raf(d.timestamp);
    frame.update(update, true);
    setLenis(l);
    return () => { cancelFrame(update); l.destroy(); setLenis(null); };
  }, [reduce]);

  return <Ctx.Provider value={lenis}>{children}</Ctx.Provider>;
}

export function scrollToTarget(lenis: Lenis | null, target: number | string | HTMLElement, immediate = false) {
  if (lenis) { lenis.scrollTo(target as any, { immediate, force: true }); return; }
  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target instanceof HTMLElement ? target : null;
  const top = typeof target === 'number' ? target : el ? el.getBoundingClientRect().top + window.scrollY : 0;
  window.scrollTo({ top, behavior: immediate ? 'auto' : 'smooth' });
}
