const cache = new Map<string, string>();
const inflight = new Map<string, Promise<string>>();
let lib: Promise<typeof import('pdfjs-dist')> | null = null;

// pdf.js is loaded lazily — it only downloads when a thumbnail/viewer is first needed.
export function getPdfjs() {
  lib ??= (async () => {
    const [pdfjs, worker] = await Promise.all([
      import('pdfjs-dist'),
      import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
    ]);
    pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
    return pdfjs;
  })();
  return lib;
}

export const getCachedThumb = (url: string) => cache.get(url) ?? null;

/** Renders page 1 of a PDF to a JPEG data URL (cached). */
export function renderFirstPage(url: string, width = 900): Promise<string> {
  if (cache.has(url)) return Promise.resolve(cache.get(url)!);
  if (inflight.has(url)) return inflight.get(url)!;
  const p = (async () => {
    const pdfjs = await getPdfjs();
    const doc = await pdfjs.getDocument(url).promise;
    const page = await doc.getPage(1);
    const base = page.getViewport({ scale: 1 });
    const viewport = page.getViewport({ scale: width / base.width });
    const canvas = document.createElement('canvas');
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    const ctx = canvas.getContext('2d')!;
    await page.render({ canvasContext: ctx, canvas, viewport } as any).promise;
    const src = canvas.toDataURL('image/jpeg', 0.85);
    cache.set(url, src);
    doc.destroy();
    return src;
  })();
  inflight.set(url, p);
  p.finally(() => inflight.delete(url));
  return p;
}
