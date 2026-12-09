import { useScrollRevealStagger } from '@/hooks/useScrollReveal';
import { useCardTilt } from '@/hooks/useMousePosition';

interface Project {
  number: string;
  title: string;
  category: string;
  description: string;
  tools: string[];
  highlight: string;
  githubUrl: string;
}

const PROJECTS: Project[] = [
  {
    number: '01',
    title: 'FitForge',
    category: 'AI / Web App',
    description: 'AI-powered workout and diet plan generator that creates personalized fitness plans. Ranked a Top 22 Product on Product Hunt.',
    tools: ['React.js', 'Next.js', 'AI/ML', 'Tailwind CSS', 'Node.js'],
    highlight: 'Product Hunt - Top 22',
    githubUrl: 'https://github.com/aditya-majhi',
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { cardRef, tilt, isHovered } = useCardTilt();
  const reveal = useScrollRevealStagger(1, 0.1);

  return (
    <article
      ref={reveal.containerRef}
      className="relative"
      style={{
        opacity: reveal.isVisible ? 1 : 0,
        transform: reveal.isVisible ? 'translateY(0)' : 'translateY(40px)',
        transition: `all 0.6s cubic-bezier(0.23, 1, 0.32, 1) ${index * 100}ms`,
      }}
    >
      <div
        ref={cardRef}
        className="relative glass-card rounded-2xl overflow-hidden transition-all duration-300 group"
        style={{
          transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: isHovered ? 'transform 0.1s ease-out, border-color 0.3s' : 'transform 0.5s ease-out, border-color 0.3s',
        }}
      >
        <div className="h-1 bg-gradient-to-r from-coral via-[#ff8c42] to-transparent" />
        <div className="p-8 lg:p-10">
          <div className="mb-8">
            <div>
              <span className="font-mono text-xs text-coral">{project.number}</span>
              <div className="flex flex-wrap items-center gap-3 mt-3">
                <h3 className="font-display text-2xl lg:text-3xl font-bold text-white">{project.title}</h3>
                <span className="font-mono text-[10px] px-2.5 py-1 rounded-full text-coral border border-coral/20 bg-coral/5">{project.highlight}</span>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/30 mt-3">{project.category}</p>
            </div>
          </div>
          <p className="text-sm leading-7 mb-8 text-white/50">{project.description}</p>
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tools.map((tool) => (
              <span key={tool} className="px-3 py-1.5 rounded-full text-[10px] font-mono text-white/35 border border-white/10 bg-white/[0.03]">{tool}</span>
            ))}
          </div>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.15em] text-coral transition-colors hover:text-white"
          >
            GitHub profile <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export function WorkSection() {
  const { containerRef, isVisible: titleVisible } = useScrollRevealStagger(1, 0.2);

  return (
    <section id="projects" className="relative py-32 lg:py-44 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <div
          ref={containerRef}
          className="flex items-center gap-4 mb-6"
          style={{ opacity: titleVisible ? 1 : 0, transform: titleVisible ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.8s ease-out' }}
        >
          <div className="w-2 h-2 rounded-full bg-coral" />
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/35">Selected Projects</span>
        </div>

        <h2 className="font-display text-[clamp(3rem,7vw,6rem)] font-bold text-white mb-20 leading-[0.95]">
          My <span className="text-white/15">Projects</span>
        </h2>

        <div className="max-w-2xl">
          {PROJECTS.map((project, i) => <ProjectCard key={project.number} project={project} index={i} />)}
        </div>

        <div className="mt-12">
          <a
            href="https://github.com/aditya-majhi"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-white/10 text-xs font-mono uppercase tracking-[0.15em] text-white/55 transition-colors duration-300 hover:border-coral/40 hover:text-coral"
          >
            Browse all GitHub projects <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
