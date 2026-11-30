import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react';
import MediaSlot from './MediaSlot';
import { BREAKPOINTS, EASE } from '../tokens';
import { useMediaQuery } from '../lib/hooks';
import { STORY_MEDIA, type StoryImage } from '../data/media';
import type { T } from '../i18n';

/* ───────────── TWEAK HERE ─────────────
   Everything timing / size related for the "A little bit about me…" story lives in STORY.
   Only transform + opacity are animated (the photo "curtain" is a scaleY overlay, not a clip-path). */
const STORY = {
  stepVh: 80,                       // scroll distance per step (title card + 4 chapters = 5 steps)
  dotDelays: [0.5, 0.85, 1.2],      // seconds, dots fade up one by one
  dotDur: 0.7,
  shrinkDur: 1.0,                   // title card → header
  textDur: 0.9,                     // chapter text roll
  textStagger: [0, 0.06, 0.18],     // delay per text block (big line, small line, media)
  curtainDur: 0.9,
  trailLabels: ['00', '05', '11', '16', '21'], // decorative KM markers, 5 evenly spaced
  trailHeight: { desktop: 52, phone: 36 },     // height of the wavy route line (stage units; scales with the stage on desktop)
  trailSamples: 160,                           // smoothness of the curve (must be a multiple of 4)
  // Desktop (≥ 1024px, BREAKPOINTS.lg): the stage is laid out once at refWidth × refHeight and then scaled as a whole
  // (one scale factor = window / ref), so every size looks identical, only bigger or smaller. Phones (< 1024px) are not scaled.
  refWidth: 1280,
  refHeight: 720,                   // short, wide windows scale by height instead so the stage still fits
  photoRatio: 4 / 3,              // default photo frame shape on desktop (width / height); override per image in STORY_MEDIA
};

/** Text sizes. Desktop sizes are fixed (the whole stage is scaled instead); phone sizes are fluid. */
const SIZES = {
  desktop: { number: '6.4rem', slot: '1.76rem', title: '6rem', heading: '4.08rem', finale: '5.12rem', small: '1.25rem' },
  phone: {
    number: 'clamp(3.5rem, 8vw, 7rem)',
    slot: 'clamp(1.125rem, 2.2vw, 1.75rem)',
    title: 'clamp(2.75rem, 7.5vw, 6rem)',
    heading: 'clamp(2.2rem, 4.6vw + 0.4rem, 5.2rem)',
    finale: 'clamp(2.2rem, 6.4vw, 6.5rem)',
    small: 'clamp(1rem, 0.5vw + 0.85rem, 1.9rem)',
  },
};
const STEPS = 5;           // 0 = title card, 1–4 = chapters
const CHAPTER_COUNT = 4;
const pad2 = (n: number) => String(n).padStart(2, '0');

/** Text that rolls up from behind a mask. state: before = waiting below, active = visible, after = left through the top. */
const Roll: React.FC<{ active: boolean; past: boolean; delay?: number; className?: string; style?: React.CSSProperties; children: React.ReactNode }> = ({ active, past, delay = 0, className, style, children }) => (
  <div className="overflow-hidden" style={{ paddingBottom: '0.14em', marginBottom: '-0.14em' }}>
    <motion.div
      className={`will-change-transform ${className ?? ''}`}
      style={style}
      initial={false}
      animate={{ y: active ? '0%' : past ? '-115%' : '115%', opacity: active ? 1 : 0 }}
      transition={{ duration: STORY.textDur, ease: EASE, delay: active ? delay : 0 }}
    >
      {children}
    </motion.div>
  </div>
);

/** Photo / tablet-frame cover: a scaleY curtain that closes and opens. */
const Curtain: React.FC<{ active: boolean; delay?: number }> = ({ active, delay = 0 }) => (
  <motion.span
    aria-hidden
    className="absolute inset-0 z-10 bg-bg"
    style={{ transformOrigin: active ? 'top' : 'bottom' }}
    initial={false}
    animate={{ scaleY: active ? 0 : 1 }}
    transition={{ duration: STORY.curtainDur, ease: EASE, delay: active ? delay : 0 }}
  />
);

/** The image's own width / height (null until it has loaded, or when there is no src). Used for the phone photo layout and the tablet screen. */
const useNaturalRatio = (src: string) => {
  const [natural, setNatural] = useState<number | null>(null);
  useEffect(() => {
    setNatural(null);
    if (!src) return;
    const im = new Image();
    im.onload = () => { if (im.naturalWidth && im.naturalHeight) setNatural(im.naturalWidth / im.naturalHeight); };
    im.src = src;
  }, [src]);
  return natural;
};

