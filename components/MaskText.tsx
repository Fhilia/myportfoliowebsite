import React from 'react';
import { motion } from 'motion/react';
import { DUR, EASE, STAGGER, VIEWPORT } from '../tokens';

interface Props {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  by?: 'line' | 'word';
  className?: string;
  delay?: number;
  stagger?: number;
  dur?: number;
  /** Controlled play (hero, after intro). When undefined the reveal triggers once in view. */
  play?: boolean;
}

/** Masked text reveal: each line/word slides up from behind an overflow mask. */
const MaskText: React.FC<Props> = ({ text, as = 'div', by = 'word', className = '', delay = 0, stagger = STAGGER.words, dur = DUR.slow, play }) => {
  const Tag = motion[as] as any;
  const v = { hidden: { y: '115%' }, show: (i: number) => ({ y: '0%', transition: { duration: dur, ease: EASE, delay: i * stagger } }) };
  const hasSpaces = text.includes(' ');
  const tokens = by === 'line' ? text.split('\n').map(s => s.trimEnd()) : hasSpaces ? text.split(' ') : Array.from(text);
  const control = play === undefined
    ? { initial: 'hidden', whileInView: 'show', viewport: VIEWPORT }
    : { initial: 'hidden', animate: play ? 'show' : 'hidden' };

  return (
    <Tag className={className} aria-label={text.replace(/\n/g, ' ')} {...control}>
      {tokens.map((tok, i) => (
        <React.Fragment key={i}>
          <span aria-hidden className={`${by === 'line' ? 'block' : 'inline-block'} overflow-hidden align-bottom`} style={{ paddingBottom: '0.14em', marginBottom: '-0.14em' }}>
            <motion.span variants={v} custom={i + delay / stagger} className="inline-block will-change-transform">{tok}</motion.span>
          </span>
          {by === 'word' && hasSpaces && i < tokens.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </Tag>
  );
};

export default MaskText;
