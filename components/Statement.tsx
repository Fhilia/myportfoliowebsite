import React from 'react';
import { motion } from 'motion/react';
import MaskText from './MaskText';
import { DUR, EASE, VIEWPORT } from '../tokens';
import type { T } from '../i18n';

const Statement: React.FC<{ t: T }> = ({ t }) => (
  <section className="relative grid min-h-[80svh] place-items-center border-y border-line py-[calc(var(--section)*1.1)]">
    <div className="wrap flex flex-col items-center gap-14 text-center">
      <motion.span aria-hidden initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={VIEWPORT} transition={{ duration: 1.2, ease: EASE }} className="block h-16 w-px origin-top bg-accent" />
      <MaskText as="h2" by="word" stagger={0.14} dur={1.3} text={t.home.statement} className="display max-w-[16ch] text-[clamp(2.4rem,7.2vw,7.5rem)]" />
      <motion.span aria-hidden initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={VIEWPORT} transition={{ duration: 1.2, ease: EASE, delay: 0.9 }} className="block h-px w-24 origin-center bg-line" style={{ background: 'var(--line-strong)' }} />
    </div>
  </section>
);

export default Statement;
