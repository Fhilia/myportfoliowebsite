import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import Navbar, { type View } from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Projects from './components/Projects';
import Contact from './components/Contact';
import ProjectPage from './components/ProjectPage';
import AboutStory from './components/AboutStory';
import ActionRow from './components/ActionRow';
import { projectsData } from './data/projects';
import ProjectsPage from './components/ProjectsPage';
import Cursor from './components/Cursor';
import Intro from './components/Intro';
import ScrollProgress from './components/ScrollProgress';
import { SmoothScroll, scrollToTarget, useLenis } from './components/SmoothScroll';
import { translations, type Lang } from './i18n';
import { useTheme } from './lib/hooks';
import { DUR, EASE, EASE_IN_OUT } from './tokens';

type AppView = View | 'project';
const introSeen = () => { try { return sessionStorage.getItem('intro') === '1'; } catch { return false; } };

const Shell: React.FC = () => {
  const reduce = useReducedMotion();
  const lenis = useLenis();
  const { theme, toggle } = useTheme();
  const [lang, setLang] = useState<Lang>('en');
  const [view, setView] = useState<AppView>('home');
  const [projectId, setProjectId] = useState<string | undefined>();
  const [showIntro, setShowIntro] = useState(() => !introSeen() && !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [ready, setReady] = useState(!showIntro);
  const t = translations[lang];

  const wipe = useAnimationControls();
  const busy = useRef(false);
  const pending = useRef<string | undefined>();

  useEffect(() => { document.documentElement.lang = lang === 'cn' ? 'zh-CN' : 'en'; }, [lang]);

  // Page transition: wipe up → swap view (AnimatePresence exit) → reset scroll → wipe away
  const go = useCallback(async (next: AppView, opts?: { project?: string; anchor?: string }) => {
    if (busy.current) return;
    if (next === view && next !== 'project') { scrollToTarget(lenis, opts?.anchor ? `#${opts.anchor}` : 0); return; }
    busy.current = true;
    pending.current = opts?.anchor;
    if (!reduce) await wipe.start({ y: '0%', transition: { duration: DUR.wipe, ease: EASE_IN_OUT } });
    setProjectId(opts?.project);
    setView(next);
  }, [view, lenis, reduce, wipe]);

  const onExitComplete = async () => {
    scrollToTarget(lenis, 0, true);
    window.scrollTo(0, 0);
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    if (pending.current) scrollToTarget(lenis, `#${pending.current}`, true);
    pending.current = undefined;
    if (!reduce) { await wipe.start({ y: '-100%', transition: { duration: 0.65, ease: EASE_IN_OUT } }); wipe.set({ y: '100%' }); }
    busy.current = false;
  };

  const label = view === 'home' ? t.nav.home : view === 'contact' ? t.nav.contacts : t.nav.projects;
  const project = projectsData.find(p => p.id === projectId) ?? projectsData[0];

  return (
    <>
      <Cursor />
      <ScrollProgress />
      <AnimatePresence>
        {showIntro && <Intro onDone={() => { try { sessionStorage.setItem('intro', '1'); } catch {} setReady(true); setShowIntro(false); }} />}
      </AnimatePresence>

      <Navbar lang={lang} setLang={setLang} t={t} view={view === 'project' ? 'projects' : view} go={go} theme={theme} toggleTheme={toggle} />

      <motion.div aria-hidden initial={{ y: '100%' }} animate={wipe} className="pointer-events-none fixed inset-0 z-[90] grid place-items-center bg-ink">
        <span className="display t-mega text-bg">{label}</span>
      </motion.div>

      <main id="main" className="min-h-screen">
        <AnimatePresence mode="wait" onExitComplete={onExitComplete}>
          <motion.div
            key={view === 'project' ? `project-${projectId}` : view}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0, transition: { duration: DUR.base, ease: EASE, delay: 0.05 } }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
          >
            {view === 'home' && (
              <>
                <Hero t={t} ready={ready} />
                <Marquee label={t.ui.skills} />
                <AboutStory t={t} />
                <ActionRow t={t} onProjects={() => go('projects')} onContact={() => go('contact')} />
                <Projects lang={lang} t={t} onViewMoreClick={() => go('projects')} onProjectClick={(id) => go('project', { project: id })} />
                <Contact t={t} onBack={() => go('home')} />
              </>
            )}
            {view === 'projects' && <ProjectsPage t={t} lang={lang} onBack={() => go('home')} onOpenProject={(id) => go('project', { project: id })} />}
            {view === 'project' && <ProjectPage project={project} lang={lang} t={t} onBack={() => go('projects')} onOpen={(id) => go('project', { project: id })} />}
            {view === 'contact' && <Contact t={t} isPage onBack={() => go('home')} />}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="border-t border-line">
        <div className="wrap mono-label flex flex-wrap items-center justify-between gap-4 py-8 text-ink-2">
          <p>&copy; {new Date().getFullYear()} Fhilia Wijaya. {t.footer}</p>
          <button onClick={() => scrollToTarget(lenis, 0)} className="group inline-flex items-center gap-2 hover:text-ink">
            {t.ui.top}<ArrowUp size={14} className="transition-transform duration-500 ease-out-expo group-hover:-translate-y-1" />
          </button>
        </div>
      </footer>
    </>
  );
};

const App: React.FC = () => (
  <SmoothScroll>
    <Shell />
  </SmoothScroll>
);

export default App;