/** Frame of a fixed `ratio`, as large as fits inside its (sized) parent, centred.
    `children` may be a function of the frame's width in px (the tablet uses it to size its bezel). */
const FitFrame: React.FC<{ ratio: number; className?: string; frameStyle?: React.CSSProperties; radius?: number; children: React.ReactNode | ((w: number) => React.ReactNode) }> = ({ ratio, className = 'border border-line', frameStyle, radius, children }) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });
  useLayoutEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const read = () => setBox({ w: el.clientWidth, h: el.clientHeight });
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const w = Math.min(box.w, box.h * ratio), h = w / ratio;
  return (
    <div ref={hostRef} className="absolute inset-0 grid place-items-center">
      <div className={`relative overflow-hidden ${className}`} style={{ width: w, height: h, ...(radius ? { borderRadius: w * radius } : null), ...frameStyle }}>
        {typeof children === 'function' ? children(w) : children}
      </div>
    </div>
  );
};

/** Story photo. Desktop: one fixed landscape shape (STORY.photoRatio or the image's own ratio), cropped with object-fit: cover
    around the image's `position`. Phone: the photo's own shape (whole photo). Curtain only in the pinned version. */
const PhotoFrame: React.FC<{ media: Media; alt: string; curtain?: { active: boolean; delay: number } }> = ({ media, alt, curtain }) => {
  const desktop = useMediaQuery(BREAKPOINTS.lg);
  const natural = useNaturalRatio(desktop ? '' : media.src);
  const ratio = desktop ? media.ratio ?? STORY.photoRatio : natural ?? 4 / 3; // 4/3 = placeholder / loading shape
  return (
    <FitFrame ratio={ratio}>
      <MediaSlot src={media.src} position={media.position} alt={alt} label={media.label} className="h-full w-full" />
      {curtain && <Curtain active={curtain.active} delay={curtain.delay} />}
    </FitFrame>
  );
};

const BEZEL = 0.022;  // tablet bezel thickness, as a share of the frame's width
const CORNER = 0.035; // tablet corner radius, as a share of the frame's width

/** Tablet: rounded dark bezel, a tiny camera dot, and a screen that holds the screenshot.
    The screen takes the screenshot's own shape (read from the image's natural size on load), so the whole screenshot is visible, nothing is cropped.
    With no image yet (placeholder, or while it loads) the screen is 4 / 3. The bezel is added around the screen, and the whole frame is
    fitted inside the stage (FitFrame), so it never overflows. Everything scales with the frame, so on phones it just gets smaller. */
const TABLET_FALLBACK_RATIO = 4 / 3;
const TabletFrame: React.FC<{ src: string; position?: string; alt: string; label: string; curtain?: { active: boolean; delay: number } }> = ({ src, position, alt, label, curtain }) => {
  const ratio = useNaturalRatio(src) ?? TABLET_FALLBACK_RATIO; // screen width / height
  const outer = ratio / (1 - 2 * BEZEL + 2 * BEZEL * ratio);
  return (
    <FitFrame ratio={outer} className="border bg-bg-2" frameStyle={{ borderColor: 'var(--line-strong)' }} radius={CORNER}>
      {w => {
        const b = w * BEZEL, dot = Math.max(3, w * 0.007);
        return (
          <>
            <div className="absolute overflow-hidden" style={{ inset: b, borderRadius: Math.min(w * 0.008, 6) }}>
              <MediaSlot src={src} position={position} alt={alt} label={label} className="h-full w-full" />
            </div>
            <span aria-hidden className="absolute left-1/2 -translate-x-1/2 rounded-full bg-ink/30" style={{ top: Math.max(b / 2 - dot / 2, 1), width: dot, height: dot }} />
            {curtain && <Curtain active={curtain.active} delay={curtain.delay} />}
          </>
        );
      }}
    </FitFrame>
  );
};

type Media = StoryImage & { kind: 'photo' | 'tablet'; label: string };
type Chapter = { key: string; big: string; small?: string; media?: Media };

const useChapters = (t: T): Chapter[] => {
  const s = t.story, h = t.home;
  return [
    { key: 'running', big: s.running, media: { kind: 'photo', ...STORY_MEDIA.running, label: h.addPhoto } },
    { key: 'hiking', big: s.hiking, media: { kind: 'photo', ...STORY_MEDIA.hiking, label: h.addPhoto } },
    { key: 'building', big: s.building, media: { kind: 'tablet', ...STORY_MEDIA.building, label: h.addStoryScreen } },
    { key: 'finale', big: s.finale },
  ];
};

