/*
 * Liquid Obsidian - Ambient Blobs
 * Floating gradient orbs that add depth and liquid feel to the background
 */

export function AmbientBlobs() {
  return (
    <>
      {/* Large teal blob - top right */}
      <div
        className="ambient-glow animate-pulse-glow"
        style={{
          width: '600px',
          height: '600px',
          right: '-200px',
          top: '10%',
          background: 'radial-gradient(circle, rgba(201, 169, 110, 0.06) 0%, transparent 70%)',
        }}
      />
      {/* Purple blob - mid left */}
      <div
        className="ambient-glow animate-float"
        style={{
          width: '500px',
          height: '500px',
          left: '-150px',
          top: '40%',
          background: 'radial-gradient(circle, rgba(201, 169, 110, 0.05) 0%, transparent 70%)',
          animationDelay: '2s',
        }}
      />
      {/* Teal blob - bottom right */}
      <div
        className="ambient-glow animate-float"
        style={{
          width: '400px',
          height: '400px',
          right: '-100px',
          bottom: '20%',
          background: 'radial-gradient(circle, rgba(201, 169, 110, 0.04) 0%, transparent 70%)',
          animationDelay: '4s',
        }}
      />
      {/* Purple accent - center */}
      <div
        className="ambient-glow animate-pulse-glow"
        style={{
          width: '350px',
          height: '350px',
          left: '30%',
          top: '60%',
          background: 'radial-gradient(circle, rgba(201, 169, 110, 0.04) 0%, transparent 70%)',
          animationDelay: '1s',
        }}
      />
    </>
  );
}
