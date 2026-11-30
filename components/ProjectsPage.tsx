import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Cpu, Github, Palette } from 'lucide-react';
import MaskText from './MaskText';
import { SectionMark } from './Reveal';
import { projectsData, type Project } from '../data/projects';
import { DUR, EASE, VIEWPORT } from '../tokens';
import type { Lang, T } from '../i18n';

interface Props { onBack: () => void; lang: Lang; t: T; onOpenProject: (id: string) => void }

const ProjectsPage: React.FC<Props> = ({ onBack, lang, t, onOpenProject }) => {
  const pp = t.projectsPage;
  const [cat, setCat] = useState<'engineering' | 'design'>(() => (sessionStorage.getItem('projCat') === 'design' ? 'design' : 'engineering'));
  const list = projectsData.filter(p => p.category === cat);
  const tabs = [
    { id: 'engineering' as const, label: pp.engineering, icon: <Cpu size={15} /> },
    { id: 'design' as const, label: pp.design, icon: <Palette size={15} /> },
  ];

  return (
    <div className="min-h-screen pb-section pt-36">
      <div className="wrap">
        <button onClick={onBack} className="mono-label group mb-10 inline-flex items-center gap-2 text-ink-2 hover:text-ink">
          <ArrowLeft size={14} className="transition-transform duration-500 ease-out-expo group-hover:-translate-x-1.5" />{pp.back}
        </button>
        <SectionMark n="02" label={pp.title} />
        <div className="mt-10">
          <MaskText as="h1" className="display t-mega" text={pp.title} by="word" />
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-y border-line py-4">
          <div role="tablist" className="flex gap-1 rounded-full border border-line p-1">
            {tabs.map(tb => (
              <button key={tb.id} role="tab" aria-selected={cat === tb.id} onClick={() => { setCat(tb.id); sessionStorage.setItem('projCat', tb.id); }} className={`relative flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${cat === tb.id ? 'text-bg' : 'text-ink-2 hover:text-ink'}`}>
                {cat === tb.id && <motion.span layoutId="filter-pill" transition={{ duration: 0.5, ease: EASE }} className="absolute inset-0 rounded-full bg-ink" />}
                <span className="relative z-10 flex items-center gap-2">{tb.icon}{tb.label}</span>
              </button>
            ))}
          </div>
          <span className="mono-label tabular-nums text-ink-2">{String(list.length).padStart(2, '0')} / {String(projectsData.length).padStart(2, '0')}</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.ul key={cat} exit={{ opacity: 0, transition: { duration: 0.2 } }} className="border-b border-line">
            {list.map((p, i) => (
              <ProjectRow key={p.id} project={p} index={i} lang={lang} t={t} onOpen={() => onOpenProject(p.id)} />
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </div>
  );
};

/** One full-width text row. No images: number, title, category / year, description, tool chips, arrow. */
const ProjectRow: React.FC<{ project: Project; index: number; lang: Lang; t: T; onOpen: () => void }> = ({ project, index, lang, t, onOpen }) => {
  const reduce = useReducedMotion();
  const en = lang === 'en';
  const title = en ? project.title : project.title_cn;

  return (
    <motion.li
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: DUR.base, ease: EASE, delay: Math.min(index, 4) * 0.06 }}
      className="relative border-t border-line"
    >
      <button
        onClick={onOpen}
        data-cursor={t.ui.view}
        aria-label={`${t.projectsPage.viewDetails}: ${title}`}
        className="group relative block w-full py-7 text-left md:py-10"
      >
        {/* thin highlight line along the top of the row */}
        <span aria-hidden className="absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-700 ease-out-expo group-hover:scale-x-100 group-focus-visible:scale-x-100" />
        <span className="grid items-start gap-x-8 gap-y-3 transition-transform duration-500 ease-out-expo group-hover:translate-x-3 group-focus-visible:translate-x-3 md:grid-cols-[4.5rem_minmax(0,1fr)_auto]">
          <span aria-hidden className="mono-label tabular-nums text-ink-2 md:pt-3">{String(index + 1).padStart(2, '0')}</span>
          <span className="block min-w-0">
            <span className="mono-label flex items-center gap-3 text-ink-2">
              <span>{project.category === 'engineering' ? t.projectsPage.engineering : t.projectsPage.designShort}</span><span aria-hidden>/</span><span>{project.year}</span>
            </span>
            <span className="display mt-3 block max-w-[24ch] text-[clamp(1.75rem,3.2vw+0.4rem,3.6rem)] transition-colors duration-500 group-hover:text-accent-ink group-focus-visible:text-accent-ink">{title}</span>
            <span className="mt-4 line-clamp-2 block max-w-2xl leading-relaxed text-ink-2">{en ? project.description : project.description_cn}</span>
            <span className="mt-5 flex flex-wrap gap-2">
              {project.tags.map(tag => <span key={tag} className="mono-label rounded-full border px-3 py-1" style={{ borderColor: 'var(--line-strong)' }}>{tag}</span>)}
            </span>
          </span>
          <span aria-hidden className="mt-2 hidden h-14 w-14 shrink-0 place-items-center rounded-full border transition-all duration-700 ease-out-expo group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent group-focus-visible:rotate-45 group-focus-visible:border-accent group-focus-visible:bg-accent group-focus-visible:text-on-accent md:grid" style={{ borderColor: 'var(--line-strong)' }}>
            <ArrowUpRight size={22} strokeWidth={1.5} />
          </span>
        </span>
        {/* phone: small arrow beside the label row so the whole row still reads as a link */}
        <span aria-hidden className="absolute right-0 top-7 grid h-10 w-10 place-items-center rounded-full border transition-all duration-700 ease-out-expo group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent group-focus-visible:rotate-45 group-focus-visible:border-accent group-focus-visible:bg-accent group-focus-visible:text-on-accent md:hidden" style={{ borderColor: 'var(--line-strong)' }}>
          <ArrowUpRight size={18} strokeWidth={1.5} />
        </span>
      </button>
      {/* separate link (a sibling of the row button, so no anchor/button nesting); opens GitHub without opening the project page */}
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor=""
          aria-label={`${t.projectsPage.githubFor} ${title}`}
          title={`${t.projectsPage.githubFor} ${title}`}
          className="absolute bottom-6 right-0 z-10 grid h-10 w-10 place-items-center rounded-full border text-ink-2 transition-colors duration-500 ease-out-expo hover:border-accent hover:bg-accent hover:text-on-accent focus-visible:border-accent focus-visible:bg-accent focus-visible:text-on-accent md:bottom-9 md:right-2"
          style={{ borderColor: 'var(--line-strong)' }}
        >
          <Github size={18} aria-hidden />
        </a>
      )}
    </motion.li>
  );
};

export default ProjectsPage;
