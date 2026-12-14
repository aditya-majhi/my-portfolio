import { useScrollRevealStagger } from '@/hooks/useScrollReveal';

interface Project {
  number: string;
  title: string;
  category: string;
  description: string;
  tools: string[];
  highlight?: string;
  githubUrl: string;
}

const PROJECTS: Project[] = [
  {
    number: '01',
    title: 'FlagGuard',
    category: 'AI Agents / Developer Tools',
    description: 'An AI feature-flag management agent that reviews GitHub pull requests, identifies risky changes, and proposes Flagsmith flags with human approval.',
    tools: ['AI Agents', 'GitHub API', 'Flagsmith', 'Human-in-the-loop'],
    githubUrl: 'https://github.com/aditya-majhi/FlagGuard',
  },
  {
    number: '02',
    title: 'COI Chaser',
    category: 'AI / Insurance Automation',
    description: 'An intelligent Certificate of Insurance processing agent for document ingestion, information extraction, and verification through event-driven AWS workflows.',
    tools: ['AWS', 'Document AI', 'Event-Driven', 'Automation'],
    highlight: 'In development',
    githubUrl: 'https://github.com/aditya-majhi/COI-Chaser',
  },
  {
    number: '03',
    title: 'CreditTalk',
    category: 'AI / Fintech',
    description: 'An AI borrower-interview platform using real-time transcription, speaker diarization, and structured insights to streamline credit assessment.',
    tools: ['AI Agents', 'Speech-to-Text', 'Diarization', 'LLMs'],
    githubUrl: 'https://github.com/aditya-majhi/CreditTalk',
  },
  {
    number: '04',
    title: 'FitForge AI',
    category: 'Generative AI · Health & Fitness',
    description: 'An AI fitness platform that generates personalized workout and nutrition plans based on individual goals and preferences.',
    tools: ['React.js', 'Next.js', 'Generative AI', 'Tailwind CSS'],
    highlight: 'Product Hunt Top 4',
    githubUrl: 'https://github.com/aditya-majhi/workoutly-ai',
  },
  {
    number: '05',
    title: 'Momentum',
    category: 'Mobile App · Health & Fitness',
    description: 'A fitness and habit-building app designed to help people stay consistent, track progress, and build sustainable healthy behaviours.',
    tools: ['Mobile App', 'Habit Tracking', 'Progress Tracking', 'Fitness'],
    highlight: 'In development',
    githubUrl: 'https://github.com/aditya-majhi/Momentum',
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reveal = useScrollRevealStagger(1, 0.1);

  return (
    <article
      ref={reveal.containerRef}
      className="glass-card group relative overflow-hidden rounded-xl border border-white/[0.08] transition-all duration-300 hover:-translate-y-1 hover:border-coral/30"
      style={{
        opacity: reveal.isVisible ? 1 : 0,
        transform: reveal.isVisible ? undefined : 'translateY(24px)',
        transitionDelay: `${index * 80}ms`,
      }}
    >
      <div className="h-px bg-gradient-to-r from-coral via-[#C9A96E] to-transparent opacity-80" />
      <div className="p-5 lg:p-6">
        <div className="mb-5 flex items-start justify-between gap-3">
          <span className="font-mono text-[10px] tracking-[0.2em] text-coral">{project.number}</span>
          {project.highlight && (
            <span className="rounded-full border border-coral/20 bg-coral/5 px-2 py-1 font-mono text-[9px] text-coral">
              {project.highlight}
            </span>
          )}
        </div>

        <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.2em] text-white/30">{project.category}</p>
        <h3 className="mb-3 font-display text-xl font-bold text-white">{project.title}</h3>
        <p className="mb-5 min-h-12 text-sm leading-6 text-white/45">{project.description}</p>

        <div className="mb-5 flex flex-wrap gap-1.5">
          {project.tools.map((tool) => (
            <span key={tool} className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[9px] text-white/40">
              {tool}
            </span>
          ))}
        </div>

        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-coral transition-colors hover:text-white"
        >
          View on GitHub <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}

export function WorkSection() {
  const { containerRef, isVisible: titleVisible } = useScrollRevealStagger(1, 0.2);

  return (
    <section id="projects" className="relative px-6 py-28 lg:px-20 lg:py-36">
      <div className="mx-auto max-w-7xl">
        <div
          ref={containerRef}
          className="mb-6 flex items-center gap-4"
          style={{ opacity: titleVisible ? 1 : 0, transform: titleVisible ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.8s ease-out' }}
        >
          <div className="h-2 w-2 rounded-full bg-coral" />
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/35">Selected Projects</span>
        </div>

        <h2 className="mb-14 font-display text-[clamp(3rem,7vw,6rem)] font-bold leading-[0.95] text-white">
          My <span className="text-white/15">Projects</span>
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => <ProjectCard key={project.number} project={project} index={index} />)}
        </div>

        <div className="mt-10">
          <a
            href="https://github.com/aditya-majhi"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 rounded-full border border-white/10 px-6 py-3 font-mono text-xs uppercase tracking-[0.15em] text-white/55 transition-colors duration-300 hover:border-coral/40 hover:text-coral"
          >
            Browse all GitHub projects <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
