import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

interface Props { mode?: 'grid' | 'nodes'; className?: string }

/**
 * Lightweight canvas field. `grid`: cursor-reactive measurement grid with coordinate readout.
 * `nodes`: drifting circuit nodes. Loop only runs while on screen (IntersectionObserver),
 * the tab is visible, and — for the grid — while something is still moving.
 */
const FieldCanvas: React.FC<Props> = ({ mode = 'grid', className = '' }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current!;
    const host = canvas.parentElement!;
    const ctx = canvas.getContext('2d')!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const GAP = 56;
    let w = 0, h = 0, cols = 0, rows = 0, raf = 0, visible = false, running = false;
    let off = new Float32Array(0); // dx, dy per grid point
    let nodes: { x: number; y: number; vx: number; vy: number }[] = [];
    const mouse = { x: -9999, y: -9999, active: false };
    let ink = '23 24 28', acc = '176 158 58';

    const readColors = () => {
      const s = getComputedStyle(document.documentElement);
      ink = s.getPropertyValue('--ink-rgb').trim() || ink;
      acc = s.getPropertyValue('--accent-rgb').trim() || acc;
      if (!running) draw();
    };

    const resize = () => {
      w = host.clientWidth; h = host.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / GAP) + 1; rows = Math.ceil(h / GAP) + 1;
      off = new Float32Array(cols * rows * 2);
      const n = Math.max(24, Math.min(70, Math.round((w * h) / 22000)));
      nodes = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35 }));
      draw();
    };

    const step = () => {
      let energy = 0;
      if (mode === 'grid') {
        const R = 260, F = 38;
        for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
          const i = (r * cols + c) * 2, ox = c * GAP, oy = r * GAP;
          let tx = 0, ty = 0;
          if (mouse.active) {
            const dx = ox - mouse.x, dy = oy - mouse.y, d = Math.hypot(dx, dy);
            if (d < R && d > 0.01) { const f = Math.pow(1 - d / R, 2) * F; tx = (dx / d) * f; ty = (dy / d) * f; }
          }
          off[i] += (tx - off[i]) * 0.14; off[i + 1] += (ty - off[i + 1]) * 0.14;
          energy += Math.abs(off[i]) + Math.abs(off[i + 1]);
        }
      } else {
        for (const p of nodes) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
          if (mouse.active) { const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy); if (d < 140 && d > 0.01) { p.x += (dx / d) * 1.2; p.y += (dy / d) * 1.2; } }
        }
        energy = 1;
      }
      return energy;
    };

    function draw() {
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      if (mode === 'grid') {
        const P = (r: number, c: number) => { const i = (r * cols + c) * 2; return [c * GAP + off[i], r * GAP + off[i + 1]]; };
        for (const major of [false, true]) {
          ctx.strokeStyle = `rgb(${ink} / ${major ? 0.2 : 0.08})`;
          ctx.beginPath();
          for (let r = 0; r < rows; r++) if ((r % 4 === 0) === major) { const [x0, y0] = P(r, 0); ctx.moveTo(x0, y0); for (let c = 1; c < cols; c++) { const [x, y] = P(r, c); ctx.lineTo(x, y); } }
          for (let c = 0; c < cols; c++) if ((c % 4 === 0) === major) { const [x0, y0] = P(0, c); ctx.moveTo(x0, y0); for (let r = 1; r < rows; r++) { const [x, y] = P(r, c); ctx.lineTo(x, y); } }
          ctx.stroke();
        }
        if (mouse.active) {
          ctx.fillStyle = `rgb(${acc} / 0.9)`;
          for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
            const [x, y] = P(r, c), d = Math.hypot(x - mouse.x, y - mouse.y);
            if (d < 150) { ctx.beginPath(); ctx.arc(x, y, 1 + (1 - d / 150) * 2.2, 0, 6.283); ctx.fill(); }
          }
          ctx.font = '10px "JetBrains Mono", monospace';
          ctx.fillStyle = `rgb(${ink} / 0.6)`;
          ctx.fillText(`X ${String(Math.round(mouse.x)).padStart(4, '0')}  Y ${String(Math.round(mouse.y)).padStart(4, '0')}`, mouse.x + 16, mouse.y - 12);
          ctx.strokeStyle = `rgb(${acc} / 0.8)`;
          ctx.beginPath(); ctx.moveTo(mouse.x - 6, mouse.y); ctx.lineTo(mouse.x + 6, mouse.y); ctx.moveTo(mouse.x, mouse.y - 6); ctx.lineTo(mouse.x, mouse.y + 6); ctx.stroke();
        }
      } else {
        for (let i = 0; i < nodes.length; i++) {
          const a = nodes[i];
          for (let j = i + 1; j < nodes.length; j++) {
            const b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
            if (d < 150) {
              ctx.strokeStyle = `rgb(${ink} / ${0.16 * (1 - d / 150)})`;
              ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); // orthogonal "trace"
            }
          }
        }
        ctx.fillStyle = `rgb(${acc} / 0.85)`;
        for (const p of nodes) ctx.fillRect(p.x - 1.5, p.y - 1.5, 3, 3);
      }
    }

    const loop = () => {
      const e = step();
      draw();
      if (visible && !document.hidden && (e > 0.4 || mouse.active)) raf = requestAnimationFrame(loop);
      else running = false;
    };
    const kick = () => { if (!running && visible && !reduce && !document.hidden) { running = true; raf = requestAnimationFrame(loop); } };

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.active = true; kick();
    };
    const onLeave = () => { mouse.active = false; kick(); };

    const ro = new ResizeObserver(resize); ro.observe(host);
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) kick(); else { cancelAnimationFrame(raf); running = false; } }, { threshold: 0 });
    io.observe(host);
    const mo = new MutationObserver(readColors); mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const vis = () => { if (!document.hidden) kick(); };
    document.addEventListener('visibilitychange', vis);
    if (fine && !reduce) { host.addEventListener('pointermove', onMove, { passive: true }); host.addEventListener('pointerleave', onLeave); }
    readColors(); resize();
    if (mode === 'nodes') kick();

    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); mo.disconnect();
      document.removeEventListener('visibilitychange', vis);
      host.removeEventListener('pointermove', onMove); host.removeEventListener('pointerleave', onLeave);
    };
  }, [mode, reduce]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 ${className}`} />;
};

export default FieldCanvas;
