import React from 'react';
import SolarVisual from './SolarVisual';
import AdiVisual from './AdiVisual';
import RunDashVisual from './RunDashVisual';
import { DARK_VARS } from '../MediaSlot';
import type { Project } from '../../data/projects';
import type { Lang, T } from '../../i18n';

/** Spec card fallback for any project without bespoke visual material. */
const SpecCard: React.FC<{ project: Project; t: T; lang: Lang; className?: string }> = ({ project, t, lang, className = '' }) => {
  const pp = t.projectsPage, en = lang === 'en';
  const rows: [string, React.ReactNode][] = [
    [t.projectPage.role, <span className="text-ink-2">{t.projectPage.rolePlaceholder}</span>],
    [pp.tools, project.details.tools.join(' · ')],
    [pp.outcome, en ? project.details.outcome : project.details.outcome_cn],
  ];
  return (
    <div className={`flex flex-col justify-between p-6 md:p-8 ${className}`} style={DARK_VARS}>
      <div className="mono-label flex justify-between text-ink-2"><span>SPEC</span><span>{project.year}</span></div>
      <dl className="divide-y divide-line border-y border-line">
        {rows.map(([k, v]) => (
          <div key={k} className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr] sm:gap-6">
            <dt className="mono-label" style={{ color: '#c9b54a' }}>{k}</dt><dd className="text-sm leading-relaxed">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

const ProjectVisual: React.FC<{ project: Project; t: T; lang: Lang; className?: string }> = ({ project, t, lang, className }) => {
  if (project.id === 'eng-solar-tracker') return <SolarVisual className={className} />;
  if (project.id === 'des-adiparagata') return <AdiVisual t={t} className={className} />;
  if (project.id === 'eng-running-dashboard') return <RunDashVisual t={t} className={className} />;
  return <SpecCard project={project} t={t} lang={lang} className={className} />;
};

export default ProjectVisual;