const Dots: React.FC = () => (
  <>
    {STORY.dotDelays.map((d, i) => (
      <motion.span
        key={i}
        aria-hidden
        className="inline-block"
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: STORY.dotDur, ease: EASE, delay: d }}
      >.</motion.span>
    ))}
  </>
);

/** Elevation profile of the run route, x and result both 0–1 (1 = high). Change these numbers to reshape the hills. */
const hill = (x: number) => {
  const e = 0.5 + 0.36 * Math.sin(Math.PI * 2 * (1.1 * x) - 0.6) + 0.12 * Math.sin(Math.PI * 2 * (2.6 * x) + 1.4);
  return Math.min(1, Math.max(0, e));
};

/** Wavy route line: dashed grey for the part not reached, gold along the same curve up to the current step,
    five hollow markers sitting on the curve (filled gold once reached), KM labels underneath. */
const Trail: React.FC<{ step: number; label: string; km: string; desktop: boolean }> = ({ step, label, km, desktop }) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  useLayoutEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const read = () => setW(el.clientWidth); // layout units, so the stage scale doesn't affect it
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const h = desktop ? STORY.trailHeight.desktop : STORY.trailHeight.phone;
  const pad = 8;
  const { d, marks } = useMemo(() => {
    const n = STORY.trailSamples;
    const pts: [number, number][] = [];
    const cum: number[] = [0];
    for (let k = 0; k <= n; k++) {
      const x = k / n;
      pts.push([x * w, pad + (1 - hill(x)) * (h - 2 * pad)]);
      if (k) cum.push(cum[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]));
    }
    const total = cum[n] || 1;
    return {
      d: 'M' + pts.map(p => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join(' L'),
      // marker i sits on the curve at x = i / 4; `frac` = how far along the line that is, for the gold progress
      marks: STORY.trailLabels.map((_, i) => { const k = (i * n) / (STEPS - 1); return { x: pts[k][0], y: pts[k][1], frac: cum[k] / total }; }),
    };
  }, [w, h]);

  return (
    <div ref={hostRef} role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={STEPS - 1} aria-valuenow={step} className="relative">
      <div className="relative" style={{ height: h }}>
        {w > 0 && (
          <svg width={w} height={h} className="absolute left-0 top-0 overflow-visible" aria-hidden>
            <path d={d} fill="none" stroke="var(--line-strong)" strokeWidth={1.5} strokeDasharray="2 6" strokeLinecap="round" />
            <motion.path
              d={d}
              fill="none"
              stroke="var(--accent)"
              strokeWidth={2}
              initial={false}
              animate={{ pathLength: marks[step].frac }}
              transition={{ duration: STORY.shrinkDur, ease: EASE }}
            />
            {marks.map((m, i) => {
              const on = step >= i;
              return (
                <motion.circle
                  key={i}
                  cx={m.x}
                  cy={m.y}
                  strokeWidth={1.5}
                  initial={false}
                  animate={{ r: on ? 6 : 5, fill: on ? 'var(--accent)' : 'var(--bg)', stroke: on ? 'var(--accent)' : 'var(--line-strong)' }}
                  transition={{ duration: 0.5, ease: EASE }}
                />
              );
            })}
          </svg>
        )}
      </div>
      <div className="relative mt-3 h-4">
        {w > 0 && marks.map((m, i) => (
          // end labels align to the edges so they never leave the screen
          <span key={i} className="mono-label absolute top-0 block w-max whitespace-nowrap text-ink-2" style={{ left: m.x, translate: i === 0 ? '0' : i === STEPS - 1 ? '-100%' : '-50%', ...(step >= i ? { color: 'var(--accent-ink)' } : null) }}>{km} {STORY.trailLabels[i]}</span>
        ))}
      </div>
    </div>
  );
};

interface Geo { x0: number; y0: number; x1: number; y1: number; s: number }
/** The stage is laid out in a canvas of w × h and scaled by `sc` to fill the window. */
interface Dim { sc: number; w: number; h: number }
const calcDim = (sw: number, sh: number, desktop: boolean): Dim => {
  const sc = desktop ? Math.min(sw / STORY.refWidth, sh / STORY.refHeight) : 1;
  return { sc, w: sw / sc, h: sh / sc };
};

