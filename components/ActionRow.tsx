import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import Magnetic from './Magnetic';
import ResumeButton from './ResumeButton';
import { Reveal } from './Reveal';
import type { T } from '../i18n';

const ActionRow: React.FC<{ t: T; onProjects: () => void; onContact: () => void }> = ({ t, onProjects, onContact }) => (
  <section className="py-[calc(var(--section)*0.6)]">
    <Reveal className="wrap flex flex-wrap items-center justify-center gap-4">
      <Magnetic><button onClick={onProjects} className="btn btn-solid">{t.about.viewProjects}<ArrowUpRight size={18} /></button></Magnetic>
      <Magnetic><button onClick={onContact} className="btn btn-ghost">{t.nav.contacts}</button></Magnetic>
      <Magnetic><ResumeButton size="md" label={t.home.downloadResume} /></Magnetic>
    </Reveal>
  </section>
);

export default ActionRow;
