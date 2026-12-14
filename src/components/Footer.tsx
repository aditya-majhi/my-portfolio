/*
 * Crimson Ember - Footer
 * Minimal footer with logo, copyright and large marquee text
 */
import { Marquee } from './Marquee';

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 pt-8 pb-4">
      {/* Top bar */}
      <div className="px-6 lg:px-20 mb-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-display text-sm font-bold text-coral opacity-70">AM</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: 'rgba(255,255,255,0.2)' }}>
              &copy; 2026 Aditya Majhi. All rights reserved.
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: 'rgba(255,255,255,0.12)' }}>
            Designed & Built with Passion
          </span>
        </div>
      </div>

      {/* Large marquee text */}
      <div className="overflow-hidden">
        <Marquee
          text="TYPESCRIPT  •  PYTHON  •  JAVASCRIPT  •  EXPRESS.JS  •  FLASK  •  PRISMA  •  POSTGRESQL  •  GIT  •  DOCKER  •  LANGGRAPH  •  RAG  •  VECTOR DB"
          className="font-display text-[clamp(5rem,12vw,12rem)] font-bold uppercase tracking-[-0.03em] opacity-[0.04]"
          speed={45}
        />
      </div>
    </footer>
  );
}