/** Pinned scroll story. Step 0 = title card, steps 1–4 = chapters. */
const Pinned: React.FC<{ t: T }> = ({ t }) => {
  const s = t.story;
  const chapters = useChapters(t);
  const desktop = useMediaQuery(BREAKPOINTS.lg);
  const sz = desktop ? SIZES.desktop : SIZES.phone;
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const slotRef = useRef<HTMLSpanElement>(null);
  const [step, setStep] = useState(0);
  const [geo, setGeo] = useState<Geo | null>(null);
  const [dim, setDim] = useState<Dim>(() => calcDim(window.innerWidth, window.innerHeight, desktop));

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const toStep = (p: number) => Math.max(0, Math.min(STEPS - 1, Math.floor(p * STEPS)));
  useMotionValueEvent(scrollYProgress, 'change', p => setStep(toStep(p)));
  useEffect(() => { setStep(toStep(scrollYProgress.get())); }, [scrollYProgress]);

  // 1. size the canvas: one scale factor for the whole stage
  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const fit = () => setDim(calcDim(stage.clientWidth, stage.clientHeight, desktop));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(stage);
    return () => ro.disconnect();
  }, [desktop]);

  // 2. measure where the centred title must travel to (the header slot) and how much to scale it, in canvas units
  const place = useCallback(() => {
    const canvas = canvasRef.current, title = titleRef.current, slot = slotRef.current;
    if (!canvas || !title || !slot) return;
    const cr = canvas.getBoundingClientRect();
    const tw = title.offsetWidth, th = title.offsetHeight;
    const scale = parseFloat(getComputedStyle(slot).fontSize) / parseFloat(getComputedStyle(title).fontSize);
    slot.style.width = `${tw * scale}px`;
    slot.style.height = `${th * scale}px`;
    const r = slot.getBoundingClientRect();
    setGeo({ x0: (dim.w - tw) / 2, y0: (dim.h - th) / 2, x1: (r.left - cr.left) / dim.sc, y1: (r.top - cr.top) / dim.sc, s: scale });
  }, [dim]);

  useLayoutEffect(() => {
    place();
    document.fonts?.ready.then(place);
  }, [place, s.title, desktop]);

  // keep the last word and the dots together so the dots never wrap on their own
  const cut = s.title.lastIndexOf(' ') + 1;
  const titleHead = s.title.slice(0, cut), titleLast = s.title.slice(cut);
  const chapterNo = Math.max(step, 1);
  const onTitle = step === 0;

  return (
    <section ref={sectionRef} aria-label={t.about.title} className="relative" style={{ height: `${100 + STEPS * STORY.stepVh}svh` }}>
      <div ref={stageRef} className="sticky top-0 h-[100svh] overflow-hidden">
        <div
          ref={canvasRef}
          className="absolute left-0 top-0"
          style={{ width: dim.w, height: dim.h, transform: `scale(${dim.sc})`, transformOrigin: '0 0', ...(desktop ? { '--pad': '4rem' } as React.CSSProperties : null) }}
        >
          <div className="wrap flex h-full flex-col pb-8 pt-24 md:pt-28">
            {/* header: 01 · title slot · label, with ruler */}
            <div>
              <div className="flex items-end gap-4 border-b border-line pb-3 md:gap-6">
                <span aria-hidden className="outline-num display select-none leading-[0.8]" style={{ fontSize: sz.number }}>01</span>
                <span ref={slotRef} aria-hidden className="mb-1 block display" style={{ fontSize: sz.slot }} />
                <span className="mono-label text-ink-2 ml-auto pb-2 text-right">{t.about.title}</span>
              </div>
              <div aria-hidden className="ruler-x h-1.5 w-full opacity-60" />
            </div>

            {/* chapters */}
            <div className="relative min-h-0 flex-1">
              {chapters.map((c, i) => {
                const n = i + 1, active = step === n, past = step > n;
                const split = !!c.media;
                return (
                  <div
                    key={c.key}
                    className={`absolute inset-0 flex gap-6 py-6 md:py-8 lg:gap-16 ${split ? 'flex-col lg:flex-row lg:items-center' : 'items-center justify-center text-center'} ${active ? '' : 'pointer-events-none'}`}
                  >
                    <div className={split ? 'flex-none lg:w-[46%]' : 'w-full max-w-5xl'}>
                      <Roll active={active} past={past} delay={STORY.textStagger[0]} className="display" style={{ fontSize: split ? sz.heading : sz.finale }}>{c.big}</Roll>
                      {c.small && (
                        <div className="mt-4 md:mt-6">
                          <Roll active={active} past={past} delay={STORY.textStagger[1]} className="max-w-[28em] leading-relaxed text-ink-2" style={{ fontSize: sz.small }}>{c.small}</Roll>
                        </div>
                      )}
                    </div>
                    {c.media && (
                      <div className="relative min-h-0 flex-1 lg:h-full">
                        <motion.div
                          className="relative h-full w-full"
                          initial={false}
                          animate={{ opacity: active ? 1 : 0, y: active ? 0 : past ? -24 : 24 }}
                          transition={{ duration: STORY.textDur, ease: EASE, delay: active ? STORY.textStagger[2] : 0 }}
                        >
                          {c.media.kind === 'photo' ? (
                            <PhotoFrame media={c.media} alt={c.big} curtain={{ active, delay: STORY.textStagger[2] }} />
                          ) : (
                            <TabletFrame src={c.media.src} position={c.media.position} alt={c.big} label={c.media.label} curtain={{ active, delay: STORY.textStagger[2] }} />
                          )}
                        </motion.div>
                      </div>
                    )}
                  </div>
                );
              })}
              {/* scroll hint, title card only */}
              <motion.div
                aria-hidden
                className="mono-label absolute inset-x-0 bottom-4 flex items-center justify-center gap-3 text-ink-2"
                initial={false}
                animate={{ opacity: onTitle ? 1 : 0 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <span className="relative block h-8 w-px overflow-hidden bg-line"><span className="animate-scroll-line absolute inset-0 bg-ink" /></span>
                {t.hero.scroll}
              </motion.div>
            </div>

            {/* footer: counter (chapters only) + trail */}
            <div>
              <motion.div
                className="mono-label mb-4 flex items-center justify-between text-ink-2"
                initial={false}
                animate={{ opacity: onTitle ? 0 : 1 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <span className="tabular-nums">{pad2(chapterNo)} / {pad2(CHAPTER_COUNT)}</span>
                <span>{s.chapters[chapterNo - 1]}</span>
              </motion.div>
              <Trail step={step} label={s.trail} km={s.km} desktop={desktop} />
              <div className="h-8" aria-hidden />
            </div>
          </div>

          {/* the title: one element, centred on the title card, scales + travels into the header slot */}
          <motion.h2
            ref={titleRef}
            aria-label={`${s.title}…`}
            className="display pointer-events-none absolute left-0 top-0 z-20 w-max text-center"
            style={{ transformOrigin: '0 0', maxWidth: 'calc(100% - 2 * var(--pad))', fontSize: sz.title }}
            initial={false}
            animate={geo ? { x: onTitle ? geo.x0 : geo.x1, y: onTitle ? geo.y0 : geo.y1, scale: onTitle ? 1 : geo.s, opacity: 1 } : { opacity: 0 }}
            transition={{ duration: STORY.shrinkDur, ease: EASE }}
          >
            <span aria-hidden>{titleHead}<span className="whitespace-nowrap">{titleLast}<Dots /></span></span>
          </motion.h2>
        </div>
      </div>
    </section>
  );
};

/** Reduced motion: no pinning, no scroll animation. */
const Stacked: React.FC<{ t: T }> = ({ t }) => {
  const s = t.story;
  const chapters = useChapters(t);
  return (
    <section aria-label={t.about.title} className="py-section">
      <div className="wrap">
        <div className="flex items-end gap-4 border-b border-line pb-3 md:gap-6">
          <span aria-hidden className="outline-num display select-none text-[clamp(3.5rem,8vw,7rem)] leading-[0.8]">01</span>
          <span className="mono-label text-ink-2 ml-auto pb-2 text-right">{t.about.title}</span>
        </div>
        <div aria-hidden className="ruler-x h-1.5 w-full opacity-60" />
        <h2 className="display t-h2 mt-12">{s.title}…</h2>
        <div className="mt-16 grid gap-20">
          {chapters.map((c, i) => (
            <article key={c.key} className="grid gap-8 border-t border-line pt-8 lg:grid-cols-12 lg:gap-16">
              <div className={c.media ? 'lg:col-span-6' : 'lg:col-span-12'}>
                <p className="mono-label flex justify-between text-ink-2"><span className="tabular-nums">{pad2(i + 1)} / {pad2(CHAPTER_COUNT)}</span><span>{s.chapters[i]}</span></p>
                <p className="display t-h2 mt-6">{c.big}</p>
                {c.small && <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-2">{c.small}</p>}
              </div>
              {c.media && (
                <div className="lg:col-span-6">
                  {c.media.kind === 'photo' ? (
                    <div className="relative h-[min(34rem,75svh)]"><PhotoFrame media={c.media} alt={c.big} /></div>
                  ) : (
                    <div className="relative h-[min(30rem,70svh)]"><TabletFrame src={c.media.src} position={c.media.position} alt={c.big} label={c.media.label} /></div>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

const AboutStory: React.FC<{ t: T }> = ({ t }) => {
  const reduce = useReducedMotion();
  return reduce ? <Stacked t={t} /> : <Pinned t={t} />;
};

export default AboutStory;
