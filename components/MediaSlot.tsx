import React from 'react';
import { ImagePlus } from 'lucide-react';

export const DARK_VARS = {
  '--line': 'rgb(237 235 228 / 0.14)', '--line-strong': 'rgb(237 235 228 / 0.38)',
  '--ink': '#edebe4', '--ink-2': '#a3a2a8', '--accent-ink': '#c9b54a', '--bg-2': '#15171b',
  background: '#0d0e11', color: '#edebe4',
} as React.CSSProperties;

interface Props { src?: string; alt?: string; label: string; className?: string; dark?: boolean; position?: string }

/** Image slot: shows the photo when `src` is set, otherwise a labelled placeholder that looks intentional. */
const MediaSlot: React.FC<Props> = ({ src, alt = '', label, className = '', dark, position }) => (
  <div className={`relative overflow-hidden bg-bg-2 ${className}`} style={dark ? DARK_VARS : undefined}>
    {src ? (
      <img src={src} alt={alt} loading="lazy" decoding="async" draggable={false} className="absolute inset-0 h-full w-full object-cover" style={position ? { objectPosition: position } : undefined} />
    ) : (
      <div role="img" aria-label={label} className="absolute inset-0 grid place-items-center" style={{ backgroundImage: 'repeating-linear-gradient(135deg, var(--line) 0 1px, transparent 1px 14px)' }}>
        {['left-3 top-3 border-l border-t', 'right-3 top-3 border-r border-t', 'bottom-3 left-3 border-b border-l', 'bottom-3 right-3 border-b border-r'].map(c => (
          <span key={c} aria-hidden className={`absolute h-3 w-3 ${c}`} style={{ borderColor: 'var(--line-strong)' }} />
        ))}
        <span className="mono-label flex flex-col items-center gap-2 px-4 text-center text-ink-2"><ImagePlus size={18} strokeWidth={1.5} />{label}</span>
      </div>
    )}
  </div>
);

export default MediaSlot;
