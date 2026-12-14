/*
 * Crimson Ember - Unique Custom Cursor
 * Trailing trail effect with morphing crosshair design
 * Features: particle trail, crosshair lines, context-aware morphing
 * Color: Inverts to white on red/coral backgrounds for visibility
 */
import { useEffect, useRef, useState } from 'react';

interface TrailPoint {
  x: number;
  y: number;
  age: number;
  size: number;
}

// Check if an element or its ancestors have a champagne-gold background
function hasRedBackground(el: HTMLElement): boolean {
  const cursor = el;
  let current: HTMLElement | null = cursor;
  while (current && current !== document.body) {
    const style = window.getComputedStyle(current);
    const bgColor = style.backgroundColor;
    // Check for the champagne-gold accent background
    if (
      bgColor.includes('201, 169, 110') ||
      bgColor.includes('rgb(201, 169, 110)') ||
      bgColor === 'rgb(201, 169, 110)'
    ) {
      return true;
    }
    // Check computed color for the champagne-gold hex
    if (bgColor.includes('c9a96e') || bgColor.includes('C9A96E')) {
      return true;
    }
    current = current.parentElement;
  }
  return false;
}

export function CustomCursor() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [isOnRed, setIsOnRed] = useState(false);
  const trailRef = useRef<TrailPoint[]>([]);
  const [trail, setTrail] = useState<TrailPoint[]>([]);
  const rafRef = useRef<number>(0);

  // Determine if cursor should use light color (on red background) or dark color
  const accentColor = isOnRed ? '#ffffff' : '#C9A96E';
  const trailColor = isOnRed ? [255, 255, 255] : [201, 169, 110];

  // Track mouse position with smooth trailing
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const point = { x: e.clientX, y: e.clientY, age: 0, size: 0 };
      trailRef.current = [...trailRef.current.slice(-20), point];
      setMousePos({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleClick = () => {
      setIsClicking(true);
      setTimeout(() => setIsClicking(false), 300);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = !!(
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.closest('[data-cursor-hover]') ||
        target.dataset.cursorHover !== undefined
      );

      setIsHovering(isInteractive);
      setIsOnRed(isInteractive && hasRedBackground(target));

      // Set context text for interactive elements
      const link = target.closest('a') as HTMLAnchorElement | null;
      const btn = target.closest('button') as HTMLButtonElement | null;
      const hoverTarget = target.closest('[data-cursor-hover]') as HTMLElement | null;
      if (link?.href) {
        const href = link.href;
        if (href.includes('mailto:')) setCursorText('MAIL');
        else if (href.includes('github')) setCursorText('GITHUB');
        else if (href.includes('linkedin')) setCursorText('LINKEDIN');
        else if (href.includes('#work') || href.includes('work')) setCursorText('VIEW');
        else if (href.includes('#contact') || href.includes('contact')) setCursorText('TALK');
        else setCursorText('OPEN');
      } else if (btn) {
        const text = btn.textContent?.trim().toUpperCase() || 'CLICK';
        setCursorText(text);
      } else if (hoverTarget?.dataset.cursorText) {
        setCursorText(hoverTarget.dataset.cursorText || 'VIEW');
      } else {
        setCursorText('');
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
      setIsHovering(false);
      setCursorText('');
      setIsOnRed(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isVisible]);

  // Animate trail decay
  useEffect(() => {
    const animate = () => {
      trailRef.current = trailRef.current
        .map((p) => ({ ...p, age: p.age + 1, size: Math.max(1, p.size) }))
        .filter((p) => p.age < 12);

      if (trailRef.current.length > 0) {
        trailRef.current[trailRef.current.length - 1].size = isHovering ? 24 : 8;
        for (let i = trailRef.current.length - 2; i >= 0; i--) {
          trailRef.current[i].size = trailRef.current[i].size * 0.7;
        }
      }

      setTrail([...trailRef.current]);
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [isHovering]);

  if (!isVisible) return null;

  const lineLength = isHovering ? 30 : 18;
  const dotSize = isHovering ? 6 : 3;

  return (
    <>
      {/* Trail particles */}
      {trail.map((point, i) => {
        const alpha = (1 - point.age / 12) * 0.3;
        const size = point.size * (1 - point.age / 12);
        return (
          <div
            key={`${i}-${point.age}`}
            className="fixed pointer-events-none rounded-full"
            style={{
              left: point.x,
              top: point.y,
              width: size,
              height: size,
              transform: 'translate(-50%, -50%)',
              backgroundColor: isHovering
                ? `rgba(${trailColor[0]}, ${trailColor[1]}, ${trailColor[2]}, ${alpha})`
                : `rgba(255, 255, 255, ${alpha * 0.5})`,
              filter: isHovering ? 'blur(1px)' : 'none',
            }}
          />
        );
      })}

      {/* Crosshair lines - horizontal */}
      <div
        className="fixed pointer-events-none z-[10000]"
        style={{
          left: mousePos.x - lineLength,
          top: mousePos.y - 0.5,
          width: lineLength * 2,
          height: 1,
          backgroundColor: isHovering ? accentColor : 'rgba(255,255,255,0.6)',
          transition: 'width 0.2s cubic-bezier(0.23, 1, 0.32, 1), background-color 0.2s',
          transform: isClicking ? 'scaleX(1.5)' : 'scaleX(1)',
          transformOrigin: 'center',
        }}
      />

      {/* Crosshair lines - vertical */}
      <div
        className="fixed pointer-events-none z-[10000]"
        style={{
          left: mousePos.x - 0.5,
          top: mousePos.y - lineLength,
          width: 1,
          height: lineLength * 2,
          backgroundColor: isHovering ? accentColor : 'rgba(255,255,255,0.6)',
          transition: 'height 0.2s cubic-bezier(0.23, 1, 0.32, 1), background-color 0.2s',
          transform: isClicking ? 'scaleY(1.5)' : 'scaleY(1)',
          transformOrigin: 'center',
        }}
      />

      {/* Center dot */}
      <div
        className="fixed pointer-events-none z-[10001]"
        style={{
          left: mousePos.x,
          top: mousePos.y,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <div
          className="rounded-full transition-all duration-200"
          style={{
            width: dotSize,
            height: dotSize,
            backgroundColor: isHovering ? accentColor : 'rgba(255,255,255,0.9)',
            boxShadow: isHovering ? `0 0 12px ${isOnRed ? 'rgba(255,255,255,0.6)' : 'rgba(201,169,110,0.6)'}` : 'none',
          }}
        />
      </div>

      {/* Corner brackets on hover */}
      {isHovering && (
        <>
          {/* Top-left */}
          <div
            className="fixed pointer-events-none z-[10000]"
            style={{
              left: mousePos.x - 20,
              top: mousePos.y - 20,
              width: 8,
              height: 8,
              borderTop: `1.5px solid ${accentColor}`,
              borderLeft: `1.5px solid ${accentColor}`,
              transition: 'all 0.2s ease-out',
            }}
          />
          {/* Top-right */}
          <div
            className="fixed pointer-events-none z-[10000]"
            style={{
              left: mousePos.x + 12,
              top: mousePos.y - 20,
              width: 8,
              height: 8,
              borderTop: `1.5px solid ${accentColor}`,
              borderRight: `1.5px solid ${accentColor}`,
              transition: 'all 0.2s ease-out',
            }}
          />
          {/* Bottom-left */}
          <div
            className="fixed pointer-events-none z-[10000]"
            style={{
              left: mousePos.x - 20,
              top: mousePos.y + 12,
              width: 8,
              height: 8,
              borderBottom: `1.5px solid ${accentColor}`,
              borderLeft: `1.5px solid ${accentColor}`,
              transition: 'all 0.2s ease-out',
            }}
          />
          {/* Bottom-right */}
          <div
            className="fixed pointer-events-none z-[10000]"
            style={{
              left: mousePos.x + 12,
              top: mousePos.y + 12,
              width: 8,
              height: 8,
              borderBottom: `1.5px solid ${accentColor}`,
              borderRight: `1.5px solid ${accentColor}`,
              transition: 'all 0.2s ease-out',
            }}
          />
        </>
      )}

      {/* Context text */}
      {cursorText && (
        <div
          className="fixed pointer-events-none z-[10002] font-mono text-[9px] uppercase tracking-[0.2em]"
          style={{
            left: mousePos.x + 24,
            top: mousePos.y - 8,
            color: accentColor,
            transform: 'translateY(-50%)',
          }}
        >
          {cursorText}
        </div>
      )}

      {/* Click ripple effect */}
      {isClicking && (
        <div
          className="fixed pointer-events-none z-[9999] rounded-full"
          style={{
            left: mousePos.x,
            top: mousePos.y,
            width: 0,
            height: 0,
            border: `1px solid ${isOnRed ? 'rgba(255,255,255,0.4)' : 'rgba(201,169,110,0.4)'}`,
            transform: 'translate(-50%, -50%)',
            animation: 'rippleExpand 0.5s ease-out forwards',
          }}
        />
      )}
    </>
  );
}

// Add ripple animation keyframes
const style = document.createElement('style');
style.textContent = `
  @keyframes rippleExpand {
    0% { width: 0; height: 0; opacity: 1; }
    100% { width: 80px; height: 80px; opacity: 0; }
  }
`;
if (!document.querySelector('style[data-cursor-ripple]')) {
  style.setAttribute('data-cursor-ripple', 'true');
  document.head.appendChild(style);
}
