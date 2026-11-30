import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Download, Github, Globe } from 'lucide-react';
import MaskText from './MaskText';
import MediaSlot from './MediaSlot';
import { ClipReveal, Reveal } from './Reveal';
import { projectsData, type Project } from '../data/projects';
import { PROJECT_GALLERY, PROJECT_STEP_IMAGES } from '../data/media';
import { DUR, EASE, VIEWPORT } from '../tokens';
import type { Lang, T } from '../i18n';

const bullets = (s: string) => s.split('\n').map(l => l.replace(/^\s*[-•]\s*/, '')).filter(Boolean);

interface Props { project: Project; lang: Lang; t: T; onBack: () => void; onOpen: (id: string) => void }

const Block: React.FC<{ n: string; label: string; children: React.ReactNode }> = ({ n, label, children }) => (
  <section className="grid gap-x-12 gap-y-6 border-t border-line py-14 md:py-20 lg:grid-cols-12">
    <div className="mono-label text-ink-2 lg:col-span-3"><span className="text-accent-ink">{n}</span> — {label}</div>
    <div className="lg:col-span-9">{children}</div>
  </section>
);

const ProjectPage: React.FC<Props> = ({ project, lang, t, onBack, onOpen }) => {
  const pp = t.projectsPage, pj = t.projectPage;
  const en = lang === 'en';
  const title = en ? project.title : project.title_cn;
  const d = project.details;
  // "My role" is hidden completely (no placeholder) when there is no role text in the current language
  const role = ((en ? d.role : d.role_cn) ?? '').trim();
  const showRole = role !== '';
  const outcome = (en ? d.outcome : d.outcome_cn) ?? '';
  // "What I learned" is hidden completely (no placeholder) when there is no text in the current language
  const learned = ((en ? d.learned : d.learned_cn) ?? '').trim();
  // empty image slots are hidden: only images that have a src are shown (add a src in data/media.ts and it appears)
  const gallery = (PROJECT_GALLERY[project.id] ?? []).filter(g => g.src);
  const steps = bullets(en ? d.whatIDid : d.whatIDid_cn);
  const stepImgs = PROJECT_STEP_IMAGES[project.id] ?? [];
  const idx = projectsData.findIndex(p => p.id === project.id);
  const next = projectsData[(idx + 1) % projectsData.length];
  const nextTitle = en ? next.title : next.title_cn;
  const catLabel = project.category === 'engineering' ? pp.engineering : pp.designShort;
  let n = 0; const num = () => String(++n).padStart(2, '0');

  return (
    <article className="min-h-screen pt-36">
      <header className="wrap">
        <button onClick={onBack} className="mono-label group mb-10 inline-flex items-center gap-2 text-ink-2 hover:text-ink">
          <ArrowLeft size={14} className="transition-transform duration-500 ease-out-expo group-hover:-translate-x-1.5" />{pj.backToProjects}
        </button>
        <div className="mono-label flex items-center gap-3 text-ink-2"><span>{catLabel}</span><span aria-hidden>/</span><span>{project.year}</span></div>
        <MaskText as="h1" by="word" text={title} className="display t-hero mt-6 max-w-[20ch]" />
        <motion.dl initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: DUR.slow, ease: EASE, delay: 0.3 }} className={`mt-14 grid gap-8 border-y border-line py-8 sm:grid-cols-2 ${showRole ? 'lg:grid-cols-[1fr_1fr_2fr]' : 'lg:grid-cols-[1fr_3fr]'}`}>
          {showRole && <div><dt className="mono-label mb-3 text-ink-2">{pj.role}</dt><dd className="text-base leading-relaxed">{role}</dd></div>}
          <div><dt className="mono-label mb-3 text-ink-2">{pp.year}</dt><dd className="display text-2xl">{project.year}</dd></div>
          <div><dt className="mono-label mb-3 text-ink-2">{pp.tools}</dt><dd className="flex flex-wrap gap-2">{d.tools.map(x => <span key={x} className="mono-label rounded-full border px-3 py-1.5" style={{ borderColor: 'var(--line-strong)' }}>{x}</span>)}</dd></div>
        </motion.dl>
        {(project.demo || project.github) && (
          <Reveal delay={0.4} className="mt-8 flex flex-wrap gap-3">
            {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-solid"><Globe size={18} aria-hidden />{pj.openDemo}<ArrowUpRight size={18} aria-hidden /></a>}
            {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><Github size={18} aria-hidden />{pj.viewRepo}<ArrowUpRight size={18} aria-hidden /></a>}
          </Reveal>
        )}
      </header>

      <div className="wrap mt-8">
        <Block n={num()} label={pp.overview}>
          <Reveal><p className="max-w-3xl text-xl leading-relaxed md:text-2xl">{en ? d.overview : d.overview_cn}</p></Reveal>
        </Block>

        {gallery.length > 0 && (
          <Block n={num()} label={pj.gallery}>
            <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
              {gallery.map((g, i) => {
                const caption = (en ? g.caption : g.caption_cn) ?? '';
                return (
                  <li key={i}>
                    <ClipReveal delay={(i % 3) * 0.08}>
                      <div className="overflow-hidden border border-line"><MediaSlot src={g.src} alt={caption} label={t.home.addImage} className="aspect-[4/5] w-full" /></div>
                    </ClipReveal>
                    <p className="mono-label mt-3 text-ink-2">{String(i + 1).padStart(2, '0')}{caption ? ` · ${caption}` : ''}</p>
                  </li>
                );
              })}
            </ul>
          </Block>
        )}

        <Block n={num()} label={pp.whatIDid}>
          <ol className="divide-y divide-line border-y border-line">
            {steps.map((s, i) => {
              const img = stepImgs[i];
              return (
                <li key={i} className="grid items-center gap-6 py-8 md:grid-cols-12 md:gap-10">
                  <Reveal className={img ? `md:col-span-7 ${i % 2 ? 'md:order-2' : ''}` : 'md:col-span-12'}>
                    <span className="mono-label text-accent-ink">{pj.step} {String(i + 1).padStart(2, '0')}</span>
                    <p className="mt-3 max-w-3xl text-lg leading-relaxed md:text-xl">{s}</p>
                  </Reveal>
                  {img && (
                    <ClipReveal className="md:col-span-5">
                      <div className="overflow-hidden border border-line"><MediaSlot src={img} alt="" label={t.home.addImage} className="aspect-[4/3] w-full" /></div>
                    </ClipReveal>
                  )}
                </li>
              );
            })}
          </ol>
        </Block>

        {outcome && (
          <Block n={num()} label={pp.outcome}>
            <Reveal><p className="max-w-3xl text-lg leading-relaxed md:text-xl">{outcome}</p></Reveal>
          </Block>
        )}

        {learned && (
          <Block n={num()} label={pj.learned}>
            <Reveal><p className="max-w-3xl text-lg leading-relaxed md:text-xl">{learned}</p></Reveal>
          </Block>
        )}
      </div>

      <footer className="border-t border-line bg-bg-2">
        <div className="wrap py-16 md:py-24">
          <button onClick={() => onOpen(next.id)} data-cursor={t.ui.view} className="group block w-full text-left">
            <span className="mono-label text-ink-2">{pj.next} · {String(((idx + 1) % projectsData.length) + 1).padStart(2, '0')}</span>
            <span className="mt-4 flex items-end justify-between gap-6">
              <motion.span initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={VIEWPORT} transition={{ duration: DUR.slow, ease: EASE }} className="display t-h2 block max-w-[20ch] transition-transform duration-700 ease-out-expo group-hover:translate-x-3">{nextTitle}</motion.span>
              <span aria-hidden className="grid h-16 w-16 shrink-0 place-items-center rounded-full border transition-all duration-700 ease-out-expo group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent md:h-24 md:w-24" style={{ borderColor: 'var(--line-strong)' }}><ArrowUpRight size={28} strokeWidth={1.5} /></span>
            </span>
          </button>
          {project.pdfUrl && (
            <a href={project.pdfUrl} target="_blank" rel="noopener noreferrer" className="mono-label mt-14 inline-flex items-center gap-2 text-ink-2 underline-offset-4 hover:text-ink hover:underline">
              <Download size={13} aria-hidden />{pj.pdf}
            </a>
          )}
        </div>
      </footer>
    </article>
  );
};

export default ProjectPage;
