/*
 * Liquid Obsidian - Marquee Text
 * Continuous infinite scroll of text
 */
interface MarqueeProps {
  text: string;
  className?: string;
  speed?: number;
}

export function Marquee({ text, className = '', speed = 30 }: MarqueeProps) {
  return (
    <div className="overflow-hidden whitespace-nowrap">
      <div className="flex animate-marquee" style={{ width: 'max-content' }}>
        <span className="flex-shrink-0 px-8">{text}</span>
        <span className="flex-shrink-0 px-8">{text}</span>
        <span className="flex-shrink-0 px-8">{text}</span>
        <span className="flex-shrink-0 px-8">{text}</span>
      </div>
    </div>
  );
}
