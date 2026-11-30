import React from 'react';
import MediaSlot from './MediaSlot';
import MaskText from './MaskText';
import { ClipReveal, Reveal, SectionMark } from './Reveal';
import { OUTSIDE_PHOTOS } from '../data/media';
import type { T } from '../i18n';

const OutsideClass: React.FC<{ t: T }> = ({ t }) => {
  const h = t.home;
  const cards = [
    { k: 'running' as const, n: '01', label: h.running, caption: h.runningCaption, cls: 'lg:col-span-7', aspect: 'aspect-[4/3]' },
    { k: 'hiking' as const, n: '02', label: h.hiking, caption: h.hikingCaption, cls: 'lg:col-span-5 lg:mt-24', aspect: 'aspect-[4/5]' },
    { k: 'coding' as const, n: '03', label: h.coding, caption: h.codingCaption, cls: 'lg:col-span-5 lg:col-start-2', aspect: 'aspect-[16/10]' },
  ];
  return (
    <section className="py-section">
      <div className="wrap">
        <SectionMark n="01" label={h.outside} />
        <MaskText as="h2" by="word" text={h.outside} className="display t-h2 mt-12 max-w-[14ch]" />
        <div className="mt-14 grid gap-x-8 gap-y-16 lg:grid-cols-12">
          {cards.map((c, i) => (
            <article key={c.k} className={`group col-span-12 transition-transform duration-700 ease-out-expo hover:-translate-y-1.5 ${c.cls}`}>
              <ClipReveal delay={i * 0.08}>
                <div className="overflow-hidden border border-line">
                  <MediaSlot src={OUTSIDE_PHOTOS[c.k]} alt={c.caption} label={h.addPhoto} className={`${c.aspect} w-full transition-transform duration-[1000ms] ease-out-expo group-hover:scale-[1.04]`} />
                </div>
              </ClipReveal>
              <Reveal delay={0.1}>
                <div className="mono-label mt-5 flex items-center gap-3 text-ink-2"><span>{c.n}</span><span aria-hidden className="h-px w-8 bg-line transition-all duration-700 ease-out-expo group-hover:w-16 group-hover:bg-accent" /><span>{c.label}</span></div>
                <h3 className="display t-h3 mt-3 max-w-[20ch]">{c.caption}</h3>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OutsideClass;
