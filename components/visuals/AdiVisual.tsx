import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import MediaSlot, { DARK_VARS } from '../MediaSlot';
import { ADIPARAGATA_SCREENS } from '../../data/media';
import { EASE } from '../../tokens';
import type { T } from '../../i18n';

/** Phone frame cycling through app-screen slots (only while visible; static under reduced motion). */
const AdiVisual: React.FC<{ t: T; className?: string }> = ({ t, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const n = ADIPARAGATA_SCREENS.length;

  useEffect(() => {
    if (reduce || !inView) return;
    const id = window.setInterval(() => setI(p => (p + 1) % n), 3200);
    return () => clearInterval(id);
  }, [inView, reduce, n]);

  return (
    <div ref={ref} className={`relative grid place-items-center overflow-hidden ${className}`} style={{ ...DARK_VARS, backgroundImage: 'radial-gradient(ellipse at 50% 40%, rgb(201 181 74 / .14), transparent 60%)' }}>
      <div className="mono-label absolute inset-x-5 top-4 flex justify-between text-ink-2" aria-hidden><span>FIG. 02</span><span className="tabular-nums">{String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span></div>
      <div className="relative aspect-[9/19] h-[82%] rounded-[2.2rem] border-[3px] p-[3%]" style={{ borderColor: 'rgb(237 235 228 / .28)', background: '#15171b' }}>
        <span aria-hidden className="absolute left-1/2 top-[2.2%] z-10 h-[1.6%] w-[26%] -translate-x-1/2 rounded-full bg-black" />
        <div className="relative h-full w-full overflow-hidden rounded-[1.7rem]">
          <AnimatePresence initial={false}>
            <motion.div key={i} initial={reduce ? false : { x: '14%', opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={reduce ? undefined : { x: '-14%', opacity: 0 }} transition={{ duration: 0.8, ease: EASE }} className="absolute inset-0">
              <MediaSlot dark src={ADIPARAGATA_SCREENS[i]} alt="" label={t.home.addScreen} className="h-full w-full" />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="absolute bottom-5 flex gap-2" aria-hidden>
        {ADIPARAGATA_SCREENS.map((_, k) => <span key={k} className="h-1 w-6 rounded-full transition-opacity duration-500" style={{ background: '#c9b54a', opacity: k === i ? 1 : 0.25 }} />)}
      </div>
    </div>
  );
};

export default AdiVisual;
