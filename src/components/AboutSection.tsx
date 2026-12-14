/*
 * Crimson Ember - About Section
 * Bio text and what-I-do cards with coral accent
 */
import { useScrollReveal } from '@/hooks/useScrollReveal';

const SERVICES = [
  {
    title: 'FRONTEND DEVELOPER',
    description: 'Building pixel-perfect, responsive interfaces',
    details: 'Crafting seamless user experiences with React, TypeScript, and modern UI frameworks. Specializing in component architecture, state management, and design system implementation from Figma to production.',
    tools: ['React.js', 'Next.js', 'TypeScript', 'Redux', 'Tailwind CSS', 'MUI', 'ShadCN', 'Figma'],
  },
  {
    title: 'FULL-STACK ENGINEER',
    description: 'End-to-end product development',
    details: 'Architecting complete applications from database to deployment. Building RESTful APIs, authentication systems, and scalable backends with Node.js, Flask, and modern databases.',
    tools: ['Node.js', 'Express.js', 'Flask', 'Python', 'MongoDB', 'PostgreSQL', 'Docker', 'Git'],
  },
];

function ServiceCard({ service, index }: { service: typeof SERVICES[0]; index: number }) {
  const { ref, isVisible } = useScrollReveal(0.2);

  return (
    <div
      ref={ref}
      className="glass-card rounded-2xl p-8 lg:p-10 transition-all duration-500 hover:border-coral/20 group relative overflow-hidden"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
        transitionDelay: `${index * 120}ms`,
      }}
    >
      {/* Subtle inner glow on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: 'radial-gradient(ellipse at top left, rgba(201,169,110,0.04) 0%, transparent 60%)' }} />

      <div className="relative z-10">
        <h3 className="font-mono text-[10px] uppercase tracking-[0.3em] mb-4" style={{ color: '#C9A96E' }}>
          {service.title}
        </h3>
        <h4 className="font-display text-xl lg:text-2xl font-bold text-white mb-5 leading-tight">
          {service.description}
        </h4>
        <p className="text-sm leading-relaxed mb-8" style={{ color: 'rgba(255,255,255,0.45)' }}>
          {service.details}
        </p>

        {/* Tools grid */}
        <div className="flex flex-wrap gap-2">
          {service.tools.map((tool) => (
            <span
              key={tool}
              className="px-3 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-wider transition-all duration-300 hover:bg-coral/10 hover:text-coral hover:border-coral/20"
              style={{
                backgroundColor: 'rgba(255,255,255,0.02)',
                color: 'rgba(255,255,255,0.45)',
                border: '1px solid rgba(255,255,255,0.04)',
              }}
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AboutSection() {
  const { ref: bioRef, isVisible: bioVisible } = useScrollReveal(0.2);

  return (
    <section id="about" className="relative py-32 lg:py-44 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <div
          ref={bioRef}
          className="flex items-center gap-4 mb-20"
          style={{
            opacity: bioVisible ? 1 : 0,
            transform: bioVisible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.8s ease-out',
          }}
        >
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#C9A96E' }} />
          <span className="font-mono text-[11px] uppercase tracking-[0.3em]" style={{ color: 'rgba(255,255,255,0.35)' }}>
            About Me
          </span>
        </div>

        {/* Bio text - dramatic two column */}
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-20 mb-28">
          <div className="lg:col-span-2">
            <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.4)' }}>
              Frontend/Fullstack developer with 2+ years shipping production React applications — 
              from independent 0-to-1 builds to team-based product development across startups.
              Skilled in React, TypeScript, Node.js, and Python with a focus on building scalable, 
              user-centric applications.
            </p>
          </div>
          <div className="lg:col-span-3">
            <p className="text-xl lg:text-2xl leading-relaxed text-white font-light tracking-[-0.01em]">
              Built production-grade web platforms as a <span style={{ color: '#C9A96E' }}>FullStack Developer</span> freelancer at MindCraft. 
              Passionate about crafting seamless user experiences and architecting robust systems.{' '}
              <em className="not-italic" style={{ color: 'rgba(255,255,255,0.5)', fontStyle: 'italic' }}>
              Clean code, better products.
              </em>
            </p>
          </div>
        </div>

        {/* What I Do heading */}
        <div className="mb-16">
          <h2 className="font-display text-[clamp(3rem,7vw,6rem)] font-bold text-white leading-[0.95]">
            WHAT <span style={{ color: 'rgba(255,255,255,0.15)' }}>I DO</span>
          </h2>
        </div>

        {/* Service cards */}
        <div className="grid md:grid-cols-2 gap-5">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
