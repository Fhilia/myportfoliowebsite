import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import FieldCanvas from './FieldCanvas';
import MaskText from './MaskText';
import { DUR, EASE } from '../tokens';
import type { T } from '../i18n';

/** Vertical slot-machine roll. A hidden sizer keeps the width of the longest word. */
const WordRoll: React.FC<{ words: string[] }> = ({ words }) => {
  const reduce = useReducedMotion();
  const list = [...words, words[0]];
  const [i, setI] = useState(0);
  const [snap, setSnap] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => { setSnap(false); setI(p => p + 1); }, 2300);
    return () => clearInterval(id);
  }, [reduce, words]);

  useEffect(() => { setI(0); setSnap(true); }, [words]);

  return (
    <span className="relative inline-block overflow-clip align-baseline text-accent-ink" style={{ height: '1.15em' }} aria-live="off">
      <span className="invisible grid" aria-hidden>
        {words.map(w => <span key={w} className="col-start-1 row-start-1 whitespace-nowrap pr-1">{w}</span>)}
      </span>
      <motion.span
        className="absolute left-0 top-0 flex flex-col will-change-transform"
        animate={{ y: `${-i * 1.15}em` }}
        transition={snap ? { duration: 0 } : { duration: DUR.base, ease: EASE }}
        onAnimationComplete={() => { if (i >= words.length) { setSnap(true); setI(0); } }}
      >
        {list.map((w, k) => <span key={k} className="whitespace-nowrap" style={{ height: '1.15em' }}>{reduce ? (k === 0 ? w : null) : w}</span>)}
      </motion.span>
      <span className="sr-only">{words[i % words.length]}</span>
    </span>
  );
};

const Hero: React.FC<{ t: T; ready: boolean }> = ({ t, ready }) => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -150]);
  const textO = useTransform(scrollYProgress, [0, 0.75], [1, reduce ? 1 : 0]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 140]);
  const bgS = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.12]);

  return (
    <section id="home" ref={ref} className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-14 pt-36">
      <motion.div style={{ y: bgY, scale: bgS }} className="absolute inset-0"><FieldCanvas mode="grid" /></motion.div>
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_70%,transparent_30%,var(--bg)_100%)] opacity-70" />

      {/* measurement details */}
      <div aria-hidden className="ruler-y absolute bottom-0 left-3 top-24 hidden w-2 opacity-60 md:block" />
      <div className="mono-label absolute inset-x-0 top-24 text-ink-2">
        <div className="wrap flex justify-between">
          <span>ECE / SJTU</span>
          <span className="hidden sm:inline">31°N 121°E</span>
          <span>FIG. 00 — 56px grid</span>
        </div>
      </div>

      <motion.div style={{ y: textY, opacity: textO }} className="wrap pointer-events-none relative z-10">
        <MaskText as="h1" by="line" play={ready} delay={0.05} className="display t-hero max-w-[16ch] md:max-w-none" text={t.hero.greeting} />
        <motion.p initial={{ opacity: 0, y: 12 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ duration: DUR.base, ease: EASE, delay: 0.45 }} className="mono-label mt-6 text-ink-2">{t.hero.origin}</motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: DUR.base, ease: EASE, delay: 0.55 }}
          className="mt-8 flex flex-wrap items-baseline gap-x-5 gap-y-1 md:mt-12"
        >
          <span className="mono-label text-ink-2">{t.hero.focusingOn}</span>
          <span className="display text-[clamp(1.6rem,3.4vw,3.2rem)]"><WordRoll words={t.hero.words} /></span>
        </motion.div>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 1, duration: DUR.slow }} className="wrap mono-label relative z-10 mt-12 flex items-center gap-3 text-ink-2">
        <span className="relative block h-10 w-px overflow-hidden bg-line"><span className="animate-scroll-line absolute inset-0 bg-ink" /></span>
        {t.hero.scroll}
      </motion.div>
    </section>
  );
};

export default Hero;
