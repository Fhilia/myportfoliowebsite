import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, ExternalLink, Minus, Plus, Scan } from 'lucide-react';
import { getPdfjs } from '../lib/pdf';
import type { T } from '../i18n';

const ZOOMS = [0.5, 0.75, 1, 1.25, 1.5, 2, 3];

/** Case-study PDF viewer: page controls, zoom, keyboard (←/→, +/-/0). Lazy-loads pdf.js. */
const PdfViewer: React.FC<{ url: string; t: T['projectsPage'] }> = ({ url, t }) => {
  const [doc, setDoc] = useState<any>(null);
  const [pages, setPages] = useState(0);
  const [page, setPage] = useState(1);
  const [zi, setZi] = useState(2);
  const [busy, setBusy] = useState(true);
  const [err, setErr] = useState(false);
  const [boxW, setBoxW] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const zoom = ZOOMS[zi];

  useEffect(() => {
    let dead = false, d: any;
    getPdfjs().then(l => l.getDocument(url).promise).then(x => { if (dead) return x.destroy(); d = x; setDoc(x); setPages(x.numPages); }).catch(() => !dead && setErr(true));
    return () => { dead = true; d?.destroy(); };
  }, [url]);

  useEffect(() => {
    const el = wrap.current!;
    const ro = new ResizeObserver(() => setBoxW(el.clientWidth));
    ro.observe(el); setBoxW(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!doc || !boxW) return;
    let task: any, dead = false;
    setBusy(true);
    doc.getPage(page).then((p: any) => {
      if (dead) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const base = p.getViewport({ scale: 1 });
      const css = ((boxW - 32) / base.width) * zoom;
      const vp = p.getViewport({ scale: css * dpr });
      const c = canvas.current!;
      c.width = vp.width; c.height = vp.height;
      c.style.width = `${vp.width / dpr}px`; c.style.height = `${vp.height / dpr}px`;
      task = p.render({ canvasContext: c.getContext('2d')!, canvas: c, viewport: vp });
      task.promise.then(() => !dead && setBusy(false)).catch(() => {});
    });
    return () => { dead = true; task?.cancel(); };
  }, [doc, page, zoom, boxW]);

  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setPage(p => Math.min(pages, p + 1));
      else if (e.key === 'ArrowLeft') setPage(p => Math.max(1, p - 1));
      else if (e.key === '+' || e.key === '=') setZi(z => Math.min(ZOOMS.length - 1, z + 1));
      else if (e.key === '-') setZi(z => Math.max(0, z - 1));
      else if (e.key === '0') setZi(2);
    };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [pages]);

  const btn = 'grid h-9 w-9 place-items-center rounded-full text-ink-2 transition-colors hover:bg-ink hover:text-bg disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ink-2';

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-3 py-2">
        <div className="flex items-center gap-1">
          <button className={btn} aria-label={t.prev} disabled={page <= 1} onClick={() => setPage(p => p - 1)}><ChevronLeft size={16} /></button>
          <span className="mono-label min-w-16 text-center tabular-nums" aria-live="polite">{pages ? `${page} / ${pages}` : '– / –'}</span>
          <button className={btn} aria-label={t.next} disabled={page >= pages} onClick={() => setPage(p => p + 1)}><ChevronRight size={16} /></button>
        </div>
        <div className="flex items-center gap-1">
          <button className={btn} aria-label={t.zoomOut} disabled={zi === 0} onClick={() => setZi(zi - 1)}><Minus size={16} /></button>
          <span className="mono-label min-w-12 text-center tabular-nums">{Math.round(zoom * 100)}%</span>
          <button className={btn} aria-label={t.zoomIn} disabled={zi === ZOOMS.length - 1} onClick={() => setZi(zi + 1)}><Plus size={16} /></button>
          <button className={btn} aria-label={t.fit} onClick={() => setZi(2)}><Scan size={16} /></button>
          <span aria-hidden className="mx-1 h-4 w-px bg-line" />
          <a className={btn} href={url} target="_blank" rel="noopener noreferrer" aria-label={t.viewCaseStudy}><ExternalLink size={16} /></a>
          <a className={btn} href={url} download aria-label={t.download}><Download size={16} /></a>
        </div>
      </div>
      <div ref={wrap} data-lenis-prevent tabIndex={0} className="relative min-h-0 flex-1 overflow-auto bg-bg-2 p-4">
        {err ? (
          <p className="mono-label grid h-full place-items-center text-ink-2">{t.loadError}</p>
        ) : (
          <canvas ref={canvas} className="mx-auto block bg-white shadow-[0_20px_60px_-20px_rgba(0,0,0,0.35)] transition-opacity duration-300" style={{ opacity: busy ? 0.35 : 1 }} />
        )}
        {busy && !err && <p className="mono-label absolute left-1/2 top-6 -translate-x-1/2 text-ink-2">{t.loading}</p>}
      </div>
    </div>
  );
};

export default PdfViewer;
