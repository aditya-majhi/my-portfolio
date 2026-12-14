import { useScrollReveal } from '@/hooks/useScrollReveal';
import type { ReactNode } from 'react';

type TimelineEntry = {
  year: string;
  title: string;
  organization: string;
  description: string;
};

const EXPERIENCE: TimelineEntry[] = [
  {
    year: 'Mar-Sep 2026',
    title: 'Fullstack Developer - Freelancer',
    organization: 'MindCraft (Remote)',
    description: 'Independently architected and built a production Selenium IDE-like web platform — browser extension, Node.js backend, and Python execution service. Designed authentication, RBAC, and multi-tenant project management from scratch.',
  },
  {
    year: 'Apr 2025-Jan 2026',
    title: 'Frontend Developer - Contractor',
    organization: 'Datawise (Remote)',
    description: 'Primary frontend developer on a 3-person team, building a product for investor fundraising. Delivered pixel-perfect, responsive React.js interfaces from Figma designs, integrated Flask REST APIs, and implemented reusable component architecture.',
  },
  {
    year: '2023-24',
    title: 'React Developer - Intern',
    organization: 'WeAnalyz (Remote)',
    description: 'Worked within a 3-person engineering team to rebuild and launch the Zervise web app UI, serving 100-200 active users. Owned frontend architecture and UI implementation, then contributed to Brancs, a factory management platform.',
  },
];

const EDUCATION: TimelineEntry[] = [
  {
    year: '2021-24',
    title: 'BSc Computer Science',
    organization: 'College of Basic Science and Humanities, OUAT',
    description: 'Bachelor of Computer Science with a strong foundation in programming, algorithms, and software development.',
  },
];

function TimelineItem({ entry, index, total }: { entry: TimelineEntry; index: number; total: number }) {
  const { ref, isVisible } = useScrollReveal(0.2);
  const isCurrent = index === 0;

  return (
    <div
      ref={ref}
      className="relative flex gap-6 lg:gap-16 py-6 lg:py-8 group"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateX(0)' : 'translateX(-30px)',
        transition: `all 0.6s cubic-bezier(0.23, 1, 0.32, 1) ${index * 80}ms`,
      }}
    >
      {index < total - 1 && (
        <div className="absolute left-[48px] lg:left-[64px] top-[52px] bottom-0 w-[1px]" style={{ backgroundColor: isCurrent ? 'rgba(201,169,110,0.15)' : 'rgba(255,255,255,0.04)' }} />
      )}

      <div className="absolute left-[49px] lg:left-[65px] top-[8px] w-[2px] h-[2px] rounded-full" style={{ backgroundColor: isCurrent ? '#C9A96E' : 'rgba(255,255,255,0.2)' }} />

      <div className="w-24 lg:w-32 flex-shrink-0 pt-1">
        <span className="font-mono text-base lg:text-lg font-bold" style={{ color: isCurrent ? '#C9A96E' : 'rgba(255,255,255,0.55)' }}>
          {entry.year}
        </span>
      </div>

      <div className="flex-1 pb-6">
        <h4 className="font-display text-base lg:text-lg font-bold text-white mb-1">{entry.title}</h4>
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] mb-3 block" style={{ color: 'rgba(255,255,255,0.25)' }}>
          {entry.organization}
        </span>
        <p className="text-sm leading-relaxed max-w-lg" style={{ color: 'rgba(255,255,255,0.4)' }}>
          {entry.description}
        </p>
      </div>
    </div>
  );
}

function TimelineGroup({ id, label, title, entries }: { id: string; label: string; title: ReactNode; entries: TimelineEntry[] }) {
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal(0.2);

  return (
    <section id={id} className="relative py-28 lg:py-36 px-6 lg:px-20">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#C9A96E' }} />
          <span className="font-mono text-[11px] uppercase tracking-[0.3em]" style={{ color: 'rgba(255,255,255,0.35)' }}>
            {label}
          </span>
        </div>

        <div ref={titleRef} className="mb-20" style={{ opacity: titleVisible ? 1 : 0, transform: titleVisible ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.8s ease-out' }}>
          <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-bold text-white leading-[0.95]">
            {title}
          </h2>
        </div>

        <div>
          {entries.map((entry, index) => (
            <TimelineItem key={`${entry.year}-${entry.title}`} entry={entry} index={index} total={entries.length} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Timeline() {
  return (
    <>
      <TimelineGroup id="experience" label="Work & Experience" title={<>My work &<br /><span style={{ color: 'rgba(255,255,255,0.15)' }}>experience</span></>} entries={EXPERIENCE} />
      <TimelineGroup id="education" label="Education" title={<>My education</>} entries={EDUCATION} />
    </>
  );
}
