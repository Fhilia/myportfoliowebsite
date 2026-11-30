import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import ProjectVisual from './visuals/ProjectVisual';
import MaskText from './MaskText';
import Magnetic from './Magnetic';
import { ClipReveal, Reveal, SectionMark } from './Reveal';
import { projectsData } from '../data/projects';
import { useMediaQuery } from '../lib/hooks';
import { BREAKPOINTS, DUR, EASE } from '../tokens';
import type { Lang, T } from '../i18n';

interface Props { lang: Lang; t: T; onViewMoreClick: () => void; onProjectClick: (id: string) => void }

const Projects: React.FC<Props> = ({ lang, t, onViewMoreClick, onProjectClick }) => {
  const reduce = useReducedMotion();
  const desktop = useMediaQuery(BREAKPOINTS.lg);
  const p = t.projects;
  const items = [
    { id: 'eng-solar-tracker', title: p.p1Title, desc: p.p1Desc, tag: t.projectsPage.engineering },
    // Adiparagata ({ id: 'des-adiparagata', title: p.p2Title, desc: p.p2Desc, tag: t.projectsPage.design }) is left out of the featured list for now;
    // its data, translations and AdiVisual are kept, so adding that line back here brings it back (then set the FIG. number in RunDashVisual to 03).
    { id: 'eng-running-dashboard', title: p.p3Title, desc: p.p3Desc, tag: t.projectsPage.engineering },
  ].map(i => ({ ...i, project: projectsData.find(x => x.id === i.id)! }));

  return (
    <section id="projects" className="relative border-t border-line bg-bg-2">
      <div className="wrap pt-[var(--section)]">
        <SectionMark n="02" label={p.caseStudies} />
      </div>
      {desktop && !reduce ? <Pinned lang={lang} t={t} items={items} onViewMoreClick={onViewMoreClick} onProjectClick={onProjectClick} /> : <Stacked lang={lang} t={t} items={items} onViewMoreClick={onViewMoreClick} onProjectClick={onProjectClick} />}
    </section>
  );
};

type Item = { id: string; title: string; desc: string; tag: string; project: (typeof projectsData)[number] };
type SubProps = Props & { items: Item[] };

const Heading: React.FC<{ t: T }> = ({ t }) => (
  <MaskText as="h2" by="line" className="display t-h2" text={`${t.projects.featured}\n${t.projects.projects}`} />
);

/** Pinned storytelling: list on the left, preview swaps on the right while scroll progress drives the index. */
const Pinned: React.FC<SubProps> = ({ lang, t, items, onViewMoreClick, onProjectClick }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const prog = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  useMotionValueEvent(scrollYProgress, 'change', v => setActive(Math.min(items.length - 1, Math.max(0, Math.floor(v * items.length * 0.999)))));
  const cur = items[active];

  return (
    <div ref={ref} style={{ height: `${items.length * 90 + 40}vh` }}>
      <div className="sticky top-0 flex h-[100svh] items-center">
        <div className="wrap grid w-full items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div>
            <Heading t={t} />
            <ol className="relative mt-10 border-l border-line pl-6">
              <motion.span aria-hidden style={{ scaleY: prog }} className="absolute -left-px top-0 h-full w-px origin-top bg-accent" />
              {items.map((it, i) => (
                <li key={it.id} className="py-4">
                  <button onClick={() => onProjectClick(it.id)} className="group block w-full text-left" aria-label={it.title}>
                    <span className="mono-label text-ink-2">0{i + 1} · {it.tag}</span>
                    <span className={`display t-h3 mt-2 block transition-opacity duration-500 ${i === active ? 'opacity-100' : 'opacity-35'}`}>{it.title}</span>
                    <span className={`grid transition-[grid-template-rows,opacity] duration-700 ease-out-expo ${i === active ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                      <span className="overflow-hidden"><span className="mt-3 block max-w-md leading-relaxed text-ink-2">{it.desc}</span></span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <ViewMore label={t.projects.viewMore} onClick={onViewMoreClick} />
          </div>

          <div className="relative aspect-[4/5] max-h-[72svh] w-full justify-self-center overflow-hidden border border-line lg:max-w-[560px]" style={{ background: '#0d0e11' }}>
            <AnimatePresence initial={false}>
              <motion.div key={cur.id} initial={{ clipPath: 'inset(100% 0% 0% 0%)' }} animate={{ clipPath: 'inset(0% 0% 0% 0%)' }} transition={{ duration: DUR.slow, ease: EASE }} className="absolute inset-0">
                <ProjectVisual project={cur.project} t={t} lang={lang} className="h-full w-full" />
              </motion.div>
            </AnimatePresence>
            <button onClick={() => onProjectClick(cur.id)} data-cursor={t.ui.view} aria-label={cur.title} className="absolute bottom-4 right-4 z-10 grid h-12 w-12 place-items-center rounded-full bg-accent text-on-accent transition-transform duration-500 ease-out-expo hover:scale-110"><ArrowUpRight size={20} /></button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Stacked: React.FC<SubProps> = ({ lang, t, items, onViewMoreClick, onProjectClick }) => (
  <div className="wrap pb-[var(--section)] pt-14">
    <Heading t={t} />
    <div className="mt-12 grid gap-14 md:grid-cols-2">
      {items.map((it, i) => (
        <Reveal key={it.id} delay={i * 0.1}>
          <button onClick={() => onProjectClick(it.id)} data-cursor={t.ui.view} className="group block w-full text-left">
            <ClipReveal><div className="overflow-hidden border border-line"><ProjectVisual project={it.project} t={t} lang={lang} className="aspect-[4/5] w-full sm:aspect-[4/3]" /></div></ClipReveal>
            <span className="mono-label mt-5 block text-ink-2">0{i + 1} · {it.tag}</span>
            <span className="display t-h3 mt-2 block">{it.title}</span>
            <span className="mt-3 block max-w-lg leading-relaxed text-ink-2">{it.desc}</span>
          </button>
        </Reveal>
      ))}
    </div>
    <div className="mt-14"><ViewMore label={t.projects.viewMore} onClick={onViewMoreClick} /></div>
  </div>
);

const ViewMore: React.FC<{ label: string; onClick: () => void }> = ({ label, onClick }) => (
  <Magnetic className="mt-8">
    <button onClick={onClick} className="btn btn-ghost group">
      {label}<ArrowRight size={18} className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5" />
    </button>
  </Magnetic>
);

export default Projects;
