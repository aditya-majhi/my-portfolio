/*
 * Crimson Ember - Tech Stack Section
 * Flowing grid of skill pills with hover glow effect
 */
import { useScrollReveal } from '@/hooks/useScrollReveal';

const TECH_STACK = [
  'React.js', 'Next.js', 'TypeScript', 'JavaScript', 'Redux', 'Tailwind CSS',
  'Material UI', 'ShadCN', 'Node.js', 'Express.js', 'Flask', 'Python',
  'Prisma', 'MongoDB', 'PostgreSQL', 'SQL', 'Git', 'Docker', 'HTML', 'CSS',
  'C++', 'Manifest V3', 'LangGraph', 'RAG', 'Vector DB',
];

function SkillPill({ name, index }: { name: string; index: number }) {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <span
      ref={ref}
      className="inline-flex items-center px-4 py-2.5 rounded-full text-[11px] font-mono uppercase tracking-wider transition-all duration-300 cursor-default hover:scale-105 hover:text-coral hover:border-coral/20 hover:bg-coral/5"
      data-cursor-hover
      style={{
        backgroundColor: isVisible ? 'rgba(255,255,255,0.02)' : 'transparent',
        color: isVisible ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0)',
        border: isVisible ? '1px solid rgba(255,255,255,0.04)' : '1px solid transparent',
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(8px) scale(0.95)',
        transition: `all 0.5s cubic-bezier(0.23, 1, 0.32, 1) ${index * 25}ms`,
      }}
    >
      {name}
    </span>
  );
}

export function TechStack() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal(0.2);

  return (
    <section className="relative py-28 lg:py-36 px-6 lg:px-20">
      <div className="max-w-5xl mx-auto">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#C9A96E' }} />
          <span className="font-mono text-[11px] uppercase tracking-[0.3em]" style={{ color: 'rgba(255,255,255,0.35)' }}>
            Technologies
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
          <h2 className="font-display text-[clamp(3rem,7vw,6rem)] font-bold text-white leading-[0.95]">
            Tech <span style={{ color: 'rgba(255,255,255,0.15)' }}>Stack</span>
          </h2>
        </div>

        {/* Skills grid */}
        <div className="flex flex-wrap gap-3">
          {TECH_STACK.map((tech, i) => (
            <SkillPill key={tech} name={tech} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
