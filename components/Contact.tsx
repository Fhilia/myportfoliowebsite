import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Check, Copy, Github, Mail, MapPin, MessageCircle, MessageSquare } from 'lucide-react';
import FieldCanvas from './FieldCanvas';
import MaskText from './MaskText';
import Magnetic from './Magnetic';
import { Reveal, SectionMark, containerVariants, itemVariants } from './Reveal';
import { VIEWPORT } from '../tokens';
import type { T } from '../i18n';

interface Props { t: T; isPage?: boolean; onBack?: () => void }

const Contact: React.FC<Props> = ({ t: tr, isPage = false, onBack }) => {
  const t = tr.contact;
  const [copied, setCopied] = useState<string | null>(null);

  const contactDetails = [
    { label: t.email, value: 'fhilia.wijaya@gmail.com', href: 'mailto:fhilia.wijaya@gmail.com', isCopy: false, icon: <Mail size={20} /> },
    { label: t.whatsapp, value: '+6281119153153', href: 'https://wa.me/6281119153153', isCopy: false, icon: <MessageCircle size={20} /> },
    { label: t.wechat, value: '+8615201718399', href: null as string | null, isCopy: true, icon: <MessageSquare size={20} /> },
    { label: t.github, value: 'github.com/Fhilia', href: 'https://github.com/Fhilia', isCopy: false, icon: <Github size={20} /> },
  ];

  const handleCopy = async (value: string) => {
    try { await navigator.clipboard.writeText(value); } catch {
      const ta = document.createElement('textarea'); ta.value = value; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
    }
    setCopied(value);
    window.setTimeout(() => setCopied(c => (c === value ? null : c)), 2000);
  };

  const rowCls = 'relative flex w-full items-center justify-between gap-6 overflow-hidden py-6 text-left transition-colors duration-500 md:py-9 group-hover:text-on-accent';

  return (
    <section id="contact" className={`relative overflow-hidden border-t border-line ${isPage ? 'min-h-screen pb-section pt-40' : 'py-section'}`}>
      <FieldCanvas mode="nodes" className="opacity-70" />
      <div className="wrap relative">
        <SectionMark n="03" label={isPage ? t.connection : tr.nav.contacts} />

        <a
          href="mailto:fhilia.wijaya@gmail.com"
          data-cursor=""
          className="group mt-14 flex items-end justify-between gap-6 text-ink no-underline hover:text-ink"
        >
          <span className="relative block overflow-hidden" style={{ paddingBottom: '0.1em' }}>
            <MaskText as="h2" by="word" text={t.title} className="display t-mega block transition-transform duration-[700ms] ease-out-expo group-hover:-translate-y-[0.06em]" />
            <span aria-hidden className="absolute bottom-[0.1em] left-0 h-[3px] w-full origin-left scale-x-0 bg-accent transition-transform duration-700 ease-out-expo group-hover:scale-x-100" />
          </span>
          <span aria-hidden className="mb-3 grid h-[clamp(3.5rem,9vw,8rem)] w-[clamp(3.5rem,9vw,8rem)] shrink-0 place-items-center rounded-full border border-line-strong transition-all duration-700 ease-out-expo group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent" style={{ borderColor: 'var(--line-strong)' }}>
            <ArrowUpRight className="h-1/2 w-1/2" strokeWidth={1.5} />
          </span>
        </a>
        <Reveal delay={0.1}><p className="mt-6 max-w-xl text-lg text-ink-2 md:text-xl">{t.subtitle}</p></Reveal>

        <motion.ul initial="hidden" whileInView="visible" viewport={VIEWPORT} variants={containerVariants} className="mt-16 border-b border-line">
          {contactDetails.map((item) => {
            const done = copied === item.value;
            const inner = (
              <>
                <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-500 ease-out-expo group-hover:scale-y-100" />
                <span className="mono-label relative flex items-center gap-3">{item.icon}{item.label}</span>
                <span className="display relative text-[clamp(1.15rem,3.4vw,2.8rem)] [overflow-wrap:anywhere] transition-transform duration-500 ease-out-expo group-hover:-translate-x-2">{item.value}</span>
                <span className="mono-label relative hidden w-36 items-center justify-end gap-2 md:flex">
                  {item.isCopy ? (
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span key={done ? 'y' : 'n'} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} transition={{ duration: 0.25 }} className="flex items-center gap-2">
                        {done ? <><Check size={14} />{t.copied}</> : <><Copy size={14} />{t.clickToCopy}</>}
                      </motion.span>
                    </AnimatePresence>
                  ) : <ArrowUpRight size={18} />}
                </span>
              </>
            );
            return (
              <motion.li key={item.label} variants={itemVariants} className="group relative border-t border-line">
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className={`${rowCls} text-ink no-underline hover:text-on-accent`}>{inner}</a>
                ) : (
                  <button type="button" onClick={() => handleCopy(item.value)} className={rowCls} aria-label={`${item.label}: ${item.value}. ${t.clickToCopy}`}>{inner}</button>
                )}
              </motion.li>
            );
          })}
        </motion.ul>
        <span role="status" aria-live="polite" className="sr-only">{copied ? t.copied : ''}</span>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
          <span className="mono-label flex items-center gap-3 text-ink-2"><MapPin size={14} />{t.location}</span>
          {isPage && onBack && (
            <Magnetic><button onClick={onBack} className="btn btn-ghost group"><ArrowLeft size={18} className="transition-transform duration-500 ease-out-expo group-hover:-translate-x-1.5" />{t.backToHome}</button></Magnetic>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
