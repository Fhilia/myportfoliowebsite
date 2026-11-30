import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';
import PdfThumb from './PdfThumb';
import PdfViewer from './PdfViewer';
import { useLenis } from './SmoothScroll';
import { DUR, EASE } from '../tokens';
import type { Project } from '../data/projects';
import type { Lang, T } from '../i18n';

const bullets = (s: string) => s.split('\n').map(l => l.replace(/^\s*[-•]\s*/, '')).filter(Boolean);

interface Props { project: Project; lang: Lang; t: T; onClose: () => void }

/** Animated case-study modal: shared-element cover (layoutId), details + PDF viewer. Esc closes. */
const CaseStudyViewer: React.FC<Props> = ({ project, lang, t, onClose }) => {
  const lenis = useLenis();
  const closeRef = useRef<HTMLButtonElement>(null);
  const pp = t.projectsPage;
  const en = lang === 'en';
  const title = en ? project.title : project.title_cn;

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    lenis?.stop();
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', esc);
    return () => {
      window.removeEventListener('keydown', esc);
      document.body.style.overflow = '';
      lenis?.start();
      prev?.focus?.();
    };
  }, [lenis, onClose]);

  const h4 = 'mono-label mb-4 text-ink-2';
  return (
    <div className="fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-label={title}>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} onClick={onClose} className="absolute inset-0 bg-ink/50 backdrop-blur-sm" />
      <motion.div
        initial={{ y: '5%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: '4%', opacity: 0 }}
        transition={{ duration: DUR.base, ease: EASE }}
        className="absolute inset-2 grid overflow-y-auto border border-line bg-bg md:inset-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[minmax(0,1fr)] lg:overflow-hidden"
        data-lenis-prevent
      >
        <div data-lenis-prevent className="p-6 md:p-10 lg:overflow-y-auto">
          <div className="mb-8 flex items-center gap-4">
            <span className="mono-label rounded-full border border-line px-3 py-1.5 text-ink-2">{project.category === 'engineering' ? pp.engineering : pp.designShort}</span>
            <span className="mono-label text-ink-2">{project.year}</span>
            <span className="h-px flex-1 bg-line" />
            <button ref={closeRef} onClick={onClose} aria-label={pp.close} className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors hover:bg-ink hover:text-bg"><X size={16} /></button>
          </div>

          <motion.div layoutId={`cover-${project.id}`} transition={{ duration: DUR.base, ease: EASE }} className="overflow-hidden border border-line">
            <PdfThumb url={project.pdfUrl} alt={title} label={project.id} className="aspect-[16/10] w-full" />
          </motion.div>

          <motion.div initial="h" animate="s" variants={{ s: { transition: { staggerChildren: 0.08, delayChildren: 0.25 } } }}>
            {[
              <h2 key="t" className="display t-h3 mt-8">{title}</h2>,
              <section key="o" className="mt-8"><h4 className={h4}>{pp.overview}</h4><p className="text-lg leading-relaxed">{en ? project.details.overview : project.details.overview_cn}</p></section>,
              <section key="w" className="mt-8"><h4 className={h4}>{pp.whatIDid}</h4>
                <ul className="divide-y divide-line border-y border-line">
                  {bullets(en ? project.details.whatIDid : project.details.whatIDid_cn).map((b, i) => (
                    <li key={i} className="flex gap-4 py-3 leading-relaxed"><span className="mono-label pt-1 text-accent-ink">{String(i + 1).padStart(2, '0')}</span><span>{b}</span></li>
                  ))}
                </ul></section>,
              <section key="r" className="mt-8"><h4 className={h4}>{pp.outcome}</h4><p className="leading-relaxed">{en ? project.details.outcome : project.details.outcome_cn}</p></section>,
              <section key="tl" className="mt-8"><h4 className={h4}>{pp.tools}</h4><div className="flex flex-wrap gap-2">{project.details.tools.map(x => <span key={x} className="mono-label rounded-full border border-line-strong px-3 py-1.5" style={{ borderColor: 'var(--line-strong)' }}>{x}</span>)}</div></section>,
            ].map((el, i) => <motion.div key={i} variants={{ h: { opacity: 0, y: 20 }, s: { opacity: 1, y: 0, transition: { duration: DUR.base, ease: EASE } } }}>{el}</motion.div>)}
          </motion.div>
        </div>

        <div className="h-[80svh] min-h-0 border-t border-line lg:h-auto lg:border-l lg:border-t-0">
          <PdfViewer url={project.pdfUrl} t={pp as any} />
        </div>
      </motion.div>
    </div>
  );
};

export default CaseStudyViewer;
