/*
 * Crimson Ember - Contact Section
 * Large "LET'S TALK" text with magnetic button effect
 */
import { useEffect, useRef, useState } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

function MagneticButton({ children, href }: { children: React.ReactNode; href: string }) {
  const btnRef = useRef<HTMLAnchorElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      setOffset({ x: x * 0.3, y: y * 0.3 });
    };

    const handleMouseLeave = () => {
      setOffset({ x: 0, y: 0 });
    };

    btn.addEventListener('mousemove', handleMouseMove);
    btn.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      btn.removeEventListener('mousemove', handleMouseMove);
      btn.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <a
      ref={btnRef}
      href={href}
      className="inline-flex items-center gap-3 px-10 py-5 rounded-full font-display text-sm uppercase tracking-[0.15em] transition-all duration-200 active:scale-[0.97] hover:shadow-lg"
      style={{
        transform: `translate(${offset.x}px, ${offset.y}px)`,
        backgroundColor: '#C9A96E',
        color: '#000000',
      }}
    >
      {children}
    </a>
  );
}

export function ContactSection() {
  const { ref: sectionRef, isVisible } = useScrollReveal(0.1);

  return (
    <section id="contact" className="relative py-32 lg:py-48 px-6 lg:px-20">
      {/* Ambient glow behind heading */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(201,169,110,0.04) 0%, transparent 60%)',
          filter: 'blur(80px)',
        }}
      />

      <div
        ref={sectionRef}
        className="max-w-5xl mx-auto text-center relative z-10"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
          transition: 'all 0.8s ease-out',
        }}
      >
        {/* Section label */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#C9A96E' }} />
          <span className="font-mono text-[11px] uppercase tracking-[0.3em]" style={{ color: 'rgba(255,255,255,0.35)' }}>
            Get In Touch
          </span>
        </div>

        {/* Large heading */}
        <h2 className="font-display text-[clamp(4rem,14vw,12rem)] font-bold leading-[0.85] tracking-[-0.04em] mb-12">
          <span className="block text-white">LET'S</span>
          <span className="block" style={{ color: '#C9A96E' }}>BUILD.</span>
        </h2>

        <p className="text-base lg:text-lg mb-16 max-w-md mx-auto" style={{ color: 'rgba(255,255,255,0.4)' }}>
          Have a project in mind? Let's build something extraordinary together.
        </p>

        {/* Magnetic CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
          <MagneticButton href="mailto:majhi2723@gmail.com">
            Hire Me
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </MagneticButton>
          <a
            href="mailto:majhi2723@gmail.com"
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full font-display text-sm uppercase tracking-[0.15em] border transition-all duration-300 hover:border-coral/40 hover:text-coral"
            style={{
              borderColor: 'rgba(255,255,255,0.1)',
              color: 'rgba(255,255,255,0.55)',
            }}
          >
            Say Hello
          </a>
        </div>

        {/* Email */}
        <div className="mb-8">
          <a
            href="mailto:majhi2723@gmail.com"
            className="font-mono text-xs tracking-wider transition-colors duration-300 hover:text-coral"
            style={{ color: 'rgba(255,255,255,0.3)' }}
          >
            majhi2723@gmail.com
          </a>
        </div>

        <div className="mb-12">
          <span className="font-mono text-xs tracking-wider" style={{ color: 'rgba(255,255,255,0.2)' }}>
            +91 8260930315
          </span>
        </div>

        {/* Social links */}
        <div className="flex items-center justify-center gap-8">
          {[
            { label: 'Github', url: 'https://github.com/aditya-majhi' },
            { label: 'LinkedIn', url: 'https://in.linkedin.com/in/aditya-majhi-936674220' },
          ].map((social) => (
            <a
              key={social.label}
              href={social.url}
              className="font-mono text-[10px] uppercase tracking-[0.15em] transition-colors duration-300 hover:text-coral"
              style={{ color: 'rgba(255,255,255,0.25)' }}
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
