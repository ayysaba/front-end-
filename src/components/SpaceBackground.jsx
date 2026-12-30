import { useMemo } from 'react';

export default function SpaceBackground() {
  const stars = useMemo(
    () =>
      Array.from({ length: 42 }, (_, i) => ({
        id: i,
        left: `${(i * 37 + 13) % 100}%`,
        top: `${(i * 53 + 7) % 100}%`,
        size: i % 5 === 0 ? 3 : i % 3 === 0 ? 2 : 1.5,
        delay: `${(i % 7) * 0.7}s`,
        duration: `${3 + (i % 4)}s`,
      })),
    []
  );

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle space nebula glow */}
      <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 h-[28rem] w-[28rem] rounded-full bg-indigo-500/10 blur-3xl" />

      {/* Twinkling stars */}
      {stars.map((star) => (
        <span
          key={star.id}
          className="absolute rounded-full bg-sky-200/70 animate-twinkle"
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: star.delay,
            animationDuration: star.duration,
          }}
        />
      ))}

      {/* Flying comets */}
      <span className="comet comet-1" />
      <span className="comet comet-2" />
      <span className="comet comet-3" />
    </div>
  );
}
