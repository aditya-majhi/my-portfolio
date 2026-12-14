/*
 * Crimson Ember - Navigation
 * Fixed glass-morphic nav with smooth underline animations
 */
import { useState, useEffect } from 'react';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Keep this in document order so Projects wins after Experience.
      const sections = ['about', 'experience', 'education', 'projects', 'contact'];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 200) {
          setActiveSection(id);
          return;
        }
      }
      setActiveSection('');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    const id = href.replace('#', '');
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        backgroundColor: scrolled ? 'rgba(8, 8, 12, 0.88)' : 'transparent',
        backdropFilter: scrolled ? 'blur(24px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.04)' : '1px solid transparent',
      }}
    >
      <div className="flex items-center justify-between px-6 py-4 lg:px-12">
        {/* Logo */}
        <a
          href="#"
          className="flex items-center gap-3 group"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <span className="flex items-center justify-center w-8 h-8 rounded-full bg-coral/15 text-coral font-mono text-[10px] transition-transform duration-300 group-hover:scale-110">
            AM
          </span>
          <span className="font-display text-base font-bold tracking-tight text-white/90">
            AM
          </span>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-10">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNavClick(item.href)}
              className="relative font-display text-[13px] uppercase tracking-[0.15em] py-1 transition-colors duration-300"
              style={{
                color: activeSection === item.label.toLowerCase() ? '#ffffff' : 'rgba(255,255,255,0.45)',
              }}
            >
              {item.label}
              <span
                className="absolute bottom-0 left-0 h-[1px] transition-all duration-300 ease-out"
                style={{
                  width: activeSection === item.label.toLowerCase() ? '100%' : '0%',
                  backgroundColor: '#C9A96E',
                }}
              />
            </button>
          ))}
        </div>

        {/* Desktop Resume Button */}
        <a
          href="https://drive.google.com/file/d/19pdaPq206WHYC794KPvMmM1SSjmyh1Y_/view?usp=sharing"
          target="_blank"
          rel="noreferrer"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-display uppercase tracking-[0.1em] border transition-all duration-300 hover:border-coral hover:text-coral"
          style={{
            borderColor: 'rgba(255,255,255,0.08)',
            color: 'rgba(255,255,255,0.55)',
          }}
        >
          Resume
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M7 17L17 7M17 7H7M17 7V17" />
          </svg>
        </a>

        {/* Mobile menu button */}
        <button
          className="md:hidden w-8 h-8 flex flex-col justify-center gap-1.5"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className="block w-full h-[1.5px] bg-white/60 transition-all duration-300" style={{ transform: mobileOpen ? 'rotate(45deg) translate(4px, 4px)' : 'none' }} />
          <span className="block w-full h-[1.5px] bg-white/60 transition-all duration-300" style={{ opacity: mobileOpen ? 0 : 1 }} />
          <span className="block w-full h-[1.5px] bg-white/60 transition-all duration-300" style={{ transform: mobileOpen ? 'rotate(-45deg) translate(4px, -4px)' : 'none' }} />
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 py-6 px-6" style={{ backgroundColor: 'rgba(8,8,12,0.96)', backdropFilter: 'blur(24px)', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
          <div className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.href)}
                className="text-left font-display text-sm uppercase tracking-[0.15em] py-2"
                style={{ color: 'rgba(255,255,255,0.55)' }}
              >
                {item.label}
              </button>
            ))}
            <a
              href="https://drive.google.com/file/d/19pdaPq206WHYC794KPvMmM1SSjmyh1Y_/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="font-display text-sm uppercase tracking-[0.1em] py-2"
              style={{ color: '#C9A96E' }}
            >
              Resume
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
