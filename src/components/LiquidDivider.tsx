/*
 * Liquid Obsidian - Liquid Section Divider
 * Organic curved divider that creates fluid transitions between sections
 */
interface LiquidDividerProps {
  position?: 'top' | 'bottom';
  className?: string;
}

export function LiquidDivider({ position = 'bottom', className = '' }: LiquidDividerProps) {
  const isTop = position === 'top';
  const scaleY = isTop ? -1 : 1;

  return (
    <div className={`relative -mx-4 overflow-hidden ${className}`} style={{ height: '80px', margin: '-40px 0' }}>
      <svg
        viewBox="0 0 1440 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        style={{ transform: `scaleY(${scaleY})` }}
        preserveAspectRatio="none"
      >
        <path
          d="M0 40C240 20 480 60 720 35C960 10 1200 55 1440 30V80H0V40Z"
          fill="oklch(0.05 0.005 250)"
          fillOpacity="0.3"
        />
        <path
          d="M0 50C200 70 400 30 720 45C1040 60 1240 20 1440 50V80H0V50Z"
          fill="oklch(0.05 0.005 250)"
          fillOpacity="0.15"
        />
      </svg>
    </div>
  );
}
