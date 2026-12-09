/*
 * Liquid Obsidian - Scroll Progress Indicator
 * Thin vertical bar on the right edge showing scroll position
 */
import { useState, useEffect } from 'react';

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = (window.scrollY / totalHeight) * 100;
      setProgress(Math.min(100, Math.max(0, scrolled)));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed right-4 top-0 bottom-0 w-[2px] z-40 hidden lg:block">
      <div className="absolute top-0 left-0 w-full h-full bg-white/5 rounded-full" />
      <div
        className="absolute top-0 left-0 w-full rounded-full transition-all duration-150 ease-out"
        style={{
          height: `${progress}%`,
          background: 'linear-gradient(180deg, #FF4D4F, #FF8C42)',
        }}
      />
    </div>
  );
}
