/*
 * Crimson Ember - Timeline Section
 * Vertical career timeline with animated entries
 */
import { useScrollReveal } from '@/hooks/useScrollReveal';

const EXPERIENCES = [
  {
    year: 'Mar-Sep 2026',
    role: 'FullStack Developer - Freelancer',
    company: 'MindCraft (Remote)',
    description: 'Independently architected and built a production Selenium IDE–like web platform — browser extension, Node.js backend, and Python execution service. Designed authentication, RBAC, and multi-tenant project management from scratch.',
  },
  {
    year: 'Apr 2025-Jan 2026',
    role: 'Frontend Developer - Contractor',
    company: 'Datawise (Remote)',
    description: 'Primary frontend developer on a 3-person team, building a product for investor fundraising. Delivered pixel-perfect, responsive React.js interfaces from Figma designs. Integrated Flask REST APIs and implemented reusable component architecture.',
  },
  {
    year: 'Aug 2024-Mar 2025',
    role: 'NIMCET Exam Preparation',
    company: 'Self-Study',
    description: 'Focused preparation for the NIMCET entrance exam, strengthening fundamentals in data structures, algorithms, and computer science theory.',
  },
  {
    year: '2023–24',
    role: 'React Developer - Intern',
    company: 'WeAnalyz (Remote)',
    description: 'Worked within a 3-person engineering team to rebuild and launch the Zervise web app UI, serving 100–200 active users. Owned frontend architecture and UI implementation for the first 5–6 months, then contributed to Brancs — a factory management platform.',
  },
  {
    year: '2021–24',
    role: 'BSc Computer Science',
    company: 'College of Basic Science and Humanities, OUAT',
    description: 'Bachelor of Computer Science from the College of Basic Science and Humanities, building a strong foundation in programming, algorithms, and software development.',
  },
];

function TimelineItem({ exp, index, total }: { exp: typeof EXPERIENCES[0]; index: number; total: number }) {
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
      {/* Timeline line */}
      {index < total - 1 && (
        <div className="absolute left-[48px] lg:left-[64px] top-[52px] bottom-0 w-[1px]" style={{ backgroundColor: isCurrent ? 'rgba(255,77,79,0.15)' : 'rgba(255,255,255,0.04)' }} />
      )}

      {/* Dot */}
      <div className="absolute left-[49px] lg:left-[65px] top-[8px] w-[2px] h-[2px] rounded-full" style={{ backgroundColor: isCurrent ? '#FF4D4F' : 'rgba(255,255,255,0.2)' }} />

      {/* Year */}
      <div className="w-24 lg:w-32 flex-shrink-0 pt-1">
        <span className="font-mono text-base lg:text-lg font-bold" style={{ color: isCurrent ? '#FF4D4F' : 'rgba(255,255,255,0.55)' }}>
          {exp.year}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 pb-6">
        <h4 className="font-display text-base lg:text-lg font-bold text-white mb-1">
          {exp.role}
        </h4>
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] mb-3 block" style={{ color: 'rgba(255,255,255,0.25)' }}>
          {exp.company}
        </span>
        <p className="text-sm leading-relaxed max-w-lg" style={{ color: 'rgba(255,255,255,0.4)' }}>
          {exp.description}
        </p>
      </div>
    </div>
  );
}

export function Timeline() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal(0.2);

  return (
    <section id="experience" className="relative py-28 lg:py-36 px-6 lg:px-20">
      <div className="max-w-4xl mx-auto">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#FF4D4F' }} />
          <span className="font-mono text-[11px] uppercase tracking-[0.3em]" style={{ color: 'rgba(255,255,255,0.35)' }}>
            Work & Experience
          </span>
        </div>

        {/* Section title */}
        <div
          ref={titleRef}
          className="mb-20"
          style={{
            opacity: titleVisible ? 1 : 0,
            transform: titleVisible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.8s ease-out',
          }}
        >
          <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-bold text-white leading-[0.95]">
            My work &<br />
            <span style={{ color: 'rgba(255,255,255,0.15)' }}>experience</span>
          </h2>
        </div>

        {/* Timeline items */}
        <div>
          {EXPERIENCES.map((exp, i) => (
            <TimelineItem key={exp.year} exp={exp} index={i} total={EXPERIENCES.length} />
          ))}
        </div>
      </div>
    </section>
  );
}
