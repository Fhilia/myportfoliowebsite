import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, Cpu, Palette } from 'lucide-react';
import MaskText from './MaskText';
import Magnetic from './Magnetic';
import { ClipReveal, Reveal, SectionMark } from './Reveal';
import type { T } from '../i18n';

interface Props { t: T; onContactClick: () => void; onProjectsClick: () => void }

const About: React.FC<Props> = ({ t, onContactClick, onProjectsClick }) => {
  const a = t.about;
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const cardsY = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 90, reduce ? 0 : -90]);

  const cards = [
    { k: 'A1', icon: <Cpu size={22} />, title: a.engTitle, desc: a.engDesc },
    { k: 'A2', icon: <Palette size={22} />, title: a.designTitle, desc: a.designDesc },
  ];

  return (
    <section ref={ref} className="py-section relative">
      <div className="wrap">
        <SectionMark n="03" label={a.title} />
        <div className="mt-14 grid gap-x-12 gap-y-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="mono-label inline-block rounded-full border border-line px-3.5 py-1.5 text-ink-2">{a.profile}</span>
            <MaskText as="h2" text={a.heading} className="display t-h2 mt-8 max-w-[18ch]" />
            <Reveal delay={0.1}><p className="mt-10 max-w-xl text-lg leading-relaxed text-ink-2 md:text-xl">{a.desc}</p></Reveal>
            <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center gap-3">
              <Magnetic><button onClick={onContactClick} className="btn btn-solid" data-cursor="">{t.contact.title}<ArrowUpRight size={18} /></button></Magnetic>
              <Magnetic><button onClick={onProjectsClick} className="btn btn-ghost">{a.viewProjects}</button></Magnetic>
            </Reveal>
          </div>
          <motion.div style={{ y: cardsY }} className="grid content-start gap-5 lg:col-span-5 lg:mt-24">
            {cards.map((c, i) => (
              <ClipReveal key={c.k} delay={i * 0.12}>
                <article className="group relative border border-line bg-bg-2 p-8 transition-colors duration-500 hover:border-accent md:p-10">
                  <div className="flex items-start justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-bg transition-colors duration-500 group-hover:bg-accent group-hover:text-on-accent">{c.icon}</span>
                    <span className="mono-label text-ink-2">{c.k}</span>
                  </div>
                  <h3 className="display t-h3 mt-10">{c.title}</h3>
                  <p className="mt-4 max-w-md leading-relaxed text-ink-2">{c.desc}</p>
                  <span aria-hidden className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-700 ease-out-expo group-hover:scale-x-100" />
                </article>
              </ClipReveal>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
