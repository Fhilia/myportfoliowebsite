import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { getCachedThumb, renderFirstPage } from '../lib/pdf';

interface Props { url: string; alt: string; label?: string; className?: string }

/** First page of a case-study PDF as a cover. Lazy: renders only near the viewport, cached after. */
const PdfThumb: React.FC<Props> = ({ url, alt, label = '', className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [src, setSrc] = useState<string | null>(() => getCachedThumb(url));

  useEffect(() => {
    if (src) return;
    const el = ref.current!;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      renderFirstPage(url).then(setSrc).catch(() => {});
    }, { rootMargin: '250px' });
    io.observe(el);
    return () => io.disconnect();
  }, [url, src]);

  return (
    <div ref={ref} role={src ? undefined : 'img'} aria-label={src ? undefined : alt} className={`relative overflow-hidden bg-bg-2 ${className}`}>
      {/* generated cover — visible while loading or if the PDF fails */}
      <div aria-hidden className="absolute inset-0 flex flex-col justify-between p-5 text-ink-2" style={{ backgroundImage: 'linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)', backgroundSize: '32px 32px' }}>
        <span className="mono-label">{label}</span>
        <span className="display text-[clamp(2rem,6vw,4rem)] text-ink opacity-20">PDF</span>
      </div>
      {src && (
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          draggable={false}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0 h-full w-full bg-white object-cover object-top"
        />
      )}
    </div>
  );
};

export default PdfThumb;
