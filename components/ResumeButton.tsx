import React from 'react';
import { Download } from 'lucide-react';
import { RESUME_PATH } from '../tokens';

/** One style for every résumé link: outlined pill + download icon. Opens the PDF in a new tab. */
const ResumeButton: React.FC<{ label: string; size?: 'sm' | 'md' | 'full'; className?: string; onClick?: () => void }> = ({ label, size = 'sm', className = '', onClick }) => {
  const s = size === 'md' ? 'btn btn-ghost' : `inline-flex items-center gap-2 rounded-full border text-[13px] font-semibold transition-colors duration-500 hover:bg-ink hover:text-bg ${size === 'full' ? 'w-full justify-center px-5 py-3.5 text-sm' : 'px-3.5 py-2'}`;
  return (
    <a href={RESUME_PATH} target="_blank" rel="noopener noreferrer" onClick={onClick} className={`${s} text-ink no-underline ${className}`} style={{ borderColor: 'var(--line-strong)' }}>
      <Download size={size === 'md' ? 18 : 15} aria-hidden />{label}
    </a>
  );
};

export default ResumeButton;
