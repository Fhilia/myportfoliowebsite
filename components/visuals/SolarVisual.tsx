import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { DARK_VARS } from '../MediaSlot';
import { useMediaQuery } from '../../lib/hooks';
import { BREAKPOINTS } from '../../tokens';

const GOLD = '#c9b54a';
const rad = (v: number) => (v * Math.PI) / 180;

/** Panel tilts toward the "light" (your cursor) like the LDR + servo tracker. Static on touch / reduced motion. Transform + opacity only. */
const SolarVisual: React.FC<{ className?: string }> = ({ className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduce = useReducedMotion();
  const fine = useMediaQuery(BREAKPOINTS.finePointer);
  const live = fine && !reduce;
  const [hover, setHover] = useState(false);

  const a = useMotionValue(112);
  const sa = useSpring(a, { stiffness: 110, damping: 18, mass: 0.6 });
  const radius = useMotionValue(150);
  const sunX = useTransform([sa, radius], ([v, r]: number[]) => r * Math.cos(rad(v)));
  const sunY = useTransform([sa, radius], ([v, r]: number[]) => -r * Math.sin(rad(v)));
  const rot = useTransform(sa, v => 90 - v);
  const deg = useTransform(sa, v => `θ ${Math.round(90 - v)}°`);
  const ldrL = useTransform(sa, [20, 90, 160], [0.2, 0.55, 1]);
  const ldrR = useTransform(sa, [20, 90, 160], [1, 0.55, 0.2]);

  useEffect(() => {
    const el = ref.current!;
    const ro = new ResizeObserver(() => radius.set(Math.min(el.clientWidth * 0.4, el.clientHeight * 0.32)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!live || !inView || hover) return;
    const c = animate(a, [50, 130], { duration: 4.5, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' });
    return () => c.stop();
  }, [live, inView, hover]);

  const onMove = (e: React.PointerEvent) => {
    if (!live) return;
    const r = ref.current!.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height * 0.725);
    let ang = (Math.atan2(-dy, dx) * 180) / Math.PI;
    if (ang < 0) ang = dx >= 0 ? 20 : 160;
    a.set(Math.max(20, Math.min(160, ang)));
  };

  return (
    <div ref={ref} aria-hidden onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)} onPointerMove={onMove}
      className={`relative overflow-hidden ${className}`} style={{ ...DARK_VARS, backgroundImage: 'linear-gradient(rgb(237 235 228 / .06) 1px, transparent 1px), linear-gradient(90deg, rgb(237 235 228 / .06) 1px, transparent 1px)', backgroundSize: '32px 32px' }}>
      <div className="mono-label absolute inset-x-5 top-4 flex justify-between text-ink-2"><span>FIG. 01</span><motion.span className="tabular-nums" style={{ color: GOLD }}>{deg}</motion.span></div>

      {/* light source */}
      <div className="absolute left-1/2 top-[72.5%] h-0 w-0">
        <motion.div style={{ x: sunX, y: sunY }} className="absolute -left-4 -top-4 h-8 w-8 rounded-full" >
          <div className="h-full w-full rounded-full" style={{ background: GOLD, boxShadow: '0 0 60px 18px rgb(201 181 74 / .35)' }} />
        </motion.div>
      </div>

      {/* stand + servo */}
      <div className="absolute left-1/2 top-[72.5%] h-[16%] w-px -translate-x-1/2" style={{ background: 'rgb(201 181 74 / .6)' }} />
      <div className="absolute left-1/2 top-[88.5%] h-px w-[30%] -translate-x-1/2" style={{ background: 'rgb(201 181 74 / .6)' }} />
      <div className="ruler-x absolute bottom-5 left-5 right-5 h-1.5 opacity-50" />

      {/* panel */}
      <motion.div style={{ rotate: rot }} className="absolute left-[22%] top-[70%] h-[5%] w-[56%]">
        <div className="relative h-full w-full rounded-[2px] border" style={{ borderColor: GOLD, background: 'rgb(201 181 74 / .12)', backgroundImage: 'repeating-linear-gradient(90deg, rgb(201 181 74 / .5) 0 1px, transparent 1px 12.5%)' }}>
          <motion.span style={{ opacity: ldrL }} className="absolute -top-2 left-2 h-1.5 w-1.5 rounded-full" ><span className="block h-full w-full rounded-full" style={{ background: GOLD }} /></motion.span>
          <motion.span style={{ opacity: ldrR }} className="absolute -top-2 right-2 h-1.5 w-1.5 rounded-full" ><span className="block h-full w-full rounded-full" style={{ background: GOLD }} /></motion.span>
        </div>
      </motion.div>
      <span className="absolute left-1/2 top-[72.5%] h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: '#0d0e11', border: `1px solid ${GOLD}` }} />

      <div className="mono-label absolute inset-x-5 bottom-9 flex justify-between text-ink-2"><span>LDR·L</span><span>SERVO</span><span>LDR·R</span></div>
    </div>
  );
};

export default SolarVisual;
