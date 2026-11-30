import React from 'react';
import MediaSlot, { DARK_VARS } from '../MediaSlot';
import { RUNNING_DASHBOARD_SCREENSHOT } from '../../data/media';
import type { T } from '../../i18n';

/** Laptop with a browser window and a labelled screenshot slot (same dark card style as the Adiparagata phone frame). */
const RunDashVisual: React.FC<{ t: T; className?: string }> = ({ t, className = '' }) => (
  <div className={`relative grid place-items-center overflow-hidden ${className}`} style={{ ...DARK_VARS, backgroundImage: 'radial-gradient(ellipse at 50% 40%, rgb(201 181 74 / .14), transparent 60%)' }}>
    <div className="mono-label absolute inset-x-5 top-4 flex justify-between text-ink-2" aria-hidden><span>FIG. 02</span><span>dashboard.html</span></div>
    <div className="relative w-[84%]">
      {/* lid */}
      <div className="rounded-t-[0.9rem] border-[3px] border-b-0 p-[2%]" style={{ borderColor: 'rgb(237 235 228 / .28)', background: '#15171b' }}>
        <div className="overflow-hidden rounded-[0.35rem] border" style={{ borderColor: 'var(--line)' }}>
          {/* browser bar */}
          <div aria-hidden className="flex items-center gap-1.5 px-2.5 py-1.5" style={{ background: '#1d2025', borderBottom: '1px solid var(--line)' }}>
            {[0, 1, 2].map(k => <span key={k} className="h-1.5 w-1.5 rounded-full" style={{ background: 'rgb(237 235 228 / .28)' }} />)}
            <span className="mono-label ml-2 flex-1 rounded-sm px-2 py-0.5 text-[0.55rem] text-ink-2" style={{ background: '#15171b' }}>dashboard.html</span>
          </div>
          <MediaSlot dark src={RUNNING_DASHBOARD_SCREENSHOT} alt="" label={t.home.addScreenshot} className="aspect-[16/10] w-full" />
        </div>
      </div>
      {/* base */}
      <div aria-hidden className="relative -mx-[6%] h-2.5 rounded-b-xl" style={{ background: '#1d2025', border: '1px solid rgb(237 235 228 / .2)' }}>
        <span className="absolute left-1/2 top-0 h-1 w-[16%] -translate-x-1/2 rounded-b-md" style={{ background: 'rgb(237 235 228 / .14)' }} />
      </div>
    </div>
  </div>
);

export default RunDashVisual;
