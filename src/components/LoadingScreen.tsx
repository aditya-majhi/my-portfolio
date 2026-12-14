/*
 * Liquid Obsidian - Loading Screen
 * Black screen with thin progress line, then dissolve reveal
 */
import { useState, useEffect } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsExiting(true), 200);
          setTimeout(() => onComplete(), 1200);
          return 100;
        }
        return prev + Math.random() * 8 + 2;
      });
    }, 80);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      style={{
        backgroundColor: '#0a0a0a',
        transition: 'opacity 0.8s ease, visibility 0.8s ease',
        opacity: isExiting ? 0 : 1,
        visibility: isExiting ? 'hidden' : 'visible',
      }}
    >
      <div className="w-[60%] max-w-[400px] relative">
        <div className="flex items-center gap-4 mb-3">
          <span
            className="text-[10px] font-mono uppercase tracking-[0.3em]"
            style={{ color: 'rgba(255,255,255,0.5)' }}
          >
            Loading Experience
          </span>
          <span
            className="text-[10px] font-mono"
            style={{ color: 'rgba(255,255,255,0.8)' }}
          >
            {Math.min(Math.floor(progress), 100)}%
          </span>
        </div>
        <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-100 ease-out"
            style={{
              width: `${Math.min(progress, 100)}%`,
              background: 'linear-gradient(90deg, #C9A96E, #C9A96E)',
            }}
          />
        </div>
      </div>
    </div>
  );
}
