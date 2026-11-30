import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import ResumeButton from './ResumeButton';
import { DUR, EASE } from '../tokens';
import type { Lang, T } from '../i18n';
import type { Theme } from '../lib/hooks';

export type View = 'home' | 'projects' | 'contact';

interface Props {
  lang: Lang; setLang: (l: Lang) => void; t: T; view: View;
  go: (v: View) => void; theme: Theme; toggleTheme: () => void;
}

const Navbar: React.FC<Props> = ({ lang, setLang, t, view, go, theme, toggleTheme }) => {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, 'change', (y) => {
    const d = y - (scrollY.getPrevious() ?? 0);
    if (y < 80) setHidden(false);
    else if (d > 4 && y > 160) { setHidden(true); setOpen(false); }
    else if (d < -4) setHidden(false);
  });
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);

  const items: { id: View; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'projects', label: t.nav.projects },
    { id: 'contact', label: t.nav.contacts },
  ];
  const current = items.find(i => i.id === view)!.label;
  const nav = (e: React.MouseEvent, id: View) => { e.preventDefault(); setOpen(false); go(id); };

  return (
    <div className="pointer-events-none fixed inset-x-0 top-3 z-50 flex flex-col items-center gap-2 px-3 md:top-5">
      <motion.nav
        aria-label="Main"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: hidden ? '-150%' : 0, opacity: hidden ? 0 : 1 }}
        transition={{ duration: DUR.base, ease: EASE }}
        className="pointer-events-auto flex items-center gap-1 rounded-full border border-line bg-bg/75 p-1 backdrop-blur-xl"
      >
        <button onClick={() => setOpen(o => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={t.ui.menu} className="flex items-center gap-2 rounded-full bg-ink py-2 pl-4 pr-3 text-[13px] font-semibold text-bg md:hidden">
          {current}{open ? <X size={15} /> : <Menu size={15} />}
        </button>

        <div className="hidden items-center gap-1 md:flex">
          {items.map(it => {
            const active = view === it.id;
            return (
              <a key={it.id} href={`#${it.id}`} onClick={(e) => nav(e, it.id)} aria-current={active ? 'page' : undefined}
                className="group relative rounded-full px-5 py-2 text-sm font-semibold transition-colors no-underline"
                style={{ color: active ? 'var(--bg)' : 'var(--ink-2)' }}>
                {active && <motion.span layoutId="nav-pill" transition={{ duration: 0.5, ease: EASE }} className="absolute inset-0 rounded-full bg-ink" />}
                <span className="relative z-10">
                  {it.label}
                  {!active && <span aria-hidden className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-500 ease-out-expo group-hover:scale-x-100" />}
                </span>
              </a>
            );
          })}
        </div>

        <span aria-hidden className="mx-1 h-4 w-px bg-line" />
        <button onClick={() => setLang(lang === 'en' ? 'cn' : 'en')} aria-label={t.ui.language} className="relative flex rounded-full p-0.5 font-mono text-[11px] font-semibold">
          {(['en', 'cn'] as Lang[]).map(l => (
            <span key={l} className={`relative px-2 py-1.5 transition-colors ${lang === l ? 'text-on-accent' : 'text-ink-2'}`}>
              {lang === l && <motion.span layoutId="lang-pill" transition={{ duration: 0.4, ease: EASE }} className="absolute inset-0 rounded-full bg-accent" />}
              <span className="relative z-10">{l.toUpperCase()}</span>
            </span>
          ))}
        </button>
        <button onClick={toggleTheme} aria-label={t.ui.theme} className="grid h-9 w-9 place-items-center rounded-full text-ink-2 transition-colors hover:text-ink">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={theme} initial={{ rotate: -80, opacity: 0, scale: 0.6 }} animate={{ rotate: 0, opacity: 1, scale: 1 }} exit={{ rotate: 80, opacity: 0, scale: 0.6 }} transition={{ duration: 0.25 }}>
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </motion.span>
          </AnimatePresence>
        </button>
        <ResumeButton label={t.nav.resume} className="ml-1 hidden md:inline-flex" />
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="pointer-events-auto flex w-full max-w-sm flex-col gap-1 rounded-3xl border border-line bg-bg/90 p-3 backdrop-blur-xl md:hidden"
          >
            {items.map(it => (
              <a key={it.id} href={`#${it.id}`} onClick={(e) => nav(e, it.id)} aria-current={view === it.id ? 'page' : undefined}
                className="display flex items-center justify-between rounded-2xl px-4 py-3 text-2xl no-underline"
                style={{ color: view === it.id ? 'var(--accent-ink)' : 'var(--ink)' }}>
                {it.label}<span className="mono-label text-ink-2">0{items.indexOf(it) + 1}</span>
              </a>
            ))}
            <ResumeButton label={t.nav.resume} size="full" className="mt-2" onClick={() => setOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
